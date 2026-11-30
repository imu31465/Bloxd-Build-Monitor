export const id = 284;
export const ids = [284];
export const modules = {
  54443: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ds
    });
    var Ts = fs(42498),
      ws = fs(54450);
    class Ds {
      constructor(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.maxDepth = fs, this.HFs = [], this._maxBlockCapacity = Qs || 64, this._selectionContent = new Ts.c(1024), this._creationFunc = ss
      }
      update(ss, Qs, fs) {
        ws.c._CreateBlocks(ss, Qs, fs, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
      }
      vDs(ss) {
        for (let Qs = 0; Qs < this.blocks.length; Qs++) {
          this.blocks[Qs].addEntry(ss)
        }
      }
      cV(ss) {
        for (let Qs = 0; Qs < this.blocks.length; Qs++) {
          this.blocks[Qs].removeEntry(ss)
        }
      }
      select(ss, Qs) {
        this._selectionContent.reset();
        for (let fs = 0; fs < this.blocks.length; fs++) {
          this.blocks[fs].select(ss, this._selectionContent, Qs)
        }
        return Qs ? this._selectionContent.concat(this.HFs) : this._selectionContent.concatWithNoDuplicate(this.HFs), this._selectionContent
      }
      intersects(ss, Qs, fs) {
        this._selectionContent.reset();
        for (let Ts = 0; Ts < this.blocks.length; Ts++) {
          this.blocks[Ts].intersects(ss, Qs, this._selectionContent, fs)
        }
        return fs ? this._selectionContent.concat(this.HFs) : this._selectionContent.concatWithNoDuplicate(this.HFs), this._selectionContent
      }
      intersectsRay(ss) {
        this._selectionContent.reset();
        for (let Qs = 0; Qs < this.blocks.length; Qs++) {
          this.blocks[Qs].intersectsRay(ss, this._selectionContent)
        }
        return this._selectionContent.concatWithNoDuplicate(this.HFs), this._selectionContent
      }
    }
    Ds.CreationFuncForMeshes = (ss, Qs) => {
      const fs = ss.XV();
      !ss.isBlocked && fs.boundingBox.intersectsMinMax(Qs.wFs, Qs.TFs) && Qs.entries.push(ss)
    }, Ds.CreationFuncForSubMeshes = (ss, Qs) => {
      ss.XV().boundingBox.intersectsMinMax(Qs.wFs, Qs.TFs) && Qs.entries.push(ss)
    }
  },
  54450: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ds
    });
    var Ts = fs(39049),
      ws = fs(42699);
    class Ds {
      constructor(ss, Qs, fs, Ts, ws, Ds) {
        this.entries = [], this.aFs = new Array, this._capacity = fs, this._depth = Ts, this._maxDepth = ws, this._creationFunc = Ds, this._minPoint = ss, this._maxPoint = Qs, this.aFs.push(ss.clone()), this.aFs.push(Qs.clone()), this.aFs.push(ss.clone()), this.aFs[2].x = Qs.x, this.aFs.push(ss.clone()), this.aFs[3].y = Qs.y, this.aFs.push(ss.clone()), this.aFs[4].z = Qs.z, this.aFs.push(Qs.clone()), this.aFs[5].z = ss.z, this.aFs.push(Qs.clone()), this.aFs[6].x = ss.x, this.aFs.push(Qs.clone()), this.aFs[7].y = ss.y
      }
      get gH() {
        return this._capacity
      }
      get wFs() {
        return this._minPoint
      }
      get TFs() {
        return this._maxPoint
      }
      addEntry(ss) {
        if (this.blocks)
          for (let Qs = 0; Qs < this.blocks.length; Qs++) {
            this.blocks[Qs].addEntry(ss)
          } else this._creationFunc(ss, this), this.entries.length > this.gH && this._depth < this._maxDepth && this.createInnerBlocks()
      }
      removeEntry(ss) {
        if (this.blocks) {
          for (let Qs = 0; Qs < this.blocks.length; Qs++) {
            this.blocks[Qs].removeEntry(ss)
          }
          return
        }
        const Qs = this.entries.indexOf(ss);
        Qs > -1 && this.entries.splice(Qs, 1)
      }
      addEntries(ss) {
        for (let Qs = 0; Qs < ss.length; Qs++) {
          const fs = ss[Qs];
          this.addEntry(fs)
        }
      }
      select(ss, Qs, fs) {
        if (ws.c.IsInFrustum(this.aFs, ss)) {
          if (this.blocks) {
            for (let Ts = 0; Ts < this.blocks.length; Ts++) {
              this.blocks[Ts].select(ss, Qs, fs)
            }
            return
          }
          fs ? Qs.concat(this.entries) : Qs.concatWithNoDuplicate(this.entries)
        }
      }
      intersects(ss, Qs, fs, Ts) {
        if (ws.c.IntersectsSphere(this._minPoint, this._maxPoint, ss, Qs)) {
          if (this.blocks) {
            for (let ws = 0; ws < this.blocks.length; ws++) {
              this.blocks[ws].intersects(ss, Qs, fs, Ts)
            }
            return
          }
          Ts ? fs.concat(this.entries) : fs.concatWithNoDuplicate(this.entries)
        }
      }
      intersectsRay(ss, Qs) {
        if (ss.intersectsBoxMinMax(this._minPoint, this._maxPoint)) {
          if (this.blocks) {
            for (let fs = 0; fs < this.blocks.length; fs++) {
              this.blocks[fs].intersectsRay(ss, Qs)
            }
            return
          }
          Qs.concatWithNoDuplicate(this.entries)
        }
      }
      createInnerBlocks() {
        Ds._CreateBlocks(this._minPoint, this._maxPoint, this.entries, this._capacity, this._depth, this._maxDepth, this, this._creationFunc), this.entries.splice(0)
      }
      static _CreateBlocks(ss, Qs, fs, ws, Ks, ls, Fs, vs) {
        Fs.blocks = new Array;
        const Us = new Ts.m((Qs.x - ss.x) / 2, (Qs.y - ss.y) / 2, (Qs.z - ss.z) / 2);
        for (let Ts = 0; Ts < 2; Ts++)
          for (let Qs = 0; Qs < 2; Qs++)
            for (let Hs = 0; Hs < 2; Hs++) {
              const as = ss.add(Us.multiplyByFloats(Ts, Qs, Hs)),
                Bs = ss.add(Us.multiplyByFloats(Ts + 1, Qs + 1, Hs + 1)),
                Os = new Ds(as, Bs, ws, Ks + 1, ls, vs);
              Os.addEntries(fs), Fs.blocks.push(Os)
            }
      }
    }
  },
  54454: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Us
    });
    var Ts = fs(42486),
      ws = fs(39049),
      Ds = fs(42825),
      Ks = fs(54396),
      ls = fs(42559),
      Fs = fs(39074),
      vs = fs(54443);
    class Us {
      constructor(ss) {
        this.name = ls.b.NAME_OCTREE, this.checksIsEnabled = !0, this._tempRay = new Ks.z(ws.m.Zero(), new ws.m(1, 1, 1)), (ss = ss || Fs.c.LastCreatedScene) && (this.qA = ss, this.qA.getActiveMeshCandidates = () => this.getActiveMeshCandidates(), this.qA.getActiveSubMeshCandidates = ss => this.getActiveSubMeshCandidates(ss), this.qA.getCollidingSubMeshCandidates = (ss, Qs) => this.getCollidingSubMeshCandidates(ss, Qs), this.qA.getIntersectingSubMeshCandidates = (ss, Qs) => this.getIntersectingSubMeshCandidates(ss, Qs))
      }
      register() {
        this.qA.onMeshRemovedObservable.add((ss => {
          const Qs = this.qA.selectionOctree;
          if (void 0 !== Qs && null !== Qs) {
            const fs = Qs.HFs.indexOf(ss); - 1 !== fs && Qs.HFs.splice(fs, 1)
          }
        })), this.qA.onMeshImportedObservable.add((ss => {
          const Qs = this.qA.selectionOctree;
          void 0 !== Qs && null !== Qs && Qs.vDs(ss)
        }))
      }
      getActiveMeshCandidates() {
        return this.qA.eFs?.select(this.qA.frustumPlanes) || this.qA._getDefaultMeshCandidates()
      }
      getActiveSubMeshCandidates(ss) {
        if (ss._submeshesOctree && ss.useOctreeForRenderingSelection) {
          return ss._submeshesOctree.select(this.qA.frustumPlanes)
        }
        return this.qA._getDefaultSubMeshCandidates(ss)
      }
      getIntersectingSubMeshCandidates(ss, Qs) {
        if (ss._submeshesOctree && ss.useOctreeForPicking) {
          Ks.z.TransformToRef(Qs, ss.getWorldMatrix(), this._tempRay);
          return ss._submeshesOctree.intersectsRay(this._tempRay)
        }
        return this.qA._getDefaultSubMeshCandidates(ss)
      }
      getCollidingSubMeshCandidates(ss, Qs) {
        if (ss._submeshesOctree && ss.useOctreeForCollisions) {
          const fs = Qs._velocityWorldLength + Math.max(Qs._radius.x, Qs._radius.y, Qs._radius.z);
          return ss._submeshesOctree.intersects(Qs._basePointWorld, fs)
        }
        return this.qA._getDefaultSubMeshCandidates(ss)
      }
      rebuild() {}
      dispose() {}
    }
    let Hs = !1;
    Hs || (Hs = !0, Ts.d.prototype.createOrUpdateSelectionOctree = function() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2,
        fs = this._getComponent(ls.b.NAME_OCTREE);
      fs || (fs = new Us(this), this.sDs(fs)), this.eFs || (this.eFs = new vs.c(vs.c.CreationFuncForMeshes, ss, Qs));
      const Ts = this.getWorldExtends();
      return this.eFs.update(Ts.min, Ts.max, this.meshes), this.eFs
    }, Object.defineProperty(Ts.d.prototype, "selectionOctree", {
      get: function() {
        return this.eFs
      },
      enumerable: !0,
      configurable: !0
    }), Ds.d.prototype.createOrUpdateSubmeshesOctree = function() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
      const fs = this.Rm();
      let Ts = fs._getComponent(ls.b.NAME_OCTREE);
      Ts || (Ts = new Us(fs), fs.sDs(Ts)), this._submeshesOctree || (this._submeshesOctree = new vs.c(vs.c.CreationFuncForSubMeshes, ss, Qs)), this.computeWorldMatrix(!0);
      const ws = this.XV().boundingBox;
      return this._submeshesOctree.update(ws.minimumWorld, ws.maximumWorld, this.Zk), this._submeshesOctree
    })
  },
  54396: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ts,
      d: () => As,
      h: () => Os,
      j: () => Bs,
      l: () => Ls,
      n: () => Zs,
      r: () => Cs,
      u: () => hs,
      v: () => ks,
      z: () => Hs
    });
    var Ts = fs(39054),
      ws = fs(39049),
      Ds = fs(39060),
      Ks = fs(42683),
      ls = fs(42529),
      Fs = fs(39074),
      vs = fs(42577);
    const Us = {
      internalPickerForMesh: void 0
    };
    class Hs {
      constructor(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Number.MAX_VALUE,
          ws = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ts.e;
        this.origin = ss, this.direction = Qs, this.length = fs, this.epsilon = ws
      }
      clone() {
        return new Hs(this.origin.clone(), this.direction.clone(), this.length)
      }
      intersectsBoxMinMax(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const Ts = Hs._TmpVector3[0].WQs(ss.x - fs, ss.y - fs, ss.z - fs),
          ws = Hs._TmpVector3[1].WQs(Qs.x + fs, Qs.y + fs, Qs.z + fs);
        let Ds, Ks, ls, Fs, vs = 0,
          Us = Number.MAX_VALUE;
        if (Math.abs(this.direction.x) < 1e-7) {
          if (this.origin.x < Ts.x || this.origin.x > ws.x) return !1
        } else if (Ds = 1 / this.direction.x, Ks = (Ts.x - this.origin.x) * Ds, ls = (ws.x - this.origin.x) * Ds, ls === -1 / 0 && (ls = 1 / 0), Ks > ls && (Fs = Ks, Ks = ls, ls = Fs), vs = Math.max(Ks, vs), Us = Math.min(ls, Us), vs > Us) return !1;
        if (Math.abs(this.direction.y) < 1e-7) {
          if (this.origin.y < Ts.y || this.origin.y > ws.y) return !1
        } else if (Ds = 1 / this.direction.y, Ks = (Ts.y - this.origin.y) * Ds, ls = (ws.y - this.origin.y) * Ds, ls === -1 / 0 && (ls = 1 / 0), Ks > ls && (Fs = Ks, Ks = ls, ls = Fs), vs = Math.max(Ks, vs), Us = Math.min(ls, Us), vs > Us) return !1;
        if (Math.abs(this.direction.z) < 1e-7) {
          if (this.origin.z < Ts.z || this.origin.z > ws.z) return !1
        } else if (Ds = 1 / this.direction.z, Ks = (Ts.z - this.origin.z) * Ds, ls = (ws.z - this.origin.z) * Ds, ls === -1 / 0 && (ls = 1 / 0), Ks > ls && (Fs = Ks, Ks = ls, ls = Fs), vs = Math.max(Ks, vs), Us = Math.min(ls, Us), vs > Us) return !1;
        return !0
      }
      intersectsBox(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.intersectsBoxMinMax(ss.minimum, ss.maximum, Qs)
      }
      intersectsSphere(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const fs = ss.center.x - this.origin.x,
          Ts = ss.center.y - this.origin.y,
          ws = ss.center.z - this.origin.z,
          Ds = fs * fs + Ts * Ts + ws * ws,
          Ks = ss.radius + Qs,
          ls = Ks * Ks;
        if (Ds <= ls) return !0;
        const Fs = fs * this.direction.x + Ts * this.direction.y + ws * this.direction.z;
        if (Fs < 0) return !1;
        return Ds - Fs * Fs <= ls
      }
      intersectsTriangle(ss, Qs, fs) {
        const Ts = Hs._TmpVector3[0],
          Ds = Hs._TmpVector3[1],
          ls = Hs._TmpVector3[2],
          Fs = Hs._TmpVector3[3],
          vs = Hs._TmpVector3[4];
        Qs.subtractToRef(ss, Ts), fs.subtractToRef(ss, Ds), ws.m.CrossToRef(this.direction, Ds, ls);
        const Us = ws.m.Dot(Ts, ls);
        if (0 === Us) return null;
        const as = 1 / Us;
        this.origin.subtractToRef(ss, Fs);
        const Bs = ws.m.Dot(Fs, ls) * as;
        if (Bs < -this.epsilon || Bs > 1 + this.epsilon) return null;
        ws.m.CrossToRef(Fs, Ts, vs);
        const Os = ws.m.Dot(this.direction, vs) * as;
        if (Os < -this.epsilon || Bs + Os > 1 + this.epsilon) return null;
        const As = ws.m.Dot(Ds, vs) * as;
        return As > this.length || As < 0 ? null : new Ks.c(1 - Bs - Os, Bs, As)
      }
      intersectsPlane(ss) {
        let Qs;
        const fs = ws.m.Dot(ss.normal, this.direction);
        if (Math.abs(fs) < 9.99999997475243e-7) return null;
        {
          const Ts = ws.m.Dot(ss.normal, this.origin);
          return Qs = (-ss.d - Ts) / fs, Qs < 0 ? Qs < -9.99999997475243e-7 ? null : 0 : Qs
        }
      }
      intersectsAxis(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        switch (ss) {
          case "y": {
            const ss = (this.origin.y - Qs) / this.direction.y;
            return ss > 0 ? null : new ws.m(this.origin.x + this.direction.x * -ss, Qs, this.origin.z + this.direction.z * -ss)
          }
          case "x": {
            const ss = (this.origin.x - Qs) / this.direction.x;
            return ss > 0 ? null : new ws.m(Qs, this.origin.y + this.direction.y * -ss, this.origin.z + this.direction.z * -ss)
          }
          case "z": {
            const ss = (this.origin.z - Qs) / this.direction.z;
            return ss > 0 ? null : new ws.m(this.origin.x + this.direction.x * -ss, this.origin.y + this.direction.y * -ss, Qs)
          }
          default:
            return null
        }
      }
      pFs(ss, Qs, fs) {
        let Ts = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Ds = arguments.length > 4 ? arguments[4] : void 0,
          Ks = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const ls = ws.i.Matrix[0];
        return ss.getWorldMatrix().invertToRef(ls), this._tmpRay ? Hs.TransformToRef(this, ls, this._tmpRay) : this._tmpRay = Hs.Transform(this, ls), ss.intersects(this._tmpRay, Qs, fs, Ts, Ds, Ks)
      }
      intersectsMeshes(ss, Qs, fs) {
        fs ? fs.length = 0 : fs = [];
        for (let Ts = 0; Ts < ss.length; Ts++) {
          const ws = this.pFs(ss[Ts], Qs);
          ws.hit && fs.push(ws)
        }
        return fs.sort(this._comparePickingInfo), fs
      }
      _comparePickingInfo(ss, Qs) {
        return ss.distance < Qs.distance ? -1 : ss.distance > Qs.distance ? 1 : 0
      }
      intersectionSegment(ss, Qs, fs) {
        const Ts = this.origin,
          Ds = ws.i.rO[0],
          Ks = ws.i.rO[1],
          ls = ws.i.rO[2],
          Fs = ws.i.rO[3];
        Qs.subtractToRef(ss, Ds), this.direction.scaleToRef(Hs._Rayl, ls), Ts.addToRef(ls, Ks), ss.subtractToRef(Ts, Fs);
        const vs = ws.m.Dot(Ds, Ds),
          Us = ws.m.Dot(Ds, ls),
          as = ws.m.Dot(ls, ls),
          Bs = ws.m.Dot(Ds, Fs),
          Os = ws.m.Dot(ls, Fs),
          As = vs * as - Us * Us;
        let Ms, ys, es = As,
          ns = As;
        As < Hs._Smallnum ? (Ms = 0, es = 1, ys = Os, ns = as) : (Ms = Us * Os - as * Bs, ys = vs * Os - Us * Bs, Ms < 0 ? (Ms = 0, ys = Os, ns = as) : Ms > es && (Ms = es, ys = Os + Us, ns = as)), ys < 0 ? (ys = 0, -Bs < 0 ? Ms = 0 : -Bs > vs ? Ms = es : (Ms = -Bs, es = vs)) : ys > ns && (ys = ns, -Bs + Us < 0 ? Ms = 0 : -Bs + Us > vs ? Ms = es : (Ms = -Bs + Us, es = vs));
        const Ns = Math.abs(Ms) < Hs._Smallnum ? 0 : Ms / es,
          cs = Math.abs(ys) < Hs._Smallnum ? 0 : ys / ns,
          Gs = ws.i.rO[4];
        ls.scaleToRef(cs, Gs);
        const Cs = ws.i.rO[5];
        Ds.scaleToRef(Ns, Cs), Cs.addInPlace(Fs);
        const ks = ws.i.rO[6];
        Cs.subtractToRef(Gs, ks);
        return cs > 0 && cs <= this.length && ks.lengthSquared() < fs * fs ? Cs.length() : -1
      }
      update(ss, Qs, fs, Ts, Ds, Ks, ls) {
        if (arguments.length > 7 && void 0 !== arguments[7] && arguments[7]) {
          Hs._RayDistant || (Hs._RayDistant = Hs.Zero()), Hs._RayDistant.unprojectRayToRef(ss, Qs, fs, Ts, ws.c.IdentityReadOnly, Ks, ls);
          const Fs = ws.i.Matrix[0];
          Ds.invertToRef(Fs), Hs.TransformToRef(Hs._RayDistant, Fs, this)
        } else this.unprojectRayToRef(ss, Qs, fs, Ts, Ds, Ks, ls);
        return this
      }
      static Zero() {
        return new Hs(ws.m.Zero(), ws.m.Zero())
      }
      static CreateNew(ss, Qs, fs, Ts, ws, Ds, Ks) {
        return Hs.Zero().update(ss, Qs, fs, Ts, ws, Ds, Ks)
      }
      static CreateNewFromTo(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ws.c.IdentityReadOnly;
        const Ts = new Hs(new ws.m(0, 0, 0), new ws.m(0, 0, 0));
        return Hs.CreateFromToToRef(ss, Qs, Ts, fs)
      }
      static CreateFromToToRef(ss, Qs, fs) {
        let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ws.c.IdentityReadOnly;
        fs.origin.RJ(ss);
        const Ds = Qs.subtractToRef(ss, fs.direction),
          Ks = Math.sqrt(Ds.x * Ds.x + Ds.y * Ds.y + Ds.z * Ds.z);
        return fs.length = Ks, fs.direction.normalize(), Hs.TransformToRef(fs, Ts, fs)
      }
      static Transform(ss, Qs) {
        const fs = new Hs(new ws.m(0, 0, 0), new ws.m(0, 0, 0));
        return Hs.TransformToRef(ss, Qs, fs), fs
      }
      static TransformToRef(ss, Qs, fs) {
        ws.m.TransformCoordinatesToRef(ss.origin, Qs, fs.origin), ws.m.TransformNormalToRef(ss.direction, Qs, fs.direction), fs.length = ss.length, fs.epsilon = ss.epsilon;
        const Ts = fs.direction,
          Ds = Ts.length();
        if (0 !== Ds && 1 !== Ds) {
          const ss = 1 / Ds;
          Ts.x *= ss, Ts.y *= ss, Ts.z *= ss, fs.length *= Ds
        }
        return fs
      }
      unprojectRayToRef(ss, Qs, fs, Ts, Ds, Ks, ls) {
        const vs = ws.i.Matrix[0];
        Ds.multiplyToRef(Ks, vs), vs.multiplyToRef(ls, vs), vs.invert();
        const Us = Fs.c.LastCreatedEngine,
          Hs = ws.i.rO[0];
        Hs.x = ss / fs * 2 - 1, Hs.y = -(Qs / Ts * 2 - 1), Hs.z = Us?.UDs ? 1 : Us?.isNDCHalfZRange ? 0 : -1;
        const as = ws.i.rO[1].WQs(Hs.x, Hs.y, 1 - 1e-8),
          Bs = ws.i.rO[2],
          Os = ws.i.rO[3];
        ws.m.TransformCoordinatesToRef(Hs, vs, Bs), ws.m.TransformCoordinatesToRef(as, vs, Os), this.origin.RJ(Bs), Os.subtractToRef(Bs, this.direction), this.direction.normalize()
      }
    }

    function as(ss, Qs, fs, Ts, ws) {
      let Ds = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const Ks = Hs.Zero();
      return Bs(ss, Qs, fs, Ts, Ks, ws, Ds), Ks
    }

    function Bs(ss, Qs, fs, Ts, Ds, Ks) {
      let ls = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        Fs = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      const vs = ss.tO();
      if (!Ks && !(Ks = ss.activeCamera) && !(Ks = ss.cameraToUseForPointers)) return ss;
      const Us = Ks.viewport,
        Hs = vs.getRenderHeight(),
        {
          x: as,
          y: Bs,
          width: Os,
          height: As
        } = Us.toGlobal(vs.getRenderWidth(), Hs),
        Ms = 1 / vs.getHardwareScalingLevel();
      return Qs = Qs * Ms - as, fs = fs * Ms - (Hs - Bs - As), Ds.update(Qs, fs, Os, As, Ts || ws.c.IdentityReadOnly, ls ? ws.c.IdentityReadOnly : Ks.getViewMatrix(), Ks.getProjectionMatrix(), Fs), ss
    }

    function Os(ss, Qs, fs, Ts) {
      const ws = Hs.Zero();
      return As(ss, Qs, fs, ws, Ts), ws
    }

    function As(ss, Qs, fs, Ts, Ds) {
      if (!ls.c) return ss;
      const Ks = ss.tO();
      if (!Ds && !(Ds = ss.activeCamera) && !(Ds = ss.cameraToUseForPointers)) throw new Error("Active camera not set");
      const Fs = Ds.viewport,
        vs = Ks.getRenderHeight(),
        {
          x: Us,
          y: Hs,
          width: as,
          height: Bs
        } = Fs.toGlobal(Ks.getRenderWidth(), vs),
        Os = ws.c.Identity(),
        As = 1 / Ks.getHardwareScalingLevel();
      return Qs = Qs * As - Us, fs = fs * As - (vs - Hs - Bs), Ts.update(Qs, fs, as, Bs, Os, Os, Ds.getProjectionMatrix()), ss
    }

    function Ms(ss, Qs, fs, Ts, ws, Ds, Ks, ls) {
      return ys(ss, fs, Ts, Qs(Ts, fs.enableDistantPicking), ws, Ds, Ks, ls)
    }

    function ys(ss, Qs, fs, Ts, ws, Ds, Ks, ls) {
      const Fs = Qs.intersects(Ts, ws, Ks, Ds, fs, ls);
      return Fs && Fs.hit ? !ws && null != ss && Fs.distance >= ss.distance ? null : Fs : null
    }

    function es(ss, Qs) {
      return "InstancedLinesMesh" === ss || "LinesMesh" === ss ? Qs.intersectionThreshold : 0
    }

    function ns(ss) {
      const Qs = ss.getClassName();
      if ("GreasedLineMesh" === Qs) return {
        rawBoundingInfo: null,
        intersectionThreshold: 0
      };
      const fs = ss.rawBoundingInfo;
      return {
        rawBoundingInfo: fs,
        intersectionThreshold: fs ? es(Qs, ss) : 0
      }
    }

    function Ns(ss, Qs, fs, Ts, ws) {
      const Ds = ss(fs, Qs.enableDistantPicking);
      return Ds.intersectsSphere(Ts.NFs, ws) && Ds.intersectsBox(Ts.boundingBox, ws) ? Ds : null
    }

    function cs(ss, Qs, fs, Ts, Ds, Ks) {
      let Fs = null;
      const vs = !!(ss.activeCameras && ss.activeCameras.length > 1 && ss.cameraToUseForPointers !== ss.activeCamera),
        Hs = ss.cameraToUseForPointers || ss.activeCamera,
        as = Us.internalPickerForMesh || Ms,
        Bs = as === Ms;
      for (let ls = 0; ls < ss.meshes.length; ls++) {
        const Us = ss.meshes[ls];
        if (fs) {
          if (!fs(Us, -1)) continue
        } else if (!Us.isEnabled() || !Us.isVisible || !Us.iA) continue;
        const Os = vs && Us.isWorldMatrixCameraDependent(),
          As = Us.computeWorldMatrix(Os, Hs);
        if (Us.hasThinInstances && Us.dTs) {
          const ss = as(Fs, Qs, Us, As, !0, !0, Ks);
          if (ss) {
            if (Ds) return ss;
            const {
              rawBoundingInfo: ls,
              intersectionThreshold: vs
            } = ns(Us), Hs = Us._thinInstanceDataStorage.matrixData;
            if (Hs) {
              const ss = ws.i.Matrix[0],
                Os = ws.i.Matrix[1],
                Ms = Math.min(Us.CQs, Hs.length >> 4);
              for (let es = 0; es < Ms; es++) {
                if (fs && !fs(Us, es)) continue;
                ws.c.FromArrayToRef(Hs, es << 4, ss), ss.multiplyToRef(As, Os);
                const Ms = Bs && ls ? Ns(Qs, Us, Os, ls, vs) : null;
                if (Bs && ls && !Ms) continue;
                const ns = Bs && Ms ? ys(Fs, Us, Os, Ms, Ts, Ds, Ks, !0) : as(Fs, Qs, Us, Os, Ts, Ds, Ks, !0);
                if (ns && (Fs = ns, Fs.thinInstanceIndex = es, Ts)) return Fs
              }
            }
          }
        } else {
          const ss = as(Fs, Qs, Us, As, Ts, Ds, Ks);
          if (ss && (Fs = ss, Ts)) return Fs
        }
      }
      return Fs || new ls.c
    }

    function Gs(ss, Qs, fs, Ts) {
      if (!ls.c) return null;
      const Ds = [],
        Ks = !!(ss.activeCameras && ss.activeCameras.length > 1 && ss.cameraToUseForPointers !== ss.activeCamera),
        Fs = ss.cameraToUseForPointers || ss.activeCamera,
        vs = Us.internalPickerForMesh || Ms,
        Hs = vs === Ms;
      for (let ls = 0; ls < ss.meshes.length; ls++) {
        const Us = ss.meshes[ls];
        if (fs) {
          if (!fs(Us, -1)) continue
        } else if (!Us.isEnabled() || !Us.isVisible || !Us.iA) continue;
        const as = Ks && Us.isWorldMatrixCameraDependent(),
          Bs = Us.computeWorldMatrix(as, Fs);
        if (Us.hasThinInstances && Us.dTs) {
          if (vs(null, Qs, Us, Bs, !0, !0, Ts)) {
            const {
              rawBoundingInfo: ss,
              intersectionThreshold: Ks
            } = ns(Us), ls = Us._thinInstanceDataStorage.matrixData;
            if (ls) {
              const Fs = ws.i.Matrix[0],
                as = ws.i.Matrix[1],
                Os = Math.min(Us.CQs, ls.length >> 4);
              for (let As = 0; As < Os; As++) {
                if (fs && !fs(Us, As)) continue;
                ws.c.FromArrayToRef(ls, As << 4, Fs), Fs.multiplyToRef(Bs, as);
                const Os = Hs && ss ? Ns(Qs, Us, as, ss, Ks) : null;
                if (Hs && ss && !Os) continue;
                const Ms = Hs && Os ? ys(null, Us, as, Os, !1, !1, Ts, !0) : vs(null, Qs, Us, as, !1, !1, Ts, !0);
                Ms && (Ms.thinInstanceIndex = As, Ds.push(Ms))
              }
            }
          }
        } else {
          const ss = vs(null, Qs, Us, Bs, !1, !1, Ts);
          ss && Ds.push(ss)
        }
      }
      return Ds
    }

    function Cs(ss, Qs, fs, Ts, Ds, Ks) {
      if (!ls.c) return null;
      const Fs = cs(ss, (Ts => (ss._tempPickingRay || (ss._tempPickingRay = Hs.Zero()), Bs(ss, Qs, fs, Ts, ss._tempPickingRay, Ks || null), ss._tempPickingRay)), Ts, Ds, !0);
      return Fs && (Fs.ray = as(ss, Qs, fs, ws.c.Identity(), Ks || null)), Fs
    }

    function ks(ss, Qs, fs, Ts, Ds, Ks, ls) {
      const Fs = cs(ss, ((Ts, ws) => (ss._tempPickingRay || (ss._tempPickingRay = Hs.Zero()), Bs(ss, Qs, fs, Ts, ss._tempPickingRay, Ks || null, !1, ws), ss._tempPickingRay)), Ts, Ds, !1, ls);
      return Fs && (Fs.ray = as(ss, Qs, fs, ws.c.Identity(), Ks || null)), Fs
    }

    function hs(ss, Qs, fs, Ts, Ds) {
      const Ks = cs(ss, (fs => (ss._pickWithRayInverseMatrix || (ss._pickWithRayInverseMatrix = ws.c.Identity()), fs.invertToRef(ss._pickWithRayInverseMatrix), ss._cachedRayForTransform || (ss._cachedRayForTransform = Hs.Zero()), Hs.TransformToRef(Qs, ss._pickWithRayInverseMatrix, ss._cachedRayForTransform), ss._cachedRayForTransform)), fs, Ts, !1, Ds);
      return Ks && (Ks.ray = Qs), Ks
    }

    function Zs(ss, Qs, fs, Ts, ws, Ds) {
      return Gs(ss, (Ts => as(ss, Qs, fs, Ts, ws || null)), Ts, Ds)
    }

    function Ls(ss, Qs, fs, Ts) {
      return Gs(ss, (fs => (ss._pickWithRayInverseMatrix || (ss._pickWithRayInverseMatrix = ws.c.Identity()), fs.invertToRef(ss._pickWithRayInverseMatrix), ss._cachedRayForTransform || (ss._cachedRayForTransform = Hs.Zero()), Hs.TransformToRef(Qs, ss._pickWithRayInverseMatrix, ss._cachedRayForTransform), ss._cachedRayForTransform)), fs, Ts)
    }

    function ds(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        Ts = arguments.length > 3 ? arguments[3] : void 0,
        Ds = arguments.length > 4 ? arguments[4] : void 0;
      Ts || (Ts = ss.getWorldMatrix()), Qs.length = fs, Ds ? Qs.origin.RJ(Ds) : Qs.origin.RJ(ss.position);
      const Ks = ws.i.rO[2];
      Ks.set(0, 0, ss._scene.useRightHandedSystem ? -1 : 1);
      const ls = ws.i.rO[3];
      return ws.m.TransformNormalToRef(Ks, Ts, ls), ws.m.NormalizeToRef(ls, Qs.direction), Qs
    }

    function ts(ss, Qs) {
      Qs && (Qs.prototype.getForwardRay = function() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 100,
          Qs = arguments.length > 1 ? arguments[1] : void 0,
          fs = arguments.length > 2 ? arguments[2] : void 0;
        return ds(this, new Hs(ws.m.Zero(), ws.m.Zero(), ss), ss, Qs, fs)
      }, Qs.prototype.getForwardRayToRef = function(ss) {
        return ds(this, ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100, arguments.length > 2 ? arguments[2] : void 0, arguments.length > 3 ? arguments[3] : void 0)
      }), ss && (vs.d._IsPickingAvailable = !0, ss.prototype.createPickingRay = function(ss, Qs, fs, Ts) {
        return as(this, ss, Qs, fs, Ts, arguments.length > 4 && void 0 !== arguments[4] && arguments[4])
      })
    }
    Hs._TmpVector3 = (0, Ds.c)(6, ws.m.Zero), Hs._RayDistant = Hs.Zero(), Hs._Smallnum = 1e-8, Hs._Rayl = 1e9
  },
  54391: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ds.z
    });
    var Ts = fs(42486),
      ws = fs(42593),
      Ds = fs(54396);
    let Ks = !1;
    Ks || (Ks = !0, (0, Ds.c)(Ts.d, ws.b), Ts.d.prototype.createPickingRayToRef = function(ss, Qs, fs, Ts, ws) {
      let Ks = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        ls = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, Ds.j)(this, ss, Qs, fs, Ts, ws, Ks, ls)
    }, Ts.d.prototype.createPickingRayInCameraSpace = function(ss, Qs, fs) {
      return (0, Ds.h)(this, ss, Qs, fs)
    }, Ts.d.prototype.createPickingRayInCameraSpaceToRef = function(ss, Qs, fs, Ts) {
      return (0, Ds.d)(this, ss, Qs, fs, Ts)
    }, Ts.d.prototype.pickWithBoundingInfo = function(ss, Qs, fs, Ts, ws) {
      return (0, Ds.r)(this, ss, Qs, fs, Ts, ws)
    }, Ts.d.prototype.aB = function(ss, Qs, fs, Ts, ws, Ks) {
      let ls = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, Ds.v)(this, ss, Qs, fs, Ts, ws, Ks, ls)
    }, Ts.d.prototype.pickWithRay = function(ss, Qs, fs, Ts) {
      return (0, Ds.u)(this, ss, Qs, fs, Ts)
    }, Ts.d.prototype.multiPick = function(ss, Qs, fs, Ts, ws) {
      return (0, Ds.n)(this, ss, Qs, fs, Ts, ws)
    }, Ts.d.prototype.multiPickWithRay = function(ss, Qs, fs) {
      return (0, Ds.l)(this, ss, Qs, fs)
    })
  },
  54402: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Us
    });
    var Ts = fs(42400),
      ws = fs(42406),
      Ds = fs(39049),
      Ks = fs(42644),
      ls = fs(54411),
      Fs = fs(42601),
      vs = fs(39095);
    let Us = (() => {
        var ss;
        let Qs, fs, Fs, vs, Us, Hs, as, Bs, Os = ls.b,
          As = [],
          Ms = [],
          ys = [],
          es = [],
          ns = [],
          Ns = [],
          cs = [],
          Gs = [],
          Cs = [],
          ks = [],
          hs = [],
          Zs = [],
          Ls = [];
        return ss = class extends Os {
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
          constructor(ss, Qs, fs, ws) {
            super(ss, fs, ws), this._shadowFrustumSize = ((0, Ts.l)(this, As), 0), this._shadowOrthoScale = .1, this.autoUpdateExtends = (0, Ts.l)(this, Ms, !0), this.autoCalcShadowZBounds = ((0, Ts.l)(this, ys), (0, Ts.l)(this, es, !1)), this._orthoLeft = ((0, Ts.l)(this, ns), (0, Ts.l)(this, Ns, Number.MAX_VALUE)), this._orthoRight = ((0, Ts.l)(this, cs), (0, Ts.l)(this, Gs, Number.MIN_VALUE)), this._orthoTop = ((0, Ts.l)(this, Cs), (0, Ts.l)(this, ks, Number.MIN_VALUE)), this._orthoBottom = ((0, Ts.l)(this, hs), (0, Ts.l)(this, Zs, Number.MAX_VALUE)), (0, Ts.l)(this, Ls), this.position = Qs.scale(-1), this.direction = Qs
          }
          getClassName() {
            return "DirectionalLight"
          }
          getTypeID() {
            return Ks.c.LIGHTTYPEID_DIRECTIONALLIGHT
          }
          _setDefaultShadowProjectionMatrix(ss, Qs, fs) {
            this.shadowFrustumSize > 0 ? this._setDefaultFixedFrustumShadowProjectionMatrix(ss) : this._setDefaultAutoExtendShadowProjectionMatrix(ss, Qs, fs)
          }
          _setDefaultFixedFrustumShadowProjectionMatrix(ss) {
            const Qs = this.Rm().activeCamera;
            Ds.c.OrthoLHToRef(this.shadowFrustumSize, this.shadowFrustumSize, void 0 !== this.shadowMinZ ? this.shadowMinZ : Qs ? Qs.minZ : 0, void 0 !== this.shadowMaxZ ? this.shadowMaxZ : Qs ? Qs.maxZ : 1e4, ss, this.Rm().tO().isNDCHalfZRange)
          }
          _setDefaultAutoExtendShadowProjectionMatrix(ss, Qs, fs) {
            const Ts = this.Rm().activeCamera;
            if (this.autoUpdateExtends || this._orthoLeft === Number.MAX_VALUE) {
              const ss = Ds.m.Zero();
              this._orthoLeft = Number.MAX_VALUE, this._orthoRight = -Number.MAX_VALUE, this._orthoTop = -Number.MAX_VALUE, this._orthoBottom = Number.MAX_VALUE;
              let Ts = Number.MAX_VALUE,
                ws = -Number.MAX_VALUE;
              for (let Ks = 0; Ks < fs.length; Ks++) {
                const ls = fs[Ks];
                if (!ls) continue;
                const Fs = ls.XV().boundingBox;
                for (let fs = 0; fs < Fs.vectorsWorld.length; fs++) Ds.m.TransformCoordinatesToRef(Fs.vectorsWorld[fs], Qs, ss), ss.x < this._orthoLeft && (this._orthoLeft = ss.x), ss.y < this._orthoBottom && (this._orthoBottom = ss.y), ss.x > this._orthoRight && (this._orthoRight = ss.x), ss.y > this._orthoTop && (this._orthoTop = ss.y), this.autoCalcShadowZBounds && (ss.z < Ts && (Ts = ss.z), ss.z > ws && (ws = ss.z))
              }
              this.autoCalcShadowZBounds && (this._shadowMinZ = Ts, this._shadowMaxZ = ws)
            }
            const ws = this._orthoRight - this._orthoLeft,
              Ks = this._orthoTop - this._orthoBottom,
              ls = void 0 !== this.shadowMinZ ? this.shadowMinZ : Ts?.minZ || 0,
              Fs = void 0 !== this.shadowMaxZ ? this.shadowMaxZ : Ts?.maxZ || 1e4,
              vs = this.Rm().tO().UDs;
            Ds.c.OrthoOffCenterLHToRef(this._orthoLeft - ws * this.shadowOrthoScale, this._orthoRight + ws * this.shadowOrthoScale, this._orthoBottom - Ks * this.shadowOrthoScale, this._orthoTop + Ks * this.shadowOrthoScale, vs ? Fs : ls, vs ? ls : Fs, ss, this.Rm().tO().isNDCHalfZRange)
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          transferToEffect(ss, Qs) {
            return this.computeTransformedInformation() ? (this._uniformBuffer.updateFloat4("vLightData", this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z, 1, Qs), this) : (this._uniformBuffer.updateFloat4("vLightData", this.direction.x, this.direction.y, this.direction.z, 1, Qs), this)
          }
          transferToNodeMaterialEffect(ss, Qs) {
            return this.computeTransformedInformation() ? (ss.setFloat3(Qs, this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z), this) : (ss.setFloat3(Qs, this.direction.x, this.direction.y, this.direction.z), this)
          }
          getDepthMinZ(ss) {
            const Qs = this._scene.tO();
            return !Qs.UDs && Qs.isNDCHalfZRange ? 0 : 1
          }
          getDepthMaxZ(ss) {
            const Qs = this._scene.tO();
            return Qs.UDs && Qs.isNDCHalfZRange ? 0 : 1
          }
          prepareLightSpecificDefines(ss, Qs) {
            ss["DIRLIGHT" + Qs] = !0
          }
        }, (() => {
          const Ds = "function" === typeof Symbol && Symbol.metadata ? Object.create(Os[Symbol.metadata] ?? null) : void 0;
          Qs = [(0, ws.J)()], fs = [(0, ws.J)()], Fs = [(0, ws.J)()], vs = [(0, ws.J)()], Us = [(0, ws.J)("orthoLeft")], Hs = [(0, ws.J)("orthoRight")], as = [(0, ws.J)("orthoTop")], Bs = [(0, ws.J)("orthoBottom")], (0, Ts.i)(ss, null, Qs, {
            kind: "getter",
            name: "shadowFrustumSize",
            static: !1,
            private: !1,
            access: {
              has: ss => "shadowFrustumSize" in ss,
              get: ss => ss.shadowFrustumSize
            },
            metadata: Ds
          }, null, As), (0, Ts.i)(ss, null, fs, {
            kind: "getter",
            name: "shadowOrthoScale",
            static: !1,
            private: !1,
            access: {
              has: ss => "shadowOrthoScale" in ss,
              get: ss => ss.shadowOrthoScale
            },
            metadata: Ds
          }, null, As), (0, Ts.i)(null, null, Fs, {
            kind: "field",
            name: "autoUpdateExtends",
            static: !1,
            private: !1,
            access: {
              has: ss => "autoUpdateExtends" in ss,
              get: ss => ss.autoUpdateExtends,
              set: (ss, Qs) => {
                ss.autoUpdateExtends = Qs
              }
            },
            metadata: Ds
          }, Ms, ys), (0, Ts.i)(null, null, vs, {
            kind: "field",
            name: "autoCalcShadowZBounds",
            static: !1,
            private: !1,
            access: {
              has: ss => "autoCalcShadowZBounds" in ss,
              get: ss => ss.autoCalcShadowZBounds,
              set: (ss, Qs) => {
                ss.autoCalcShadowZBounds = Qs
              }
            },
            metadata: Ds
          }, es, ns), (0, Ts.i)(null, null, Us, {
            kind: "field",
            name: "_orthoLeft",
            static: !1,
            private: !1,
            access: {
              has: ss => "_orthoLeft" in ss,
              get: ss => ss._orthoLeft,
              set: (ss, Qs) => {
                ss._orthoLeft = Qs
              }
            },
            metadata: Ds
          }, Ns, cs), (0, Ts.i)(null, null, Hs, {
            kind: "field",
            name: "_orthoRight",
            static: !1,
            private: !1,
            access: {
              has: ss => "_orthoRight" in ss,
              get: ss => ss._orthoRight,
              set: (ss, Qs) => {
                ss._orthoRight = Qs
              }
            },
            metadata: Ds
          }, Gs, Cs), (0, Ts.i)(null, null, as, {
            kind: "field",
            name: "_orthoTop",
            static: !1,
            private: !1,
            access: {
              has: ss => "_orthoTop" in ss,
              get: ss => ss._orthoTop,
              set: (ss, Qs) => {
                ss._orthoTop = Qs
              }
            },
            metadata: Ds
          }, ks, hs), (0, Ts.i)(null, null, Bs, {
            kind: "field",
            name: "_orthoBottom",
            static: !1,
            private: !1,
            access: {
              has: ss => "_orthoBottom" in ss,
              get: ss => ss._orthoBottom,
              set: (ss, Qs) => {
                ss._orthoBottom = Qs
              }
            },
            metadata: Ds
          }, Zs, Ls), Ds && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ds
          })
        })(), ss
      })(),
      Hs = !1;
    Hs || (Hs = !0, Fs.b.AddNodeConstructor("Light_Type_1", ((ss, Qs) => () => new Us(ss, Ds.m.Zero(), Qs))), (0, vs.h)("BABYLON.DirectionalLight", Us))
  },
  40787: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => ws,
      e: () => Ds,
      h: () => Ks,
      j: () => ls
    });
    var Ts = fs(39168);
    class ws {
      constructor(ss, Qs, fs) {
        this.gradient = ss, this.color1 = Qs, this.color2 = fs
      }
      getColorToRef(ss) {
        this.color2 ? Ts.e.LerpToRef(this.color1, this.color2, Math.random(), ss) : ss.RJ(this.color1)
      }
    }
    class Ds {
      constructor(ss, Qs) {
        this.gradient = ss, this.color = Qs
      }
    }
    class Ks {
      constructor(ss, Qs, fs) {
        this.gradient = ss, this.factor1 = Qs, this.factor2 = fs
      }
      getFactor() {
        return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
      }
    }
    class ls {
      static GetCurrentGradient(ss, Qs, fs) {
        if (Qs[0].gradient > ss) return void fs(Qs[0], Qs[0], 1);
        for (let ws = 0; ws < Qs.length - 1; ws++) {
          const Ts = Qs[ws],
            Ds = Qs[ws + 1];
          if (ss >= Ts.gradient && ss <= Ds.gradient) {
            return void fs(Ts, Ds, (ss - Ts.gradient) / (Ds.gradient - Ts.gradient))
          }
        }
        const Ts = Qs.length - 1;
        fs(Qs[Ts], Qs[Ts], 1)
      }
    }
  },
  40791: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ks
    });
    var Ts = fs(39049),
      ws = fs(39085),
      Ds = fs(40750);
    class Ks {
      constructor() {
        this.direction1 = new Ts.m(0, 1, 0), this.direction2 = new Ts.m(0, 1, 0), this.minEmitBox = new Ts.m(-.5, -.5, -.5), this.maxEmitBox = new Ts.m(.5, .5, .5)
      }
      startDirectionFunction(ss, Qs, fs, Ds) {
        const Ks = (0, ws.RandomRange)(this.direction1.x, this.direction2.x),
          ls = (0, ws.RandomRange)(this.direction1.y, this.direction2.y),
          Fs = (0, ws.RandomRange)(this.direction1.z, this.direction2.z);
        if (Ds) return Qs.x = Ks, Qs.y = ls, void(Qs.z = Fs);
        Ts.m.TransformNormalFromFloatsToRef(Ks, ls, Fs, ss, Qs)
      }
      startPositionFunction(ss, Qs, fs, Ds) {
        const Ks = (0, ws.RandomRange)(this.minEmitBox.x, this.maxEmitBox.x),
          ls = (0, ws.RandomRange)(this.minEmitBox.y, this.maxEmitBox.y),
          Fs = (0, ws.RandomRange)(this.minEmitBox.z, this.maxEmitBox.z);
        if (Ds) return Qs.x = Ks, Qs.y = ls, void(Qs.z = Fs);
        Ts.m.TransformCoordinatesFromFloatsToRef(Ks, ls, Fs, ss, Qs)
      }
      clone() {
        const ss = new Ks;
        return Ds.e.DeepCopy(this, ss), ss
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
        return ss.type = this.getClassName(), ss.direction1 = this.direction1.aDs(), ss.direction2 = this.direction2.aDs(), ss.minEmitBox = this.minEmitBox.aDs(), ss.maxEmitBox = this.maxEmitBox.aDs(), ss
      }
      parse(ss) {
        Ts.m.FromArrayToRef(ss.direction1, 0, this.direction1), Ts.m.FromArrayToRef(ss.direction2, 0, this.direction2), Ts.m.FromArrayToRef(ss.minEmitBox, 0, this.minEmitBox), Ts.m.FromArrayToRef(ss.maxEmitBox, 0, this.maxEmitBox)
      }
    }
  },
  40741: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ls,
      g: () => Ks
    });
    var Ts = fs(39049),
      ws = fs(39085),
      Ds = fs(40750);
    class Ks {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          ws = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.radius = ss, this.height = Qs, this.radiusRange = fs, this.directionRandomizer = ws, this._tempVector = Ts.m.Zero()
      }
      startDirectionFunction(ss, Qs, fs, Ds, Ks) {
        fs.position.subtractToRef(ss.getTranslation(), this._tempVector), this._tempVector.normalize(), Ts.m.TransformNormalToRef(this._tempVector, Ks, this._tempVector);
        const ls = (0, ws.RandomRange)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
        let Fs = Math.atan2(this._tempVector.x, this._tempVector.z);
        Fs += (0, ws.RandomRange)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = ls, this._tempVector.x = Math.sin(Fs), this._tempVector.z = Math.cos(Fs), this._tempVector.normalize(), Ds ? Qs.RJ(this._tempVector) : Ts.m.TransformNormalFromFloatsToRef(this._tempVector.x, this._tempVector.y, this._tempVector.z, ss, Qs)
      }
      startPositionFunction(ss, Qs, fs, Ds) {
        const Ks = (0, ws.RandomRange)(-this.height / 2, this.height / 2),
          ls = (0, ws.RandomRange)(0, 2 * Math.PI),
          Fs = (0, ws.RandomRange)((1 - this.radiusRange) * (1 - this.radiusRange), 1),
          vs = Math.sqrt(Fs) * this.radius,
          Us = vs * Math.cos(ls),
          Hs = vs * Math.sin(ls);
        Ds ? Qs.WQs(Us, Ks, Hs) : Ts.m.TransformCoordinatesFromFloatsToRef(Us, Ks, Hs, ss, Qs)
      }
      clone() {
        const ss = new Ks(this.radius, this.directionRandomizer);
        return Ds.e.DeepCopy(this, ss), ss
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
    class ls extends Ks {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          ws = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Ts.m(0, 1, 0),
          Ds = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Ts.m(0, 1, 0);
        super(ss, Qs, fs), this.direction1 = ws, this.direction2 = Ds
      }
      startDirectionFunction(ss, Qs, fs, Ds) {
        const Ks = (0, ws.RandomRange)(this.direction1.x, this.direction2.x),
          ls = (0, ws.RandomRange)(this.direction1.y, this.direction2.y),
          Fs = (0, ws.RandomRange)(this.direction1.z, this.direction2.z);
        Ds ? Qs.WQs(Ks, ls, Fs) : Ts.m.TransformNormalFromFloatsToRef(Ks, ls, Fs, ss, Qs)
      }
      clone() {
        const ss = new ls(this.radius, this.height, this.radiusRange, this.direction1, this.direction2);
        return Ds.e.DeepCopy(this, ss), ss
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
        return ss.direction1 = this.direction1.aDs(), ss.direction2 = this.direction2.aDs(), ss
      }
      parse(ss) {
        super.parse(ss), Ts.m.FromArrayToRef(ss.direction1, 0, this.direction1), Ts.m.FromArrayToRef(ss.direction2, 0, this.direction2)
      }
    }
  },
  54418: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => WQ
    });
    var Ts = fs(40787),
      ws = fs(39081),
      Ds = fs(39049),
      Ks = fs(42534),
      ls = fs(54425),
      Fs = fs(39074),
      vs = fs(42667),
      Us = fs(39168),
      Hs = fs(40791),
      as = fs(40750),
      Bs = fs(39085);
    class Os {
      constructor() {
        this.direction1 = new Ds.m(0, 1, 0), this.direction2 = new Ds.m(0, 1, 0)
      }
      startDirectionFunction(ss, Qs, fs, Ts) {
        const ws = (0, Bs.RandomRange)(this.direction1.x, this.direction2.x),
          Ks = (0, Bs.RandomRange)(this.direction1.y, this.direction2.y),
          ls = (0, Bs.RandomRange)(this.direction1.z, this.direction2.z);
        Ts ? Qs.WQs(ws, Ks, ls) : Ds.m.TransformNormalFromFloatsToRef(ws, Ks, ls, ss, Qs)
      }
      startPositionFunction(ss, Qs, fs, Ts) {
        Ts ? Qs.WQs(0, 0, 0) : Ds.m.TransformCoordinatesFromFloatsToRef(0, 0, 0, ss, Qs)
      }
      clone() {
        const ss = new Os;
        return as.e.DeepCopy(this, ss), ss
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
        return ss.type = this.getClassName(), ss.direction1 = this.direction1.aDs(), ss.direction2 = this.direction2.aDs(), ss
      }
      parse(ss) {
        Ds.m.FromArrayToRef(ss.direction1, 0, this.direction1), Ds.m.FromArrayToRef(ss.direction2, 0, this.direction2)
      }
    }
    class As {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = ss, this.radiusRange = Qs, this.directionRandomizer = fs
      }
      startDirectionFunction(ss, Qs, fs, Ts) {
        const ws = fs.position.subtract(ss.getTranslation()).normalize(),
          Ks = (0, Bs.RandomRange)(0, this.directionRandomizer),
          ls = (0, Bs.RandomRange)(0, this.directionRandomizer),
          Fs = (0, Bs.RandomRange)(0, this.directionRandomizer);
        ws.x += Ks, ws.y += ls, ws.z += Fs, ws.normalize(), Ts ? Qs.RJ(ws) : Ds.m.TransformNormalFromFloatsToRef(ws.x, ws.y, ws.z, ss, Qs)
      }
      startPositionFunction(ss, Qs, fs, Ts) {
        const ws = this.radius - (0, Bs.RandomRange)(0, this.radius * this.radiusRange),
          Ks = (0, Bs.RandomRange)(0, 1),
          ls = (0, Bs.RandomRange)(0, 2 * Math.PI),
          Fs = Math.acos(2 * Ks - 1),
          vs = ws * Math.cos(ls) * Math.sin(Fs),
          Us = ws * Math.cos(Fs),
          Hs = ws * Math.sin(ls) * Math.sin(Fs);
        Ts ? Qs.WQs(vs, Math.abs(Us), Hs) : Ds.m.TransformCoordinatesFromFloatsToRef(vs, Math.abs(Us), Hs, ss, Qs)
      }
      clone() {
        const ss = new As(this.radius, this.directionRandomizer);
        return as.e.DeepCopy(this, ss), ss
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
    class Ms {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = ss, this.radiusRange = Qs, this.directionRandomizer = fs
      }
      startDirectionFunction(ss, Qs, fs, Ts) {
        const ws = fs.position.subtract(ss.getTranslation()).normalize(),
          Ks = (0, Bs.RandomRange)(0, this.directionRandomizer),
          ls = (0, Bs.RandomRange)(0, this.directionRandomizer),
          Fs = (0, Bs.RandomRange)(0, this.directionRandomizer);
        ws.x += Ks, ws.y += ls, ws.z += Fs, ws.normalize(), Ts ? Qs.RJ(ws) : Ds.m.TransformNormalFromFloatsToRef(ws.x, ws.y, ws.z, ss, Qs)
      }
      startPositionFunction(ss, Qs, fs, Ts) {
        const ws = this.radius - (0, Bs.RandomRange)(0, this.radius * this.radiusRange),
          Ks = (0, Bs.RandomRange)(0, 1),
          ls = (0, Bs.RandomRange)(0, 2 * Math.PI),
          Fs = Math.acos(2 * Ks - 1),
          vs = ws * Math.cos(ls) * Math.sin(Fs),
          Us = ws * Math.cos(Fs),
          Hs = ws * Math.sin(ls) * Math.sin(Fs);
        Ts ? Qs.WQs(vs, Us, Hs) : Ds.m.TransformCoordinatesFromFloatsToRef(vs, Us, Hs, ss, Qs)
      }
      clone() {
        const ss = new Ms(this.radius, this.directionRandomizer);
        return as.e.DeepCopy(this, ss), ss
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
    class ys extends Ms {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Ds.m(0, 1, 0),
          fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Ds.m(0, 1, 0);
        super(ss), this.direction1 = Qs, this.direction2 = fs
      }
      startDirectionFunction(ss, Qs, fs, Ts) {
        const ws = (0, Bs.RandomRange)(this.direction1.x, this.direction2.x),
          Ks = (0, Bs.RandomRange)(this.direction1.y, this.direction2.y),
          ls = (0, Bs.RandomRange)(this.direction1.z, this.direction2.z);
        Ts ? Qs.WQs(ws, Ks, ls) : Ds.m.TransformNormalFromFloatsToRef(ws, Ks, ls, ss, Qs)
      }
      clone() {
        const ss = new ys(this.radius, this.direction1, this.direction2);
        return as.e.DeepCopy(this, ss), ss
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
        return ss.direction1 = this.direction1.aDs(), ss.direction2 = this.direction2.aDs(), ss
      }
      parse(ss) {
        super.parse(ss), Ds.m.FromArrayToRef(ss.direction1, 0, this.direction1), Ds.m.FromArrayToRef(ss.direction2, 0, this.direction2)
      }
    }
    var es = fs(40741);
    class ns {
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
          Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.directionRandomizer = fs, this.radiusRange = 1, this.heightRange = 1, this.emitFromSpawnPointOnly = !1, this.angle = Qs, this.radius = ss
      }
      startDirectionFunction(ss, Qs, fs, Ts) {
        const ws = fs.position.subtract(ss.getTranslation()).normalize(),
          Ks = (0, Bs.RandomRange)(0, this.directionRandomizer),
          ls = (0, Bs.RandomRange)(0, this.directionRandomizer),
          Fs = (0, Bs.RandomRange)(0, this.directionRandomizer);
        ws.x += Ks, ws.y += ls, ws.z += Fs, ws.normalize(), Ts ? Qs.RJ(ws) : Ds.m.TransformNormalFromFloatsToRef(ws.x, ws.y, ws.z, ss, Qs)
      }
      startPositionFunction(ss, Qs, fs, Ts) {
        const ws = (0, Bs.RandomRange)(0, 2 * Math.PI);
        let Ks;
        this.emitFromSpawnPointOnly ? Ks = 1e-4 : (Ks = (0, Bs.RandomRange)(0, this.heightRange), Ks = 1 - Ks * Ks);
        let ls = this._radius - (0, Bs.RandomRange)(0, this._radius * this.radiusRange);
        ls *= Ks;
        const Fs = ls * Math.sin(ws),
          vs = ls * Math.cos(ws),
          Us = Ks * this._height;
        if (Ts) return Qs.x = Fs, Qs.y = Us, void(Qs.z = vs);
        Ds.m.TransformCoordinatesFromFloatsToRef(Fs, Us, vs, ss, Qs)
      }
      clone() {
        const ss = new ns(this._radius, this._angle, this.directionRandomizer);
        return as.e.DeepCopy(this, ss), ss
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
    class Ns extends ns {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Ds.m(0, 1, 0),
          Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Ds.m(0, 1, 0);
        super(ss, Qs), this.direction1 = fs, this.direction2 = Ts
      }
      startDirectionFunction(ss, Qs, fs, Ts) {
        const ws = (0, Bs.RandomRange)(this.direction1.x, this.direction2.x),
          Ks = (0, Bs.RandomRange)(this.direction1.y, this.direction2.y),
          ls = (0, Bs.RandomRange)(this.direction1.z, this.direction2.z);
        Ts ? Qs.WQs(ws, Ks, ls) : Ds.m.TransformNormalFromFloatsToRef(ws, Ks, ls, ss, Qs)
      }
      clone() {
        const ss = new Ns(this.radius, this.angle, this.direction1, this.direction2);
        return as.e.DeepCopy(this, ss), ss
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
        return ss.direction1 = this.direction1.aDs(), ss.direction2 = this.direction2.aDs(), ss
      }
      parse(ss) {
        super.parse(ss), Ds.m.FromArrayToRef(ss.direction1, 0, this.direction1), Ds.m.FromArrayToRef(ss.direction2, 0, this.direction2)
      }
    }
    class cs {
      get mesh() {
        return this._mesh
      }
      set mesh(ss) {
        this._mesh !== ss && (this._mesh = ss, ss ? (this._indices = ss.BDs(), this._positions = ss.getVerticesData(Ks.n.PositionKind), this._normals = ss.getVerticesData(Ks.n.NormalKind)) : (this._indices = null, this._positions = null, this._normals = null))
      }
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this._indices = null, this._positions = null, this._normals = null, this._storedNormal = Ds.m.Zero(), this._mesh = null, this.direction1 = new Ds.m(0, 1, 0), this.direction2 = new Ds.m(0, 1, 0), this.useMeshNormalsForDirection = !0, this.mesh = ss
      }
      startDirectionFunction(ss, Qs, fs, Ts) {
        if (this.useMeshNormalsForDirection && this._normals) return void Ds.m.TransformNormalToRef(this._storedNormal, ss, Qs);
        const ws = (0, Bs.RandomRange)(this.direction1.x, this.direction2.x),
          Ks = (0, Bs.RandomRange)(this.direction1.y, this.direction2.y),
          ls = (0, Bs.RandomRange)(this.direction1.z, this.direction2.z);
        Ts ? Qs.WQs(ws, Ks, ls) : Ds.m.TransformNormalFromFloatsToRef(ws, Ks, ls, ss, Qs)
      }
      startPositionFunction(ss, Qs, fs, Ts) {
        if (!this._indices || !this._positions) return;
        const ws = 3 * (Math.random() * (this._indices.length / 3) | 0),
          Ks = Math.random(),
          ls = Math.random() * (1 - Ks),
          Fs = 1 - Ks - ls,
          vs = this._indices[ws],
          Us = this._indices[ws + 1],
          Hs = this._indices[ws + 2],
          as = Ds.i.rO[0],
          Bs = Ds.i.rO[1],
          Os = Ds.i.rO[2],
          As = Ds.i.rO[3];
        Ds.m.FromArrayToRef(this._positions, 3 * vs, as), Ds.m.FromArrayToRef(this._positions, 3 * Us, Bs), Ds.m.FromArrayToRef(this._positions, 3 * Hs, Os), As.x = Ks * as.x + ls * Bs.x + Fs * Os.x, As.y = Ks * as.y + ls * Bs.y + Fs * Os.y, As.z = Ks * as.z + ls * Bs.z + Fs * Os.z, Ts ? Qs.WQs(As.x, As.y, As.z) : Ds.m.TransformCoordinatesFromFloatsToRef(As.x, As.y, As.z, ss, Qs), this.useMeshNormalsForDirection && this._normals && (Ds.m.FromArrayToRef(this._normals, 3 * vs, as), Ds.m.FromArrayToRef(this._normals, 3 * Us, Bs), Ds.m.FromArrayToRef(this._normals, 3 * Hs, Os), this._storedNormal.x = Ks * as.x + ls * Bs.x + Fs * Os.x, this._storedNormal.y = Ks * as.y + ls * Bs.y + Fs * Os.y, this._storedNormal.z = Ks * as.z + ls * Bs.z + Fs * Os.z)
      }
      clone() {
        const ss = new cs(this.mesh);
        return as.e.DeepCopy(this, ss), ss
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
        return ss.type = this.getClassName(), ss.direction1 = this.direction1.aDs(), ss.direction2 = this.direction2.aDs(), ss.meshId = this.mesh?.id, ss.useMeshNormalsForDirection = this.useMeshNormalsForDirection, ss
      }
      parse(ss, Qs) {
        Ds.m.FromArrayToRef(ss.direction1, 0, this.direction1), Ds.m.FromArrayToRef(ss.direction2, 0, this.direction2), ss.meshId && Qs && (this.mesh = Qs.getLastMeshById(ss.meshId)), this.useMeshNormalsForDirection = ss.useMeshNormalsForDirection
      }
    }
    class Gs {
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
        const Qs = this._attractors.indexOf(ss); - 1 !== Qs && this._attractors.splice(Qs, 1)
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
        this._useLogarithmicDepth = ss && this.Rm().tO().getCaps().fragmentDepthSupported
      }
      Rm() {
        return this._scene
      }
      _hasTargetStopDurationDependantGradient() {
        return this._startSizeGradients && this._startSizeGradients.length > 0 || this._emitRateGradients && this._emitRateGradients.length > 0 || this._lifeTimeGradients && this._lifeTimeGradients.length > 0
      }
      _setEngineBasedOnBlendMode(ss) {
        switch (ss) {
          case Gs.BLENDMODE_MULTIPLYADD:
            return;
          case Gs.BLENDMODE_ADD:
            ss = 1;
            break;
          case Gs.BLENDMODE_ONEONE:
            ss = 6;
            break;
          case Gs.BLENDMODE_STANDARD:
            ss = 2;
            break;
          case Gs.BLENDMODE_MULTIPLY:
            ss = 4;
            break;
          case Gs.BLENDMODE_SUBTRACT:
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
      addEmitRateGradient(ss, Qs, fs) {
        return this._emitRateGradients || (this._emitRateGradients = []), this._addFactorGradient(this._emitRateGradients, ss, Qs, fs), this
      }
      removeEmitRateGradient(ss) {
        return this._removeFactorGradient(this._emitRateGradients, ss), this
      }
      get direction1() {
        return this.particleEmitterType.direction1 ? this.particleEmitterType.direction1 : Ds.m.Zero()
      }
      set direction1(ss) {
        this.particleEmitterType.direction1 && (this.particleEmitterType.direction1 = ss)
      }
      get direction2() {
        return this.particleEmitterType.direction2 ? this.particleEmitterType.direction2 : Ds.m.Zero()
      }
      set direction2(ss) {
        this.particleEmitterType.direction2 && (this.particleEmitterType.direction2 = ss)
      }
      get minEmitBox() {
        return this.particleEmitterType.minEmitBox ? this.particleEmitterType.minEmitBox : Ds.m.Zero()
      }
      set minEmitBox(ss) {
        this.particleEmitterType.minEmitBox && (this.particleEmitterType.minEmitBox = ss)
      }
      get maxEmitBox() {
        return this.particleEmitterType.maxEmitBox ? this.particleEmitterType.maxEmitBox : Ds.m.Zero()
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
      _addFactorGradient(ss, Qs, fs, ws) {
        const Ds = new Ts.h(Qs, fs, ws);
        ss.push(Ds), ss.sort(((ss, Qs) => ss.gradient < Qs.gradient ? -1 : ss.gradient > Qs.gradient ? 1 : 0))
      }
      _removeFactorGradient(ss, Qs) {
        if (!ss) return;
        let fs = 0;
        for (const Ts of ss) {
          if (Ts.gradient === Qs) {
            ss.splice(fs, 1);
            break
          }
          fs++
        }
      }
      _removeGradientAndTexture(ss, Qs, fs) {
        if (!Qs) return this;
        let Ts = 0;
        for (const ws of Qs) {
          if (ws.gradient === ss) {
            Qs.splice(Ts, 1);
            break
          }
          Ts++
        }
        return fs && fs.dispose(), this
      }
      constructor(ss) {
        this.animations = [], this.renderingGroupId = 0, this.emitter = Ds.m.Zero(), this.emitRate = 10, this.manualEmitCount = -1, this.updateSpeed = .01, this._targetStopDuration = 0, this.disposeOnStop = !1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minSize = 1, this.maxSize = 1, this.minScaleX = 1, this.maxScaleX = 1, this.minScaleY = 1, this.maxScaleY = 1, this.minInitialRotation = 0, this.maxInitialRotation = 0, this.minAngularSpeed = 0, this.maxAngularSpeed = 0, this.layerMask = 268435455, this.customShader = null, this.preventAutoStart = !1, this.applyFog = !1, this._wasDispatched = !1, this._rootUrl = "", this.noiseStrength = new Ds.m(10, 10, 10), this._attractors = [], this.onAnimationEnd = null, this.blendMode = Gs.BLENDMODE_ONEONE, this.forceDepthWrite = !1, this.preWarmCycles = 0, this.preWarmStepOffset = 1, this.spriteCellChangeSpeed = 1, this.startSpriteCellID = 0, this.endSpriteCellID = 0, this.spriteCellWidth = 0, this.spriteCellHeight = 0, this.spriteCellLoop = !0, this.spriteRandomStartCell = !1, this.translationPivot = new Ds.k(0, 0), this._animationSheetEnabled = !1, this.beginAnimationOnStart = !1, this.beginAnimationFrom = 0, this.beginAnimationTo = 60, this.beginAnimationLoop = !1, this.worldOffset = new Ds.m(0, 0, 0), this._useLogarithmicDepth = !1, this.gravity = Ds.m.Zero(), this._colorGradients = null, this._sizeGradients = null, this._lifeTimeGradients = null, this._angularSpeedGradients = null, this._velocityGradients = null, this._limitVelocityGradients = null, this._dragGradients = null, this._emitRateGradients = null, this._startSizeGradients = null, this._rampGradients = null, this._colorRemapGradients = null, this._alphaRemapGradients = null, this.startDelay = 0, this.limitVelocityDamping = .4, this.color1 = new Us.e(1, 1, 1, 1), this.color2 = new Us.e(1, 1, 1, 1), this.colorDead = new Us.e(0, 0, 0, 1), this.textureMask = new Us.e(1, 1, 1, 1), this._isSubEmitter = !1, this._billboardMode = 7, this._isBillboardBased = !0, this._imageProcessingConfigurationDefines = new vs.e, this.id = ss, this.name = ss
      }
      createPointEmitter(ss, Qs) {
        const fs = function(ss, Qs) {
          const fs = new Os;
          return fs.direction1 = ss, fs.direction2 = Qs, fs
        }(ss, Qs);
        return this.particleEmitterType = fs, fs
      }
      createHemisphericEmitter() {
        const ss = function() {
          return new As(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = ss, ss
      }
      createSphereEmitter() {
        const ss = function() {
          return new Ms(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = ss, ss
      }
      createDirectedSphereEmitter() {
        const ss = function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Ds.m(0, 1, 0),
            fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Ds.m(0, 1, 0);
          return new ys(ss, Qs, fs)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Ds.m(0, 1, 0), arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Ds.m(0, 1, 0));
        return this.particleEmitterType = ss, ss
      }
      createCylinderEmitter() {
        const ss = function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
            fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
          return new es.g(ss, Qs, fs, Ts)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
        return this.particleEmitterType = ss, ss
      }
      createDirectedCylinderEmitter() {
        const ss = function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
            fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Ds.m(0, 1, 0),
            ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Ds.m(0, 1, 0);
          return new es.c(ss, Qs, fs, Ts, ws)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Ds.m(0, 1, 0), arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Ds.m(0, 1, 0));
        return this.particleEmitterType = ss, ss
      }
      createConeEmitter() {
        const ss = function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4;
          return new ns(ss, Qs)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4);
        return this.particleEmitterType = ss, ss
      }
      createDirectedConeEmitter() {
        const ss = function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4,
            fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Ds.m(0, 1, 0),
            Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Ds.m(0, 1, 0);
          return new Ns(ss, Qs, fs, Ts)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Ds.m(0, 1, 0), arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Ds.m(0, 1, 0));
        return this.particleEmitterType = ss, ss
      }
      createBoxEmitter(ss, Qs, fs, Ts) {
        const ws = new Hs.c;
        return this.particleEmitterType = ws, this.direction1 = ss, this.direction2 = Qs, this.minEmitBox = fs, this.maxEmitBox = Ts, ws
      }
      createMeshEmitter() {
        const ss = function() {
          return new cs(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null);
        return this.particleEmitterType = ss, ss
      }
    }
    Gs.BLENDMODE_ONEONE = 0, Gs.BLENDMODE_STANDARD = 1, Gs.BLENDMODE_ADD = 2, Gs.BLENDMODE_MULTIPLY = 3, Gs.BLENDMODE_MULTIPLYADD = 4, Gs.BLENDMODE_SUBTRACT = -1;
    class Cs {
      constructor() {
        this.attachedSubEmitters = null, this.currentColor1 = new Us.e(0, 0, 0, 0), this.currentColor2 = new Us.e(0, 0, 0, 0), this.currentSize1 = 0, this.currentSize2 = 0, this.currentAngularSpeed1 = 0, this.currentAngularSpeed2 = 0, this.currentVelocity1 = 0, this.currentVelocity2 = 0, this.scaledDirection = Ds.m.Zero(), this.currentLimitVelocity1 = 0, this.currentLimitVelocity2 = 0, this.currentDrag1 = 0, this.currentDrag2 = 0
      }
      reset() {
        this.currentColorGradient = null, this.currentSizeGradient = null, this.currentAngularSpeedGradient = null, this.currentVelocityGradient = null, this.currentLimitVelocityGradient = null, this.currentDragGradient = null, this.randomCellOffset = void 0, this.randomNoiseCoordinates1 = null, this.randomNoiseCoordinates2 = null
      }
    }
    class ks {
      constructor(ss) {
        this.particleSystem = ss, this.position = Ds.m.Zero(), this.direction = Ds.m.Zero(), this.color = new Us.e(0, 0, 0, 0), this.colorStep = new Us.e(0, 0, 0, 0), this.initialColor = new Us.e(0, 0, 0, 0), this.colorDead = new Us.e(0, 0, 0, 0), this.lifeTime = 1, this.age = 0, this.size = 0, this.scale = new Ds.k(1, 1), this.angle = 0, this.angularSpeed = 0, this.cellIndex = 0, this.metadata = null, this._properties = new Cs, this.id = ks._Count++, this.particleSystem.isAnimationSheetEnabled && this._updateCellInfoFromSystem()
      }
      _updateCellInfoFromSystem() {
        this.cellIndex = this.particleSystem.startSpriteCellID
      }
      updateCellIndex() {
        let ss = this.age,
          Qs = this.particleSystem.spriteCellChangeSpeed;
        this.particleSystem.spriteRandomStartCell && (void 0 === this._properties.randomCellOffset && (this._properties.randomCellOffset = Math.random() * this.lifeTime), 0 === Qs ? (Qs = 1, ss = this._properties.randomCellOffset) : ss += this._properties.randomCellOffset);
        const fs = this._properties.initialEndSpriteCellId - this._properties.initialStartSpriteCellId + 1;
        let Ts;
        Ts = this._properties.initialSpriteCellLoop ? (0, Bs.Clamp)(ss * Qs % this.lifeTime / this.lifeTime) : (0, Bs.Clamp)(ss * Qs / this.lifeTime), this.cellIndex = this._properties.initialStartSpriteCellId + Ts * fs | 0
      }
      _inheritParticleInfoToSubEmitter(ss) {
        if (ss.particleSystem.emitter.position) {
          const Qs = ss.particleSystem.emitter;
          if (Qs.position.RJ(this.position), ss.inheritDirection) {
            const ss = Ds.i.rO[0];
            this.direction.normalizeToRef(ss), Qs.setDirection(ss, 0, Math.PI / 2)
          }
        } else {
          ss.particleSystem.emitter.RJ(this.position)
        }
        this.direction.scaleToRef(ss.inheritedVelocityAmount / 2, Ds.i.rO[0]), ss.particleSystem._inheritedVelocityOffset.RJ(Ds.i.rO[0])
      }
      _inheritParticleInfoToSubEmitters() {
        if (this._properties.attachedSubEmitters && this._properties.attachedSubEmitters.length > 0)
          for (const ss of this._properties.attachedSubEmitters) this._inheritParticleInfoToSubEmitter(ss)
      }
      _reset() {
        this._properties.onReset && this._properties.onReset(), this.age = 0, this.id = ks._Count++, this._properties.reset(), this.metadata = null, this.cellIndex = this.particleSystem.startSpriteCellID
      }
      copyTo(ss) {
        ss.position.RJ(this.position), this._properties.initialDirection ? ss._properties.initialDirection ? ss._properties.initialDirection.RJ(this._properties.initialDirection) : ss._properties.initialDirection = this._properties.initialDirection.clone() : ss._properties.initialDirection = null, ss.direction.RJ(this.direction), this._properties.localPosition && (ss._properties.localPosition ? ss._properties.localPosition.RJ(this._properties.localPosition) : ss._properties.localPosition = this._properties.localPosition.clone()), ss.color.RJ(this.color), ss.colorStep.RJ(this.colorStep), ss.initialColor.RJ(this.initialColor), ss.colorDead.RJ(this.colorDead), ss.lifeTime = this.lifeTime, ss.age = this.age, ss._properties.randomCellOffset = this._properties.randomCellOffset, ss.size = this.size, ss.scale.RJ(this.scale), ss.angle = this.angle, ss.angularSpeed = this.angularSpeed, ss.particleSystem = this.particleSystem, ss.cellIndex = this.cellIndex, ss.id = this.id, ss._properties.attachedSubEmitters = this._properties.attachedSubEmitters, this._properties.currentColorGradient && (ss._properties.currentColorGradient = this._properties.currentColorGradient, ss._properties.currentColor1.RJ(this._properties.currentColor1), ss._properties.currentColor2.RJ(this._properties.currentColor2)), this._properties.currentSizeGradient && (ss._properties.currentSizeGradient = this._properties.currentSizeGradient, ss._properties.currentSize1 = this._properties.currentSize1, ss._properties.currentSize2 = this._properties.currentSize2), this._properties.currentAngularSpeedGradient && (ss._properties.currentAngularSpeedGradient = this._properties.currentAngularSpeedGradient, ss._properties.currentAngularSpeed1 = this._properties.currentAngularSpeed1, ss._properties.currentAngularSpeed2 = this._properties.currentAngularSpeed2), this._properties.currentVelocityGradient && (ss._properties.currentVelocityGradient = this._properties.currentVelocityGradient, ss._properties.currentVelocity1 = this._properties.currentVelocity1, ss._properties.currentVelocity2 = this._properties.currentVelocity2), this._properties.currentLimitVelocityGradient && (ss._properties.currentLimitVelocityGradient = this._properties.currentLimitVelocityGradient, ss._properties.currentLimitVelocity1 = this._properties.currentLimitVelocity1, ss._properties.currentLimitVelocity2 = this._properties.currentLimitVelocity2), this._properties.currentDragGradient && (ss._properties.currentDragGradient = this._properties.currentDragGradient, ss._properties.currentDrag1 = this._properties.currentDrag1, ss._properties.currentDrag2 = this._properties.currentDrag2), this.particleSystem.isAnimationSheetEnabled && (ss._properties.initialStartSpriteCellId = this._properties.initialStartSpriteCellId, ss._properties.initialEndSpriteCellId = this._properties.initialEndSpriteCellId, ss._properties.initialSpriteCellLoop = this._properties.initialSpriteCellLoop), this.particleSystem.useRampGradients && (ss.remapData && this.remapData ? ss.remapData.RJ(this.remapData) : ss.remapData = new Ds.n(0, 0, 0, 0)), this._properties.randomNoiseCoordinates1 && this._properties.randomNoiseCoordinates2 && (ss._properties.randomNoiseCoordinates1 && ss._properties.randomNoiseCoordinates2 ? (ss._properties.randomNoiseCoordinates1.RJ(this._properties.randomNoiseCoordinates1), ss._properties.randomNoiseCoordinates2.RJ(this._properties.randomNoiseCoordinates2)) : (ss._properties.randomNoiseCoordinates1 = this._properties.randomNoiseCoordinates1.clone(), ss._properties.randomNoiseCoordinates2 = this._properties.randomNoiseCoordinates2.clone())), ss.metadata = this.metadata
      }
    }
    ks._Count = 0;
    var hs = fs(43321);
    class Zs {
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
      constructor(ss, Qs, fs, Ts) {
        if (this._events = new Array, this._currentFrame = 0, this._originalValue = new Array, this._originalBlendValue = null, this._offsetsCache = {}, this._highLimitsCache = {}, this._stopped = !1, this._blendingFactor = 0, this._currentValue = null, this._currentActiveTarget = null, this._directTarget = null, this._targetPath = "", this._weight = 1, this._absoluteFrameOffset = 0, this._previousElapsedTime = 0, this._yoyoDirection = 1, this._previousAbsoluteFrame = 0, this._playbackFrom = 0, this._playbackTo = 0, this._playbackFrames = 0, this._playbackProgress = 0, this._playbackSyncRoot = null, this._playbackJumped = !1, this._playbackSyncMasterPlayed = 0, this._playbackSyncMasterFrame = 0, this._targetIsArray = !1, this._coreRuntimeAnimation = null, this._animation = Qs, this.hH = ss, this._scene = fs, this._host = Ts, this._activeTargets = [], Qs._runtimeAnimations.push(this), this._animationState = {
            key: 0,
            repeatCount: 0,
            CD: this._getCorrectLoopMode()
          }, this._animation.dataType === hs.c.ANIMATIONTYPE_MATRIX && (this._animationState.workValue = Ds.c.Zero()), this._keys = this._animation.getKeys(), this._minFrame = this._keys[0].frame, this._maxFrame = this._keys[this._keys.length - 1].frame, 0 !== this._minFrame) {
          const ss = {
            frame: 0,
            value: this._keys[0].value
          };
          this._keys.splice(0, 0, ss)
        }
        if (this.hH instanceof Array) {
          let ss = 0;
          for (const Qs of this.hH) this._preparePath(Qs, ss), this._getOriginalValues(ss), ss++;
          this._targetIsArray = !0
        } else this._preparePath(this.hH), this._getOriginalValues(), this._targetIsArray = !1, this._directTarget = this._activeTargets[0];
        const ws = Qs.getEvents();
        if (ws && ws.length > 0)
          for (const Ds of ws) this._events.push(Ds._clone());
        this._enableBlending = ss && ss.animationPropertiesOverride ? ss.animationPropertiesOverride.enableBlending : this._animation.enableBlending
      }
      _preparePath(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const fs = this._animation.targetPropertyPath;
        if (fs.length > 1) {
          let Ts = ss;
          for (let ss = 0; ss < fs.length - 1; ss++) {
            const Qs = fs[ss];
            if (Ts = Ts[Qs], void 0 === Ts) throw new Error(`Invalid property (${Qs}) in property path (${fs.join(".")})`)
          }
          this._targetPath = fs[fs.length - 1], this._activeTargets[Qs] = Ts
        } else this._targetPath = fs[0], this._activeTargets[Qs] = ss;
        if (void 0 === this._activeTargets[Qs][this._targetPath]) throw new Error(`Invalid property (${this._targetPath}) in property path (${fs.join(".")})`)
      }
      get animation() {
        return this._animation
      }
      reset() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
          if (this.hH instanceof Array) {
            let ss = 0;
            for (const Qs of this.hH) void 0 !== this._originalValue[ss] && this._setValue(Qs, this._activeTargets[ss], this._originalValue[ss], -1, ss), ss++
          } else void 0 !== this._originalValue[0] && this._setValue(this.hH, this._directTarget, this._originalValue[0], -1, 0);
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
      setValue(ss, Qs) {
        if (this._targetIsArray)
          for (let fs = 0; fs < this.hH.length; fs++) {
            const Ts = this.hH[fs];
            this._setValue(Ts, this._activeTargets[fs], ss, Qs, fs)
          } else this._setValue(this.hH, this._directTarget, ss, Qs, 0)
      }
      _getOriginalValues() {
        let ss, Qs = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        const fs = this._activeTargets[Qs];
        if (hs.c.InheritOriginalValueFromActiveAnimations) {
          const ss = this._scene._activeAnimatables;
          for (let Ts = 0; Ts < ss.length; Ts++) {
            const ws = ss[Ts]._runtimeAnimations;
            for (let ss = 0; ss < ws.length; ss++) {
              const Ts = ws[ss];
              if (Ts !== this && Ts._targetPath === this._targetPath)
                for (let ss = 0; ss < Ts._activeTargets.length; ss++)
                  if (Ts._activeTargets[ss] === fs && void 0 !== Ts._originalValue[ss]) return void(Ts._originalValue[ss] && Ts._originalValue[ss].clone ? this._originalValue[Qs] = Ts._originalValue[ss].clone() : this._originalValue[Qs] = Ts._originalValue[ss])
            }
          }
        }
        ss = fs.getLocalMatrix && "_matrix" === this._targetPath ? fs.getLocalMatrix() : fs[this._targetPath], ss && ss.clone ? this._originalValue[Qs] = ss.clone() : this._originalValue[Qs] = ss
      }
      _registerTargetForLateAnimationBinding(ss, Qs) {
        const fs = ss.target;
        this._scene._registeredForLateAnimationBindings.pushNoDuplicate(fs), fs._lateAnimationHolders || (fs._lateAnimationHolders = {}), fs._lateAnimationHolders[ss.targetPath] || (fs._lateAnimationHolders[ss.targetPath] = {
          totalWeight: 0,
          totalAdditiveWeight: 0,
          animations: [],
          additiveAnimations: [],
          originalValue: Qs
        }), ss.isAdditive ? (fs._lateAnimationHolders[ss.targetPath].additiveAnimations.push(ss), fs._lateAnimationHolders[ss.targetPath].totalAdditiveWeight += ss.weight) : (fs._lateAnimationHolders[ss.targetPath].animations.push(ss), fs._lateAnimationHolders[ss.targetPath].totalWeight += ss.weight)
      }
      _setValue(ss, Qs, fs, Ts, ws) {
        const Ks = this._scene._animationWrites,
          ls = this._scene._animationWriteCount++;
        let Fs = Ks[ls];
        if (Fs || (Fs = Ks[ls] = {
            runtimeAnimation: this,
            target: ss,
            weight: Ts,
            additive: !1,
            blendingFactor: 1,
            UM: !1
          }), Fs.runtimeAnimation = this, Fs.target = ss, Fs.weight = Ts, Fs.additive = this.isAdditive, Fs.UM = !1, this._currentActiveTarget = Qs, this._weight = Ts, this._enableBlending && this._blendingFactor <= 1) {
          if (!this._originalBlendValue) {
            const ss = Qs[this._targetPath];
            ss.clone ? this._originalBlendValue = ss.clone() : this._originalBlendValue = ss
          }
          this._originalBlendValue.m ? hs.c.AllowMatrixDecomposeForInterpolation ? this._currentValue ? Ds.c.DecomposeLerpToRef(this._originalBlendValue, fs, this._blendingFactor, this._currentValue) : this._currentValue = Ds.c.DecomposeLerp(this._originalBlendValue, fs, this._blendingFactor) : this._currentValue ? Ds.c.LerpToRef(this._originalBlendValue, fs, this._blendingFactor, this._currentValue) : this._currentValue = Ds.c.Lerp(this._originalBlendValue, fs, this._blendingFactor) : this._currentValue = hs.c._UniversalLerp(this._originalBlendValue, fs, this._blendingFactor);
          const Ts = ss && ss.animationPropertiesOverride ? ss.animationPropertiesOverride.blendingSpeed : this._animation.blendingSpeed;
          Fs.blendingFactor = this._blendingFactor, this._blendingFactor += Ts
        } else Fs.blendingFactor = 1, this._currentValue ? this._currentValue.RJ ? this._currentValue.RJ(fs) : this._currentValue = fs : this._currentValue = fs?.clone ? fs.clone() : fs; - 1 !== Ts ? this._registerTargetForLateAnimationBinding(this, this._originalValue[ws]) : this._animationState.CD === hs.c.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT ? this._currentValue.addToRef ? this._currentValue.addToRef(this._originalValue[ws], Qs[this._targetPath]) : Qs[this._targetPath] = this._originalValue[ws] + this._currentValue : Qs[this._targetPath] = this._currentValue, ss.VTs && ss.VTs(this._animation.targetProperty)
      }
      _getCorrectLoopMode() {
        if (this.hH && this.hH.animationPropertiesOverride) {
          return "MorphTarget" === this.hH.getClassName?.() && null == this.hH._animationPropertiesOverride ? this._animation.CD : this.hH.animationPropertiesOverride.CD
        }
        return this._animation.CD
      }
      goToFrame(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        const fs = this._animation.getKeys();
        ss < fs[0].frame ? ss = fs[0].frame : ss > fs[fs.length - 1].frame && (ss = fs[fs.length - 1].frame);
        const Ts = this._events;
        if (Ts.length)
          for (let Ds = 0; Ds < Ts.length; Ds++) Ts[Ds].onlyOnce || (Ts[Ds].isDone = Ts[Ds].frame < ss);
        this._currentFrame = ss;
        const ws = this._animation._interpolate(ss, this._animationState);
        this.setValue(ws, Qs)
      }
      _prepareForSpeedRatioChange(ss) {
        const Qs = this._previousElapsedTime * (this._animation.framePerSecond * ss) / 1e3;
        this._absoluteFrameOffset = this._previousAbsoluteFrame - Qs
      }
      animate(ss, Qs, fs, Ts, ws) {
        let Ds = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : -1;
        const Ks = this._animation,
          ls = Ks.targetPropertyPath;
        if (!ls || ls.length < 1) return this._stopped = !0, !1;
        let Fs, vs = !0;
        const Us = this._events;
        let Hs;
        if (this._coreRuntimeAnimation) Hs = fs - Qs, Fs = this._coreRuntimeAnimation.currentFrame, this._currentFrame = Fs, this._animationState.repeatCount = this._coreRuntimeAnimation._animationState.repeatCount, this._animationState.highLimitValue = this._coreRuntimeAnimation._animationState.highLimitValue, this._animationState.offsetValue = this._coreRuntimeAnimation._animationState.offsetValue, this._playbackFrom = this._coreRuntimeAnimation._playbackFrom, this._playbackTo = this._coreRuntimeAnimation._playbackTo, this._playbackFrames = this._coreRuntimeAnimation._playbackFrames, this._playbackProgress = this._coreRuntimeAnimation._playbackProgress, this._playbackJumped = this._coreRuntimeAnimation._playbackJumped, this._playbackSyncRoot = this._coreRuntimeAnimation._playbackSyncRoot;
        else {
          let Ds;
          (Qs < this._minFrame || Qs > this._maxFrame) && (Qs = this._minFrame), (fs < this._minFrame || fs > this._maxFrame) && (fs = this._maxFrame), Hs = fs - Qs;
          let ls = ss * (Ks.framePerSecond * ws) / 1e3 + this._absoluteFrameOffset,
            as = 0,
            Bs = !1;
          const Os = Ts && this._animationState.CD === hs.c.ANIMATIONLOOPMODE_YOYO;
          if (Os) {
            const ss = (ls - Qs) / Hs,
              fs = Math.sin(ss * Math.PI);
            ls = Math.abs(fs) * Hs + Qs;
            const Ts = fs >= 0 ? 1 : -1;
            this._yoyoDirection !== Ts && (Bs = !0), this._yoyoDirection = Ts
          }
          if (this._previousElapsedTime = ss, this._previousAbsoluteFrame = ls, !Ts && fs >= Qs && (ls >= Hs && ws > 0 || ls <= 0 && ws < 0)) vs = !1, as = Ks.evaluate(fs);
          else if (!Ts && Qs >= fs && (ls <= Hs && ws < 0 || ls >= 0 && ws > 0)) vs = !1, as = Ks.evaluate(Qs);
          else if (this._animationState.CD !== hs.c.ANIMATIONLOOPMODE_CYCLE) {
            const ss = fs.toString() + Qs.toString();
            if (!this._offsetsCache[ss]) {
              this._animationState.repeatCount = 0, this._animationState.CD = hs.c.ANIMATIONLOOPMODE_CYCLE;
              const Ts = Ks._interpolate(Qs, this._animationState),
                ws = Ks._interpolate(fs, this._animationState);
              switch (this._animationState.CD = this._getCorrectLoopMode(), Ks.dataType) {
                case hs.c.ANIMATIONTYPE_FLOAT:
                  this._offsetsCache[ss] = ws - Ts;
                  break;
                case hs.c.ANIMATIONTYPE_QUATERNION:
                case hs.c.ANIMATIONTYPE_VECTOR3:
                case hs.c.ANIMATIONTYPE_VECTOR2:
                case hs.c.ANIMATIONTYPE_SIZE:
                case hs.c.ANIMATIONTYPE_COLOR3:
                case hs.c.ANIMATIONTYPE_COLOR4:
                  this._offsetsCache[ss] = ws.subtract(Ts)
              }
              this._highLimitsCache[ss] = ws
            }
            as = this._highLimitsCache[ss], Ds = this._offsetsCache[ss]
          }
          if (void 0 === Ds) switch (Ks.dataType) {
            case hs.c.ANIMATIONTYPE_FLOAT:
              Ds = 0;
              break;
            case hs.c.ANIMATIONTYPE_QUATERNION:
              Ds = hs.q;
              break;
            case hs.c.ANIMATIONTYPE_VECTOR3:
              Ds = hs.w;
              break;
            case hs.c.ANIMATIONTYPE_VECTOR2:
              Ds = hs.v;
              break;
            case hs.c.ANIMATIONTYPE_SIZE:
              Ds = hs.u;
              break;
            case hs.c.ANIMATIONTYPE_COLOR3:
              Ds = hs.j;
              break;
            case hs.c.ANIMATIONTYPE_COLOR4:
              Ds = hs.m
          }
          const As = this._host ? this._host.syncRoot : null;
          let Ms, ys = this._playbackFrames,
            es = !1;
          if (As) {
            const ss = As.toFrame - As.fromFrame,
              fs = As.masterFrame,
              Ts = (fs - As.fromFrame) / ss;
            Fs = Qs + Hs * Ts;
            const ws = As.getAnimations()[0];
            if (ws && 0 !== ss) {
              const ss = Hs * Ts,
                Qs = ws._playbackTo - ws._playbackFrom;
              if (0 !== Qs && ws._playbackFrom <= As.fromFrame && ws._playbackTo >= As.toFrame) {
                ys = Hs * Math.round((ws._playbackFrames - (ws._currentFrame - ws._playbackFrom)) / Qs) + ss
              } else es = (fs - this._playbackSyncMasterFrame) * (ws._playbackFrames - this._playbackSyncMasterPlayed) < 0, ys = ss;
              es = es || ws._playbackJumped, this._playbackSyncMasterPlayed = ws._playbackFrames, this._playbackSyncMasterFrame = fs
            }
          } else Fs = ls > 0 && Qs > fs || ls < 0 && Qs < fs ? vs && 0 !== Hs ? fs + ls % Hs : Qs : vs && 0 !== Hs ? Qs + ls % Hs : fs;
          if (!Os && (ws > 0 && this.currentFrame > Fs || ws < 0 && this.currentFrame < Fs) || Os && Bs) {
            this._onLoop();
            for (let ss = 0; ss < Us.length; ss++) Us[ss].onlyOnce || (Us[ss].isDone = !1);
            this._animationState.key = ws > 0 ? 0 : Ks.getKeys().length - 1
          }
          if (this._currentFrame = Fs, this._animationState.repeatCount = 0 === Hs ? 0 : ls / Hs | 0, this._animationState.highLimitValue = as, this._animationState.offsetValue = Ds, this._playbackFrom = Qs, this._playbackTo = fs, this._playbackJumped = es, this._playbackSyncRoot = As, As) Ms = ys;
          else if (vs) Ms = Os ? Fs === Qs && ls === fs ? Hs : Fs - Qs : ls;
          else {
            const ss = 0 !== Hs ? Math.floor(this._playbackFrames / Hs) : 0;
            Ms = (Fs === fs ? ss + 1 : ss) * Hs
          }
          this._playbackFrames = Ms, this._playbackProgress = this._animationState.CD === hs.c.ANIMATIONLOOPMODE_CONSTANT && this._animationState.repeatCount > 0 ? Hs : Ms
        }
        const as = Ks._interpolate(Fs, this._animationState);
        if (this.setValue(as, Ds), Us.length)
          for (let Bs = 0; Bs < Us.length; Bs++)
            if (Hs >= 0 && Fs >= Us[Bs].frame && Us[Bs].frame >= Qs || Hs < 0 && Fs <= Us[Bs].frame && Us[Bs].frame <= Qs) {
              const ss = Us[Bs];
              ss.isDone || (ss.onlyOnce && (Us.splice(Bs, 1), Bs--), ss.isDone = !0, ss.action(Fs))
            } return vs || (this._stopped = !0), vs
      }
    }
    var Ls = fs(42301);
    class ds {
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
        for (let Qs = 0; Qs < this._runtimeAnimations.length; Qs++) {
          this._runtimeAnimations[Qs]._prepareForSpeedRatioChange(ss)
        }
        this._speedRatio = ss, null !== this._goToFrame && this.goToFrame(this._goToFrame)
      }
      get elapsedTime() {
        return null === this._localDelayOffset ? 0 : this._scene._animationTime - this._localDelayOffset
      }
      constructor(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 100,
          Ds = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Ks = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          ls = arguments.length > 6 ? arguments[6] : void 0,
          Fs = arguments.length > 7 ? arguments[7] : void 0,
          vs = arguments.length > 8 ? arguments[8] : void 0,
          Us = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          Hs = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0;
        this.target = Qs, this.fromFrame = fs, this.toFrame = Ts, this.loopAnimation = Ds, this.onAnimationEnd = ls, this.onAnimationLoop = vs, this.isAdditive = Us, this.playOrder = Hs, this._localDelayOffset = null, this._pausedDelay = null, this._manualJumpDelay = null, this._runtimeAnimations = new Array, this.CH = !1, this._speedRatio = 1, this._weight = -1, this._previousWeight = -1, this._syncRoot = null, this._frameToSyncFromJump = null, this._goToFrame = null, this.disposeOnEnd = !0, this.animationStarted = !1, this.onAnimationEndObservable = new ws.e, this.onAnimationLoopObservable = new ws.e, this._scene = ss, Fs && this.appendAnimations(Qs, Fs), this._speedRatio = Ks, ss._activeAnimatables.push(this)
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
      appendAnimations(ss, Qs) {
        for (let fs = 0; fs < Qs.length; fs++) {
          const Ts = Qs[fs],
            ws = new Zs(ss, Ts, this._scene, this);
          ws._onLoop = () => {
            this.onAnimationLoopObservable.notifyObservers(this), this.onAnimationLoop && this.onAnimationLoop()
          }, this._runtimeAnimations.push(ws)
        }
      }
      getAnimationByTargetProperty(ss) {
        const Qs = this._runtimeAnimations;
        for (let fs = 0; fs < Qs.length; fs++)
          if (Qs[fs].animation.targetProperty === ss) return Qs[fs].animation;
        return null
      }
      getRuntimeAnimationByTargetProperty(ss) {
        const Qs = this._runtimeAnimations;
        for (let fs = 0; fs < Qs.length; fs++)
          if (Qs[fs].animation.targetProperty === ss) return Qs[fs];
        return null
      }
      reset() {
        const ss = this._runtimeAnimations;
        for (let Qs = 0; Qs < ss.length; Qs++) ss[Qs].reset(!0);
        this._localDelayOffset = null, this._pausedDelay = null
      }
      enableBlending(ss) {
        const Qs = this._runtimeAnimations;
        for (let fs = 0; fs < Qs.length; fs++) Qs[fs].animation.enableBlending = !0, Qs[fs].animation.blendingSpeed = ss
      }
      disableBlending() {
        const ss = this._runtimeAnimations;
        for (let Qs = 0; Qs < ss.length; Qs++) ss[Qs].animation.enableBlending = !1
      }
      goToFrame(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const fs = this._runtimeAnimations;
        if (fs[0]) {
          const Qs = fs[0].animation.framePerSecond;
          this._frameToSyncFromJump = this._frameToSyncFromJump ?? fs[0].currentFrame;
          const Ts = 0 === this.speedRatio ? 0 : (ss - this._frameToSyncFromJump) / Qs * 1e3 / this.speedRatio;
          this._manualJumpDelay = -Ts
        }
        for (let Ts = 0; Ts < fs.length; Ts++) fs[Ts].goToFrame(ss, Qs ? this._weight : -1);
        this._goToFrame = ss
      }
      get paused() {
        return this.CH
      }
      pause() {
        this.CH || (this.CH = !0)
      }
      restart() {
        this.CH = !1
      }
      _raiseOnAnimationEnd() {
        this.onAnimationEnd && this.onAnimationEnd(), this.onAnimationEndObservable.notifyObservers(this)
      }
      stop(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Ts = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (ss || Qs) {
          const ws = this._scene._activeAnimatables.indexOf(this);
          if (ws > -1) {
            const Ds = this._runtimeAnimations;
            for (let fs = Ds.length - 1; fs >= 0; fs--) {
              const Ts = Ds[fs];
              ss && Ts.animation.name != ss || (Qs && !Qs(Ts.target) || (Ts.dispose(), Ds.splice(fs, 1)))
            }
            0 == Ds.length && (fs || this._scene._activeAnimatables.splice(ws, 1), Ts || this._raiseOnAnimationEnd())
          }
        } else {
          const ss = this._scene._activeAnimatables.indexOf(this);
          if (ss > -1) {
            fs || this._scene._activeAnimatables.splice(ss, 1);
            const Qs = this._runtimeAnimations;
            for (let ss = 0; ss < Qs.length; ss++) Qs[ss].dispose();
            this._runtimeAnimations.length = 0, Ts || this._raiseOnAnimationEnd()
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
        if (this.CH) return this.animationStarted = !1, null === this._pausedDelay && (this._pausedDelay = ss), !0;
        if (null === this._localDelayOffset ? (this._localDelayOffset = ss, this._pausedDelay = null) : null !== this._pausedDelay && (this._localDelayOffset += ss - this._pausedDelay, this._pausedDelay = null), null !== this._manualJumpDelay && (this._localDelayOffset += this.speedRatio < 0 ? -this._manualJumpDelay : this._manualJumpDelay, this._manualJumpDelay = null, this._frameToSyncFromJump = null), this._goToFrame = null, !ds.ProcessPausedAnimatables && 0 === this._weight && 0 === this._previousWeight) return !0;
        this._previousWeight = this._weight;
        let Qs = !1;
        const fs = this._runtimeAnimations;
        let Ts;
        for (Ts = 0; Ts < fs.length; Ts++) {
          const ws = fs[Ts].animate(ss - this._localDelayOffset, this.fromFrame, this.toFrame, this.loopAnimation, this._speedRatio, this._weight);
          Qs = Qs || ws
        }
        if (this.animationStarted = Qs, !Qs) {
          if (this.disposeOnEnd)
            for (Ts = this._scene._activeAnimatables.indexOf(this), this._scene._activeAnimatables.splice(Ts, 1), Ts = 0; Ts < fs.length; Ts++) fs[Ts].dispose();
          this._raiseOnAnimationEnd(), this.disposeOnEnd && (this.onAnimationEnd = null, this.onAnimationLoop = null, this.onAnimationLoopObservable.clear(), this.onAnimationEndObservable.clear())
        }
        return Qs
      }
    }

    function ts(ss) {
      if (0 === ss.totalWeight && 0 === ss.totalAdditiveWeight) return ss.originalValue;
      let Qs = 1;
      const fs = Ds.i.rO[0],
        Ts = Ds.i.rO[1],
        ws = Ds.i.Quaternion[0];
      let Ks = 0;
      const ls = ss.animations[0],
        Fs = ss.originalValue;
      let vs, Us = !1;
      if (ss.totalWeight < 1) vs = 1 - ss.totalWeight, Fs.decompose(Ts, ws, fs);
      else {
        if (Ks = 1, Qs = ss.totalWeight, vs = ls.weight / Qs, 1 == vs) {
          if (!ss.totalAdditiveWeight) return ls.currentValue;
          Us = !0
        }
        ls.currentValue.decompose(Ts, ws, fs)
      }
      if (!Us) {
        Ts.scaleInPlace(vs), fs.scaleInPlace(vs), ws.scaleInPlace(vs);
        for (let ls = Ks; ls < ss.animations.length; ls++) {
          const Ks = ss.animations[ls];
          if (0 === Ks.weight) continue;
          vs = Ks.weight / Qs;
          const Fs = Ds.i.rO[2],
            Us = Ds.i.rO[3],
            Hs = Ds.i.Quaternion[1];
          Ks.currentValue.decompose(Us, Hs, Fs), Us.scaleAndAddToRef(vs, Ts), Hs.scaleAndAddToRef(Ds.d.Dot(ws, Hs) > 0 ? vs : -vs, ws), Fs.scaleAndAddToRef(vs, fs)
        }
        ws.normalize()
      }
      for (let as = 0; as < ss.additiveAnimations.length; as++) {
        const Qs = ss.additiveAnimations[as];
        if (0 === Qs.weight) continue;
        const Ks = Ds.i.rO[2],
          ls = Ds.i.rO[3],
          Fs = Ds.i.Quaternion[1];
        Qs.currentValue.decompose(ls, Fs, Ks), ls.multiplyToRef(Ts, ls), Ds.m.LerpToRef(Ts, ls, Qs.weight, Ts), ws.multiplyToRef(Fs, Fs), Ds.d.SlerpToRef(ws, Fs, Qs.weight, ws), Ks.scaleAndAddToRef(Qs.weight, fs)
      }
      const Hs = ls ? ls._animationState.workValue : Ds.i.Matrix[0].clone();
      return Ds.c.ComposeToRef(Ts, ws, fs, Hs), Hs
    }

    function rs(ss, Qs) {
      if (0 === ss.totalWeight && 0 === ss.totalAdditiveWeight) return Qs;
      const fs = ss.animations[0],
        Ts = ss.originalValue;
      let ws = Qs;
      if (0 === ss.totalWeight && ss.totalAdditiveWeight > 0) ws.RJ(Ts);
      else if (1 === ss.animations.length) {
        if (Ds.d.SlerpToRef(Ts, fs.currentValue, Math.min(1, ss.totalWeight), ws), 0 === ss.totalAdditiveWeight) return ws
      } else if (ss.animations.length > 1) {
        let fs, Ks, ls = 1;
        if (ss.totalWeight < 1) {
          const Qs = 1 - ss.totalWeight;
          fs = [], Ks = [], fs.push(Ts), Ks.push(Qs)
        } else {
          if (2 === ss.animations.length && (Ds.d.SlerpToRef(ss.animations[0].currentValue, ss.animations[1].currentValue, ss.animations[1].weight / ss.totalWeight, Qs), 0 === ss.totalAdditiveWeight)) return Qs;
          fs = [], Ks = [], ls = ss.totalWeight
        }
        for (let Qs = 0; Qs < ss.animations.length; Qs++) {
          const Ts = ss.animations[Qs];
          fs.push(Ts.currentValue), Ks.push(Ts.weight / ls)
        }
        let Fs = 0;
        for (let ss = 0; ss < fs.length;) ss ? (Fs += Ks[ss], Ds.d.SlerpToRef(ws, fs[ss], Ks[ss] / Fs, ws), ss++) : (Ds.d.SlerpToRef(fs[ss], fs[ss + 1], Ks[ss + 1] / (Ks[ss] + Ks[ss + 1]), Qs), ws = Qs, Fs = Ks[ss] + Ks[ss + 1], ss += 2)
      }
      for (let Ks = 0; Ks < ss.additiveAnimations.length; Ks++) {
        const Qs = ss.additiveAnimations[Ks];
        0 !== Qs.weight && (ws.multiplyToRef(Qs.currentValue, Ds.i.Quaternion[0]), Ds.d.SlerpToRef(ws, Ds.i.Quaternion[0], Qs.weight, ws))
      }
      return ws
    }

    function us(ss, Qs) {
      Qs && (Qs.prototype.copyAnimationRange = function(ss, Qs, fs) {
        let Ts = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        0 === this.animations.length && (this.animations.push(new hs.c(this.name, "_matrix", ss.animations[0].framePerSecond, hs.c.ANIMATIONTYPE_MATRIX, 0)), this.animations[0].setKeys([]));
        const Ds = ss.animations[0].getRange(Qs);
        if (!Ds) return !1;
        const Ks = Ds.from,
          ls = Ds.to,
          Fs = ss.animations[0].getKeys(),
          vs = ss.length,
          Us = ss.getParent(),
          Hs = this.getParent(),
          as = Ts && Us && vs && this.length && vs !== this.length,
          Bs = as && Hs && Us ? Hs.length / Us.length : 1,
          Os = Ts && !Hs && ws && (1 !== ws.x || 1 !== ws.y || 1 !== ws.z),
          As = this.animations[0].getKeys();
        let Ms, ys, es;
        for (let ns = 0, Ns = Fs.length; ns < Ns; ns++) Ms = Fs[ns], Ms.frame >= Ks && Ms.frame <= ls && (Ts ? (es = Ms.value.clone(), as ? (ys = es.getTranslation(), es.setTranslation(ys.scaleInPlace(Bs))) : Os && ws ? (ys = es.getTranslation(), es.setTranslation(ys.multiplyInPlace(ws))) : es = Ms.value) : es = Ms.value, As.push({
          frame: Ms.frame + fs,
          value: es
        }));
        return this.animations[0].createRange(Qs, Ks + fs, ls + fs), !0
      }), ss && (ss.prototype._animate = function(ss) {
        const Qs = this._animationWrites,
          fs = this._animationWriteCount;
        let Ts = 0;
        for (let Ds = this._animationStepWriteCount; Ds < fs; Ds++) {
          const ss = Qs[Ds];
          ss.UM && -1 === ss.weight || (ss.UM = !0, Qs[Ds] = Qs[Ts], Qs[Ts] = ss, Ts++)
        }
        for (let Ds = Ts; Ds < fs; Ds++) {
          const ss = Qs[Ds];
          ss.runtimeAnimation = null, ss.target = null
        }
        if (this._animationWriteCount = Ts, this._animationStepWriteCount = 0, this._animationStepEvaluated = !1, !this.animationsEnabled) return;
        const ws = Ls.d.Now;
        if (!this._animationTimeLast) {
          if (this._pendingData.length > 0) return;
          this._animationTimeLast = ws
        }
        this.deltaTime = void 0 !== ss ? ss : this.useConstantAnimationDeltaTime ? 16 : (ws - this._animationTimeLast) * this.animationTimeScale, this._animationTimeLast = ws;
        const Ks = this._activeAnimatables;
        if (0 === Ks.length) return;
        this._animationTime += this.deltaTime;
        const ls = this._animationTime;
        this._animationStepEvaluated = !0;
        for (let Ds = 0; Ds < Ks.length; Ds++) {
          const ss = Ks[Ds];
          !ss._animate(ls) && ss.disposeOnEnd && Ds--
        }! function(ss) {
          if (ss._registeredForLateAnimationBindings.length) {
            for (let Qs = 0; Qs < ss._registeredForLateAnimationBindings.length; Qs++) {
              const fs = ss._registeredForLateAnimationBindings.data[Qs];
              for (const ss in fs._lateAnimationHolders) {
                const Qs = fs._lateAnimationHolders[ss],
                  Ts = Qs.animations[0],
                  ws = Qs.originalValue;
                if (void 0 === ws || null === ws) continue;
                const Ks = hs.c.AllowMatrixDecomposeForInterpolation && ws.m;
                let ls = fs[ss];
                if (Ks) ls = ts(Qs);
                else if (void 0 !== ws.w) ls = rs(Qs, ls || Ds.d.Identity());
                else {
                  let ss = 0,
                    fs = 1;
                  const Ds = Ts && Ts._animationState.CD === hs.c.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT;
                  if (Qs.totalWeight < 1) ls = Ds ? ws.clone ? ws.clone() : ws : Ts && ws.scale ? ws.scale(1 - Qs.totalWeight) : Ts ? ws * (1 - Qs.totalWeight) : ws.clone ? ws.clone() : ws;
                  else if (Ts) {
                    fs = Qs.totalWeight;
                    const Ks = Ts.weight / fs;
                    ls = 1 !== Ks ? Ts.currentValue.scale ? Ts.currentValue.scale(Ks) : Ts.currentValue * Ks : (Qs.animations.length > 1 || Qs.additiveAnimations.length > 0) && Ts.currentValue.clone ? Ts.currentValue.clone() : Ts.currentValue, Ds && (ls.addToRef ? ls.addToRef(ws, ls) : ls += ws), ss = 1
                  }
                  for (let Ts = ss; Ts < Qs.animations.length; Ts++) {
                    const ss = Qs.animations[Ts],
                      ws = ss.weight / fs;
                    ws && (ss.currentValue.scaleAndAddToRef ? ss.currentValue.scaleAndAddToRef(ws, ls) : ls += ss.currentValue * ws)
                  }
                  for (let Ts = 0; Ts < Qs.additiveAnimations.length; Ts++) {
                    const ss = Qs.additiveAnimations[Ts],
                      fs = ss.weight;
                    fs && (ss.currentValue.scaleAndAddToRef ? ss.currentValue.scaleAndAddToRef(fs, ls) : ls += ss.currentValue * fs)
                  }
                }
                fs[ss] = ls
              }
              fs._lateAnimationHolders = {}
            }
            ss._registeredForLateAnimationBindings.reset()
          }
        }(this), this._animationStepWriteCount = this._animationWriteCount
      }, ss.prototype.sortActiveAnimatables = function() {
        this._activeAnimatables.sort(((ss, Qs) => ss.playOrder - Qs.playOrder))
      }, ss.prototype.beginWeightedAnimation = function(ss, Qs, fs) {
        let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          ws = arguments.length > 4 ? arguments[4] : void 0,
          Ds = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          Ks = arguments.length > 6 ? arguments[6] : void 0,
          ls = arguments.length > 7 ? arguments[7] : void 0,
          Fs = arguments.length > 8 ? arguments[8] : void 0,
          vs = arguments.length > 9 ? arguments[9] : void 0,
          Us = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const Hs = this.beginAnimation(ss, Qs, fs, ws, Ds, Ks, ls, !1, Fs, vs, Us);
        return Hs.weight = Ts, Hs
      }, ss.prototype.beginAnimation = function(ss, Qs, fs, Ts) {
        let ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
          Ds = arguments.length > 5 ? arguments[5] : void 0,
          Ks = arguments.length > 6 ? arguments[6] : void 0,
          ls = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          Fs = arguments.length > 8 ? arguments[8] : void 0,
          vs = arguments.length > 9 ? arguments[9] : void 0,
          Us = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        if (ws < 0) {
          const ss = Qs;
          Qs = fs, fs = ss, ws = -ws
        }
        Qs > fs && (ws = -ws), ls && this.stopAnimation(ss, void 0, Fs), Ks || (Ks = new ds(this, ss, Qs, fs, Ts, ws, Ds, void 0, vs, Us));
        const Hs = !Fs || Fs(ss);
        if (ss.animations && Hs && Ks.appendAnimations(ss, ss.animations), ss.getAnimatables) {
          const Us = ss.getAnimatables();
          for (let ss = 0; ss < Us.length; ss++) this.beginAnimation(Us[ss], Qs, fs, Ts, ws, Ds, Ks, ls, Fs, vs)
        }
        return Ks.reset(), Ks
      }, ss.prototype.beginHierarchyAnimation = function(ss, Qs, fs, Ts, ws) {
        let Ds = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          Ks = arguments.length > 6 ? arguments[6] : void 0,
          ls = arguments.length > 7 ? arguments[7] : void 0,
          Fs = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          vs = arguments.length > 9 ? arguments[9] : void 0,
          Us = arguments.length > 11 && void 0 !== arguments[11] && arguments[11];
        const Hs = ss.getDescendants(Qs),
          as = [];
        as.push(this.beginAnimation(ss, fs, Ts, ws, Ds, Ks, ls, Fs, vs, void 0, Us));
        for (const Bs of Hs) as.push(this.beginAnimation(Bs, fs, Ts, ws, Ds, Ks, ls, Fs, vs, void 0, Us));
        return as
      }, ss.prototype.beginDirectAnimation = function(ss, Qs, fs, Ts, ws) {
        let Ds = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1;
        if (Ds < 0) {
          const ss = fs;
          fs = Ts, Ts = ss, Ds = -Ds
        }
        fs > Ts && (Ds = -Ds);
        return new ds(this, ss, fs, Ts, ws, Ds, arguments.length > 6 ? arguments[6] : void 0, Qs, arguments.length > 7 ? arguments[7] : void 0, arguments.length > 8 && void 0 !== arguments[8] && arguments[8])
      }, ss.prototype.beginDirectHierarchyAnimation = function(ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs) {
        let vs = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
        const Us = ss.getDescendants(Qs),
          Hs = [];
        Hs.push(this.beginDirectAnimation(ss, fs, Ts, ws, Ds, Ks, ls, Fs, vs));
        for (const as of Us) Hs.push(this.beginDirectAnimation(as, fs, Ts, ws, Ds, Ks, ls, Fs, vs));
        return Hs
      }, ss.prototype.getAnimatableByTarget = function(ss) {
        for (let Qs = 0; Qs < this._activeAnimatables.length; Qs++)
          if (this._activeAnimatables[Qs].target === ss) return this._activeAnimatables[Qs];
        return null
      }, ss.prototype.getAllAnimatablesByTarget = function(ss) {
        const Qs = [];
        for (let fs = 0; fs < this._activeAnimatables.length; fs++) this._activeAnimatables[fs].target === ss && Qs.push(this._activeAnimatables[fs]);
        return Qs
      }, ss.prototype.stopAnimation = function(ss, Qs, fs) {
        const Ts = this.getAllAnimatablesByTarget(ss);
        for (const ws of Ts) ws.stop(Qs, fs)
      }, ss.prototype.stopAllAnimations = function() {
        if (this._activeAnimatables) {
          for (let ss = 0; ss < this._activeAnimatables.length; ss++) this._activeAnimatables[ss].stop(void 0, void 0, !0);
          this._activeAnimatables.length = 0
        }
        for (const ss of this.animationGroups) ss.stop()
      })
    }
    ds.ProcessPausedAnimatables = !1;
    var Is, ps = fs(39060),
      xs = fs(42601),
      qs = fs(42282);
    class ms extends xs.b {
      get _matrix() {
        return this._compose(), this._localMatrix
      }
      set _matrix(ss) {
        (ss.updateFlag !== this._localMatrix.updateFlag || this._needToCompose) && (this._needToCompose = !1, this._localMatrix.RJ(ss), this._markAsDirtyAndDecompose())
      }
      constructor(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          Ks = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          ls = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        super(ss, Qs.Rm(), !1), this.name = ss, this.children = [], this.animations = [], this._index = null, this._scalingDeterminant = 1, this._needToDecompose = !0, this._needToCompose = !1, this._linkedTransformNode = null, this._waitingTransformNodeId = null, this._waitingTransformNodeUniqueId = null, this._skeleton = Qs, this._localMatrix = Ts?.clone() ?? Ds.c.Identity(), this._restMatrix = ws ?? this._localMatrix.clone(), this._bindMatrix = Ks ?? this._localMatrix.clone(), this._index = ls, this._absoluteMatrix = new Ds.c, this._absoluteBindMatrix = new Ds.c, this._absoluteInverseBindMatrix = new Ds.c, this._finalMatrix = new Ds.c, Qs.bones.push(this), this.setParent(fs, !1), this._updateAbsoluteBindMatrices()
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
        let Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (this.parent !== ss) {
          if (this.parent) {
            const ss = this.parent.children.indexOf(this); - 1 !== ss && this.parent.children.splice(ss, 1)
          }
          this._parentNode = ss, this.parent && this.parent.children.push(this), Qs && this._updateAbsoluteBindMatrices(), this.VTs()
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
        this._restMatrix.RJ(ss)
      }
      setRestPose(ss) {
        this.setRestMatrix(ss)
      }
      getBindPose() {
        return this.getBindMatrix()
      }
      setBindMatrix(ss) {
        this.JQs(ss)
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
          const ss = Ds.i.rO[0],
            Qs = Ds.i.Quaternion[0],
            fs = Ds.i.rO[1];
          this.getRestMatrix().decompose(ss, Qs, fs), this._linkedTransformNode.position.RJ(fs), this._linkedTransformNode.rotationQuaternion = this._linkedTransformNode.rotationQuaternion ?? Ds.d.Identity(), this._linkedTransformNode.rotationQuaternion.RJ(Qs), this._linkedTransformNode.cH.RJ(ss)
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
        return this._decompose(), this.sTs
      }
      set position(ss) {
        this._decompose(), this.sTs.RJ(ss), this._markAsDirtyAndCompose()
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
      get cH() {
        return this.getScale()
      }
      set cH(ss) {
        this.setScale(ss)
      }
      get animationPropertiesOverride() {
        return this._skeleton.animationPropertiesOverride
      }
      _decompose() {
        this._needToDecompose && (this._needToDecompose = !1, this._localScaling || (this._localScaling = Ds.m.Zero(), this._localRotation = Ds.d.Zero(), this.sTs = Ds.m.Zero()), this._localMatrix.decompose(this._localScaling, this._localRotation, this.sTs))
      }
      _compose() {
        this._needToCompose && (this._localScaling ? (this._needToCompose = !1, Ds.c.ComposeToRef(this._localScaling, this._localRotation, this.sTs, this._localMatrix)) : this._needToCompose = !1)
      }
      JQs(ss) {
        let Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          fs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._bindMatrix.RJ(ss), Qs && this._updateAbsoluteBindMatrices(), fs ? this._matrix = ss : this.VTs()
      }
      _updateAbsoluteBindMatrices(ss) {
        let Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (ss || (ss = this._bindMatrix), this.parent ? ss.multiplyToRef(this.parent._absoluteBindMatrix, this._absoluteBindMatrix) : this._absoluteBindMatrix.RJ(ss), this._absoluteBindMatrix.invertToRef(this._absoluteInverseBindMatrix), Qs)
          for (let fs = 0; fs < this.children.length; fs++) this.children[fs]._updateAbsoluteBindMatrices();
        this._scalingDeterminant = this._absoluteBindMatrix.determinant() < 0 ? -1 : 1
      }
      VTs() {
        return this._currentRenderId++, this._childUpdateId++, this._skeleton._markAsDirty(), this
      }
      _markAsDirtyAndCompose() {
        this.VTs(), this._needToCompose = !0
      }
      _markAsDirtyAndDecompose() {
        this.VTs(), this._needToDecompose = !0
      }
      _updatePosition(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          fs = arguments.length > 2 ? arguments[2] : void 0,
          Ts = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const ws = this.getLocalMatrix();
        if (0 == Qs) Ts ? (ws.addAtIndex(12, ss.x), ws.addAtIndex(13, ss.y), ws.addAtIndex(14, ss.z)) : ws.setTranslationFromFloats(ss.x, ss.y, ss.z);
        else {
          const Qs = ms._TmpMats[0],
            Ks = ms._TmpVecs[0];
          this.parent ? (Qs.RJ(this.parent.getAbsoluteMatrix()), fs && Qs.multiplyToRef(fs.getWorldMatrix(), Qs)) : Ds.c.IdentityToRef(Qs), Ts && Qs.setTranslationFromFloats(0, 0, 0), Qs.invert(), Ds.m.TransformCoordinatesToRef(ss, Qs, Ks), Ts ? (ws.addAtIndex(12, Ks.x), ws.addAtIndex(13, Ks.y), ws.addAtIndex(14, Ks.z)) : ws.setTranslationFromFloats(Ks.x, Ks.y, Ks.z)
        }
        this._markAsDirtyAndDecompose()
      }
      translate(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          fs = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(ss, Qs, fs, !0)
      }
      setPosition(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          fs = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(ss, Qs, fs, !1)
      }
      setAbsolutePosition(ss, Qs) {
        this.setPosition(ss, 1, Qs)
      }
      scale(ss, Qs, fs) {
        let Ts = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const ws = this.getLocalMatrix(),
          Ks = ms._TmpMats[0];
        Ds.c.ScalingToRef(ss, Qs, fs, Ks), Ks.multiplyToRef(ws, ws), Ks.invert();
        for (const Ds of this.children) {
          const Ts = Ds.getLocalMatrix();
          Ts.multiplyToRef(Ks, Ts), Ts.multiplyAtIndex(12, ss), Ts.multiplyAtIndex(13, Qs), Ts.multiplyAtIndex(14, fs), Ds._markAsDirtyAndDecompose()
        }
        if (this._markAsDirtyAndDecompose(), Ts)
          for (const Ds of this.children) Ds.scale(ss, Qs, fs, Ts)
      }
      setScale(ss) {
        this._decompose(), this._localScaling.RJ(ss), this._markAsDirtyAndCompose()
      }
      getScale() {
        return this._decompose(), this._localScaling
      }
      getScaleToRef(ss) {
        this._decompose(), ss.RJ(this._localScaling)
      }
      setYawPitchRoll(ss, Qs, fs) {
        let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          ws = arguments.length > 4 ? arguments[4] : void 0;
        if (0 === Ts) {
          const Ks = ms._TmpQuat;
          return Ds.d.RotationYawPitchRollToRef(ss, Qs, fs, Ks), void this.setRotationQuaternion(Ks, Ts, ws)
        }
        const Ks = ms._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(Ks, ws)) return;
        const ls = ms._TmpMats[1];
        Ds.c.RotationYawPitchRollToRef(ss, Qs, fs, ls), Ks.multiplyToRef(ls, ls), this._rotateWithMatrix(ls, Ts, ws)
      }
      rotate(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Ts = arguments.length > 3 ? arguments[3] : void 0;
        const ws = ms._TmpMats[0];
        ws.setTranslationFromFloats(0, 0, 0), Ds.c.RotationAxisToRef(ss, Qs, ws), this._rotateWithMatrix(ws, fs, Ts)
      }
      setAxisAngle(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Ts = arguments.length > 3 ? arguments[3] : void 0;
        if (0 === fs) {
          const ws = ms._TmpQuat;
          return Ds.d.RotationAxisToRef(ss, Qs, ws), void this.setRotationQuaternion(ws, fs, Ts)
        }
        const ws = ms._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(ws, Ts)) return;
        const Ks = ms._TmpMats[1];
        Ds.c.RotationAxisToRef(ss, Qs, Ks), ws.multiplyToRef(Ks, Ks), this._rotateWithMatrix(Ks, fs, Ts)
      }
      setRotation(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          fs = arguments.length > 2 ? arguments[2] : void 0;
        this.setYawPitchRoll(ss.y, ss.x, ss.z, Qs, fs)
      }
      setRotationQuaternion(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          fs = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === Qs) return this._decompose(), this._localRotation.RJ(ss), void this._markAsDirtyAndCompose();
        const Ts = ms._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(Ts, fs)) return;
        const ws = ms._TmpMats[1];
        Ds.c.FromQuaternionToRef(ss, ws), Ts.multiplyToRef(ws, ws), this._rotateWithMatrix(ws, Qs, fs)
      }
      setRotationMatrix(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          fs = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === Qs) {
          const Ts = ms._TmpQuat;
          return Ds.d.FromRotationMatrixToRef(ss, Ts), void this.setRotationQuaternion(Ts, Qs, fs)
        }
        const Ts = ms._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(Ts, fs)) return;
        const ws = ms._TmpMats[1];
        ws.RJ(ss), Ts.multiplyToRef(ss, ws), this._rotateWithMatrix(ws, Qs, fs)
      }
      _rotateWithMatrix(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          fs = arguments.length > 2 ? arguments[2] : void 0;
        const Ts = this.getLocalMatrix(),
          ws = Ts.m[12],
          Ds = Ts.m[13],
          Ks = Ts.m[14],
          ls = this.getParent(),
          Fs = ms._TmpMats[3],
          vs = ms._TmpMats[4];
        ls && 1 == Qs ? (fs ? (Fs.RJ(fs.getWorldMatrix()), ls.getAbsoluteMatrix().multiplyToRef(Fs, Fs)) : Fs.RJ(ls.getAbsoluteMatrix()), vs.RJ(Fs), vs.invert(), Ts.multiplyToRef(Fs, Ts), Ts.multiplyToRef(ss, Ts), Ts.multiplyToRef(vs, Ts)) : 1 == Qs && fs ? (Fs.RJ(fs.getWorldMatrix()), vs.RJ(Fs), vs.invert(), Ts.multiplyToRef(Fs, Ts), Ts.multiplyToRef(ss, Ts), Ts.multiplyToRef(vs, Ts)) : Ts.multiplyToRef(ss, Ts), Ts.setTranslationFromFloats(ws, Ds, Ks), this._markAsDirtyAndDecompose()
      }
      _getAbsoluteInverseMatrixUnscaledToRef(ss, Qs) {
        const fs = ms._TmpMats[2];
        return ss.RJ(this.getAbsoluteMatrix()), Qs ? (ss.multiplyToRef(Qs.getWorldMatrix(), ss), Ds.c.ScalingToRef(Qs.cH.x, Qs.cH.y, Qs.cH.z, fs)) : Ds.c.IdentityToRef(fs), ss.invert(), !isNaN(ss.m[0]) && (fs.multiplyAtIndex(0, this._scalingDeterminant), ss.multiplyToRef(fs, ss), !0)
      }
      oN() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const fs = Ds.m.Zero();
        return this.getPositionToRef(ss, Qs, fs), fs
      }
      getPositionToRef() {
        let ss = arguments.length > 1 ? arguments[1] : void 0,
          Qs = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) {
          const ss = this.getLocalMatrix();
          Qs.x = ss.m[12], Qs.y = ss.m[13], Qs.z = ss.m[14]
        } else {
          const fs = ms._TmpMats[0].RJ(this.getAbsoluteMatrix());
          ss && fs.multiplyToRef(ss.getWorldMatrix(), fs), Qs.x = fs.m[12], Qs.y = fs.m[13], Qs.z = fs.m[14]
        }
      }
      getAbsolutePosition() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        const Qs = Ds.m.Zero();
        return this.getPositionToRef(1, ss, Qs), Qs
      }
      getAbsolutePositionToRef(ss, Qs) {
        this.getPositionToRef(1, ss, Qs)
      }
      computeAbsoluteMatrices() {
        if (this._compose(), this.parent) this._localMatrix.multiplyToRef(this.parent._absoluteMatrix, this._absoluteMatrix);
        else {
          this._absoluteMatrix.RJ(this._localMatrix);
          const ss = this._skeleton.getPoseMatrix();
          ss && this._absoluteMatrix.multiplyToRef(ss, this._absoluteMatrix)
        }
        const ss = this.children,
          Qs = ss.length;
        for (let fs = 0; fs < Qs; fs++) ss[fs].computeAbsoluteMatrices()
      }
      computeAbsoluteTransforms() {
        this.computeAbsoluteMatrices()
      }
      W8(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const fs = Ds.m.Zero();
        return this.getDirectionToRef(ss, Qs, fs), fs
      }
      getDirectionToRef(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          fs = arguments.length > 2 ? arguments[2] : void 0;
        const Ts = ms._TmpMats[0].RJ(this.getAbsoluteMatrix());
        Qs && Ts.multiplyToRef(Qs.getWorldMatrix(), Ts), Ds.m.TransformNormalToRef(ss, Ts, fs), fs.normalize()
      }
      getRotation() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const fs = Ds.m.Zero();
        return this.getRotationToRef(ss, Qs, fs), fs
      }
      getRotationToRef() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          fs = arguments.length > 2 ? arguments[2] : void 0;
        const Ts = ms._TmpQuat;
        this.getRotationQuaternionToRef(ss, Qs, Ts), Ts.toEulerAnglesToRef(fs)
      }
      getRotationQuaternion() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const fs = Ds.d.Identity();
        return this.getRotationQuaternionToRef(ss, Qs, fs), fs
      }
      getRotationQuaternionToRef() {
        let ss = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Qs = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this._decompose(), Qs.RJ(this._localRotation);
        else {
          const fs = ms._TmpMats[0],
            Ts = this.getAbsoluteMatrix();
          ss ? Ts.multiplyToRef(ss.getWorldMatrix(), fs) : fs.RJ(Ts), fs.multiplyAtIndex(0, this._scalingDeterminant), fs.multiplyAtIndex(1, this._scalingDeterminant), fs.multiplyAtIndex(2, this._scalingDeterminant), fs.decompose(void 0, Qs, void 0)
        }
      }
      getRotationMatrix() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Qs = arguments.length > 1 ? arguments[1] : void 0;
        const fs = Ds.c.Identity();
        return this.getRotationMatrixToRef(ss, Qs, fs), fs
      }
      getRotationMatrixToRef() {
        let ss = arguments.length > 1 ? arguments[1] : void 0,
          Qs = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this.getLocalMatrix().getRotationMatrixToRef(Qs);
        else {
          const fs = ms._TmpMats[0],
            Ts = this.getAbsoluteMatrix();
          ss ? Ts.multiplyToRef(ss.getWorldMatrix(), fs) : fs.RJ(Ts), fs.multiplyAtIndex(0, this._scalingDeterminant), fs.multiplyAtIndex(1, this._scalingDeterminant), fs.multiplyAtIndex(2, this._scalingDeterminant), fs.getRotationMatrixToRef(Qs)
        }
      }
      getAbsolutePositionFromLocal(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const fs = Ds.m.Zero();
        return this.getAbsolutePositionFromLocalToRef(ss, Qs, fs), fs
      }
      getAbsolutePositionFromLocalToRef(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          fs = arguments.length > 2 ? arguments[2] : void 0;
        const Ts = ms._TmpMats[0].RJ(this.getAbsoluteMatrix());
        Qs && Ts.multiplyToRef(Qs.getWorldMatrix(), Ts), Ds.m.TransformCoordinatesToRef(ss, Ts, fs)
      }
      getLocalPositionFromAbsolute(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const fs = Ds.m.Zero();
        return this.getLocalPositionFromAbsoluteToRef(ss, Qs, fs), fs
      }
      getLocalPositionFromAbsoluteToRef(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          fs = arguments.length > 2 ? arguments[2] : void 0;
        const Ts = ms._TmpMats[0].RJ(this.getAbsoluteMatrix());
        Qs && Ts.multiplyToRef(Qs.getWorldMatrix(), Ts), Ts.invert(), Ds.m.TransformCoordinatesToRef(ss, Ts, fs)
      }
      setCurrentPoseAsRest() {
        this.setRestMatrix(this.getLocalMatrix())
      }
      dispose() {
        this._linkedTransformNode = null;
        const ss = this._skeleton.bones.indexOf(this);
        if (-1 !== ss && this._skeleton.bones.splice(ss, 1), this._parentNode && this._parentNode.children) {
          const ss = this._parentNode.children,
            Qs = ss.indexOf(this); - 1 !== Qs && ss.splice(Qs, 1)
        }
        super.dispose()
      }
    }
    ms._TmpVecs = (0, ps.c)(2, Ds.m.Zero), ms._TmpQuat = Ds.d.Identity(), ms._TmpMats = (0, ps.c)(5, Ds.c.Identity), (Is = ms.prototype).copyAnimationRange ?? (Is.copyAnimationRange = (0, qs.h)("Bone", "copyAnimationRange"));
    var is = fs(42486);
    let Vs = !1;
    var Es = fs(42364),
      zs = fs(42714),
      Ys = fs(42728),
      gs = fs(42719),
      bs = fs(42520);

    function Ws(ss, Qs) {
      const fs = (0, Bs.RandomRange)(0, 1);
      Us.e.LerpToRef(Qs.color1, Qs.color2, fs, ss.color)
    }

    function Xs(ss, Qs) {
      Qs.colorDead.subtractToRef(ss.color, Qs._colorDiff), Qs._colorDiff.scaleToRef(1 / ss.lifeTime, ss.colorStep)
    }

    function Rs(ss, Qs) {
      ss._properties.currentColorGradient = Qs._colorGradients[0], ss._properties.currentColorGradient.getColorToRef(ss.color), ss._properties.currentColor1.RJ(ss.color), Qs._colorGradients.length > 1 ? Qs._colorGradients[1].getColorToRef(ss._properties.currentColor2) : ss._properties.currentColor2.RJ(ss.color)
    }

    function Ps(ss, Qs) {
      const fs = Qs._colorGradients;
      Ts.j.GetCurrentGradient(Qs._ratio, fs, ((Qs, fs, Ts) => {
        Qs !== ss._properties.currentColorGradient && (ss._properties.currentColor1.RJ(ss._properties.currentColor2), fs.getColorToRef(ss._properties.currentColor2), ss._properties.currentColorGradient = Qs), Us.e.LerpToRef(ss._properties.currentColor1, ss._properties.currentColor2, Ts, ss.color), ss.color.a < 0 && (ss.color.a = 0)
      }))
    }

    function os(ss, Qs) {
      ss.colorStep.scaleToRef(Qs._scaledUpdateSpeed, Qs._scaledColorStep), ss.color.addInPlace(Qs._scaledColorStep), ss.color.a < 0 && (ss.color.a = 0)
    }

    function Ss(ss, Qs) {
      Ts.j.GetCurrentGradient(Qs._ratio, Qs._angularSpeedGradients, ((Qs, fs, Ts) => {
        Qs !== ss._properties.currentAngularSpeedGradient && (ss._properties.currentAngularSpeed1 = ss._properties.currentAngularSpeed2, ss._properties.currentAngularSpeed2 = fs.getFactor(), ss._properties.currentAngularSpeedGradient = Qs), ss.angularSpeed = (0, Bs.Lerp)(ss._properties.currentAngularSpeed1, ss._properties.currentAngularSpeed2, Ts)
      }))
    }

    function sQ(ss, Qs) {
      ss.angle += ss.angularSpeed * Qs._scaledUpdateSpeed
    }

    function QQ(ss, Qs) {
      Qs.particleEmitterType.startDirectionFunction(Qs._emitterWorldMatrix, ss.direction, ss, Qs.isLocal, Qs._emitterInverseWorldMatrix)
    }

    function fQ(ss, Qs) {
      Qs.startDirectionFunction(Qs._emitterWorldMatrix, ss.direction, ss, Qs.isLocal)
    }

    function TQ(ss, Qs) {
      ss._properties.currentVelocityGradient = Qs._velocityGradients[0], ss._properties.currentVelocity1 = ss._properties.currentVelocityGradient.getFactor(), Qs._velocityGradients.length > 1 ? ss._properties.currentVelocity2 = Qs._velocityGradients[1].getFactor() : ss._properties.currentVelocity2 = ss._properties.currentVelocity1
    }

    function wQ(ss, Qs) {
      ss._properties.currentLimitVelocityGradient = Qs._limitVelocityGradients[0], ss._properties.currentLimitVelocity1 = ss._properties.currentLimitVelocityGradient.getFactor(), Qs._limitVelocityGradients.length > 1 ? ss._properties.currentLimitVelocity2 = Qs._limitVelocityGradients[1].getFactor() : ss._properties.currentLimitVelocity2 = ss._properties.currentLimitVelocity1
    }

    function DQ(ss, Qs) {
      Ts.j.GetCurrentGradient(Qs._ratio, Qs._velocityGradients, ((Qs, fs, Ts) => {
        Qs !== ss._properties.currentVelocityGradient && (ss._properties.currentVelocity1 = ss._properties.currentVelocity2, ss._properties.currentVelocity2 = fs.getFactor(), ss._properties.currentVelocityGradient = Qs), ss._properties.directionScale *= (0, Bs.Lerp)(ss._properties.currentVelocity1, ss._properties.currentVelocity2, Ts)
      }))
    }

    function KQ(ss, Qs) {
      Ts.j.GetCurrentGradient(Qs._ratio, Qs._limitVelocityGradients, ((fs, Ts, ws) => {
        fs !== ss._properties.currentLimitVelocityGradient && (ss._properties.currentLimitVelocity1 = ss._properties.currentLimitVelocity2, ss._properties.currentLimitVelocity2 = Ts.getFactor(), ss._properties.currentLimitVelocityGradient = fs);
        const Ds = (0, Bs.Lerp)(ss._properties.currentLimitVelocity1, ss._properties.currentLimitVelocity2, ws);
        ss.direction.length() > Ds && ss.direction.scaleInPlace(Qs.limitVelocityDamping)
      }))
    }

    function lQ(ss) {
      ss.direction.scaleToRef(ss._properties.directionScale, ss._properties.scaledDirection)
    }

    function FQ(ss, Qs) {
      Qs.particleEmitterType.startPositionFunction(Qs._emitterWorldMatrix, ss.position, ss, Qs.isLocal)
    }

    function vQ(ss, Qs) {
      Qs.startPositionFunction(Qs._emitterWorldMatrix, ss.position, ss, Qs.isLocal)
    }

    function UQ(ss, Qs) {
      ss._properties.localPosition ? ss._properties.localPosition.RJ(ss.position) : ss._properties.localPosition = ss.position.clone(), Ds.m.TransformCoordinatesToRef(ss._properties.localPosition, Qs._emitterWorldMatrix, ss.position)
    }

    function HQ(ss, Qs) {
      Qs.isLocal && ss._properties.localPosition ? (ss._properties.localPosition.addInPlace(ss._properties.scaledDirection), Ds.m.TransformCoordinatesToRef(ss._properties.localPosition, Qs._emitterWorldMatrix, ss.position)) : ss.position.addInPlace(ss._properties.scaledDirection)
    }

    function aQ(ss, Qs) {
      ss._properties.currentDragGradient = Qs._dragGradients[0], ss._properties.currentDrag1 = ss._properties.currentDragGradient.getFactor(), Qs._dragGradients.length > 1 ? ss._properties.currentDrag2 = Qs._dragGradients[1].getFactor() : ss._properties.currentDrag2 = ss._properties.currentDrag1
    }

    function BQ(ss, Qs) {
      Ts.j.GetCurrentGradient(Qs._ratio, Qs._dragGradients, ((Qs, fs, Ts) => {
        Qs !== ss._properties.currentDragGradient && (ss._properties.currentDrag1 = ss._properties.currentDrag2, ss._properties.currentDrag2 = fs.getFactor(), ss._properties.currentDragGradient = Qs);
        const ws = (0, Bs.Lerp)(ss._properties.currentDrag1, ss._properties.currentDrag2, Ts);
        ss._properties.scaledDirection.scaleInPlace(1 - ws)
      }))
    }

    function OQ(ss, Qs) {
      ss._properties.randomNoiseCoordinates1 && ss._properties.randomNoiseCoordinates2 ? (ss._properties.randomNoiseCoordinates1.WQs(Math.random(), Math.random(), Math.random()), ss._properties.randomNoiseCoordinates2.WQs(Math.random(), Math.random(), Math.random())) : (ss._properties.randomNoiseCoordinates1 = new Ds.m(Math.random(), Math.random(), Math.random()), ss._properties.randomNoiseCoordinates2 = new Ds.m(Math.random(), Math.random(), Math.random()))
    }

    function AQ(ss, Qs) {
      const fs = Qs._noiseTextureData,
        Ts = Qs._noiseTextureSize;
      if (fs && Ts && ss._properties.randomNoiseCoordinates1 && ss._properties.randomNoiseCoordinates2) {
        const ws = Qs._fetchR(ss._properties.randomNoiseCoordinates1.x, ss._properties.randomNoiseCoordinates1.y, Ts.width, Ts.height, fs),
          Ks = Qs._fetchR(ss._properties.randomNoiseCoordinates1.z, ss._properties.randomNoiseCoordinates2.x, Ts.width, Ts.height, fs),
          ls = Qs._fetchR(ss._properties.randomNoiseCoordinates2.y, ss._properties.randomNoiseCoordinates2.z, Ts.width, Ts.height, fs),
          Fs = Ds.i.rO[0],
          vs = Ds.i.rO[1];
        Fs.WQs((2 * ws - 1) * Qs.noiseStrength.x, (2 * Ks - 1) * Qs.noiseStrength.y, (2 * ls - 1) * Qs.noiseStrength.z), Fs.scaleToRef(Qs._tempScaledUpdateSpeed, vs), ss.direction.addInPlace(vs)
      }
    }

    function MQ(ss, Qs) {
      Qs.gravity.scaleToRef(Qs._tempScaledUpdateSpeed, Qs._scaledGravity), ss.direction.addInPlace(Qs._scaledGravity)
    }

    function yQ(ss, Qs) {
      ss.size = (0, Bs.RandomRange)(Qs.minSize, Qs.maxSize), ss.scale.WQs((0, Bs.RandomRange)(Qs.minScaleX, Qs.maxScaleX), (0, Bs.RandomRange)(Qs.minScaleY, Qs.maxScaleY))
    }

    function eQ(ss, Qs) {
      ss._properties.currentSizeGradient = Qs._sizeGradients[0], ss._properties.currentSize1 = ss._properties.currentSizeGradient.getFactor(), ss.size = ss._properties.currentSize1, Qs._sizeGradients.length > 1 ? ss._properties.currentSize2 = Qs._sizeGradients[1].getFactor() : ss._properties.currentSize2 = ss._properties.currentSize1, ss.scale.WQs((0, Bs.RandomRange)(Qs.minScaleX, Qs.maxScaleX), (0, Bs.RandomRange)(Qs.minScaleY, Qs.maxScaleY))
    }

    function nQ(ss, Qs) {
      const fs = Qs._actualFrame / Qs.targetStopDuration;
      Ts.j.GetCurrentGradient(fs, Qs._startSizeGradients, ((fs, Ts, ws) => {
        fs !== Qs._currentStartSizeGradient && (Qs._currentStartSize1 = Qs._currentStartSize2, Qs._currentStartSize2 = Ts.getFactor(), Qs._currentStartSizeGradient = fs);
        const Ds = (0, Bs.Lerp)(Qs._currentStartSize1, Qs._currentStartSize2, ws);
        ss.scale.scaleInPlace(Ds)
      }))
    }

    function NQ(ss, Qs) {
      Ts.j.GetCurrentGradient(Qs._ratio, Qs._sizeGradients, ((Qs, fs, Ts) => {
        Qs !== ss._properties.currentSizeGradient && (ss._properties.currentSize1 = ss._properties.currentSize2, ss._properties.currentSize2 = fs.getFactor(), ss._properties.currentSizeGradient = Qs), ss.size = (0, Bs.Lerp)(ss._properties.currentSize1, ss._properties.currentSize2, Ts)
      }))
    }

    function cQ(ss, Qs) {
      ss.remapData = new Ds.n(0, 1, 0, 1)
    }

    function GQ(ss, Qs) {
      Qs._colorRemapGradients && Qs._colorRemapGradients.length > 0 && Ts.j.GetCurrentGradient(Qs._ratio, Qs._colorRemapGradients, ((Qs, fs, Ts) => {
        const ws = (0, Bs.Lerp)(Qs.factor1, fs.factor1, Ts),
          Ds = (0, Bs.Lerp)(Qs.factor2, fs.factor2, Ts);
        ss.remapData.x = ws, ss.remapData.y = Ds - ws
      })), Qs._alphaRemapGradients && Qs._alphaRemapGradients.length > 0 && Ts.j.GetCurrentGradient(Qs._ratio, Qs._alphaRemapGradients, ((Qs, fs, Ts) => {
        const ws = (0, Bs.Lerp)(Qs.factor1, fs.factor1, Ts),
          Ds = (0, Bs.Lerp)(Qs.factor2, fs.factor2, Ts);
        ss.remapData.z = ws, ss.remapData.w = Ds - ws
      }))
    }

    function jQ(ss, Qs) {
      const fs = (0, Bs.Clamp)(Qs._actualFrame / Qs.targetStopDuration);
      Ts.j.GetCurrentGradient(fs, Qs._lifeTimeGradients, ((Qs, Ts) => {
        const ws = Qs,
          Ds = Ts,
          Ks = ws.getFactor(),
          ls = Ds.getFactor(),
          Fs = (fs - ws.gradient) / (Ds.gradient - ws.gradient);
        ss.lifeTime = (0, Bs.Lerp)(Ks, ls, Fs)
      })), Qs._emitPower = (0, Bs.RandomRange)(Qs.minEmitPower, Qs.maxEmitPower)
    }

    function CQ(ss, Qs) {
      ss.lifeTime = (0, Bs.RandomRange)(Qs.minLifeTime, Qs.maxLifeTime), Qs._emitPower = (0, Bs.RandomRange)(Qs.minEmitPower, Qs.maxEmitPower)
    }

    function kQ(ss, Qs) {
      0 === Qs._emitPower ? (ss._properties.initialDirection ? ss._properties.initialDirection.RJ(ss.direction) : ss._properties.initialDirection = ss.direction.clone(), ss.direction.set(0, 0, 0)) : (ss._properties.initialDirection = null, ss.direction.scaleInPlace(Qs._emitPower)), ss.direction.addInPlace(Qs._inheritedVelocityOffset)
    }

    function hQ(ss, Qs) {
      ss.angularSpeed = (0, Bs.RandomRange)(Qs.minAngularSpeed, Qs.maxAngularSpeed), ss.angle = (0, Bs.RandomRange)(Qs.minInitialRotation, Qs.maxInitialRotation)
    }

    function ZQ(ss, Qs) {
      ss._properties.currentAngularSpeedGradient = Qs._angularSpeedGradients[0], ss.angularSpeed = ss._properties.currentAngularSpeedGradient.getFactor(), ss._properties.currentAngularSpeed1 = ss.angularSpeed, Qs._angularSpeedGradients.length > 1 ? ss._properties.currentAngularSpeed2 = Qs._angularSpeedGradients[1].getFactor() : ss._properties.currentAngularSpeed2 = ss._properties.currentAngularSpeed1, ss.angle = (0, Bs.RandomRange)(Qs.minInitialRotation, Qs.maxInitialRotation)
    }

    function LQ(ss, Qs) {
      ss._properties.initialStartSpriteCellId = Qs.startSpriteCellID, ss._properties.initialEndSpriteCellId = Qs.endSpriteCellID, ss._properties.initialSpriteCellLoop = Qs.spriteCellLoop
    }

    function dQ(ss, Qs) {
      ss.previousItem = Qs.previousItem, ss.nextItem = Qs, Qs.previousItem && (Qs.previousItem.nextItem = ss), Qs.previousItem = ss
    }

    function tQ(ss, Qs) {
      ss.previousItem = Qs, ss.nextItem = Qs.nextItem, Qs.nextItem && (Qs.nextItem.previousItem = ss), Qs.nextItem = ss
    }

    function JQ(ss) {
      ss.previousItem && (ss.previousItem.nextItem = ss.nextItem), ss.nextItem && (ss.nextItem.previousItem = ss.previousItem)
    }
    var rQ = fs(42767);
    class uQ extends Gs {
      get startDirectionFunction() {
        return this._startDirectionFunction
      }
      set startDirectionFunction(ss) {
        this._startDirectionFunction !== ss && (this._startDirectionFunction = ss, this._directionCreation.process = ss ? fQ : QQ)
      }
      get startPositionFunction() {
        return this._startPositionFunction
      }
      set startPositionFunction(ss) {
        this._startPositionFunction !== ss && (this._startPositionFunction = ss, this._positionCreation.process = ss ? vQ : FQ)
      }
      set onDispose(ss) {
        this._onDisposeObserver && this.sV.remove(this._onDisposeObserver), this._onDisposeObserver = this.sV.add(ss)
      }
      get bZ() {
        return this._isDisposed
      }
      get useRampGradients() {
        return this._useRampGradients
      }
      set useRampGradients(ss) {
        this._useRampGradients !== ss && (this._useRampGradients = ss, this._resetEffect(), ss ? (this._rampCreation = {
          process: cQ,
          previousItem: null,
          nextItem: null
        }, tQ(this._rampCreation, this._colorDeadCreation), this._gravityProcessing && (this._remapGradientProcessing = {
          process: GQ,
          previousItem: null,
          nextItem: null
        }, tQ(this._remapGradientProcessing, this._gravityProcessing))) : (JQ(this._rampCreation), JQ(this._remapGradientProcessing)))
      }
      get isLocal() {
        return this._isLocal
      }
      set isLocal(ss) {
        this._isLocal !== ss && (this._isLocal = ss, ss ? (this._isLocalCreation = {
          process: UQ,
          previousItem: null,
          nextItem: null
        }, tQ(this._isLocalCreation, this._positionCreation)) : JQ(this._isLocalCreation))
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
          process: LQ,
          previousItem: null,
          nextItem: null
        }, tQ(this._sheetCreation, this._colorDeadCreation)) : JQ(this._sheetCreation), this._reset())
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
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this._customWrappers[Qs] = new zs.d(this._engine), this._customWrappers[Qs].effect = ss, this._customWrappers[Qs].drawContext && (this._customWrappers[Qs].drawContext.useInstancing = this._useInstancing)
      }
      get onBeforeDrawParticlesObservable() {
        return this._onBeforeDrawParticlesObservable || (this._onBeforeDrawParticlesObservable = new ws.e), this._onBeforeDrawParticlesObservable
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
          if (this._noiseTexture = ss, !ss) return JQ(this._noiseCreation), void JQ(this._noiseProcessing);
          this._noiseCreation = {
            process: OQ,
            previousItem: null,
            nextItem: null
          }, tQ(this._noiseCreation, this._colorDeadCreation), this._noiseProcessing = {
            process: AQ,
            previousItem: null,
            nextItem: null
          }, tQ(this._noiseProcessing, this._positionProcessing)
        }
      }
      constructor(ss, Qs, fs) {
        let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Ks = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          ls = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .01,
          vs = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        Vs || (Vs = !0, us(is.d, ms)), (0, Es.d)(), super(ss), this._emitterInverseWorldMatrix = Ds.c.Identity(), this._startDirectionFunction = null, this._startPositionFunction = null, this._inheritedVelocityOffset = new Ds.m, this.sV = new ws.e, this.onStoppedObservable = new ws.e, this.onStartedObservable = new ws.e, this._noiseTextureSize = null, this._noiseTextureData = null, this._particles = new Array, this._stockParticles = new Array, this._newPartsExcess = 0, this._vertexBuffers = {}, this._renderPassObserver = null, this._scaledColorStep = new Us.e(0, 0, 0, 0), this._colorDiff = new Us.e(0, 0, 0, 0), this._scaledGravity = Ds.m.Zero(), this._currentRenderId = -1, this._useInstancing = !1, this._useFixedCapacityForSnapshot = !1, this._fixedCapacityHighWaterMark = 0, this._isDisposed = !1, this._started = !1, this._stopped = !1, this._actualFrame = 0, this._currentEmitRate1 = 0, this._currentEmitRate2 = 0, this._currentStartSize1 = 0, this._currentStartSize2 = 0, this.updateInAnimate = !0, this._rawTextureWidth = 256, this._useRampGradients = !1, this._updateQueueStart = null, this._startSizeCreation = null, this._createQueueStart = null, this._isLocal = !1, this.isGPU = !1, this._shaderLanguage = 0, this._onBeforeDrawParticlesObservable = null, this._emitFromParticle = ss => {}, this.recycleParticle = ss => {
          const Qs = this._particles.pop();
          Qs !== ss && Qs.copyTo(ss), Qs.metadata = null, this._stockParticles.push(Qs)
        }, this._createParticle = () => {
          let ss;
          return 0 !== this._stockParticles.length ? (ss = this._stockParticles.pop(), ss._reset()) : ss = new ks(this), this._prepareParticle(ss), ss
        }, this.paused = !1, this._shadersLoaded = !1, this._capacity = Qs, this._epsilon = ls, fs && "Scene" !== fs.getClassName() ? (this._engine = fs, this.defaultProjectionMatrix = Ds.c.PerspectiveFovLH(.8, 1, .1, 100, this._engine.isNDCHalfZRange)) : (this._scene = fs || Fs.c.LastCreatedScene, this._engine = this._scene.tO(), this.uniqueId = this._scene.getUniqueId(), this.layerMask = this._scene.defaultRenderableLayerMask, this._scene.Lk.push(this)), this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._initShaderSourceAsync(), this._lifeTimeCreation = {
          process: CQ,
          previousItem: null,
          nextItem: null
        }, this._positionCreation = {
          process: FQ,
          previousItem: null,
          nextItem: null
        }, tQ(this._positionCreation, this._lifeTimeCreation), this._directionCreation = {
          process: QQ,
          previousItem: null,
          nextItem: null
        }, tQ(this._directionCreation, this._positionCreation), this._emitPowerCreation = {
          process: kQ,
          previousItem: null,
          nextItem: null
        }, tQ(this._emitPowerCreation, this._directionCreation), this._sizeCreation = {
          process: yQ,
          previousItem: null,
          nextItem: null
        }, tQ(this._sizeCreation, this._emitPowerCreation), this._angleCreation = {
          process: hQ,
          previousItem: null,
          nextItem: null
        }, tQ(this._angleCreation, this._sizeCreation), this._colorCreation = {
          process: Ws,
          previousItem: null,
          nextItem: null
        }, tQ(this._colorCreation, this._angleCreation), this._colorDeadCreation = {
          process: Xs,
          previousItem: null,
          nextItem: null
        }, tQ(this._colorDeadCreation, this._colorCreation), this._createQueueStart = this._lifeTimeCreation, vs || (this._colorProcessing = {
          process: os,
          previousItem: null,
          nextItem: null
        }, this._angularSpeedProcessing = {
          process: sQ,
          previousItem: null,
          nextItem: null
        }, tQ(this._angularSpeedProcessing, this._colorProcessing), this._directionProcessing = {
          process: lQ,
          previousItem: null,
          nextItem: null
        }, tQ(this._directionProcessing, this._angularSpeedProcessing), this._positionProcessing = {
          process: HQ,
          previousItem: null,
          nextItem: null
        }, tQ(this._positionProcessing, this._directionProcessing), this._gravityProcessing = {
          process: MQ,
          previousItem: null,
          nextItem: null
        }, tQ(this._gravityProcessing, this._positionProcessing), this._updateQueueStart = this._colorProcessing), this._isAnimationSheetEnabled = Ks, this._attachImageProcessingConfiguration(null), this._customWrappers = {
          0: new zs.d(this._engine)
        }, this._customWrappers[0].effect = Ts, this._drawWrappers = [], this._useInstancing = this._engine.getCaps().instancedArrays, this._createIndexBuffer(), this._createVertexBuffers(), this.particleEmitterType = new Hs.c, this.updateFunction = ss => {
          this.noiseTexture && (this._noiseTextureSize = this.noiseTexture.getSize(), this.noiseTexture.getContent()?.then((ss => {
            this._noiseTextureData = ss
          })));
          const Qs = ss === this._particles;
          for (let fs = 0; fs < ss.length; fs++) {
            const Ts = ss[fs];
            this._tempScaledUpdateSpeed = this._scaledUpdateSpeed;
            const ws = Ts.age;
            if (Ts.age += this._tempScaledUpdateSpeed, Ts.age > Ts.lifeTime) {
              const ss = Ts.age - ws,
                Qs = Ts.lifeTime - ws;
              this._tempScaledUpdateSpeed = Qs * this._tempScaledUpdateSpeed / ss, Ts.age = Ts.lifeTime
            }
            this._ratio = Ts.age / Ts.lifeTime, Ts._properties.directionScale = this._tempScaledUpdateSpeed;
            let Ds = this._updateQueueStart;
            for (; Ds;) Ds.process(Ts, this), Ds = Ds.nextItem;
            if (this._isAnimationSheetEnabled && !vs && Ts.updateCellIndex(), Ts._inheritParticleInfoToSubEmitters(), Ts.age >= Ts.lifeTime) {
              if (this._emitFromParticle(Ts), Ts._properties.attachedSubEmitters) {
                for (const ss of Ts._properties.attachedSubEmitters) ss.particleSystem.disposeOnStop = !0, ss.particleSystem.stop();
                Ts._properties.attachedSubEmitters = null
              }
              this.recycleParticle(Ts), Qs && fs--
            } else;
          }
        }
      }
      serialize(ss) {
        throw new Error("Method not implemented.")
      }
      clone(ss, Qs) {
        throw new Error("Method not implemented.")
      }
      _syncLifeTimeCreation() {
        this.targetStopDuration && this._lifeTimeGradients && this._lifeTimeGradients.length > 0 ? this._lifeTimeCreation.process = jQ : this._lifeTimeCreation.process = CQ
      }
      _syncStartSizeCreation() {
        this._startSizeGradients && this._startSizeGradients[0] && this.targetStopDuration ? this._startSizeCreation || (this._startSizeCreation = {
          process: nQ,
          previousItem: null,
          nextItem: null
        }, tQ(this._startSizeCreation, this._sizeCreation)) : this._startSizeCreation && (JQ(this._startSizeCreation), this._startSizeCreation = null)
      }
      get targetStopDuration() {
        return this._targetStopDuration
      }
      set targetStopDuration(ss) {
        this.targetStopDuration !== ss && (this._targetStopDuration = ss, this._syncLifeTimeCreation(), this._syncStartSizeCreation())
      }
      addLifeTimeGradient(ss, Qs, fs) {
        return this._lifeTimeGradients || (this._lifeTimeGradients = []), this._addFactorGradient(this._lifeTimeGradients, ss, Qs, fs), this._syncLifeTimeCreation(), this
      }
      removeLifeTimeGradient(ss) {
        return this._removeFactorGradient(this._lifeTimeGradients, ss), this._syncLifeTimeCreation(), this
      }
      addSizeGradient(ss, Qs, fs) {
        return this._sizeGradients || (this._sizeGradients = []), 0 === this._sizeGradients.length && (this._sizeCreation.process = eQ, this._sizeGradientProcessing = {
          process: NQ,
          previousItem: null,
          nextItem: null
        }, dQ(this._sizeGradientProcessing, this._gravityProcessing)), this._addFactorGradient(this._sizeGradients, ss, Qs, fs), this
      }
      removeSizeGradient(ss) {
        return this._removeFactorGradient(this._sizeGradients, ss), 0 === this._sizeGradients?.length && (JQ(this._sizeGradientProcessing), this._sizeCreation.process = yQ), this
      }
      addColorRemapGradient(ss, Qs, fs) {
        return this._colorRemapGradients || (this._colorRemapGradients = []), this._addFactorGradient(this._colorRemapGradients, ss, Qs, fs), this
      }
      removeColorRemapGradient(ss) {
        return this._removeFactorGradient(this._colorRemapGradients, ss), this
      }
      addAlphaRemapGradient(ss, Qs, fs) {
        return this._alphaRemapGradients || (this._alphaRemapGradients = []), this._addFactorGradient(this._alphaRemapGradients, ss, Qs, fs), this
      }
      removeAlphaRemapGradient(ss) {
        return this._removeFactorGradient(this._alphaRemapGradients, ss), this
      }
      addAngularSpeedGradient(ss, Qs, fs) {
        return this._angularSpeedGradients || (this._angularSpeedGradients = []), 0 === this._angularSpeedGradients.length && (this._angleCreation.process = ZQ, this._angularSpeedGradientProcessing = {
          process: Ss,
          previousItem: null,
          nextItem: null
        }, dQ(this._angularSpeedGradientProcessing, this._angularSpeedProcessing)), this._addFactorGradient(this._angularSpeedGradients, ss, Qs, fs), this
      }
      removeAngularSpeedGradient(ss) {
        return this._removeFactorGradient(this._angularSpeedGradients, ss), 0 === this._angularSpeedGradients?.length && (this._angleCreation.process = hQ, JQ(this._angularSpeedGradientProcessing)), this
      }
      addVelocityGradient(ss, Qs, fs) {
        return this._velocityGradients || (this._velocityGradients = []), 0 === this._velocityGradients.length && (this._velocityCreation = {
          process: TQ,
          previousItem: null,
          nextItem: null
        }, tQ(this._velocityCreation, this._angleCreation), this._velocityGradientProcessing = {
          process: DQ,
          previousItem: null,
          nextItem: null
        }, dQ(this._velocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._velocityGradients, ss, Qs, fs), this
      }
      removeVelocityGradient(ss) {
        return this._removeFactorGradient(this._velocityGradients, ss), 0 === this._velocityGradients?.length && (JQ(this._velocityCreation), JQ(this._velocityGradientProcessing)), this
      }
      addLimitVelocityGradient(ss, Qs, fs) {
        return this._limitVelocityGradients || (this._limitVelocityGradients = []), 0 === this._limitVelocityGradients.length && (this._limitVelocityCreation = {
          process: wQ,
          previousItem: null,
          nextItem: null
        }, tQ(this._limitVelocityCreation, this._angleCreation), this._limitVelocityGradientProcessing = {
          process: KQ,
          previousItem: null,
          nextItem: null
        }, tQ(this._limitVelocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._limitVelocityGradients, ss, Qs, fs), this
      }
      removeLimitVelocityGradient(ss) {
        return this._removeFactorGradient(this._limitVelocityGradients, ss), 0 === this._limitVelocityGradients?.length && (JQ(this._limitVelocityCreation), JQ(this._limitVelocityGradientProcessing)), this
      }
      addDragGradient(ss, Qs, fs) {
        return this._dragGradients || (this._dragGradients = []), 0 === this._dragGradients.length && (this._dragCreation = {
          process: aQ,
          previousItem: null,
          nextItem: null
        }, dQ(this._dragCreation, this._colorDeadCreation), this._dragGradientProcessing = {
          process: BQ,
          previousItem: null,
          nextItem: null
        }, dQ(this._dragGradientProcessing, this._positionProcessing)), this._addFactorGradient(this._dragGradients, ss, Qs, fs), this
      }
      removeDragGradient(ss) {
        return this._removeFactorGradient(this._dragGradients, ss), 0 === this._dragGradients?.length && (JQ(this._dragCreation), JQ(this._dragGradientProcessing)), this
      }
      addStartSizeGradient(ss, Qs, fs) {
        return this._startSizeGradients || (this._startSizeGradients = []), this._addFactorGradient(this._startSizeGradients, ss, Qs, fs), this._syncStartSizeCreation(), this
      }
      removeStartSizeGradient(ss) {
        return this._removeFactorGradient(this._startSizeGradients, ss), this._syncStartSizeCreation(), this
      }
      _createRampGradientTexture() {
        if (!this._rampGradients || !this._rampGradients.length || this._rampGradientsTexture || !this._scene) return;
        const ss = new Uint8Array(4 * this._rawTextureWidth),
          Qs = Us.l.Color3[0];
        for (let fs = 0; fs < this._rawTextureWidth; fs++) {
          const ws = fs / this._rawTextureWidth;
          Ts.j.GetCurrentGradient(ws, this._rampGradients, ((Ts, ws, Ds) => {
            Us.d.LerpToRef(Ts.color, ws.color, Ds, Qs), ss[4 * fs] = 255 * Qs.r, ss[4 * fs + 1] = 255 * Qs.g, ss[4 * fs + 2] = 255 * Qs.b, ss[4 * fs + 3] = 255
          }))
        }
        this._rampGradientsTexture = ls.c.CreateRGBATexture(ss, this._rawTextureWidth, 1, this._scene, !1, !1, 1)
      }
      getRampGradients() {
        return this._rampGradients
      }
      forceRefreshGradients() {
        this._syncRampGradientTexture()
      }
      _syncRampGradientTexture() {
        this._rampGradients && (this._rampGradients.sort(((ss, Qs) => ss.gradient < Qs.gradient ? -1 : ss.gradient > Qs.gradient ? 1 : 0)), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._createRampGradientTexture())
      }
      addRampGradient(ss, Qs) {
        this._rampGradients || (this._rampGradients = []);
        const fs = new Ts.e(ss, Qs);
        return this._rampGradients.push(fs), this._syncRampGradientTexture(), this
      }
      removeRampGradient(ss) {
        return this._removeGradientAndTexture(ss, this._rampGradients, this._rampGradientsTexture), this._rampGradientsTexture = null, this._rampGradients && this._rampGradients.length > 0 && this._createRampGradientTexture(), this
      }
      addColorGradient(ss, Qs, fs) {
        this._colorGradients || (this._colorGradients = []), 0 === this._colorGradients.length && (this._colorCreation.process = Rs, this._colorProcessing.process = Ps);
        const ws = new Ts.b(ss, Qs, fs);
        return this._colorGradients.push(ws), this._colorGradients.sort(((ss, Qs) => ss.gradient < Qs.gradient ? -1 : ss.gradient > Qs.gradient ? 1 : 0)), this
      }
      removeColorGradient(ss) {
        if (!this._colorGradients) return this;
        let Qs = 0;
        for (const fs of this._colorGradients) {
          if (fs.gradient === ss) {
            this._colorGradients.splice(Qs, 1);
            break
          }
          Qs++
        }
        return 0 === this._colorGradients.length && (this._colorCreation.process = Ws, this._colorProcessing.process = os), this
      }
      resetDrawCache() {
        if (this._drawWrappers) {
          for (const ss of this._drawWrappers)
            if (ss)
              for (const Qs of ss) Qs?.dispose();
          this._drawWrappers = []
        }
      }
      _fetchR(ss, Qs, fs, Ts, ws) {
        return ws[4 * (((ss = .5 * Math.abs(ss) + .5) * fs % fs | 0) + ((Qs = .5 * Math.abs(Qs) + .5) * Ts % Ts | 0) * fs)] / 255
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
          Qs = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
        this._vertexData = new Float32Array(this._capacity * Qs), this._vertexBuffer = new Ks.c(ss, this._vertexData, !0, Qs);
        let fs = 0;
        const Ts = this._vertexBuffer.createVertexBuffer(Ks.n.PositionKind, fs, 3, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[Ks.n.PositionKind] = Ts, fs += 3;
        const ws = this._vertexBuffer.createVertexBuffer(Ks.n.ColorKind, fs, 4, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[Ks.n.ColorKind] = ws, fs += 4;
        const Ds = this._vertexBuffer.createVertexBuffer("angle", fs, 1, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.angle = Ds, fs += 1;
        const ls = this._vertexBuffer.createVertexBuffer("size", fs, 2, this._vertexBufferSize, this._useInstancing);
        if (this._vertexBuffers.size = ls, fs += 2, this._isAnimationSheetEnabled) {
          const ss = this._vertexBuffer.createVertexBuffer("cellIndex", fs, 1, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.cellIndex = ss, fs += 1
        }
        if (!this._isBillboardBased || 8 === this.billboardMode || 9 === this.billboardMode) {
          const ss = this._vertexBuffer.createVertexBuffer("direction", fs, 3, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.direction = ss, fs += 3
        }
        if (this._useRampGradients) {
          const ss = this._vertexBuffer.createVertexBuffer("remapData", fs, 4, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.remapData = ss, fs += 4
        }
        let Fs;
        if (this._useInstancing) {
          const Qs = new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]);
          this._spriteBuffer = new Ks.c(ss, Qs, !1, 2), Fs = this._spriteBuffer.createVertexBuffer("offset", 0, 2)
        } else Fs = this._vertexBuffer.createVertexBuffer("offset", fs, 2, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.offset = Fs, this.resetDrawCache()
      }
      _createIndexBuffer() {
        if (this._useInstancing) return void(this._linesIndexBufferUseInstancing = this._engine.createIndexBuffer(new Uint32Array([0, 1, 1, 3, 3, 2, 2, 0, 0, 3])));
        const ss = [],
          Qs = [];
        let fs = 0;
        for (let Ts = 0; Ts < this._capacity; Ts++) ss.push(fs), ss.push(fs + 1), ss.push(fs + 2), ss.push(fs), ss.push(fs + 2), ss.push(fs + 3), Qs.push(fs, fs + 1, fs + 1, fs + 2, fs + 2, fs + 3, fs + 3, fs, fs, fs + 3), fs += 4;
        this._indexBuffer = this._engine.createIndexBuffer(ss), this._linesIndexBuffer = this._engine.createIndexBuffer(Qs)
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
              for (let Qs = 0; Qs < this.preWarmCycles; Qs++) this.animate(!0), ss.render()
            }))
          }));
          else
            for (let Qs = 0; Qs < this.preWarmCycles; Qs++) this.animate(!0)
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
      _appendParticleVertex(ss, Qs, fs, Ts) {
        let ws = ss * this._vertexBufferSize;
        const Ks = Ds.i.rO[0].RJ(this._scene?.floatingOriginOffset || Ds.m.ZeroReadOnly);
        if (this._vertexData[ws++] = Qs.position.x + this.worldOffset.x - Ks.x, this._vertexData[ws++] = Qs.position.y + this.worldOffset.y - Ks.y, this._vertexData[ws++] = Qs.position.z + this.worldOffset.z - Ks.z, this._vertexData[ws++] = Qs.color.r, this._vertexData[ws++] = Qs.color.g, this._vertexData[ws++] = Qs.color.b, this._vertexData[ws++] = Qs.color.a, this._vertexData[ws++] = Qs.angle, this._vertexData[ws++] = Qs.scale.x * Qs.size, this._vertexData[ws++] = Qs.scale.y * Qs.size, this._isAnimationSheetEnabled && (this._vertexData[ws++] = Qs.cellIndex), this._isBillboardBased) 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexData[ws++] = Qs.direction.x, this._vertexData[ws++] = Qs.direction.y, this._vertexData[ws++] = Qs.direction.z);
        else if (Qs._properties.initialDirection) {
          let ss = Qs._properties.initialDirection;
          this.isLocal && (Ds.m.TransformNormalToRef(ss, this._emitterWorldMatrix, Ds.i.rO[0]), ss = Ds.i.rO[0]), 0 === ss.x && 0 === ss.z && (ss.x = .001), this._vertexData[ws++] = ss.x, this._vertexData[ws++] = ss.y, this._vertexData[ws++] = ss.z
        } else {
          let ss = Qs.direction;
          this.isLocal && (Ds.m.TransformNormalToRef(ss, this._emitterWorldMatrix, Ds.i.rO[0]), ss = Ds.i.rO[0]), 0 === ss.x && 0 === ss.z && (ss.x = .001), this._vertexData[ws++] = ss.x, this._vertexData[ws++] = ss.y, this._vertexData[ws++] = ss.z
        }
        this._useRampGradients && Qs.remapData && (this._vertexData[ws++] = Qs.remapData.x, this._vertexData[ws++] = Qs.remapData.y, this._vertexData[ws++] = Qs.remapData.z, this._vertexData[ws++] = Qs.remapData.w), this._useInstancing || (this._isAnimationSheetEnabled && (0 === fs ? fs = this._epsilon : 1 === fs && (fs = 1 - this._epsilon), 0 === Ts ? Ts = this._epsilon : 1 === Ts && (Ts = 1 - this._epsilon)), this._vertexData[ws++] = fs, this._vertexData[ws] = Ts)
      }
      _prepareParticle(ss) {}
      _createNewOnes(ss) {
        let Qs;
        for (let fs = 0; fs < ss && this._particles.length !== this._capacity; fs++) {
          Qs = this._createParticle(), this._particles.push(Qs);
          let ss = this._createQueueStart;
          for (; ss;) ss.process(Qs, this), ss = ss.nextItem;
          Qs._inheritParticleInfoToSubEmitters()
        }
      }
      _update(ss) {
        if (this._alive = this._particles.length > 0, this.emitter.position) {
          const ss = this.emitter;
          this._emitterWorldMatrix = ss.getWorldMatrix()
        } else {
          const ss = this.emitter;
          this._emitterWorldMatrix = Ds.c.Translation(ss.x, ss.y, ss.z)
        }
        this._emitterWorldMatrix.invertToRef(this._emitterInverseWorldMatrix), this.updateFunction(this._particles), this._createNewOnes(ss)
      }
      static _GetAttributeNamesOrOptions() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Ts = [Ks.n.PositionKind, Ks.n.ColorKind, "angle", "offset", "size"];
        return ss && Ts.push("cellIndex"), Qs || Ts.push("direction"), fs && Ts.push("remapData"), Ts
      }
      static _GetEffectCreationOptions() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Ts = ["invView", "view", "projection", "textureMask", "translationPivot", "eyePosition"];
        return (0, Ys.b)(Ts), ss && Ts.push("particlesInfos"), Qs && Ts.push("logarithmicDepthConstant"), fs && (Ts.push("vFogInfos"), Ts.push("vFogColor")), Ts
      }
      fillDefines(ss, Qs) {
        let fs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._scene && ((0, Ys.i)(this, this._scene, ss), this.applyFog && this._scene.fogEnabled && 0 !== this._scene.fogMode && ss.push("#define FOG")), this._isAnimationSheetEnabled && ss.push("#define ANIMATESHEET"), this.useLogarithmicDepth && ss.push("#define LOGARITHMICDEPTH"), Qs === Gs.BLENDMODE_MULTIPLY && ss.push("#define BLENDMULTIPLYMODE"), this.isLocal && ss.push("#define LOCAL"), this._useRampGradients && ss.push("#define RAMPGRADIENT"), this._isBillboardBased) switch (ss.push("#define BILLBOARD"), this.billboardMode) {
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
        fs && this._imageProcessingConfiguration && (this._imageProcessingConfiguration.prepareDefines(this._imageProcessingConfigurationDefines), ss.push(this._imageProcessingConfigurationDefines.toString()))
      }
      fillUniformsAttributesAndSamplerNames(ss, Qs, fs) {
        Qs.push(...uQ._GetAttributeNamesOrOptions(this._isAnimationSheetEnabled, this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode, this._useRampGradients)), ss.push(...uQ._GetEffectCreationOptions(this._isAnimationSheetEnabled, this.useLogarithmicDepth, this.applyFog)), fs.push("diffuseSampler", "rampSampler"), this._imageProcessingConfiguration && ((0, bs.i)(ss, this._imageProcessingConfigurationDefines), (0, bs.e)(fs, this._imageProcessingConfigurationDefines))
      }
      _getWrapper(ss) {
        var Qs;
        const fs = this._getCustomDrawWrapper(ss);
        if (fs?.effect) return fs;
        const Ts = [];
        this.fillDefines(Ts, ss);
        const Ds = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          Ks = rQ.e._PrepareStringDefines(Ds, Ts),
          ls = Ks ? rQ.e.GetConfiguration(Ds) : void 0;
        let Fs = this._drawWrappers[Ds];
        Fs || (Fs = this._drawWrappers[Ds] = [], 0 === Ds || this._renderPassObserver || (this._renderPassObserver = ((Qs = this._engine)._onReleaseRenderPassObservable ?? (Qs._onReleaseRenderPassObservable = new ws.e)).add((ss => {
          const Qs = this._drawWrappers[ss];
          if (Qs) {
            for (const ss of Qs) ss?.dispose();
            delete this._drawWrappers[ss]
          }
        }))));
        let vs = Fs[ss];
        vs || (vs = new zs.d(this._engine), vs.drawContext && (vs.drawContext.useInstancing = this._useInstancing), Fs[ss] = vs);
        const Us = Ts.join("\n");
        if (vs.defines !== Us) {
          const ss = [],
            Qs = [],
            fs = [];
          this.fillUniformsAttributesAndSamplerNames(Qs, ss, fs), Ks && (Qs.push("cameraInfo", "objectId", "meshBlendTag", "geometryZeroAlphaDiscard"), this.isLocal && void 0 !== ls?.defines.PREPASS_LOCAL_POSITION_INDEX && Qs.push("inverseEmitterWM", "geometryWorldOffset")), vs.setEffect(this._engine.createEffect("particles", {
            attributes: ss,
            uniformsNames: Qs,
            samplers: fs,
            defines: Us,
            shaderLanguage: this._shaderLanguage,
            multiTarget: Ks,
            indexParameters: Ks ? {
              buffersCount: ls?._mrtCount ?? 0
            } : void 0
          }, this._engine), Us)
        }
        return vs
      }
      _bindGeometryRendering(ss) {
        const Qs = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          fs = rQ.e.GetConfiguration(Qs);
        if (!fs?._defines) return;
        ss.setFloat("objectId", 0), ss.setInt("meshBlendTag", 0);
        const Ts = this._scene?.activeCamera;
        if (ss.setFloat2("cameraInfo", Ts?.minZ ?? 0, Ts?.maxZ ?? 1), this.isLocal && void 0 !== fs.defines.PREPASS_LOCAL_POSITION_INDEX) {
          ss.setMatrix("inverseEmitterWM", this._emitterInverseWorldMatrix);
          const Qs = this.worldOffset.subtractToRef(this._scene?.floatingOriginOffset || Ds.m.ZeroReadOnly, Ds.i.rO[0]);
          ss.setVector3("geometryWorldOffset", Qs)
        }
      }
      animate() {
        let ss, Qs = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._started && !this.paused) {
          if (!Qs && this._scene) {
            if (!this.isReady()) return;
            if (this._currentRenderId === this._scene.getFrameId()) return;
            this._currentRenderId = this._scene.getFrameId()
          }
          if (this._scaledUpdateSpeed = this.updateSpeed * (Qs ? this.preWarmStepOffset : this._scene?.getAnimationRatio() || 1), this.manualEmitCount > -1) ss = this.manualEmitCount, this._newPartsExcess = 0, this.manualEmitCount = 0;
          else {
            const Qs = this._calculateEmitRate();
            ss = Qs * this._scaledUpdateSpeed | 0, this._newPartsExcess += Qs * this._scaledUpdateSpeed - ss
          }
          if (this._newPartsExcess > 1 && (ss += this._newPartsExcess | 0, this._newPartsExcess -= this._newPartsExcess | 0), this._alive = !1, this._stopped ? ss = 0 : (this._actualFrame += this._scaledUpdateSpeed, this.targetStopDuration && this._actualFrame >= this.targetStopDuration && this.stop()), this._update(ss), this._stopped && (this._alive || (this._started = !1, this.onAnimationEnd && this.onAnimationEnd(), this.disposeOnStop && this._scene && this._scene._toBeDisposed.push(this))), !Qs) {
            let ss = 0;
            for (let Qs = 0; Qs < this._particles.length; Qs++) {
              const fs = this._particles[Qs];
              this._appendParticleVertices(ss, fs), ss += this._useInstancing ? 1 : 4
            }
            if (this._vertexBuffer)
              if (this._useFixedCapacityForSnapshot) {
                const ss = this._vertexBufferSize * (this._useInstancing ? 1 : 4),
                  Qs = this._particles.length;
                Qs < this._fixedCapacityHighWaterMark && this._vertexData.fill(0, Qs * ss, this._fixedCapacityHighWaterMark * ss), this._fixedCapacityHighWaterMark = Qs, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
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
          const Qs = this._actualFrame / this.targetStopDuration;
          Ts.j.GetCurrentGradient(Qs, this._emitRateGradients, ((Qs, fs, Ts) => {
            Qs !== this._currentEmitRateGradient && (this._currentEmitRate1 = this._currentEmitRate2, this._currentEmitRate2 = fs.getFactor(), this._currentEmitRateGradient = Qs), ss = (0, Bs.Lerp)(this._currentEmitRate1, this._currentEmitRate2, Ts)
          }))
        }
        return ss
      }
      _appendParticleVertices(ss, Qs) {
        this._appendParticleVertex(ss++, Qs, 0, 0), this._useInstancing || (this._appendParticleVertex(ss++, Qs, 1, 0), this._appendParticleVertex(ss++, Qs, 1, 1), this._appendParticleVertex(ss, Qs, 0, 1))
      }
      rebuild() {
        this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._createIndexBuffer(), this._spriteBuffer?._rebuild(), this._createVertexBuffers(), this.resetDrawCache()
      }
      async _initShaderSourceAsync() {
        this._engine.isWebGPU && !uQ.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([fs.e(670).then((() => fs(65187))), fs.e(664).then((() => fs(65191)))])) : await Promise.all([fs.e(653).then((() => fs(65197))), Promise.all([fs.e(646), fs.e(679)]).then((() => fs(65200)))]), this._shadersLoaded = !0
      }
      isReady() {
        if (!this._shadersLoaded) return !1;
        if (!this.emitter || this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady() || !this.particleTexture || !this.particleTexture.isReady()) return !1;
        if (this.blendMode !== Gs.BLENDMODE_MULTIPLYADD) {
          if (!this._getWrapper(this.blendMode).effect.isReady()) return !1
        } else {
          if (!this._getWrapper(Gs.BLENDMODE_MULTIPLY).effect.isReady()) return !1;
          if (!this._getWrapper(Gs.BLENDMODE_ADD).effect.isReady()) return !1
        }
        return !0
      }
      _render(ss) {
        const Qs = this._getWrapper(ss),
          fs = Qs.effect,
          Ts = this._engine;
        Ts.enableEffect(Qs);
        const ws = this.defaultViewMatrix ?? this._scene.getViewMatrix();
        fs.setTexture("diffuseSampler", this.particleTexture), fs.setMatrix("view", ws);
        const Ks = this.defaultProjectionMatrix ?? this._scene.getProjectionMatrix();
        if (fs.setMatrix("projection", Ks), this._isAnimationSheetEnabled && this.particleTexture) {
          const ss = this.particleTexture.getBaseSize();
          fs.setFloat3("particlesInfos", this.spriteCellWidth / ss.width, this.spriteCellHeight / ss.height, this.spriteCellWidth / ss.width)
        }
        if (fs.setVector2("translationPivot", this.translationPivot), fs.setFloat4("textureMask", this.textureMask.r, this.textureMask.g, this.textureMask.b, this.textureMask.a), this._isBillboardBased && this._scene) {
          const ss = this._scene.activeCamera;
          fs.setVector3("eyePosition", ss.globalPosition)
        }
        this._rampGradientsTexture && (this._rampGradients && this._rampGradients.length || (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), fs.setTexture("rampSampler", this._rampGradientsTexture));
        const ls = fs.defines;
        this._scene && ((0, Ys.e)(fs, this, this._scene), this.applyFog && (0, gs.h)(this._scene, void 0, fs)), ls.indexOf("#define BILLBOARDMODE_ALL") >= 0 && (ws.invertToRef(Ds.i.Matrix[0]), fs.setMatrix("invView", Ds.i.Matrix[0])), fs._multiTarget && this._bindGeometryRendering(fs), void 0 !== this._vertexArrayObject ? this._scene?.forceWireframe ? Ts.bindBuffers(this._vertexBuffers, this._linesIndexBufferUseInstancing, fs) : (this._vertexArrayObject || (this._vertexArrayObject = this._engine.recordVertexArrayObject(this._vertexBuffers, this._indexBuffer, fs)), this._engine.bindVertexArrayObject(this._vertexArrayObject, this._indexBuffer)) : this._indexBuffer ? Ts.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBuffer : this._indexBuffer, fs) : Ts.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBufferUseInstancing : null, fs), this.useLogarithmicDepth && this._scene && (0, gs.t)(ls, fs, this._scene), this._imageProcessingConfiguration && !this._imageProcessingConfiguration.applyByPostProcess && this._imageProcessingConfiguration.bind(fs), this._setEngineBasedOnBlendMode(ss), fs._multiTarget && rQ.e._BindZeroAlphaDiscard(Ts, fs);
        let Fs = !1;
        try {
          rQ.e._BindAttachmentsForEffect(Ts, fs) && (this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.notifyObservers(fs), this._useInstancing ? this._scene?.forceWireframe ? Ts.drawElementsType(6, 0, 10, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : Ts.drawArraysType(7, 0, 4, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : this._scene?.forceWireframe ? Ts.drawElementsType(1, 0, 10 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)) : Ts.drawElementsType(0, 0, 6 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)), Fs = !0)
        } finally {
          rQ.e._RestoreAttachments(Ts)
        }
        return Fs ? this._particles.length : 0
      }
      render() {
        if (!this.isReady() || !this._particles.length && !this._useFixedCapacityForSnapshot) return 0;
        const ss = this._engine;
        let Qs;
        return ss.setState && (ss.setState(!1), this.forceDepthWrite && ss.setDepthWrite(!0)), Qs = this.blendMode === Gs.BLENDMODE_MULTIPLYADD ? this._render(Gs.BLENDMODE_MULTIPLY) + this._render(Gs.BLENDMODE_ADD) : this._render(this.blendMode), this._engine.unbindInstanceAttributes(), this._engine.setAlphaMode(0), Qs
      }
      _onDispose() {}
      dispose() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this._engine._onReleaseRenderPassObservable?.remove(this._renderPassObserver), this._renderPassObserver = null, this.resetDrawCache(), this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._indexBuffer && (this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null), this._linesIndexBuffer && (this._engine._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null), this._linesIndexBufferUseInstancing && (this._engine._releaseBuffer(this._linesIndexBufferUseInstancing), this._linesIndexBufferUseInstancing = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayObject = null), ss && this.particleTexture && (this.particleTexture.dispose(), this.particleTexture = null), ss && this.noiseTexture && (this.noiseTexture.dispose(), this.noiseTexture = null), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._onDispose(Qs, fs), this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.clear(), this._scene) {
          const ss = this._scene.Lk.indexOf(this);
          ss > -1 && this._scene.Lk.splice(ss, 1), this._scene._activeParticleSystems.dispose()
        }
        this.sV.notifyObservers(this), this.sV.clear(), this.onStoppedObservable.clear(), this.onStartedObservable.clear(), this.reset(), this._isDisposed = !0
      }
    }
    uQ.ForceGLSL = !1;
    var IQ, pQ = fs(39095);
    ! function(ss) {
      ss[ss.ATTACHED = 0] = "ATTACHED", ss[ss.END = 1] = "END"
    }(IQ || (IQ = {}));
    class xQ {
      constructor(ss) {
        if (this.particleSystem = ss, this.type = 1, this.inheritDirection = !1, this.inheritedVelocityAmount = 0, !ss.emitter || !ss.emitter.dispose) {
          const Qs = (0, pQ.d)("BABYLON.AbstractMesh");
          ss.emitter = new Qs("SubemitterSystemEmitter", ss.Rm()), ss._disposeEmitterOnDispose = !0
        }
      }
      clone() {
        let ss = this.particleSystem.emitter;
        if (ss) {
          if (ss instanceof Ds.m) ss = ss.clone();
          else if (-1 !== ss.getClassName().indexOf("Mesh")) {
            ss = new((0, pQ.d)("BABYLON.Mesh"))("", ss.Rm()), ss.isVisible = !1
          }
        } else ss = new Ds.m;
        const Qs = new xQ(this.particleSystem.clone(this.particleSystem.name, ss));
        return Qs.particleSystem.name += "Clone", Qs.type = this.type, Qs.inheritDirection = this.inheritDirection, Qs.inheritedVelocityAmount = this.inheritedVelocityAmount, Qs.particleSystem._disposeEmitterOnDispose = !0, Qs.particleSystem.disposeOnStop = !0, Qs
      }
      serialize() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Qs = {};
        return Qs.type = this.type, Qs.inheritDirection = this.inheritDirection, Qs.inheritedVelocityAmount = this.inheritedVelocityAmount, Qs.particleSystem = this.particleSystem.serialize(ss), Qs
      }
      static _ParseParticleSystem(ss, Qs, fs) {
        throw (0, qs.i)("ParseParticle")
      }
      static Parse(ss, Qs, fs) {
        const Ts = ss.particleSystem,
          ws = new xQ(xQ._ParseParticleSystem(Ts, Qs, fs, !0));
        return ws.type = ss.type, ws.inheritDirection = ss.inheritDirection, ws.inheritedVelocityAmount = ss.inheritedVelocityAmount, ws.particleSystem._isSubEmitter = !0, ws
      }
      dispose() {
        this.particleSystem.dispose()
      }
    }
    var qQ = fs(42294),
      mQ = fs(42422);
    const iQ = () => {};
    class VQ {
      constructor() {
        this.particlePositionGenerator = iQ, this.particleDestinationGenerator = iQ, this.particleDirectionGenerator = iQ
      }
      startDirectionFunction(ss, Qs, fs, Ts) {
        const ws = Ds.i.rO[0];
        if (this.particleDirectionGenerator && this.particleDirectionGenerator !== iQ) this.particleDirectionGenerator(-1, fs, ws);
        else if (this.particleDestinationGenerator && this.particleDestinationGenerator !== iQ) {
          this.particleDestinationGenerator(-1, fs, ws);
          const ss = Ds.i.rO[1];
          ws.subtractToRef(fs.position, ss), ss.scaleToRef(1 / fs.lifeTime, ws)
        } else ws.set(0, 0, 0);
        Ts ? Qs.RJ(ws) : Ds.m.TransformNormalToRef(ws, ss, Qs)
      }
      startPositionFunction(ss, Qs, fs, Ts) {
        const ws = Ds.i.rO[0];
        this.particlePositionGenerator && this.particlePositionGenerator !== iQ ? this.particlePositionGenerator(-1, fs, ws) : ws.set(0, 0, 0), Ts ? Qs.RJ(ws) : Ds.m.TransformCoordinatesToRef(ws, ss, Qs)
      }
      clone() {
        const ss = new VQ;
        return as.e.DeepCopy(this, ss), ss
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
    const EQ = Ds.m.Zero(),
      zQ = Ds.m.Zero(),
      YQ = Ds.m.Zero();
    class gQ {
      constructor() {
        this.strength = 0, this.position = Ds.m.Zero()
      }
      _processParticle(ss, Qs) {
        this.position.subtractToRef(ss.position, EQ);
        const fs = EQ.lengthSquared() + 1;
        EQ.normalize().scaleToRef(this.strength / fs, zQ), zQ.scaleToRef(Qs._tempScaledUpdateSpeed, YQ), ss.direction.addInPlace(YQ)
      }
      serialize() {
        return {
          position: this.position.aDs(),
          strength: this.strength
        }
      }
    }
    const bQ = ["level", "hasAlpha", "getAlphaFromRGB", "gammaSpace", "coordinatesIndex", "coordinatesMode", "wrapU", "wrapV", "wrapR", "anisotropicFilteringLevel", "uOffset", "vOffset", "uScale", "vScale", "uAng", "vAng", "wAng", "uRotationCenter", "vRotationCenter", "wRotationCenter"];
    class WQ extends uQ {
      constructor() {
        super(...arguments), this._disposeEmitterOnDispose = !1, this.doNotSerialize = !1, this.canStart = () => !0, this._flowMap = null, this._flowMapUpdate = null, this._source = null, this._blockReference = 0, this.flowMapStrength = 1, this._attractorUpdate = null, this.metadata = null, this._emitFromParticle = ss => {
          if (!this._subEmitters || 0 === this._subEmitters.length) return;
          const Qs = Math.floor(Math.random() * this._subEmitters.length);
          for (const fs of this._subEmitters[Qs])
            if (1 === fs.type) {
              const Qs = fs.clone();
              ss._inheritParticleInfoToSubEmitter(Qs), Qs.particleSystem._rootParticleSystem = this, this.activeSubSystems.push(Qs.particleSystem), Qs.particleSystem.start()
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
        this._flowMap !== ss && (this._flowMap = ss, this._flowMapUpdate && (JQ(this._flowMapUpdate), this._flowMapUpdate = null), ss && (this._flowMapUpdate = {
          process: ss => {
            const Qs = this.Rm()?.getTransformMatrix();
            this._flowMap._processParticle(ss, this.flowMapStrength * this._tempScaledUpdateSpeed, Qs)
          },
          previousItem: null,
          nextItem: null
        }, tQ(this._flowMapUpdate, this._directionProcessing)))
      }
      addAttractor(ss) {
        super.addAttractor(ss), 1 === this._attractors.length && (this._attractorUpdate = {
          process: ss => {
            for (const Qs of this._attractors) Qs._processParticle(ss, this)
          },
          previousItem: null,
          nextItem: null
        }, tQ(this._attractorUpdate, this._directionProcessing))
      }
      removeAttractor(ss) {
        super.removeAttractor(ss), 0 === this._attractors.length && this._attractorUpdate && JQ(this._attractorUpdate)
      }
      start() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
        this.canStart() && super.start(ss)
      }
      _prepareSubEmitterInternalArray() {
        if (this._subEmitters = new Array, this.subEmitters)
          for (const ss of this.subEmitters) ss instanceof WQ ? this._subEmitters.push([new xQ(ss)]) : ss instanceof xQ ? this._subEmitters.push([ss]) : ss instanceof Array && this._subEmitters.push(ss)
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
          const Qs = this._subEmitters[Math.floor(Math.random() * this._subEmitters.length)];
          ss._properties.attachedSubEmitters = [];
          for (const fs of Qs)
            if (0 === fs.type) {
              const Qs = fs.clone();
              ss._properties.attachedSubEmitters.push(Qs), Qs.particleSystem.start()
            }
        }
      }
      _onDispose() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._removeFromRoot(), this.subEmitters && !this._subEmitters && this._prepareSubEmitterInternalArray(), ss && this.particles)
          for (const fs of this.particles)
            if (fs._properties.attachedSubEmitters)
              for (let ss = fs._properties.attachedSubEmitters.length - 1; ss >= 0; ss -= 1) fs._properties.attachedSubEmitters[ss].dispose();
        if (Qs && this.activeSubSystems)
          for (let fs = this.activeSubSystems.length - 1; fs >= 0; fs -= 1) this.activeSubSystems[fs].dispose();
        if (this._subEmitters && this._subEmitters.length) {
          for (let ss = 0; ss < this._subEmitters.length; ss++)
            for (const Qs of this._subEmitters[ss]) Qs.dispose();
          this._subEmitters = [], this.subEmitters = []
        }
        this._disposeEmitterOnDispose && this.emitter && this.emitter.dispose && this.emitter.dispose(!0)
      }
      static _Parse(ss, Qs, fs, Ts) {
        let ws;
        ws = fs instanceof qQ.c ? null : fs;
        const Ks = (0, pQ.d)("BABYLON.Texture");
        if (Ks && ws)
          if (ss.texture) Qs.particleTexture = Ks.Parse(ss.texture, ws, Ts);
          else if (ss.textureName) {
          const fs = ss.textureSettings;
          if (Qs.particleTexture = new Ks(Ts + ss.textureName, ws, !1, void 0 === ss.invertY || ss.invertY, fs ? fs.samplingMode : void 0), Qs.particleTexture.name = ss.textureName, fs) {
            const ss = Qs.particleTexture;
            for (const Qs of bQ) void 0 !== fs[Qs] && (ss[Qs] = fs[Qs])
          }
        }
        if (ss.emitterId || 0 === ss.emitterId || void 0 !== ss.emitter ? (ss.emitterId || 0 === ss.emitterId) && ws ? (Qs.emitter = ws.getLastMeshById(ss.emitterId), Qs.emitter || (Qs.emitter = Ds.m.Zero())) : Qs.emitter = Ds.m.FromArray(ss.emitter) : Qs.emitter = Ds.m.Zero(), Qs.isLocal = !!ss.isLocal, void 0 !== ss.renderingGroupId && (Qs.renderingGroupId = ss.renderingGroupId), void 0 !== ss.isBillboardBased && (Qs.isBillboardBased = ss.isBillboardBased), void 0 !== ss.billboardMode && (Qs.billboardMode = ss.billboardMode), void 0 !== ss.useLogarithmicDepth && (Qs.useLogarithmicDepth = ss.useLogarithmicDepth), ss.animations) {
          for (let fs = 0; fs < ss.animations.length; fs++) {
            const Ts = ss.animations[fs],
              ws = (0, pQ.d)("BABYLON.Animation");
            ws && Qs.animations.push(ws.Parse(Ts))
          }
          Qs.beginAnimationOnStart = ss.beginAnimationOnStart, Qs.beginAnimationFrom = ss.beginAnimationFrom, Qs.beginAnimationTo = ss.beginAnimationTo, Qs.beginAnimationLoop = ss.beginAnimationLoop
        }
        if (ss.autoAnimate && ws && ws.beginAnimation(Qs, ss.autoAnimateFrom, ss.autoAnimateTo, ss.autoAnimateLoop, ss.autoAnimateSpeed || 1), Qs.startDelay = 0 | ss.startDelay, Qs.minAngularSpeed = ss.minAngularSpeed, Qs.maxAngularSpeed = ss.maxAngularSpeed, Qs.minSize = ss.minSize, Qs.maxSize = ss.maxSize, ss.minScaleX && (Qs.minScaleX = ss.minScaleX, Qs.maxScaleX = ss.maxScaleX, Qs.minScaleY = ss.minScaleY, Qs.maxScaleY = ss.maxScaleY), void 0 !== ss.preWarmCycles && (Qs.preWarmCycles = ss.preWarmCycles, Qs.preWarmStepOffset = ss.preWarmStepOffset), void 0 !== ss.minInitialRotation && (Qs.minInitialRotation = ss.minInitialRotation, Qs.maxInitialRotation = ss.maxInitialRotation), Qs.minLifeTime = ss.minLifeTime, Qs.maxLifeTime = ss.maxLifeTime, Qs.minEmitPower = ss.minEmitPower, Qs.maxEmitPower = ss.maxEmitPower, Qs.emitRate = ss.emitRate, Qs.gravity = Ds.m.FromArray(ss.gravity), ss.noiseStrength && (Qs.noiseStrength = Ds.m.FromArray(ss.noiseStrength)), Qs.color1 = Us.e.FromArray(ss.color1), Qs.color2 = Us.e.FromArray(ss.color2), Qs.colorDead = Us.e.FromArray(ss.colorDead), Qs.updateSpeed = ss.updateSpeed, Qs.targetStopDuration = ss.targetStopDuration, Qs.blendMode = ss.blendMode, ss.colorGradients)
          for (const Ds of ss.colorGradients) Qs.addColorGradient(Ds.gradient, Us.e.FromArray(Ds.color1), Ds.color2 ? Us.e.FromArray(Ds.color2) : void 0);
        if (ss.rampGradients) {
          for (const fs of ss.rampGradients) Qs.addRampGradient(fs.gradient, Us.d.FromArray(fs.color));
          Qs.useRampGradients = ss.useRampGradients
        }
        if (ss.colorRemapGradients)
          for (const Ds of ss.colorRemapGradients) Qs.addColorRemapGradient(Ds.gradient, void 0 !== Ds.factor1 ? Ds.factor1 : Ds.factor, Ds.factor2);
        if (ss.alphaRemapGradients)
          for (const Ds of ss.alphaRemapGradients) Qs.addAlphaRemapGradient(Ds.gradient, void 0 !== Ds.factor1 ? Ds.factor1 : Ds.factor, Ds.factor2);
        if (ss.sizeGradients)
          for (const Ds of ss.sizeGradients) Qs.addSizeGradient(Ds.gradient, void 0 !== Ds.factor1 ? Ds.factor1 : Ds.factor, Ds.factor2);
        if (ss.angularSpeedGradients)
          for (const Ds of ss.angularSpeedGradients) Qs.addAngularSpeedGradient(Ds.gradient, void 0 !== Ds.factor1 ? Ds.factor1 : Ds.factor, Ds.factor2);
        if (ss.velocityGradients)
          for (const Ds of ss.velocityGradients) Qs.addVelocityGradient(Ds.gradient, void 0 !== Ds.factor1 ? Ds.factor1 : Ds.factor, Ds.factor2);
        if (ss.dragGradients)
          for (const Ds of ss.dragGradients) Qs.addDragGradient(Ds.gradient, void 0 !== Ds.factor1 ? Ds.factor1 : Ds.factor, Ds.factor2);
        if (ss.emitRateGradients)
          for (const Ds of ss.emitRateGradients) Qs.addEmitRateGradient(Ds.gradient, void 0 !== Ds.factor1 ? Ds.factor1 : Ds.factor, Ds.factor2);
        if (ss.startSizeGradients)
          for (const Ds of ss.startSizeGradients) Qs.addStartSizeGradient(Ds.gradient, void 0 !== Ds.factor1 ? Ds.factor1 : Ds.factor, Ds.factor2);
        if (ss.lifeTimeGradients)
          for (const Ds of ss.lifeTimeGradients) Qs.addLifeTimeGradient(Ds.gradient, void 0 !== Ds.factor1 ? Ds.factor1 : Ds.factor, Ds.factor2);
        if (ss.limitVelocityGradients) {
          for (const fs of ss.limitVelocityGradients) Qs.addLimitVelocityGradient(fs.gradient, void 0 !== fs.factor1 ? fs.factor1 : fs.factor, fs.factor2);
          Qs.limitVelocityDamping = ss.limitVelocityDamping
        }
        if (ss.noiseTexture && ws) {
          const fs = (0, pQ.d)("BABYLON.ProceduralTexture");
          Qs.noiseTexture = fs.Parse(ss.noiseTexture, ws, Ts)
        }
        let ls;
        if (ss.particleEmitterType) {
          switch (ss.particleEmitterType.type) {
            case "SphereParticleEmitter":
              ls = new Ms;
              break;
            case "SphereDirectedParticleEmitter":
              ls = new ys;
              break;
            case "ConeEmitter":
            case "ConeParticleEmitter":
              ls = new ns;
              break;
            case "ConeDirectedParticleEmitter":
              ls = new Ns;
              break;
            case "CylinderParticleEmitter":
              ls = new es.g;
              break;
            case "CylinderDirectedParticleEmitter":
              ls = new es.c;
              break;
            case "HemisphericParticleEmitter":
              ls = new As;
              break;
            case "PointParticleEmitter":
              ls = new Os;
              break;
            case "MeshParticleEmitter":
              ls = new cs;
              break;
            case "CustomParticleEmitter":
              ls = new VQ;
              break;
            default:
              ls = new Hs.c
          }
          ls.parse(ss.particleEmitterType, ws)
        } else ls = new Hs.c, ls.parse(ss, ws);
        Qs.particleEmitterType = ls, Qs.startSpriteCellID = ss.startSpriteCellID, Qs.endSpriteCellID = ss.endSpriteCellID, Qs.spriteCellLoop = ss.spriteCellLoop ?? !0, Qs.spriteCellWidth = ss.spriteCellWidth, Qs.spriteCellHeight = ss.spriteCellHeight, Qs.spriteCellChangeSpeed = ss.spriteCellChangeSpeed, Qs.spriteRandomStartCell = ss.spriteRandomStartCell, Qs.disposeOnStop = ss.disposeOnStop ?? !1, Qs.manualEmitCount = ss.manualEmitCount ?? -1
      }
      static Parse(ss, Qs, fs) {
        let Ts = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          ws = arguments.length > 4 ? arguments[4] : void 0;
        const Ks = ss.name;
        let ls, Fs, vs = null,
          Hs = null;
        if (Qs instanceof qQ.c ? ls = Qs : (Fs = Qs, ls = Fs.tO()), ss.customShader && (0, qs.d)(ls.createEffectForParticles)) {
          Hs = ss.customShader;
          const Qs = Hs.shaderOptions.defines.length > 0 ? Hs.shaderOptions.defines.join("\n") : "";
          vs = ls.createEffectForParticles(Hs.shaderPath.fragmentElement, Hs.shaderOptions.uniforms, Hs.shaderOptions.samplers, Qs)
        }
        const as = new WQ(Ks, ws || ss.gH, Qs, vs, ss.isAnimationSheetEnabled);
        if (as.customShader = Hs, as._rootUrl = fs, ss.id && (as.id = ss.id), ss.subEmitters) {
          as.subEmitters = [];
          for (const Ts of ss.subEmitters) {
            const ss = [];
            for (const ws of Ts) ss.push(xQ.Parse(ws, Qs, fs));
            as.subEmitters.push(ss)
          }
        }
        if (ss.attractors)
          for (const Us of ss.attractors) {
            const ss = new gQ;
            ss.position = Ds.m.FromArray(Us.position), ss.strength = Us.strength, as.addAttractor(ss)
          }
        return WQ._Parse(ss, as, Qs, fs), ss.textureMask && (as.textureMask = Us.e.FromArray(ss.textureMask)), ss.worldOffset && (as.worldOffset = Ds.m.FromArray(ss.worldOffset)), ss.preventAutoStart && (as.preventAutoStart = ss.preventAutoStart), ss.metadata && (as.metadata = ss.metadata), Ts || as.preventAutoStart || as.start(), as
      }
      serialize() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Qs = {};
        if (WQ._Serialize(Qs, this, ss), Qs.textureMask = this.textureMask.aDs(), Qs.customShader = this.customShader, Qs.preventAutoStart = this.preventAutoStart, Qs.worldOffset = this.worldOffset.aDs(), this.metadata && (Qs.metadata = this.metadata), this.subEmitters) {
          Qs.subEmitters = [], this._subEmitters || this._prepareSubEmitterInternalArray();
          for (const fs of this._subEmitters) {
            const Ts = [];
            for (const Qs of fs) Qs.particleSystem.doNotSerialize || Ts.push(Qs.serialize(ss));
            Qs.subEmitters.push(Ts)
          }
        }
        if (this._attractors && this._attractors.length) {
          Qs.attractors = [];
          for (const ss of this._attractors) Qs.attractors.push(ss.serialize())
        }
        return Qs
      }
      static _Serialize(ss, Qs, fs) {
        if (ss.name = Qs.name, ss.id = Qs.id, ss.gH = Qs.getCapacity(), ss.disposeOnStop = Qs.disposeOnStop, ss.manualEmitCount = Qs.manualEmitCount, Qs.emitter.position) {
          const fs = Qs.emitter;
          ss.emitterId = fs.id
        } else {
          const fs = Qs.emitter;
          ss.emitter = fs.aDs()
        }
        if (Qs.particleEmitterType && (ss.particleEmitterType = Qs.particleEmitterType.serialize()), Qs.particleTexture)
          if (fs) ss.texture = Qs.particleTexture.serialize();
          else {
            const fs = Qs.particleTexture;
            ss.textureName = Qs.particleTexture.name, ss.invertY = !!fs._invertY;
            const Ts = {};
            for (const ss of bQ) Ts[ss] = fs[ss];
            Ts.samplingMode = fs.samplingMode, ss.textureSettings = Ts
          } ss.isLocal = Qs.isLocal, mQ.e.AppendSerializedAnimations(Qs, ss), ss.beginAnimationOnStart = Qs.beginAnimationOnStart, ss.beginAnimationFrom = Qs.beginAnimationFrom, ss.beginAnimationTo = Qs.beginAnimationTo, ss.beginAnimationLoop = Qs.beginAnimationLoop, ss.startDelay = Qs.startDelay, ss.renderingGroupId = Qs.renderingGroupId, ss.isBillboardBased = Qs.isBillboardBased, ss.billboardMode = Qs.billboardMode, ss.minAngularSpeed = Qs.minAngularSpeed, ss.maxAngularSpeed = Qs.maxAngularSpeed, ss.minSize = Qs.minSize, ss.maxSize = Qs.maxSize, ss.minScaleX = Qs.minScaleX, ss.maxScaleX = Qs.maxScaleX, ss.minScaleY = Qs.minScaleY, ss.maxScaleY = Qs.maxScaleY, ss.minEmitPower = Qs.minEmitPower, ss.maxEmitPower = Qs.maxEmitPower, ss.minLifeTime = Qs.minLifeTime, ss.maxLifeTime = Qs.maxLifeTime, ss.emitRate = Qs.emitRate, ss.gravity = Qs.gravity.aDs(), ss.noiseStrength = Qs.noiseStrength.aDs(), ss.color1 = Qs.color1.aDs(), ss.color2 = Qs.color2.aDs(), ss.colorDead = Qs.colorDead.aDs(), ss.updateSpeed = Qs.updateSpeed, ss.targetStopDuration = Qs.targetStopDuration, ss.blendMode = Qs.blendMode, ss.preWarmCycles = Qs.preWarmCycles, ss.preWarmStepOffset = Qs.preWarmStepOffset, ss.minInitialRotation = Qs.minInitialRotation, ss.maxInitialRotation = Qs.maxInitialRotation, ss.startSpriteCellID = Qs.startSpriteCellID, ss.spriteCellLoop = Qs.spriteCellLoop, ss.endSpriteCellID = Qs.endSpriteCellID, ss.spriteCellChangeSpeed = Qs.spriteCellChangeSpeed, ss.spriteCellWidth = Qs.spriteCellWidth, ss.spriteCellHeight = Qs.spriteCellHeight, ss.spriteRandomStartCell = Qs.spriteRandomStartCell, ss.isAnimationSheetEnabled = Qs.isAnimationSheetEnabled, ss.useLogarithmicDepth = Qs.useLogarithmicDepth;
        const Ts = Qs.getColorGradients();
        if (Ts) {
          ss.colorGradients = [];
          for (const Qs of Ts) {
            const fs = {
              gradient: Qs.gradient,
              color1: Qs.color1.aDs()
            };
            Qs.color2 ? fs.color2 = Qs.color2.aDs() : fs.color2 = Qs.color1.aDs(), ss.colorGradients.push(fs)
          }
        }
        const ws = Qs.getRampGradients();
        if (ws) {
          ss.rampGradients = [];
          for (const Qs of ws) {
            const fs = {
              gradient: Qs.gradient,
              color: Qs.color.aDs()
            };
            ss.rampGradients.push(fs)
          }
          ss.useRampGradients = Qs.useRampGradients
        }
        const Ds = Qs.getColorRemapGradients();
        if (Ds) {
          ss.colorRemapGradients = [];
          for (const Qs of Ds) {
            const fs = {
              gradient: Qs.gradient,
              factor1: Qs.factor1
            };
            void 0 !== Qs.factor2 ? fs.factor2 = Qs.factor2 : fs.factor2 = Qs.factor1, ss.colorRemapGradients.push(fs)
          }
        }
        const Ks = Qs.getAlphaRemapGradients();
        if (Ks) {
          ss.alphaRemapGradients = [];
          for (const Qs of Ks) {
            const fs = {
              gradient: Qs.gradient,
              factor1: Qs.factor1
            };
            void 0 !== Qs.factor2 ? fs.factor2 = Qs.factor2 : fs.factor2 = Qs.factor1, ss.alphaRemapGradients.push(fs)
          }
        }
        const ls = Qs.getSizeGradients();
        if (ls) {
          ss.sizeGradients = [];
          for (const Qs of ls) {
            const fs = {
              gradient: Qs.gradient,
              factor1: Qs.factor1
            };
            void 0 !== Qs.factor2 ? fs.factor2 = Qs.factor2 : fs.factor2 = Qs.factor1, ss.sizeGradients.push(fs)
          }
        }
        const Fs = Qs.getAngularSpeedGradients();
        if (Fs) {
          ss.angularSpeedGradients = [];
          for (const Qs of Fs) {
            const fs = {
              gradient: Qs.gradient,
              factor1: Qs.factor1
            };
            void 0 !== Qs.factor2 ? fs.factor2 = Qs.factor2 : fs.factor2 = Qs.factor1, ss.angularSpeedGradients.push(fs)
          }
        }
        const vs = Qs.getVelocityGradients();
        if (vs) {
          ss.velocityGradients = [];
          for (const Qs of vs) {
            const fs = {
              gradient: Qs.gradient,
              factor1: Qs.factor1
            };
            void 0 !== Qs.factor2 ? fs.factor2 = Qs.factor2 : fs.factor2 = Qs.factor1, ss.velocityGradients.push(fs)
          }
        }
        const Us = Qs.getDragGradients();
        if (Us) {
          ss.dragGradients = [];
          for (const Qs of Us) {
            const fs = {
              gradient: Qs.gradient,
              factor1: Qs.factor1
            };
            void 0 !== Qs.factor2 ? fs.factor2 = Qs.factor2 : fs.factor2 = Qs.factor1, ss.dragGradients.push(fs)
          }
        }
        const Hs = Qs.getEmitRateGradients();
        if (Hs) {
          ss.emitRateGradients = [];
          for (const Qs of Hs) {
            const fs = {
              gradient: Qs.gradient,
              factor1: Qs.factor1
            };
            void 0 !== Qs.factor2 ? fs.factor2 = Qs.factor2 : fs.factor2 = Qs.factor1, ss.emitRateGradients.push(fs)
          }
        }
        const as = Qs.getStartSizeGradients();
        if (as) {
          ss.startSizeGradients = [];
          for (const Qs of as) {
            const fs = {
              gradient: Qs.gradient,
              factor1: Qs.factor1
            };
            void 0 !== Qs.factor2 ? fs.factor2 = Qs.factor2 : fs.factor2 = Qs.factor1, ss.startSizeGradients.push(fs)
          }
        }
        const Bs = Qs.getLifeTimeGradients();
        if (Bs) {
          ss.lifeTimeGradients = [];
          for (const Qs of Bs) {
            const fs = {
              gradient: Qs.gradient,
              factor1: Qs.factor1
            };
            void 0 !== Qs.factor2 ? fs.factor2 = Qs.factor2 : fs.factor2 = Qs.factor1, ss.lifeTimeGradients.push(fs)
          }
        }
        const Os = Qs.getLimitVelocityGradients();
        if (Os) {
          ss.limitVelocityGradients = [];
          for (const Qs of Os) {
            const fs = {
              gradient: Qs.gradient,
              factor1: Qs.factor1
            };
            void 0 !== Qs.factor2 ? fs.factor2 = Qs.factor2 : fs.factor2 = Qs.factor1, ss.limitVelocityGradients.push(fs)
          }
          ss.limitVelocityDamping = Qs.limitVelocityDamping
        }
        Qs.noiseTexture && (ss.noiseTexture = Qs.noiseTexture.serialize())
      }
      clone(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Ts = {
          ...this._customWrappers
        };
        let ws = null;
        const Ds = this._engine;
        if ((0, qs.d)(Ds.createEffectForParticles) && null != this.customShader) {
          ws = this.customShader;
          const ss = ws.shaderOptions.defines.length > 0 ? ws.shaderOptions.defines.join("\n") : "",
            Qs = Ds.createEffectForParticles(ws.shaderPath.fragmentElement, ws.shaderOptions.uniforms, ws.shaderOptions.samplers, ss);
          Ts[0] ? Ts[0].effect = Qs : this.setCustomEffect(Qs, 0)
        }
        const Ks = this.serialize(fs),
          ls = !1 === fs && this.particleTexture ? this.particleTexture.clone() : null;
        ls && (Ks.textureName = void 0);
        const Fs = WQ.Parse(Ks, this._scene || this._engine, this._rootUrl);
        return Fs.name = ss, Fs.customShader = ws, Fs._customWrappers = Ts, ls && (Fs.particleTexture = ls), void 0 === Qs && (Qs = this.emitter), this.noiseTexture && (Fs.noiseTexture = this.noiseTexture.clone()), Fs.emitter = Qs, this.preventAutoStart || Fs.start(), Fs
      }
    }
    WQ.BILLBOARDMODE_Y = 2, WQ.BILLBOARDMODE_ALL = 7, WQ.BILLBOARDMODE_STRETCHED = 8, WQ.BILLBOARDMODE_STRETCHED_LOCAL = 9;
    let XQ = !1;
    XQ || (XQ = !0, xQ._ParseParticleSystem = WQ.Parse)
  },
  54481: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      SkyMaterial: () => ns,
      _MaxColorValueForRenderTarget: () => es
    });
    var Ts = fs(42400),
      ws = fs(42406),
      Ds = fs(42422),
      Ks = fs(39044),
      ls = fs(42670),
      Fs = fs(42740),
      vs = fs(54432),
      Us = fs(43371),
      Hs = fs(42484),
      as = fs(39095),
      Bs = fs(42764),
      Os = fs(42745),
      As = fs(42728),
      Ms = fs(42719);
    class ys extends ls.c {
      constructor() {
        super(), this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.VERTEXCOLOR = !1, this.VERTEXALPHA = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.SKIPFINALCOLORCLAMP = !1, this.DITHER = !1, this.LOGARITHMICDEPTH = !1, this.SKY_RAW_HDR_OUTPUT = !1, this.rebuild()
      }
    }

    function es(ss) {
      switch (ss) {
        case vs.b.TEXTURETYPE_HALF_FLOAT:
          return 65504;
        case vs.b.TEXTURETYPE_FLOAT:
          return 3e38;
        default:
          return 1
      }
    }
    let ns = (() => {
      var ss;
      let Qs, ls, vs, as, ns, Ns, cs, Gs, Cs, ks, hs, Zs, Ls, ds, ts, rs = Fs.c,
        us = [],
        Is = [],
        ps = [],
        xs = [],
        qs = [],
        ms = [],
        is = [],
        Vs = [],
        Es = [],
        zs = [],
        Ys = [],
        gs = [],
        bs = [],
        Ws = [],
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
        UQ = [];
      return ss = class extends rs {
        constructor(ss, Qs) {
          super(ss, Qs, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.luminance = (0, Ts.l)(this, us, 1), this.turbidity = ((0, Ts.l)(this, Is), (0, Ts.l)(this, ps, 10)), this.rayleigh = ((0, Ts.l)(this, xs), (0, Ts.l)(this, qs, 2)), this.mieCoefficient = ((0, Ts.l)(this, ms), (0, Ts.l)(this, is, .005)), this.mieDirectionalG = ((0, Ts.l)(this, Vs), (0, Ts.l)(this, Es, .8)), this.distance = ((0, Ts.l)(this, zs), (0, Ts.l)(this, Ys, 500)), this.inclination = ((0, Ts.l)(this, gs), (0, Ts.l)(this, bs, .49)), this.azimuth = ((0, Ts.l)(this, Ws), (0, Ts.l)(this, Xs, .25)), this.sunPosition = ((0, Ts.l)(this, Rs), (0, Ts.l)(this, Ps, new Ks.rO(0, 100, 0))), this.useSunPosition = ((0, Ts.l)(this, os), (0, Ts.l)(this, Ss, !1)), this.cameraOffset = ((0, Ts.l)(this, sQ), (0, Ts.l)(this, QQ, Ks.rO.Zero())), this.up = ((0, Ts.l)(this, fQ), (0, Ts.l)(this, TQ, Ks.rO.Up())), this.dithering = ((0, Ts.l)(this, wQ), (0, Ts.l)(this, DQ, !1)), this.rawHdrOutput = ((0, Ts.l)(this, KQ), (0, Ts.l)(this, lQ, !1)), this.cloudiness = ((0, Ts.l)(this, FQ), (0, Ts.l)(this, vQ, 0)), this._cameraPosition = ((0, Ts.l)(this, UQ), Ks.rO.Zero()), this._skyOrientation = new Ks.Quaternion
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
        isReadyForSubMesh(Qs, fs) {
          const Ts = fs._drawWrapper;
          if (this.isFrozen && Ts.effect && Ts._wasPreviouslyReady) return !0;
          fs.materialDefines || (fs.materialDefines = new ys);
          const ws = fs.materialDefines,
            Ds = this.Rm();
          if (this._isReadyForSubMesh(fs)) return !0;
          if ((0, Ms.eb)(Qs, Ds, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, !1, ws, void 0, void 0, void 0, this._isVertexOutputInvariant), (0, Ms.S)(Qs, ws, !0, !1), ws.IMAGEPROCESSINGPOSTPROCESS !== Ds.imageProcessingConfiguration.applyByPostProcess && ws.markAsMiscDirty(), ws.DITHER !== this.dithering && ws.markAsMiscDirty(), ws.SKY_RAW_HDR_OUTPUT !== this.rawHdrOutput && ws.markAsMiscDirty(), ws.isDirty) {
            ws.markAsProcessed(), Ds.resetCachedMaterial();
            const Qs = new Os.e;
            ws.FOG && Qs.addFallback(1, "FOG"), ws.IMAGEPROCESSINGPOSTPROCESS = Ds.imageProcessingConfiguration.applyByPostProcess, ws.DITHER = this.dithering, ws.SKY_RAW_HDR_OUTPUT = this.rawHdrOutput;
            const Ts = [Us.c.PositionKind];
            ws.VERTEXCOLOR && Ts.push(Us.c.ColorKind);
            const Ks = "sky",
              ls = ["world", "viewProjection", "view", "vFogInfos", "vFogColor", "logarithmicDepthConstant", "pointSize", "luminance", "turbidity", "rayleigh", "mieCoefficient", "mieDirectionalG", "sunPosition", "cameraPosition", "cameraOffset", "up", "cloudiness", "maxColorValue"];
            (0, As.b)(ls);
            const Fs = ws.toString();
            fs.setEffect(Ds.tO().createEffect(Ks, {
              attributes: Ts,
              uniformsNames: ls,
              uniformBuffersNames: [],
              samplers: [],
              defines: Fs,
              fallbacks: Qs,
              onCompiled: this.onCompiled,
              onError: this.onError,
              shaderLanguage: this._shaderLanguage,
              extraInitializationsAsync: ss._ShaderLoader.getLoadCallback(this._shaderLanguage)
            }, Ds.tO()), ws, this._materialContext)
          }
          return !(!fs.effect || !fs.effect.isReady()) && (ws._renderId = Ds.getRenderId(), Ts._wasPreviouslyReady = !0, !0)
        }
        bindForSubMesh(ss, Qs, fs) {
          const Ts = this.Rm(),
            ws = fs.materialDefines;
          if (!ws) return;
          const Ds = fs.effect;
          if (!Ds) return;
          this._activeEffect = Ds, this.bindOnlyWorldMatrix(ss), this._activeEffect.setMatrix("viewProjection", Ts.getTransformMatrix()), this._mustRebind(Ts, Ds, fs) && ((0, As.e)(Ds, this, Ts), this.pointsCloud && this._activeEffect.setFloat("pointSize", this.pointSize), this._useLogarithmicDepth && (0, Ms.t)(ws, Ds, Ts)), Ts.fogEnabled && Qs.applyFog && Ts.fogMode !== Hs.d.FOGMODE_NONE && this._activeEffect.setMatrix("view", Ts.getViewMatrix()), (0, Ms.h)(Ts, Qs, this._activeEffect, this.rawHdrOutput);
          const ls = Ts.activeCamera;
          if (ls) {
            const ss = ls.getWorldMatrix();
            this._cameraPosition.x = ss.m[12], this._cameraPosition.y = ss.m[13], this._cameraPosition.z = ss.m[14], this._activeEffect.setVector3("cameraPosition", Ks.TmpVectors.rO[0].RJ(this._cameraPosition).MFs(Ts.floatingOriginOffset))
          }
          if (this._activeEffect.setVector3("cameraOffset", this.cameraOffset), this._activeEffect.setVector3("up", this.up), (this.rawHdrOutput || this.luminance > 0) && this._activeEffect.setFloat("luminance", this.luminance), this._activeEffect.setFloat("turbidity", this.turbidity), this._activeEffect.setFloat("rayleigh", this.rayleigh), this._activeEffect.setFloat("mieCoefficient", this.mieCoefficient), this._activeEffect.setFloat("mieDirectionalG", this.mieDirectionalG), this._activeEffect.setFloat("cloudiness", this.cloudiness), this.rawHdrOutput) {
            const ss = Ts.tO()._currentRenderTarget;
            this._activeEffect.setFloat("maxColorValue", es(ss?.texture?.type))
          }
          if (!this.useSunPosition) {
            const ss = Math.PI * (this.inclination - .5),
              Qs = 2 * Math.PI * (this.azimuth - .5);
            this.sunPosition.x = this.distance * Math.cos(Qs) * Math.cos(ss), this.sunPosition.y = this.distance * Math.sin(-ss), this.sunPosition.z = this.distance * Math.sin(Qs) * Math.cos(ss), Ks.Quaternion.FromUnitVectorsToRef(Ks.rO.UpReadOnly, this.up, this._skyOrientation), this.sunPosition.rotateByQuaternionToRef(this._skyOrientation, this.sunPosition)
          }
          this._activeEffect.setVector3("sunPosition", this.sunPosition), this._afterBind(Qs, this._activeEffect, fs)
        }
        getAnimatables() {
          return []
        }
        dispose(ss) {
          super.dispose(ss)
        }
        clone(Qs) {
          return Ds.e.Clone((() => new ss(Qs, this.Rm())), this)
        }
        serialize() {
          const ss = super.serialize();
          return ss.customType = "BABYLON.SkyMaterial", ss
        }
        getClassName() {
          return "SkyMaterial"
        }
        static Parse(Qs, fs, Ts) {
          return Ds.e.Parse((() => new ss(Qs.name, fs)), Qs, fs, Ts)
        }
      }, (() => {
        const fs = "function" === typeof Symbol && Symbol.metadata ? Object.create(rs[Symbol.metadata] ?? null) : void 0;
        Qs = [(0, ws.J)()], ls = [(0, ws.J)()], vs = [(0, ws.J)()], as = [(0, ws.J)()], ns = [(0, ws.J)()], Ns = [(0, ws.J)()], cs = [(0, ws.J)()], Gs = [(0, ws.J)()], Cs = [(0, ws.F)()], ks = [(0, ws.J)()], hs = [(0, ws.F)()], Zs = [(0, ws.F)()], Ls = [(0, ws.J)()], ds = [(0, ws.J)()], ts = [(0, ws.J)()], (0, Ts.i)(null, null, Qs, {
          kind: "field",
          name: "luminance",
          static: !1,
          private: !1,
          access: {
            has: ss => "luminance" in ss,
            get: ss => ss.luminance,
            set: (ss, Qs) => {
              ss.luminance = Qs
            }
          },
          metadata: fs
        }, us, Is), (0, Ts.i)(null, null, ls, {
          kind: "field",
          name: "turbidity",
          static: !1,
          private: !1,
          access: {
            has: ss => "turbidity" in ss,
            get: ss => ss.turbidity,
            set: (ss, Qs) => {
              ss.turbidity = Qs
            }
          },
          metadata: fs
        }, ps, xs), (0, Ts.i)(null, null, vs, {
          kind: "field",
          name: "rayleigh",
          static: !1,
          private: !1,
          access: {
            has: ss => "rayleigh" in ss,
            get: ss => ss.rayleigh,
            set: (ss, Qs) => {
              ss.rayleigh = Qs
            }
          },
          metadata: fs
        }, qs, ms), (0, Ts.i)(null, null, as, {
          kind: "field",
          name: "mieCoefficient",
          static: !1,
          private: !1,
          access: {
            has: ss => "mieCoefficient" in ss,
            get: ss => ss.mieCoefficient,
            set: (ss, Qs) => {
              ss.mieCoefficient = Qs
            }
          },
          metadata: fs
        }, is, Vs), (0, Ts.i)(null, null, ns, {
          kind: "field",
          name: "mieDirectionalG",
          static: !1,
          private: !1,
          access: {
            has: ss => "mieDirectionalG" in ss,
            get: ss => ss.mieDirectionalG,
            set: (ss, Qs) => {
              ss.mieDirectionalG = Qs
            }
          },
          metadata: fs
        }, Es, zs), (0, Ts.i)(null, null, Ns, {
          kind: "field",
          name: "distance",
          static: !1,
          private: !1,
          access: {
            has: ss => "distance" in ss,
            get: ss => ss.distance,
            set: (ss, Qs) => {
              ss.distance = Qs
            }
          },
          metadata: fs
        }, Ys, gs), (0, Ts.i)(null, null, cs, {
          kind: "field",
          name: "inclination",
          static: !1,
          private: !1,
          access: {
            has: ss => "inclination" in ss,
            get: ss => ss.inclination,
            set: (ss, Qs) => {
              ss.inclination = Qs
            }
          },
          metadata: fs
        }, bs, Ws), (0, Ts.i)(null, null, Gs, {
          kind: "field",
          name: "azimuth",
          static: !1,
          private: !1,
          access: {
            has: ss => "azimuth" in ss,
            get: ss => ss.azimuth,
            set: (ss, Qs) => {
              ss.azimuth = Qs
            }
          },
          metadata: fs
        }, Xs, Rs), (0, Ts.i)(null, null, Cs, {
          kind: "field",
          name: "sunPosition",
          static: !1,
          private: !1,
          access: {
            has: ss => "sunPosition" in ss,
            get: ss => ss.sunPosition,
            set: (ss, Qs) => {
              ss.sunPosition = Qs
            }
          },
          metadata: fs
        }, Ps, os), (0, Ts.i)(null, null, ks, {
          kind: "field",
          name: "useSunPosition",
          static: !1,
          private: !1,
          access: {
            has: ss => "useSunPosition" in ss,
            get: ss => ss.useSunPosition,
            set: (ss, Qs) => {
              ss.useSunPosition = Qs
            }
          },
          metadata: fs
        }, Ss, sQ), (0, Ts.i)(null, null, hs, {
          kind: "field",
          name: "cameraOffset",
          static: !1,
          private: !1,
          access: {
            has: ss => "cameraOffset" in ss,
            get: ss => ss.cameraOffset,
            set: (ss, Qs) => {
              ss.cameraOffset = Qs
            }
          },
          metadata: fs
        }, QQ, fQ), (0, Ts.i)(null, null, Zs, {
          kind: "field",
          name: "up",
          static: !1,
          private: !1,
          access: {
            has: ss => "up" in ss,
            get: ss => ss.up,
            set: (ss, Qs) => {
              ss.up = Qs
            }
          },
          metadata: fs
        }, TQ, wQ), (0, Ts.i)(null, null, Ls, {
          kind: "field",
          name: "dithering",
          static: !1,
          private: !1,
          access: {
            has: ss => "dithering" in ss,
            get: ss => ss.dithering,
            set: (ss, Qs) => {
              ss.dithering = Qs
            }
          },
          metadata: fs
        }, DQ, KQ), (0, Ts.i)(null, null, ds, {
          kind: "field",
          name: "rawHdrOutput",
          static: !1,
          private: !1,
          access: {
            has: ss => "rawHdrOutput" in ss,
            get: ss => ss.rawHdrOutput,
            set: (ss, Qs) => {
              ss.rawHdrOutput = Qs
            }
          },
          metadata: fs
        }, lQ, FQ), (0, Ts.i)(null, null, ts, {
          kind: "field",
          name: "cloudiness",
          static: !1,
          private: !1,
          access: {
            has: ss => "cloudiness" in ss,
            get: ss => ss.cloudiness,
            set: (ss, Qs) => {
              ss.cloudiness = Qs
            }
          },
          metadata: fs
        }, vQ, UQ), fs && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: fs
        })
      })(), ss._ShaderLoader = new Bs.e((() => [fs.e(654).then((() => fs(65204))), fs.e(647).then((() => fs(65212)))]), (() => [fs.e(671).then((() => fs(65218))), fs.e(665).then((() => fs(65225)))])), ss
    })();
    (0, as.h)("BABYLON.SkyMaterial", ns)
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);