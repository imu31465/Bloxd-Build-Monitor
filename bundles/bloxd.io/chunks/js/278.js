export const id = 278;
export const ids = [278];
export const modules = {
  53961: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Kt
    });
    var dt = bt(41921),
      qt = bt(53965);
    class Kt {
      constructor(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.maxDepth = bt, this.cKt = [], this._maxBlockCapacity = jt || 64, this._selectionContent = new dt.d(1024), this._creationFunc = tt
      }
      update(tt, jt, bt) {
        qt.c._CreateBlocks(tt, jt, bt, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
      }
      YKt(tt) {
        for (let jt = 0; jt < this.blocks.length; jt++) {
          this.blocks[jt].addEntry(tt)
        }
      }
      sZ(tt) {
        for (let jt = 0; jt < this.blocks.length; jt++) {
          this.blocks[jt].removeEntry(tt)
        }
      }
      select(tt, jt) {
        this._selectionContent.reset();
        for (let bt = 0; bt < this.blocks.length; bt++) {
          this.blocks[bt].select(tt, this._selectionContent, jt)
        }
        return jt ? this._selectionContent.concat(this.cKt) : this._selectionContent.concatWithNoDuplicate(this.cKt), this._selectionContent
      }
      intersects(tt, jt, bt) {
        this._selectionContent.reset();
        for (let dt = 0; dt < this.blocks.length; dt++) {
          this.blocks[dt].intersects(tt, jt, this._selectionContent, bt)
        }
        return bt ? this._selectionContent.concat(this.cKt) : this._selectionContent.concatWithNoDuplicate(this.cKt), this._selectionContent
      }
      intersectsRay(tt) {
        this._selectionContent.reset();
        for (let jt = 0; jt < this.blocks.length; jt++) {
          this.blocks[jt].intersectsRay(tt, this._selectionContent)
        }
        return this._selectionContent.concatWithNoDuplicate(this.cKt), this._selectionContent
      }
    }
    Kt.CreationFuncForMeshes = (tt, jt) => {
      const bt = tt.aE();
      !tt.isBlocked && bt.boundingBox.intersectsMinMax(jt.BKt, jt.zKt) && jt.entries.push(tt)
    }, Kt.CreationFuncForSubMeshes = (tt, jt) => {
      tt.aE().boundingBox.intersectsMinMax(jt.BKt, jt.zKt) && jt.entries.push(tt)
    }
  },
  53965: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Kt
    });
    var dt = bt(38548),
      qt = bt(42122);
    class Kt {
      constructor(tt, jt, bt, dt, qt, Kt) {
        this.entries = [], this.sKt = new Array, this._capacity = bt, this._depth = dt, this._maxDepth = qt, this._creationFunc = Kt, this._minPoint = tt, this._maxPoint = jt, this.sKt.push(tt.clone()), this.sKt.push(jt.clone()), this.sKt.push(tt.clone()), this.sKt[2].x = jt.x, this.sKt.push(tt.clone()), this.sKt[3].y = jt.y, this.sKt.push(tt.clone()), this.sKt[4].z = jt.z, this.sKt.push(jt.clone()), this.sKt[5].z = tt.z, this.sKt.push(jt.clone()), this.sKt[6].x = tt.x, this.sKt.push(jt.clone()), this.sKt[7].y = tt.y
      }
      get EJ() {
        return this._capacity
      }
      get BKt() {
        return this._minPoint
      }
      get zKt() {
        return this._maxPoint
      }
      addEntry(tt) {
        if (this.blocks)
          for (let jt = 0; jt < this.blocks.length; jt++) {
            this.blocks[jt].addEntry(tt)
          } else this._creationFunc(tt, this), this.entries.length > this.EJ && this._depth < this._maxDepth && this.createInnerBlocks()
      }
      removeEntry(tt) {
        if (this.blocks) {
          for (let jt = 0; jt < this.blocks.length; jt++) {
            this.blocks[jt].removeEntry(tt)
          }
          return
        }
        const jt = this.entries.indexOf(tt);
        jt > -1 && this.entries.splice(jt, 1)
      }
      addEntries(tt) {
        for (let jt = 0; jt < tt.length; jt++) {
          const bt = tt[jt];
          this.addEntry(bt)
        }
      }
      select(tt, jt, bt) {
        if (qt.d.IsInFrustum(this.sKt, tt)) {
          if (this.blocks) {
            for (let dt = 0; dt < this.blocks.length; dt++) {
              this.blocks[dt].select(tt, jt, bt)
            }
            return
          }
          bt ? jt.concat(this.entries) : jt.concatWithNoDuplicate(this.entries)
        }
      }
      intersects(tt, jt, bt, dt) {
        if (qt.d.IntersectsSphere(this._minPoint, this._maxPoint, tt, jt)) {
          if (this.blocks) {
            for (let qt = 0; qt < this.blocks.length; qt++) {
              this.blocks[qt].intersects(tt, jt, bt, dt)
            }
            return
          }
          dt ? bt.concat(this.entries) : bt.concatWithNoDuplicate(this.entries)
        }
      }
      intersectsRay(tt, jt) {
        if (tt.intersectsBoxMinMax(this._minPoint, this._maxPoint)) {
          if (this.blocks) {
            for (let bt = 0; bt < this.blocks.length; bt++) {
              this.blocks[bt].intersectsRay(tt, jt)
            }
            return
          }
          jt.concatWithNoDuplicate(this.entries)
        }
      }
      createInnerBlocks() {
        Kt._CreateBlocks(this._minPoint, this._maxPoint, this.entries, this._capacity, this._depth, this._maxDepth, this, this._creationFunc), this.entries.splice(0)
      }
      static _CreateBlocks(tt, jt, bt, qt, Wt, Dt, Qt, Ct) {
        Qt.blocks = new Array;
        const Jt = new dt.o((jt.x - tt.x) / 2, (jt.y - tt.y) / 2, (jt.z - tt.z) / 2);
        for (let dt = 0; dt < 2; dt++)
          for (let jt = 0; jt < 2; jt++)
            for (let Vt = 0; Vt < 2; Vt++) {
              const pt = tt.add(Jt.multiplyByFloats(dt, jt, Vt)),
                It = tt.add(Jt.multiplyByFloats(dt + 1, jt + 1, Vt + 1)),
                Tt = new Kt(pt, It, qt, Wt + 1, Dt, Ct);
              Tt.addEntries(bt), Qt.blocks.push(Tt)
            }
      }
    }
  },
  53968: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Jt
    });
    var dt = bt(41904),
      qt = bt(38548),
      Kt = bt(42261),
      Wt = bt(53909),
      Dt = bt(41986),
      Qt = bt(38570),
      Ct = bt(53961);
    class Jt {
      constructor(tt) {
        this.name = Dt.e.NAME_OCTREE, this.checksIsEnabled = !0, this._tempRay = new Wt.v(qt.o.Zero(), new qt.o(1, 1, 1)), (tt = tt || Qt.d.LastCreatedScene) && (this.xT = tt, this.xT.getActiveMeshCandidates = () => this.getActiveMeshCandidates(), this.xT.getActiveSubMeshCandidates = tt => this.getActiveSubMeshCandidates(tt), this.xT.getCollidingSubMeshCandidates = (tt, jt) => this.getCollidingSubMeshCandidates(tt, jt), this.xT.getIntersectingSubMeshCandidates = (tt, jt) => this.getIntersectingSubMeshCandidates(tt, jt))
      }
      register() {
        this.xT.onMeshRemovedObservable.add((tt => {
          const jt = this.xT.selectionOctree;
          if (void 0 !== jt && null !== jt) {
            const bt = jt.cKt.indexOf(tt); - 1 !== bt && jt.cKt.splice(bt, 1)
          }
        })), this.xT.onMeshImportedObservable.add((tt => {
          const jt = this.xT.selectionOctree;
          void 0 !== jt && null !== jt && jt.YKt(tt)
        }))
      }
      getActiveMeshCandidates() {
        return this.xT.hKt?.select(this.xT.frustumPlanes) || this.xT._getDefaultMeshCandidates()
      }
      getActiveSubMeshCandidates(tt) {
        if (tt._submeshesOctree && tt.useOctreeForRenderingSelection) {
          return tt._submeshesOctree.select(this.xT.frustumPlanes)
        }
        return this.xT._getDefaultSubMeshCandidates(tt)
      }
      getIntersectingSubMeshCandidates(tt, jt) {
        if (tt._submeshesOctree && tt.useOctreeForPicking) {
          Wt.v.TransformToRef(jt, tt.getWorldMatrix(), this._tempRay);
          return tt._submeshesOctree.intersectsRay(this._tempRay)
        }
        return this.xT._getDefaultSubMeshCandidates(tt)
      }
      getCollidingSubMeshCandidates(tt, jt) {
        if (tt._submeshesOctree && tt.useOctreeForCollisions) {
          const bt = jt._velocityWorldLength + Math.max(jt._radius.x, jt._radius.y, jt._radius.z);
          return tt._submeshesOctree.intersects(jt._basePointWorld, bt)
        }
        return this.xT._getDefaultSubMeshCandidates(tt)
      }
      rebuild() {}
      dispose() {}
    }
    let Vt = !1;
    Vt || (Vt = !0, dt.f.prototype.createOrUpdateSelectionOctree = function() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2,
        bt = this._getComponent(Dt.e.NAME_OCTREE);
      bt || (bt = new Jt(this), this.cqt(bt)), this.hKt || (this.hKt = new Ct.e(Ct.e.CreationFuncForMeshes, tt, jt));
      const dt = this.getWorldExtends();
      return this.hKt.update(dt.min, dt.max, this.meshes), this.hKt
    }, Object.defineProperty(dt.f.prototype, "selectionOctree", {
      get: function() {
        return this.hKt
      },
      enumerable: !0,
      configurable: !0
    }), Kt.c.prototype.createOrUpdateSubmeshesOctree = function() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
      const bt = this.Hx();
      let dt = bt._getComponent(Dt.e.NAME_OCTREE);
      dt || (dt = new Jt(bt), bt.cqt(dt)), this._submeshesOctree || (this._submeshesOctree = new Ct.e(Ct.e.CreationFuncForSubMeshes, tt, jt)), this.computeWorldMatrix(!0);
      const qt = this.aE().boundingBox;
      return this._submeshesOctree.update(qt.minimumWorld, qt.maximumWorld, this.kN), this._submeshesOctree
    })
  },
  53909: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Ht,
      c: () => nt,
      f: () => Tt,
      h: () => It,
      k: () => St,
      n: () => Ot,
      q: () => Yt,
      s: () => vt,
      u: () => Nt,
      v: () => Vt
    });
    var dt = bt(38553),
      qt = bt(38548),
      Kt = bt(38561),
      Wt = bt(42109),
      Dt = bt(41947),
      Qt = bt(38570),
      Ct = bt(42006);
    const Jt = {
      internalPickerForMesh: void 0
    };
    class Vt {
      constructor(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Number.MAX_VALUE,
          qt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : dt.b;
        this.origin = tt, this.direction = jt, this.length = bt, this.epsilon = qt
      }
      clone() {
        return new Vt(this.origin.clone(), this.direction.clone(), this.length)
      }
      intersectsBoxMinMax(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const dt = Vt._TmpVector3[0].ljt(tt.x - bt, tt.y - bt, tt.z - bt),
          qt = Vt._TmpVector3[1].ljt(jt.x + bt, jt.y + bt, jt.z + bt);
        let Kt, Wt, Dt, Qt, Ct = 0,
          Jt = Number.MAX_VALUE;
        if (Math.abs(this.direction.x) < 1e-7) {
          if (this.origin.x < dt.x || this.origin.x > qt.x) return !1
        } else if (Kt = 1 / this.direction.x, Wt = (dt.x - this.origin.x) * Kt, Dt = (qt.x - this.origin.x) * Kt, Dt === -1 / 0 && (Dt = 1 / 0), Wt > Dt && (Qt = Wt, Wt = Dt, Dt = Qt), Ct = Math.max(Wt, Ct), Jt = Math.min(Dt, Jt), Ct > Jt) return !1;
        if (Math.abs(this.direction.y) < 1e-7) {
          if (this.origin.y < dt.y || this.origin.y > qt.y) return !1
        } else if (Kt = 1 / this.direction.y, Wt = (dt.y - this.origin.y) * Kt, Dt = (qt.y - this.origin.y) * Kt, Dt === -1 / 0 && (Dt = 1 / 0), Wt > Dt && (Qt = Wt, Wt = Dt, Dt = Qt), Ct = Math.max(Wt, Ct), Jt = Math.min(Dt, Jt), Ct > Jt) return !1;
        if (Math.abs(this.direction.z) < 1e-7) {
          if (this.origin.z < dt.z || this.origin.z > qt.z) return !1
        } else if (Kt = 1 / this.direction.z, Wt = (dt.z - this.origin.z) * Kt, Dt = (qt.z - this.origin.z) * Kt, Dt === -1 / 0 && (Dt = 1 / 0), Wt > Dt && (Qt = Wt, Wt = Dt, Dt = Qt), Ct = Math.max(Wt, Ct), Jt = Math.min(Dt, Jt), Ct > Jt) return !1;
        return !0
      }
      intersectsBox(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.intersectsBoxMinMax(tt.minimum, tt.maximum, jt)
      }
      intersectsSphere(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const bt = tt.center.x - this.origin.x,
          dt = tt.center.y - this.origin.y,
          qt = tt.center.z - this.origin.z,
          Kt = bt * bt + dt * dt + qt * qt,
          Wt = tt.radius + jt,
          Dt = Wt * Wt;
        if (Kt <= Dt) return !0;
        const Qt = bt * this.direction.x + dt * this.direction.y + qt * this.direction.z;
        if (Qt < 0) return !1;
        return Kt - Qt * Qt <= Dt
      }
      intersectsTriangle(tt, jt, bt) {
        const dt = Vt._TmpVector3[0],
          Kt = Vt._TmpVector3[1],
          Dt = Vt._TmpVector3[2],
          Qt = Vt._TmpVector3[3],
          Ct = Vt._TmpVector3[4];
        jt.subtractToRef(tt, dt), bt.subtractToRef(tt, Kt), qt.o.CrossToRef(this.direction, Kt, Dt);
        const Jt = qt.o.Dot(dt, Dt);
        if (0 === Jt) return null;
        const pt = 1 / Jt;
        this.origin.subtractToRef(tt, Qt);
        const It = qt.o.Dot(Qt, Dt) * pt;
        if (It < -this.epsilon || It > 1 + this.epsilon) return null;
        qt.o.CrossToRef(Qt, dt, Ct);
        const Tt = qt.o.Dot(this.direction, Ct) * pt;
        if (Tt < -this.epsilon || It + Tt > 1 + this.epsilon) return null;
        const nt = qt.o.Dot(Kt, Ct) * pt;
        return nt > this.length || nt < 0 ? null : new Wt.c(1 - It - Tt, It, nt)
      }
      intersectsPlane(tt) {
        let jt;
        const bt = qt.o.Dot(tt.normal, this.direction);
        if (Math.abs(bt) < 9.99999997475243e-7) return null;
        {
          const dt = qt.o.Dot(tt.normal, this.origin);
          return jt = (-tt.d - dt) / bt, jt < 0 ? jt < -9.99999997475243e-7 ? null : 0 : jt
        }
      }
      intersectsAxis(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        switch (tt) {
          case "y": {
            const tt = (this.origin.y - jt) / this.direction.y;
            return tt > 0 ? null : new qt.o(this.origin.x + this.direction.x * -tt, jt, this.origin.z + this.direction.z * -tt)
          }
          case "x": {
            const tt = (this.origin.x - jt) / this.direction.x;
            return tt > 0 ? null : new qt.o(jt, this.origin.y + this.direction.y * -tt, this.origin.z + this.direction.z * -tt)
          }
          case "z": {
            const tt = (this.origin.z - jt) / this.direction.z;
            return tt > 0 ? null : new qt.o(this.origin.x + this.direction.x * -tt, this.origin.y + this.direction.y * -tt, jt)
          }
          default:
            return null
        }
      }
      dWt(tt, jt, bt) {
        let dt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Kt = arguments.length > 4 ? arguments[4] : void 0,
          Wt = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const Dt = qt.j.Matrix[0];
        return tt.getWorldMatrix().invertToRef(Dt), this._tmpRay ? Vt.TransformToRef(this, Dt, this._tmpRay) : this._tmpRay = Vt.Transform(this, Dt), tt.intersects(this._tmpRay, jt, bt, dt, Kt, Wt)
      }
      intersectsMeshes(tt, jt, bt) {
        bt ? bt.length = 0 : bt = [];
        for (let dt = 0; dt < tt.length; dt++) {
          const qt = this.dWt(tt[dt], jt);
          qt.hit && bt.push(qt)
        }
        return bt.sort(this._comparePickingInfo), bt
      }
      _comparePickingInfo(tt, jt) {
        return tt.distance < jt.distance ? -1 : tt.distance > jt.distance ? 1 : 0
      }
      intersectionSegment(tt, jt, bt) {
        const dt = this.origin,
          Kt = qt.j.sI[0],
          Wt = qt.j.sI[1],
          Dt = qt.j.sI[2],
          Qt = qt.j.sI[3];
        jt.subtractToRef(tt, Kt), this.direction.scaleToRef(Vt._Rayl, Dt), dt.addToRef(Dt, Wt), tt.subtractToRef(dt, Qt);
        const Ct = qt.o.Dot(Kt, Kt),
          Jt = qt.o.Dot(Kt, Dt),
          pt = qt.o.Dot(Dt, Dt),
          It = qt.o.Dot(Kt, Qt),
          Tt = qt.o.Dot(Dt, Qt),
          nt = Ct * pt - Jt * Jt;
        let ot, rt, it = nt,
          Rt = nt;
        nt < Vt._Smallnum ? (ot = 0, it = 1, rt = Tt, Rt = pt) : (ot = Jt * Tt - pt * It, rt = Ct * Tt - Jt * It, ot < 0 ? (ot = 0, rt = Tt, Rt = pt) : ot > it && (ot = it, rt = Tt + Jt, Rt = pt)), rt < 0 ? (rt = 0, -It < 0 ? ot = 0 : -It > Ct ? ot = it : (ot = -It, it = Ct)) : rt > Rt && (rt = Rt, -It + Jt < 0 ? ot = 0 : -It + Jt > Ct ? ot = it : (ot = -It + Jt, it = Ct));
        const zt = Math.abs(ot) < Vt._Smallnum ? 0 : ot / it,
          lt = Math.abs(rt) < Vt._Smallnum ? 0 : rt / Rt,
          Bt = qt.j.sI[4];
        Dt.scaleToRef(lt, Bt);
        const Yt = qt.j.sI[5];
        Kt.scaleToRef(zt, Yt), Yt.addInPlace(Qt);
        const Nt = qt.j.sI[6];
        Yt.subtractToRef(Bt, Nt);
        return lt > 0 && lt <= this.length && Nt.lengthSquared() < bt * bt ? Yt.length() : -1
      }
      update(tt, jt, bt, dt, Kt, Wt, Dt) {
        if (arguments.length > 7 && void 0 !== arguments[7] && arguments[7]) {
          Vt._RayDistant || (Vt._RayDistant = Vt.Zero()), Vt._RayDistant.unprojectRayToRef(tt, jt, bt, dt, qt.c.IdentityReadOnly, Wt, Dt);
          const Qt = qt.j.Matrix[0];
          Kt.invertToRef(Qt), Vt.TransformToRef(Vt._RayDistant, Qt, this)
        } else this.unprojectRayToRef(tt, jt, bt, dt, Kt, Wt, Dt);
        return this
      }
      static Zero() {
        return new Vt(qt.o.Zero(), qt.o.Zero())
      }
      static CreateNew(tt, jt, bt, dt, qt, Kt, Wt) {
        return Vt.Zero().update(tt, jt, bt, dt, qt, Kt, Wt)
      }
      static CreateNewFromTo(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : qt.c.IdentityReadOnly;
        const dt = new Vt(new qt.o(0, 0, 0), new qt.o(0, 0, 0));
        return Vt.CreateFromToToRef(tt, jt, dt, bt)
      }
      static CreateFromToToRef(tt, jt, bt) {
        let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : qt.c.IdentityReadOnly;
        bt.origin.Tm(tt);
        const Kt = jt.subtractToRef(tt, bt.direction),
          Wt = Math.sqrt(Kt.x * Kt.x + Kt.y * Kt.y + Kt.z * Kt.z);
        return bt.length = Wt, bt.direction.normalize(), Vt.TransformToRef(bt, dt, bt)
      }
      static Transform(tt, jt) {
        const bt = new Vt(new qt.o(0, 0, 0), new qt.o(0, 0, 0));
        return Vt.TransformToRef(tt, jt, bt), bt
      }
      static TransformToRef(tt, jt, bt) {
        qt.o.TransformCoordinatesToRef(tt.origin, jt, bt.origin), qt.o.TransformNormalToRef(tt.direction, jt, bt.direction), bt.length = tt.length, bt.epsilon = tt.epsilon;
        const dt = bt.direction,
          Kt = dt.length();
        if (0 !== Kt && 1 !== Kt) {
          const tt = 1 / Kt;
          dt.x *= tt, dt.y *= tt, dt.z *= tt, bt.length *= Kt
        }
        return bt
      }
      unprojectRayToRef(tt, jt, bt, dt, Kt, Wt, Dt) {
        const Ct = qt.j.Matrix[0];
        Kt.multiplyToRef(Wt, Ct), Ct.multiplyToRef(Dt, Ct), Ct.invert();
        const Jt = Qt.d.LastCreatedEngine,
          Vt = qt.j.sI[0];
        Vt.x = tt / bt * 2 - 1, Vt.y = -(jt / dt * 2 - 1), Vt.z = Jt?.Pqt ? 1 : Jt?.isNDCHalfZRange ? 0 : -1;
        const pt = qt.j.sI[1].ljt(Vt.x, Vt.y, 1 - 1e-8),
          It = qt.j.sI[2],
          Tt = qt.j.sI[3];
        qt.o.TransformCoordinatesToRef(Vt, Ct, It), qt.o.TransformCoordinatesToRef(pt, Ct, Tt), this.origin.Tm(It), Tt.subtractToRef(It, this.direction), this.direction.normalize()
      }
    }

    function pt(tt, jt, bt, dt, qt) {
      let Kt = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const Wt = Vt.Zero();
      return It(tt, jt, bt, dt, Wt, qt, Kt), Wt
    }

    function It(tt, jt, bt, dt, Kt, Wt) {
      let Dt = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        Qt = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      const Ct = tt.HI();
      if (!Wt && !(Wt = tt.activeCamera) && !(Wt = tt.cameraToUseForPointers)) return tt;
      const Jt = Wt.viewport,
        Vt = Ct.getRenderHeight(),
        {
          x: pt,
          y: It,
          width: Tt,
          height: nt
        } = Jt.toGlobal(Ct.getRenderWidth(), Vt),
        ot = 1 / Ct.getHardwareScalingLevel();
      return jt = jt * ot - pt, bt = bt * ot - (Vt - It - nt), Kt.update(jt, bt, Tt, nt, dt || qt.c.IdentityReadOnly, Dt ? qt.c.IdentityReadOnly : Wt.getViewMatrix(), Wt.getProjectionMatrix(), Qt), tt
    }

    function Tt(tt, jt, bt, dt) {
      const qt = Vt.Zero();
      return nt(tt, jt, bt, qt, dt), qt
    }

    function nt(tt, jt, bt, dt, Kt) {
      if (!Dt.b) return tt;
      const Wt = tt.HI();
      if (!Kt && !(Kt = tt.activeCamera) && !(Kt = tt.cameraToUseForPointers)) throw new Error("Active camera not set");
      const Qt = Kt.viewport,
        Ct = Wt.getRenderHeight(),
        {
          x: Jt,
          y: Vt,
          width: pt,
          height: It
        } = Qt.toGlobal(Wt.getRenderWidth(), Ct),
        Tt = qt.c.Identity(),
        nt = 1 / Wt.getHardwareScalingLevel();
      return jt = jt * nt - Jt, bt = bt * nt - (Ct - Vt - It), dt.update(jt, bt, pt, It, Tt, Tt, Kt.getProjectionMatrix()), tt
    }

    function ot(tt, jt, bt, dt, qt, Kt, Wt, Dt) {
      return rt(tt, bt, dt, jt(dt, bt.enableDistantPicking), qt, Kt, Wt, Dt)
    }

    function rt(tt, jt, bt, dt, qt, Kt, Wt, Dt) {
      const Qt = jt.intersects(dt, qt, Wt, Kt, bt, Dt);
      return Qt && Qt.hit ? !qt && null != tt && Qt.distance >= tt.distance ? null : Qt : null
    }

    function it(tt, jt) {
      return "InstancedLinesMesh" === tt || "LinesMesh" === tt ? jt.intersectionThreshold : 0
    }

    function Rt(tt) {
      const jt = tt.getClassName();
      if ("GreasedLineMesh" === jt) return {
        rawBoundingInfo: null,
        intersectionThreshold: 0
      };
      const bt = tt.rawBoundingInfo;
      return {
        rawBoundingInfo: bt,
        intersectionThreshold: bt ? it(jt, tt) : 0
      }
    }

    function zt(tt, jt, bt, dt, qt) {
      const Kt = tt(bt, jt.enableDistantPicking);
      return Kt.intersectsSphere(dt.PKt, qt) && Kt.intersectsBox(dt.boundingBox, qt) ? Kt : null
    }

    function lt(tt, jt, bt, dt, Kt, Wt) {
      let Qt = null;
      const Ct = !!(tt.activeCameras && tt.activeCameras.length > 1 && tt.cameraToUseForPointers !== tt.activeCamera),
        Vt = tt.cameraToUseForPointers || tt.activeCamera,
        pt = Jt.internalPickerForMesh || ot,
        It = pt === ot;
      for (let Dt = 0; Dt < tt.meshes.length; Dt++) {
        const Jt = tt.meshes[Dt];
        if (bt) {
          if (!bt(Jt, -1)) continue
        } else if (!Jt.isEnabled() || !Jt.isVisible || !Jt.ZT) continue;
        const Tt = Ct && Jt.isWorldMatrixCameraDependent(),
          nt = Jt.computeWorldMatrix(Tt, Vt);
        if (Jt.hasThinInstances && Jt.adt) {
          const tt = pt(Qt, jt, Jt, nt, !0, !0, Wt);
          if (tt) {
            if (Kt) return tt;
            const {
              rawBoundingInfo: Dt,
              intersectionThreshold: Ct
            } = Rt(Jt), Vt = Jt._thinInstanceDataStorage.matrixData;
            if (Vt) {
              const tt = qt.j.Matrix[0],
                Tt = qt.j.Matrix[1],
                ot = Math.min(Jt.tjt, Vt.length >> 4);
              for (let it = 0; it < ot; it++) {
                if (bt && !bt(Jt, it)) continue;
                qt.c.FromArrayToRef(Vt, it << 4, tt), tt.multiplyToRef(nt, Tt);
                const ot = It && Dt ? zt(jt, Jt, Tt, Dt, Ct) : null;
                if (It && Dt && !ot) continue;
                const Rt = It && ot ? rt(Qt, Jt, Tt, ot, dt, Kt, Wt, !0) : pt(Qt, jt, Jt, Tt, dt, Kt, Wt, !0);
                if (Rt && (Qt = Rt, Qt.thinInstanceIndex = it, dt)) return Qt
              }
            }
          }
        } else {
          const tt = pt(Qt, jt, Jt, nt, dt, Kt, Wt);
          if (tt && (Qt = tt, dt)) return Qt
        }
      }
      return Qt || new Dt.b
    }

    function Bt(tt, jt, bt, dt) {
      if (!Dt.b) return null;
      const Kt = [],
        Wt = !!(tt.activeCameras && tt.activeCameras.length > 1 && tt.cameraToUseForPointers !== tt.activeCamera),
        Qt = tt.cameraToUseForPointers || tt.activeCamera,
        Ct = Jt.internalPickerForMesh || ot,
        Vt = Ct === ot;
      for (let Dt = 0; Dt < tt.meshes.length; Dt++) {
        const Jt = tt.meshes[Dt];
        if (bt) {
          if (!bt(Jt, -1)) continue
        } else if (!Jt.isEnabled() || !Jt.isVisible || !Jt.ZT) continue;
        const pt = Wt && Jt.isWorldMatrixCameraDependent(),
          It = Jt.computeWorldMatrix(pt, Qt);
        if (Jt.hasThinInstances && Jt.adt) {
          if (Ct(null, jt, Jt, It, !0, !0, dt)) {
            const {
              rawBoundingInfo: tt,
              intersectionThreshold: Wt
            } = Rt(Jt), Dt = Jt._thinInstanceDataStorage.matrixData;
            if (Dt) {
              const Qt = qt.j.Matrix[0],
                pt = qt.j.Matrix[1],
                Tt = Math.min(Jt.tjt, Dt.length >> 4);
              for (let nt = 0; nt < Tt; nt++) {
                if (bt && !bt(Jt, nt)) continue;
                qt.c.FromArrayToRef(Dt, nt << 4, Qt), Qt.multiplyToRef(It, pt);
                const Tt = Vt && tt ? zt(jt, Jt, pt, tt, Wt) : null;
                if (Vt && tt && !Tt) continue;
                const ot = Vt && Tt ? rt(null, Jt, pt, Tt, !1, !1, dt, !0) : Ct(null, jt, Jt, pt, !1, !1, dt, !0);
                ot && (ot.thinInstanceIndex = nt, Kt.push(ot))
              }
            }
          }
        } else {
          const tt = Ct(null, jt, Jt, It, !1, !1, dt);
          tt && Kt.push(tt)
        }
      }
      return Kt
    }

    function Yt(tt, jt, bt, dt, Kt, Wt) {
      if (!Dt.b) return null;
      const Qt = lt(tt, (dt => (tt._tempPickingRay || (tt._tempPickingRay = Vt.Zero()), It(tt, jt, bt, dt, tt._tempPickingRay, Wt || null), tt._tempPickingRay)), dt, Kt, !0);
      return Qt && (Qt.ray = pt(tt, jt, bt, qt.c.Identity(), Wt || null)), Qt
    }

    function Nt(tt, jt, bt, dt, Kt, Wt, Dt) {
      const Qt = lt(tt, ((dt, qt) => (tt._tempPickingRay || (tt._tempPickingRay = Vt.Zero()), It(tt, jt, bt, dt, tt._tempPickingRay, Wt || null, !1, qt), tt._tempPickingRay)), dt, Kt, !1, Dt);
      return Qt && (Qt.ray = pt(tt, jt, bt, qt.c.Identity(), Wt || null)), Qt
    }

    function vt(tt, jt, bt, dt, Kt) {
      const Wt = lt(tt, (bt => (tt._pickWithRayInverseMatrix || (tt._pickWithRayInverseMatrix = qt.c.Identity()), bt.invertToRef(tt._pickWithRayInverseMatrix), tt._cachedRayForTransform || (tt._cachedRayForTransform = Vt.Zero()), Vt.TransformToRef(jt, tt._pickWithRayInverseMatrix, tt._cachedRayForTransform), tt._cachedRayForTransform)), bt, dt, !1, Kt);
      return Wt && (Wt.ray = jt), Wt
    }

    function Ot(tt, jt, bt, dt, qt, Kt) {
      return Bt(tt, (dt => pt(tt, jt, bt, dt, qt || null)), dt, Kt)
    }

    function St(tt, jt, bt, dt) {
      return Bt(tt, (bt => (tt._pickWithRayInverseMatrix || (tt._pickWithRayInverseMatrix = qt.c.Identity()), bt.invertToRef(tt._pickWithRayInverseMatrix), tt._cachedRayForTransform || (tt._cachedRayForTransform = Vt.Zero()), Vt.TransformToRef(jt, tt._pickWithRayInverseMatrix, tt._cachedRayForTransform), tt._cachedRayForTransform)), bt, dt)
    }

    function Mt(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        dt = arguments.length > 3 ? arguments[3] : void 0,
        Kt = arguments.length > 4 ? arguments[4] : void 0;
      dt || (dt = tt.getWorldMatrix()), jt.length = bt, Kt ? jt.origin.Tm(Kt) : jt.origin.Tm(tt.position);
      const Wt = qt.j.sI[2];
      Wt.set(0, 0, tt._scene.useRightHandedSystem ? -1 : 1);
      const Dt = qt.j.sI[3];
      return qt.o.TransformNormalToRef(Wt, dt, Dt), qt.o.NormalizeToRef(Dt, jt.direction), jt
    }

    function Ht(tt, jt) {
      jt && (jt.prototype.getForwardRay = function() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 100,
          jt = arguments.length > 1 ? arguments[1] : void 0,
          bt = arguments.length > 2 ? arguments[2] : void 0;
        return Mt(this, new Vt(qt.o.Zero(), qt.o.Zero(), tt), tt, jt, bt)
      }, jt.prototype.getForwardRayToRef = function(tt) {
        return Mt(this, tt, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100, arguments.length > 2 ? arguments[2] : void 0, arguments.length > 3 ? arguments[3] : void 0)
      }), tt && (Ct.b._IsPickingAvailable = !0, tt.prototype.createPickingRay = function(tt, jt, bt, dt) {
        return pt(this, tt, jt, bt, dt, arguments.length > 4 && void 0 !== arguments[4] && arguments[4])
      })
    }
    Vt._TmpVector3 = (0, Kt.e)(6, qt.o.Zero), Vt._RayDistant = Vt.Zero(), Vt._Smallnum = 1e-8, Vt._Rayl = 1e9
  },
  53907: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Kt.v
    });
    var dt = bt(41904),
      qt = bt(42030),
      Kt = bt(53909);
    let Wt = !1;
    Wt || (Wt = !0, (0, Kt.b)(dt.f, qt.d), dt.f.prototype.createPickingRayToRef = function(tt, jt, bt, dt, qt) {
      let Wt = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Dt = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, Kt.h)(this, tt, jt, bt, dt, qt, Wt, Dt)
    }, dt.f.prototype.createPickingRayInCameraSpace = function(tt, jt, bt) {
      return (0, Kt.f)(this, tt, jt, bt)
    }, dt.f.prototype.createPickingRayInCameraSpaceToRef = function(tt, jt, bt, dt) {
      return (0, Kt.c)(this, tt, jt, bt, dt)
    }, dt.f.prototype.pickWithBoundingInfo = function(tt, jt, bt, dt, qt) {
      return (0, Kt.q)(this, tt, jt, bt, dt, qt)
    }, dt.f.prototype.ap = function(tt, jt, bt, dt, qt, Wt) {
      let Dt = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, Kt.u)(this, tt, jt, bt, dt, qt, Wt, Dt)
    }, dt.f.prototype.pickWithRay = function(tt, jt, bt, dt) {
      return (0, Kt.s)(this, tt, jt, bt, dt)
    }, dt.f.prototype.multiPick = function(tt, jt, bt, dt, qt) {
      return (0, Kt.n)(this, tt, jt, bt, dt, qt)
    }, dt.f.prototype.multiPickWithRay = function(tt, jt, bt) {
      return (0, Kt.k)(this, tt, jt, bt)
    })
  },
  53915: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Jt
    });
    var dt = bt(41802),
      qt = bt(41805),
      Kt = bt(38548),
      Wt = bt(42073),
      Dt = bt(53922),
      Qt = bt(42037),
      Ct = bt(38591);
    let Jt = (() => {
        var tt;
        let jt, bt, Qt, Ct, Jt, Vt, pt, It, Tt = Dt.e,
          nt = [],
          ot = [],
          rt = [],
          it = [],
          Rt = [],
          zt = [],
          lt = [],
          Bt = [],
          Yt = [],
          Nt = [],
          vt = [],
          Ot = [],
          St = [];
        return tt = class extends Tt {
          get shadowFrustumSize() {
            return this._shadowFrustumSize
          }
          set shadowFrustumSize(tt) {
            this._shadowFrustumSize = tt, this.forceProjectionMatrixCompute()
          }
          get shadowOrthoScale() {
            return this._shadowOrthoScale
          }
          set shadowOrthoScale(tt) {
            this._shadowOrthoScale = tt, this.forceProjectionMatrixCompute()
          }
          get orthoLeft() {
            return this._orthoLeft
          }
          set orthoLeft(tt) {
            this._orthoLeft = tt
          }
          get orthoRight() {
            return this._orthoRight
          }
          set orthoRight(tt) {
            this._orthoRight = tt
          }
          get orthoTop() {
            return this._orthoTop
          }
          set orthoTop(tt) {
            this._orthoTop = tt
          }
          get orthoBottom() {
            return this._orthoBottom
          }
          set orthoBottom(tt) {
            this._orthoBottom = tt
          }
          constructor(tt, jt, bt, qt) {
            super(tt, bt, qt), this._shadowFrustumSize = ((0, dt.l)(this, nt), 0), this._shadowOrthoScale = .1, this.autoUpdateExtends = (0, dt.l)(this, ot, !0), this.autoCalcShadowZBounds = ((0, dt.l)(this, rt), (0, dt.l)(this, it, !1)), this._orthoLeft = ((0, dt.l)(this, Rt), (0, dt.l)(this, zt, Number.MAX_VALUE)), this._orthoRight = ((0, dt.l)(this, lt), (0, dt.l)(this, Bt, Number.MIN_VALUE)), this._orthoTop = ((0, dt.l)(this, Yt), (0, dt.l)(this, Nt, Number.MIN_VALUE)), this._orthoBottom = ((0, dt.l)(this, vt), (0, dt.l)(this, Ot, Number.MAX_VALUE)), (0, dt.l)(this, St), this.position = jt.scale(-1), this.direction = jt
          }
          getClassName() {
            return "DirectionalLight"
          }
          getTypeID() {
            return Wt.c.LIGHTTYPEID_DIRECTIONALLIGHT
          }
          _setDefaultShadowProjectionMatrix(tt, jt, bt) {
            this.shadowFrustumSize > 0 ? this._setDefaultFixedFrustumShadowProjectionMatrix(tt) : this._setDefaultAutoExtendShadowProjectionMatrix(tt, jt, bt)
          }
          _setDefaultFixedFrustumShadowProjectionMatrix(tt) {
            const jt = this.Hx().activeCamera;
            Kt.c.OrthoLHToRef(this.shadowFrustumSize, this.shadowFrustumSize, void 0 !== this.shadowMinZ ? this.shadowMinZ : jt ? jt.minZ : 0, void 0 !== this.shadowMaxZ ? this.shadowMaxZ : jt ? jt.maxZ : 1e4, tt, this.Hx().HI().isNDCHalfZRange)
          }
          _setDefaultAutoExtendShadowProjectionMatrix(tt, jt, bt) {
            const dt = this.Hx().activeCamera;
            if (this.autoUpdateExtends || this._orthoLeft === Number.MAX_VALUE) {
              const tt = Kt.o.Zero();
              this._orthoLeft = Number.MAX_VALUE, this._orthoRight = -Number.MAX_VALUE, this._orthoTop = -Number.MAX_VALUE, this._orthoBottom = Number.MAX_VALUE;
              let dt = Number.MAX_VALUE,
                qt = -Number.MAX_VALUE;
              for (let Wt = 0; Wt < bt.length; Wt++) {
                const Dt = bt[Wt];
                if (!Dt) continue;
                const Qt = Dt.aE().boundingBox;
                for (let bt = 0; bt < Qt.vectorsWorld.length; bt++) Kt.o.TransformCoordinatesToRef(Qt.vectorsWorld[bt], jt, tt), tt.x < this._orthoLeft && (this._orthoLeft = tt.x), tt.y < this._orthoBottom && (this._orthoBottom = tt.y), tt.x > this._orthoRight && (this._orthoRight = tt.x), tt.y > this._orthoTop && (this._orthoTop = tt.y), this.autoCalcShadowZBounds && (tt.z < dt && (dt = tt.z), tt.z > qt && (qt = tt.z))
              }
              this.autoCalcShadowZBounds && (this._shadowMinZ = dt, this._shadowMaxZ = qt)
            }
            const qt = this._orthoRight - this._orthoLeft,
              Wt = this._orthoTop - this._orthoBottom,
              Dt = void 0 !== this.shadowMinZ ? this.shadowMinZ : dt?.minZ || 0,
              Qt = void 0 !== this.shadowMaxZ ? this.shadowMaxZ : dt?.maxZ || 1e4,
              Ct = this.Hx().HI().Pqt;
            Kt.c.OrthoOffCenterLHToRef(this._orthoLeft - qt * this.shadowOrthoScale, this._orthoRight + qt * this.shadowOrthoScale, this._orthoBottom - Wt * this.shadowOrthoScale, this._orthoTop + Wt * this.shadowOrthoScale, Ct ? Qt : Dt, Ct ? Dt : Qt, tt, this.Hx().HI().isNDCHalfZRange)
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          transferToEffect(tt, jt) {
            return this.computeTransformedInformation() ? (this._uniformBuffer.updateFloat4("vLightData", this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z, 1, jt), this) : (this._uniformBuffer.updateFloat4("vLightData", this.direction.x, this.direction.y, this.direction.z, 1, jt), this)
          }
          transferToNodeMaterialEffect(tt, jt) {
            return this.computeTransformedInformation() ? (tt.setFloat3(jt, this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z), this) : (tt.setFloat3(jt, this.direction.x, this.direction.y, this.direction.z), this)
          }
          getDepthMinZ(tt) {
            const jt = this._scene.HI();
            return !jt.Pqt && jt.isNDCHalfZRange ? 0 : 1
          }
          getDepthMaxZ(tt) {
            const jt = this._scene.HI();
            return jt.Pqt && jt.isNDCHalfZRange ? 0 : 1
          }
          prepareLightSpecificDefines(tt, jt) {
            tt["DIRLIGHT" + jt] = !0
          }
        }, (() => {
          const Kt = "function" === typeof Symbol && Symbol.metadata ? Object.create(Tt[Symbol.metadata] ?? null) : void 0;
          jt = [(0, qt.J)()], bt = [(0, qt.J)()], Qt = [(0, qt.J)()], Ct = [(0, qt.J)()], Jt = [(0, qt.J)("orthoLeft")], Vt = [(0, qt.J)("orthoRight")], pt = [(0, qt.J)("orthoTop")], It = [(0, qt.J)("orthoBottom")], (0, dt.i)(tt, null, jt, {
            kind: "getter",
            name: "shadowFrustumSize",
            static: !1,
            private: !1,
            access: {
              has: tt => "shadowFrustumSize" in tt,
              get: tt => tt.shadowFrustumSize
            },
            metadata: Kt
          }, null, nt), (0, dt.i)(tt, null, bt, {
            kind: "getter",
            name: "shadowOrthoScale",
            static: !1,
            private: !1,
            access: {
              has: tt => "shadowOrthoScale" in tt,
              get: tt => tt.shadowOrthoScale
            },
            metadata: Kt
          }, null, nt), (0, dt.i)(null, null, Qt, {
            kind: "field",
            name: "autoUpdateExtends",
            static: !1,
            private: !1,
            access: {
              has: tt => "autoUpdateExtends" in tt,
              get: tt => tt.autoUpdateExtends,
              set: (tt, jt) => {
                tt.autoUpdateExtends = jt
              }
            },
            metadata: Kt
          }, ot, rt), (0, dt.i)(null, null, Ct, {
            kind: "field",
            name: "autoCalcShadowZBounds",
            static: !1,
            private: !1,
            access: {
              has: tt => "autoCalcShadowZBounds" in tt,
              get: tt => tt.autoCalcShadowZBounds,
              set: (tt, jt) => {
                tt.autoCalcShadowZBounds = jt
              }
            },
            metadata: Kt
          }, it, Rt), (0, dt.i)(null, null, Jt, {
            kind: "field",
            name: "_orthoLeft",
            static: !1,
            private: !1,
            access: {
              has: tt => "_orthoLeft" in tt,
              get: tt => tt._orthoLeft,
              set: (tt, jt) => {
                tt._orthoLeft = jt
              }
            },
            metadata: Kt
          }, zt, lt), (0, dt.i)(null, null, Vt, {
            kind: "field",
            name: "_orthoRight",
            static: !1,
            private: !1,
            access: {
              has: tt => "_orthoRight" in tt,
              get: tt => tt._orthoRight,
              set: (tt, jt) => {
                tt._orthoRight = jt
              }
            },
            metadata: Kt
          }, Bt, Yt), (0, dt.i)(null, null, pt, {
            kind: "field",
            name: "_orthoTop",
            static: !1,
            private: !1,
            access: {
              has: tt => "_orthoTop" in tt,
              get: tt => tt._orthoTop,
              set: (tt, jt) => {
                tt._orthoTop = jt
              }
            },
            metadata: Kt
          }, Nt, vt), (0, dt.i)(null, null, It, {
            kind: "field",
            name: "_orthoBottom",
            static: !1,
            private: !1,
            access: {
              has: tt => "_orthoBottom" in tt,
              get: tt => tt._orthoBottom,
              set: (tt, jt) => {
                tt._orthoBottom = jt
              }
            },
            metadata: Kt
          }, Ot, St), Kt && Object.defineProperty(tt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Kt
          })
        })(), tt
      })(),
      Vt = !1;
    Vt || (Vt = !0, Qt.b.AddNodeConstructor("Light_Type_1", ((tt, jt) => () => new Jt(tt, Kt.o.Zero(), jt))), (0, Ct.g)("BABYLON.DirectionalLight", Jt))
  },
  40221: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => qt,
      e: () => Kt,
      i: () => Wt,
      k: () => Dt
    });
    var dt = bt(38663);
    class qt {
      constructor(tt, jt, bt) {
        this.gradient = tt, this.color1 = jt, this.color2 = bt
      }
      getColorToRef(tt) {
        this.color2 ? dt.d.LerpToRef(this.color1, this.color2, Math.random(), tt) : tt.Tm(this.color1)
      }
    }
    class Kt {
      constructor(tt, jt) {
        this.gradient = tt, this.color = jt
      }
    }
    class Wt {
      constructor(tt, jt, bt) {
        this.gradient = tt, this.factor1 = jt, this.factor2 = bt
      }
      getFactor() {
        return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
      }
    }
    class Dt {
      static GetCurrentGradient(tt, jt, bt) {
        if (jt[0].gradient > tt) return void bt(jt[0], jt[0], 1);
        for (let qt = 0; qt < jt.length - 1; qt++) {
          const dt = jt[qt],
            Kt = jt[qt + 1];
          if (tt >= dt.gradient && tt <= Kt.gradient) {
            return void bt(dt, Kt, (tt - dt.gradient) / (Kt.gradient - dt.gradient))
          }
        }
        const dt = jt.length - 1;
        bt(jt[dt], jt[dt], 1)
      }
    }
  },
  40223: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Wt
    });
    var dt = bt(38548),
      qt = bt(38584),
      Kt = bt(40185);
    class Wt {
      constructor() {
        this.direction1 = new dt.o(0, 1, 0), this.direction2 = new dt.o(0, 1, 0), this.minEmitBox = new dt.o(-.5, -.5, -.5), this.maxEmitBox = new dt.o(.5, .5, .5)
      }
      startDirectionFunction(tt, jt, bt, Kt) {
        const Wt = (0, qt.RandomRange)(this.direction1.x, this.direction2.x),
          Dt = (0, qt.RandomRange)(this.direction1.y, this.direction2.y),
          Qt = (0, qt.RandomRange)(this.direction1.z, this.direction2.z);
        if (Kt) return jt.x = Wt, jt.y = Dt, void(jt.z = Qt);
        dt.o.TransformNormalFromFloatsToRef(Wt, Dt, Qt, tt, jt)
      }
      startPositionFunction(tt, jt, bt, Kt) {
        const Wt = (0, qt.RandomRange)(this.minEmitBox.x, this.maxEmitBox.x),
          Dt = (0, qt.RandomRange)(this.minEmitBox.y, this.maxEmitBox.y),
          Qt = (0, qt.RandomRange)(this.minEmitBox.z, this.maxEmitBox.z);
        if (Kt) return jt.x = Wt, jt.y = Dt, void(jt.z = Qt);
        dt.o.TransformCoordinatesFromFloatsToRef(Wt, Dt, Qt, tt, jt)
      }
      clone() {
        const tt = new Wt;
        return Kt.d.DeepCopy(this, tt), tt
      }
      applyToShader(tt) {
        tt.setVector3("direction1", this.direction1), tt.setVector3("direction2", this.direction2), tt.setVector3("minEmitBox", this.minEmitBox), tt.setVector3("maxEmitBox", this.maxEmitBox)
      }
      buildUniformLayout(tt) {
        tt.addUniform("direction1", 3), tt.addUniform("direction2", 3), tt.addUniform("minEmitBox", 3), tt.addUniform("maxEmitBox", 3)
      }
      getEffectDefines() {
        return "#define BOXEMITTER"
      }
      getClassName() {
        return "BoxParticleEmitter"
      }
      serialize() {
        const tt = {};
        return tt.type = this.getClassName(), tt.direction1 = this.direction1.RKt(), tt.direction2 = this.direction2.RKt(), tt.minEmitBox = this.minEmitBox.RKt(), tt.maxEmitBox = this.maxEmitBox.RKt(), tt
      }
      parse(tt) {
        dt.o.FromArrayToRef(tt.direction1, 0, this.direction1), dt.o.FromArrayToRef(tt.direction2, 0, this.direction2), dt.o.FromArrayToRef(tt.minEmitBox, 0, this.minEmitBox), dt.o.FromArrayToRef(tt.maxEmitBox, 0, this.maxEmitBox)
      }
    }
  },
  40182: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Dt,
      e: () => Wt
    });
    var dt = bt(38548),
      qt = bt(38584),
      Kt = bt(40185);
    class Wt {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          qt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.radius = tt, this.height = jt, this.radiusRange = bt, this.directionRandomizer = qt, this._tempVector = dt.o.Zero()
      }
      startDirectionFunction(tt, jt, bt, Kt, Wt) {
        bt.position.subtractToRef(tt.getTranslation(), this._tempVector), this._tempVector.normalize(), dt.o.TransformNormalToRef(this._tempVector, Wt, this._tempVector);
        const Dt = (0, qt.RandomRange)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
        let Qt = Math.atan2(this._tempVector.x, this._tempVector.z);
        Qt += (0, qt.RandomRange)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = Dt, this._tempVector.x = Math.sin(Qt), this._tempVector.z = Math.cos(Qt), this._tempVector.normalize(), Kt ? jt.Tm(this._tempVector) : dt.o.TransformNormalFromFloatsToRef(this._tempVector.x, this._tempVector.y, this._tempVector.z, tt, jt)
      }
      startPositionFunction(tt, jt, bt, Kt) {
        const Wt = (0, qt.RandomRange)(-this.height / 2, this.height / 2),
          Dt = (0, qt.RandomRange)(0, 2 * Math.PI),
          Qt = (0, qt.RandomRange)((1 - this.radiusRange) * (1 - this.radiusRange), 1),
          Ct = Math.sqrt(Qt) * this.radius,
          Jt = Ct * Math.cos(Dt),
          Vt = Ct * Math.sin(Dt);
        Kt ? jt.ljt(Jt, Wt, Vt) : dt.o.TransformCoordinatesFromFloatsToRef(Jt, Wt, Vt, tt, jt)
      }
      clone() {
        const tt = new Wt(this.radius, this.directionRandomizer);
        return Kt.d.DeepCopy(this, tt), tt
      }
      applyToShader(tt) {
        tt.setFloat("radius", this.radius), tt.setFloat("height", this.height), tt.setFloat("radiusRange", this.radiusRange), tt.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(tt) {
        tt.addUniform("radius", 1), tt.addUniform("height", 1), tt.addUniform("radiusRange", 1), tt.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderParticleEmitter"
      }
      serialize() {
        const tt = {};
        return tt.type = this.getClassName(), tt.radius = this.radius, tt.height = this.height, tt.radiusRange = this.radiusRange, tt.directionRandomizer = this.directionRandomizer, tt
      }
      parse(tt) {
        this.radius = tt.radius, this.height = tt.height, this.radiusRange = tt.radiusRange, this.directionRandomizer = tt.directionRandomizer
      }
    }
    class Dt extends Wt {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          qt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new dt.o(0, 1, 0),
          Kt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new dt.o(0, 1, 0);
        super(tt, jt, bt), this.direction1 = qt, this.direction2 = Kt
      }
      startDirectionFunction(tt, jt, bt, Kt) {
        const Wt = (0, qt.RandomRange)(this.direction1.x, this.direction2.x),
          Dt = (0, qt.RandomRange)(this.direction1.y, this.direction2.y),
          Qt = (0, qt.RandomRange)(this.direction1.z, this.direction2.z);
        Kt ? jt.ljt(Wt, Dt, Qt) : dt.o.TransformNormalFromFloatsToRef(Wt, Dt, Qt, tt, jt)
      }
      clone() {
        const tt = new Dt(this.radius, this.height, this.radiusRange, this.direction1, this.direction2);
        return Kt.d.DeepCopy(this, tt), tt
      }
      applyToShader(tt) {
        tt.setFloat("radius", this.radius), tt.setFloat("height", this.height), tt.setFloat("radiusRange", this.radiusRange), tt.setVector3("direction1", this.direction1), tt.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(tt) {
        tt.addUniform("radius", 1), tt.addUniform("height", 1), tt.addUniform("radiusRange", 1), tt.addUniform("direction1", 3), tt.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER\n#define DIRECTEDCYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderDirectedParticleEmitter"
      }
      serialize() {
        const tt = super.serialize();
        return tt.direction1 = this.direction1.RKt(), tt.direction2 = this.direction2.RKt(), tt
      }
      parse(tt) {
        super.parse(tt), dt.o.FromArrayToRef(tt.direction1, 0, this.direction1), dt.o.FromArrayToRef(tt.direction2, 0, this.direction2)
      }
    }
  },
  53938: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Fj
    });
    var dt = bt(40221),
      qt = bt(38578),
      Kt = bt(38548),
      Wt = bt(41955),
      Dt = bt(53946),
      Qt = bt(38570),
      Ct = bt(42088),
      Jt = bt(38663),
      Vt = bt(40223),
      pt = bt(40185),
      It = bt(38584);
    class Tt {
      constructor() {
        this.direction1 = new Kt.o(0, 1, 0), this.direction2 = new Kt.o(0, 1, 0)
      }
      startDirectionFunction(tt, jt, bt, dt) {
        const qt = (0, It.RandomRange)(this.direction1.x, this.direction2.x),
          Wt = (0, It.RandomRange)(this.direction1.y, this.direction2.y),
          Dt = (0, It.RandomRange)(this.direction1.z, this.direction2.z);
        dt ? jt.ljt(qt, Wt, Dt) : Kt.o.TransformNormalFromFloatsToRef(qt, Wt, Dt, tt, jt)
      }
      startPositionFunction(tt, jt, bt, dt) {
        dt ? jt.ljt(0, 0, 0) : Kt.o.TransformCoordinatesFromFloatsToRef(0, 0, 0, tt, jt)
      }
      clone() {
        const tt = new Tt;
        return pt.d.DeepCopy(this, tt), tt
      }
      applyToShader(tt) {
        tt.setVector3("direction1", this.direction1), tt.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(tt) {
        tt.addUniform("direction1", 3), tt.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define POINTEMITTER"
      }
      getClassName() {
        return "PointParticleEmitter"
      }
      serialize() {
        const tt = {};
        return tt.type = this.getClassName(), tt.direction1 = this.direction1.RKt(), tt.direction2 = this.direction2.RKt(), tt
      }
      parse(tt) {
        Kt.o.FromArrayToRef(tt.direction1, 0, this.direction1), Kt.o.FromArrayToRef(tt.direction2, 0, this.direction2)
      }
    }
    class nt {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = tt, this.radiusRange = jt, this.directionRandomizer = bt
      }
      startDirectionFunction(tt, jt, bt, dt) {
        const qt = bt.position.subtract(tt.getTranslation()).normalize(),
          Wt = (0, It.RandomRange)(0, this.directionRandomizer),
          Dt = (0, It.RandomRange)(0, this.directionRandomizer),
          Qt = (0, It.RandomRange)(0, this.directionRandomizer);
        qt.x += Wt, qt.y += Dt, qt.z += Qt, qt.normalize(), dt ? jt.Tm(qt) : Kt.o.TransformNormalFromFloatsToRef(qt.x, qt.y, qt.z, tt, jt)
      }
      startPositionFunction(tt, jt, bt, dt) {
        const qt = this.radius - (0, It.RandomRange)(0, this.radius * this.radiusRange),
          Wt = (0, It.RandomRange)(0, 1),
          Dt = (0, It.RandomRange)(0, 2 * Math.PI),
          Qt = Math.acos(2 * Wt - 1),
          Ct = qt * Math.cos(Dt) * Math.sin(Qt),
          Jt = qt * Math.cos(Qt),
          Vt = qt * Math.sin(Dt) * Math.sin(Qt);
        dt ? jt.ljt(Ct, Math.abs(Jt), Vt) : Kt.o.TransformCoordinatesFromFloatsToRef(Ct, Math.abs(Jt), Vt, tt, jt)
      }
      clone() {
        const tt = new nt(this.radius, this.directionRandomizer);
        return pt.d.DeepCopy(this, tt), tt
      }
      applyToShader(tt) {
        tt.setFloat("radius", this.radius), tt.setFloat("radiusRange", this.radiusRange), tt.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(tt) {
        tt.addUniform("radius", 1), tt.addUniform("radiusRange", 1), tt.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define HEMISPHERICEMITTER"
      }
      getClassName() {
        return "HemisphericParticleEmitter"
      }
      serialize() {
        const tt = {};
        return tt.type = this.getClassName(), tt.radius = this.radius, tt.radiusRange = this.radiusRange, tt.directionRandomizer = this.directionRandomizer, tt
      }
      parse(tt) {
        this.radius = tt.radius, this.radiusRange = tt.radiusRange, this.directionRandomizer = tt.directionRandomizer
      }
    }
    class ot {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = tt, this.radiusRange = jt, this.directionRandomizer = bt
      }
      startDirectionFunction(tt, jt, bt, dt) {
        const qt = bt.position.subtract(tt.getTranslation()).normalize(),
          Wt = (0, It.RandomRange)(0, this.directionRandomizer),
          Dt = (0, It.RandomRange)(0, this.directionRandomizer),
          Qt = (0, It.RandomRange)(0, this.directionRandomizer);
        qt.x += Wt, qt.y += Dt, qt.z += Qt, qt.normalize(), dt ? jt.Tm(qt) : Kt.o.TransformNormalFromFloatsToRef(qt.x, qt.y, qt.z, tt, jt)
      }
      startPositionFunction(tt, jt, bt, dt) {
        const qt = this.radius - (0, It.RandomRange)(0, this.radius * this.radiusRange),
          Wt = (0, It.RandomRange)(0, 1),
          Dt = (0, It.RandomRange)(0, 2 * Math.PI),
          Qt = Math.acos(2 * Wt - 1),
          Ct = qt * Math.cos(Dt) * Math.sin(Qt),
          Jt = qt * Math.cos(Qt),
          Vt = qt * Math.sin(Dt) * Math.sin(Qt);
        dt ? jt.ljt(Ct, Jt, Vt) : Kt.o.TransformCoordinatesFromFloatsToRef(Ct, Jt, Vt, tt, jt)
      }
      clone() {
        const tt = new ot(this.radius, this.directionRandomizer);
        return pt.d.DeepCopy(this, tt), tt
      }
      applyToShader(tt) {
        tt.setFloat("radius", this.radius), tt.setFloat("radiusRange", this.radiusRange), tt.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(tt) {
        tt.addUniform("radius", 1), tt.addUniform("radiusRange", 1), tt.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define SPHEREEMITTER"
      }
      getClassName() {
        return "SphereParticleEmitter"
      }
      serialize() {
        const tt = {};
        return tt.type = this.getClassName(), tt.radius = this.radius, tt.radiusRange = this.radiusRange, tt.directionRandomizer = this.directionRandomizer, tt
      }
      parse(tt) {
        this.radius = tt.radius, this.radiusRange = tt.radiusRange, this.directionRandomizer = tt.directionRandomizer
      }
    }
    class rt extends ot {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Kt.o(0, 1, 0),
          bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Kt.o(0, 1, 0);
        super(tt), this.direction1 = jt, this.direction2 = bt
      }
      startDirectionFunction(tt, jt, bt, dt) {
        const qt = (0, It.RandomRange)(this.direction1.x, this.direction2.x),
          Wt = (0, It.RandomRange)(this.direction1.y, this.direction2.y),
          Dt = (0, It.RandomRange)(this.direction1.z, this.direction2.z);
        dt ? jt.ljt(qt, Wt, Dt) : Kt.o.TransformNormalFromFloatsToRef(qt, Wt, Dt, tt, jt)
      }
      clone() {
        const tt = new rt(this.radius, this.direction1, this.direction2);
        return pt.d.DeepCopy(this, tt), tt
      }
      applyToShader(tt) {
        tt.setFloat("radius", this.radius), tt.setFloat("radiusRange", this.radiusRange), tt.setVector3("direction1", this.direction1), tt.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(tt) {
        tt.addUniform("radius", 1), tt.addUniform("radiusRange", 1), tt.addUniform("direction1", 3), tt.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define SPHEREEMITTER\n#define DIRECTEDSPHEREEMITTER"
      }
      getClassName() {
        return "SphereDirectedParticleEmitter"
      }
      serialize() {
        const tt = super.serialize();
        return tt.direction1 = this.direction1.RKt(), tt.direction2 = this.direction2.RKt(), tt
      }
      parse(tt) {
        super.parse(tt), Kt.o.FromArrayToRef(tt.direction1, 0, this.direction1), Kt.o.FromArrayToRef(tt.direction2, 0, this.direction2)
      }
    }
    var it = bt(40182);
    class Rt {
      get radius() {
        return this._radius
      }
      set radius(tt) {
        this._radius = tt, this._buildHeight()
      }
      get angle() {
        return this._angle
      }
      set angle(tt) {
        this._angle = tt, this._buildHeight()
      }
      _buildHeight() {
        0 !== this._angle ? this._height = this._radius / Math.tan(this._angle / 2) : this._height = 1
      }
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.directionRandomizer = bt, this.radiusRange = 1, this.heightRange = 1, this.emitFromSpawnPointOnly = !1, this.angle = jt, this.radius = tt
      }
      startDirectionFunction(tt, jt, bt, dt) {
        const qt = bt.position.subtract(tt.getTranslation()).normalize(),
          Wt = (0, It.RandomRange)(0, this.directionRandomizer),
          Dt = (0, It.RandomRange)(0, this.directionRandomizer),
          Qt = (0, It.RandomRange)(0, this.directionRandomizer);
        qt.x += Wt, qt.y += Dt, qt.z += Qt, qt.normalize(), dt ? jt.Tm(qt) : Kt.o.TransformNormalFromFloatsToRef(qt.x, qt.y, qt.z, tt, jt)
      }
      startPositionFunction(tt, jt, bt, dt) {
        const qt = (0, It.RandomRange)(0, 2 * Math.PI);
        let Wt;
        this.emitFromSpawnPointOnly ? Wt = 1e-4 : (Wt = (0, It.RandomRange)(0, this.heightRange), Wt = 1 - Wt * Wt);
        let Dt = this._radius - (0, It.RandomRange)(0, this._radius * this.radiusRange);
        Dt *= Wt;
        const Qt = Dt * Math.sin(qt),
          Ct = Dt * Math.cos(qt),
          Jt = Wt * this._height;
        if (dt) return jt.x = Qt, jt.y = Jt, void(jt.z = Ct);
        Kt.o.TransformCoordinatesFromFloatsToRef(Qt, Jt, Ct, tt, jt)
      }
      clone() {
        const tt = new Rt(this._radius, this._angle, this.directionRandomizer);
        return pt.d.DeepCopy(this, tt), tt
      }
      applyToShader(tt) {
        tt.setFloat2("radius", this._radius, this.radiusRange), tt.setFloat("coneAngle", this._angle), tt.setFloat2("height", this._height, this.heightRange), tt.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(tt) {
        tt.addUniform("radius", 2), tt.addUniform("coneAngle", 1), tt.addUniform("height", 2), tt.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        let tt = "#define CONEEMITTER";
        return this.emitFromSpawnPointOnly && (tt += "\n#define CONEEMITTERSPAWNPOINT"), tt
      }
      getClassName() {
        return "ConeParticleEmitter"
      }
      serialize() {
        const tt = {};
        return tt.type = this.getClassName(), tt.radius = this._radius, tt.angle = this._angle, tt.directionRandomizer = this.directionRandomizer, tt.radiusRange = this.radiusRange, tt.heightRange = this.heightRange, tt.emitFromSpawnPointOnly = this.emitFromSpawnPointOnly, tt
      }
      parse(tt) {
        this.radius = tt.radius, this.angle = tt.angle, this.directionRandomizer = tt.directionRandomizer, this.radiusRange = void 0 !== tt.radiusRange ? tt.radiusRange : 1, this.heightRange = void 0 !== tt.heightRange ? tt.heightRange : 1, this.emitFromSpawnPointOnly = void 0 !== tt.emitFromSpawnPointOnly && tt.emitFromSpawnPointOnly
      }
    }
    class zt extends Rt {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Kt.o(0, 1, 0),
          dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Kt.o(0, 1, 0);
        super(tt, jt), this.direction1 = bt, this.direction2 = dt
      }
      startDirectionFunction(tt, jt, bt, dt) {
        const qt = (0, It.RandomRange)(this.direction1.x, this.direction2.x),
          Wt = (0, It.RandomRange)(this.direction1.y, this.direction2.y),
          Dt = (0, It.RandomRange)(this.direction1.z, this.direction2.z);
        dt ? jt.ljt(qt, Wt, Dt) : Kt.o.TransformNormalFromFloatsToRef(qt, Wt, Dt, tt, jt)
      }
      clone() {
        const tt = new zt(this.radius, this.angle, this.direction1, this.direction2);
        return pt.d.DeepCopy(this, tt), tt
      }
      applyToShader(tt) {
        super.applyToShader(tt), tt.setVector3("direction1", this.direction1), tt.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(tt) {
        super.buildUniformLayout(tt), tt.addUniform("direction1", 3), tt.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CONEEMITTER\n#define DIRECTEDCONEEMITTER"
      }
      getClassName() {
        return "ConeDirectedParticleEmitter"
      }
      serialize() {
        const tt = super.serialize();
        return tt.direction1 = this.direction1.RKt(), tt.direction2 = this.direction2.RKt(), tt
      }
      parse(tt) {
        super.parse(tt), Kt.o.FromArrayToRef(tt.direction1, 0, this.direction1), Kt.o.FromArrayToRef(tt.direction2, 0, this.direction2)
      }
    }
    class lt {
      get mesh() {
        return this._mesh
      }
      set mesh(tt) {
        this._mesh !== tt && (this._mesh = tt, tt ? (this._indices = tt.WWt(), this._positions = tt.getVerticesData(Wt.m.PositionKind), this._normals = tt.getVerticesData(Wt.m.NormalKind)) : (this._indices = null, this._positions = null, this._normals = null))
      }
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this._indices = null, this._positions = null, this._normals = null, this._storedNormal = Kt.o.Zero(), this._mesh = null, this.direction1 = new Kt.o(0, 1, 0), this.direction2 = new Kt.o(0, 1, 0), this.useMeshNormalsForDirection = !0, this.mesh = tt
      }
      startDirectionFunction(tt, jt, bt, dt) {
        if (this.useMeshNormalsForDirection && this._normals) return void Kt.o.TransformNormalToRef(this._storedNormal, tt, jt);
        const qt = (0, It.RandomRange)(this.direction1.x, this.direction2.x),
          Wt = (0, It.RandomRange)(this.direction1.y, this.direction2.y),
          Dt = (0, It.RandomRange)(this.direction1.z, this.direction2.z);
        dt ? jt.ljt(qt, Wt, Dt) : Kt.o.TransformNormalFromFloatsToRef(qt, Wt, Dt, tt, jt)
      }
      startPositionFunction(tt, jt, bt, dt) {
        if (!this._indices || !this._positions) return;
        const qt = 3 * (Math.random() * (this._indices.length / 3) | 0),
          Wt = Math.random(),
          Dt = Math.random() * (1 - Wt),
          Qt = 1 - Wt - Dt,
          Ct = this._indices[qt],
          Jt = this._indices[qt + 1],
          Vt = this._indices[qt + 2],
          pt = Kt.j.sI[0],
          It = Kt.j.sI[1],
          Tt = Kt.j.sI[2],
          nt = Kt.j.sI[3];
        Kt.o.FromArrayToRef(this._positions, 3 * Ct, pt), Kt.o.FromArrayToRef(this._positions, 3 * Jt, It), Kt.o.FromArrayToRef(this._positions, 3 * Vt, Tt), nt.x = Wt * pt.x + Dt * It.x + Qt * Tt.x, nt.y = Wt * pt.y + Dt * It.y + Qt * Tt.y, nt.z = Wt * pt.z + Dt * It.z + Qt * Tt.z, dt ? jt.ljt(nt.x, nt.y, nt.z) : Kt.o.TransformCoordinatesFromFloatsToRef(nt.x, nt.y, nt.z, tt, jt), this.useMeshNormalsForDirection && this._normals && (Kt.o.FromArrayToRef(this._normals, 3 * Ct, pt), Kt.o.FromArrayToRef(this._normals, 3 * Jt, It), Kt.o.FromArrayToRef(this._normals, 3 * Vt, Tt), this._storedNormal.x = Wt * pt.x + Dt * It.x + Qt * Tt.x, this._storedNormal.y = Wt * pt.y + Dt * It.y + Qt * Tt.y, this._storedNormal.z = Wt * pt.z + Dt * It.z + Qt * Tt.z)
      }
      clone() {
        const tt = new lt(this.mesh);
        return pt.d.DeepCopy(this, tt), tt
      }
      applyToShader(tt) {
        tt.setVector3("direction1", this.direction1), tt.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(tt) {
        tt.addUniform("direction1", 3), tt.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return ""
      }
      getClassName() {
        return "MeshParticleEmitter"
      }
      serialize() {
        const tt = {};
        return tt.type = this.getClassName(), tt.direction1 = this.direction1.RKt(), tt.direction2 = this.direction2.RKt(), tt.meshId = this.mesh?.id, tt.useMeshNormalsForDirection = this.useMeshNormalsForDirection, tt
      }
      parse(tt, jt) {
        Kt.o.FromArrayToRef(tt.direction1, 0, this.direction1), Kt.o.FromArrayToRef(tt.direction2, 0, this.direction2), tt.meshId && jt && (this.mesh = jt.getLastMeshById(tt.meshId)), this.useMeshNormalsForDirection = tt.useMeshNormalsForDirection
      }
    }
    class Bt {
      get targetStopDuration() {
        return this._targetStopDuration
      }
      set targetStopDuration(tt) {
        this._targetStopDuration !== tt && (this._targetStopDuration = tt)
      }
      get isNodeGenerated() {
        return !1
      }
      get noiseTexture() {
        return this._noiseTexture
      }
      set noiseTexture(tt) {
        this._noiseTexture !== tt && (this._noiseTexture = tt, this._reset())
      }
      get attractors() {
        return this._attractors.slice(0)
      }
      addAttractor(tt) {
        this._attractors.push(tt)
      }
      removeAttractor(tt) {
        const jt = this._attractors.indexOf(tt); - 1 !== jt && this._attractors.splice(jt, 1)
      }
      get _isAnimationSheetEnabled() {
        return this._animationSheetEnabled
      }
      set _isAnimationSheetEnabled(tt) {
        this._animationSheetEnabled !== tt && (this._animationSheetEnabled = tt)
      }
      get isAnimationSheetEnabled() {
        return this._isAnimationSheetEnabled
      }
      set isAnimationSheetEnabled(tt) {
        this._isAnimationSheetEnabled != tt && (this._isAnimationSheetEnabled = tt, this._reset())
      }
      get useLogarithmicDepth() {
        return this._useLogarithmicDepth
      }
      set useLogarithmicDepth(tt) {
        this._useLogarithmicDepth = tt && this.Hx().HI().getCaps().fragmentDepthSupported
      }
      Hx() {
        return this._scene
      }
      _hasTargetStopDurationDependantGradient() {
        return this._startSizeGradients && this._startSizeGradients.length > 0 || this._emitRateGradients && this._emitRateGradients.length > 0 || this._lifeTimeGradients && this._lifeTimeGradients.length > 0
      }
      _setEngineBasedOnBlendMode(tt) {
        switch (tt) {
          case Bt.BLENDMODE_MULTIPLYADD:
            return;
          case Bt.BLENDMODE_ADD:
            tt = 1;
            break;
          case Bt.BLENDMODE_ONEONE:
            tt = 6;
            break;
          case Bt.BLENDMODE_STANDARD:
            tt = 2;
            break;
          case Bt.BLENDMODE_MULTIPLY:
            tt = 4;
            break;
          case Bt.BLENDMODE_SUBTRACT:
            tt = 3
        }
        this._engine.setAlphaMode(tt)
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
      addEmitRateGradient(tt, jt, bt) {
        return this._emitRateGradients || (this._emitRateGradients = []), this._addFactorGradient(this._emitRateGradients, tt, jt, bt), this
      }
      removeEmitRateGradient(tt) {
        return this._removeFactorGradient(this._emitRateGradients, tt), this
      }
      get direction1() {
        return this.particleEmitterType.direction1 ? this.particleEmitterType.direction1 : Kt.o.Zero()
      }
      set direction1(tt) {
        this.particleEmitterType.direction1 && (this.particleEmitterType.direction1 = tt)
      }
      get direction2() {
        return this.particleEmitterType.direction2 ? this.particleEmitterType.direction2 : Kt.o.Zero()
      }
      set direction2(tt) {
        this.particleEmitterType.direction2 && (this.particleEmitterType.direction2 = tt)
      }
      get minEmitBox() {
        return this.particleEmitterType.minEmitBox ? this.particleEmitterType.minEmitBox : Kt.o.Zero()
      }
      set minEmitBox(tt) {
        this.particleEmitterType.minEmitBox && (this.particleEmitterType.minEmitBox = tt)
      }
      get maxEmitBox() {
        return this.particleEmitterType.maxEmitBox ? this.particleEmitterType.maxEmitBox : Kt.o.Zero()
      }
      set maxEmitBox(tt) {
        this.particleEmitterType.maxEmitBox && (this.particleEmitterType.maxEmitBox = tt)
      }
      get billboardMode() {
        return this._billboardMode
      }
      set billboardMode(tt) {
        this._billboardMode !== tt && (this._billboardMode = tt, this._reset())
      }
      get isBillboardBased() {
        return this._isBillboardBased
      }
      set isBillboardBased(tt) {
        this._isBillboardBased !== tt && (this._isBillboardBased = tt, this._reset())
      }
      get imageProcessingConfiguration() {
        return this._imageProcessingConfiguration
      }
      set imageProcessingConfiguration(tt) {
        this._attachImageProcessingConfiguration(tt)
      }
      _attachImageProcessingConfiguration(tt) {
        tt !== this._imageProcessingConfiguration && (!tt && this._scene ? this._imageProcessingConfiguration = this._scene.imageProcessingConfiguration : this._imageProcessingConfiguration = tt)
      }
      _reset() {}
      _addFactorGradient(tt, jt, bt, qt) {
        const Kt = new dt.i(jt, bt, qt);
        tt.push(Kt), tt.sort(((tt, jt) => tt.gradient < jt.gradient ? -1 : tt.gradient > jt.gradient ? 1 : 0))
      }
      _removeFactorGradient(tt, jt) {
        if (!tt) return;
        let bt = 0;
        for (const dt of tt) {
          if (dt.gradient === jt) {
            tt.splice(bt, 1);
            break
          }
          bt++
        }
      }
      _removeGradientAndTexture(tt, jt, bt) {
        if (!jt) return this;
        let dt = 0;
        for (const qt of jt) {
          if (qt.gradient === tt) {
            jt.splice(dt, 1);
            break
          }
          dt++
        }
        return bt && bt.dispose(), this
      }
      constructor(tt) {
        this.animations = [], this.renderingGroupId = 0, this.emitter = Kt.o.Zero(), this.emitRate = 10, this.manualEmitCount = -1, this.updateSpeed = .01, this._targetStopDuration = 0, this.disposeOnStop = !1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minSize = 1, this.maxSize = 1, this.minScaleX = 1, this.maxScaleX = 1, this.minScaleY = 1, this.maxScaleY = 1, this.minInitialRotation = 0, this.maxInitialRotation = 0, this.minAngularSpeed = 0, this.maxAngularSpeed = 0, this.layerMask = 268435455, this.customShader = null, this.preventAutoStart = !1, this.applyFog = !1, this._wasDispatched = !1, this._rootUrl = "", this.noiseStrength = new Kt.o(10, 10, 10), this._attractors = [], this.onAnimationEnd = null, this.blendMode = Bt.BLENDMODE_ONEONE, this.forceDepthWrite = !1, this.preWarmCycles = 0, this.preWarmStepOffset = 1, this.spriteCellChangeSpeed = 1, this.startSpriteCellID = 0, this.endSpriteCellID = 0, this.spriteCellWidth = 0, this.spriteCellHeight = 0, this.spriteCellLoop = !0, this.spriteRandomStartCell = !1, this.translationPivot = new Kt.n(0, 0), this._animationSheetEnabled = !1, this.beginAnimationOnStart = !1, this.beginAnimationFrom = 0, this.beginAnimationTo = 60, this.beginAnimationLoop = !1, this.worldOffset = new Kt.o(0, 0, 0), this._useLogarithmicDepth = !1, this.gravity = Kt.o.Zero(), this._colorGradients = null, this._sizeGradients = null, this._lifeTimeGradients = null, this._angularSpeedGradients = null, this._velocityGradients = null, this._limitVelocityGradients = null, this._dragGradients = null, this._emitRateGradients = null, this._startSizeGradients = null, this._rampGradients = null, this._colorRemapGradients = null, this._alphaRemapGradients = null, this.startDelay = 0, this.limitVelocityDamping = .4, this.color1 = new Jt.d(1, 1, 1, 1), this.color2 = new Jt.d(1, 1, 1, 1), this.colorDead = new Jt.d(0, 0, 0, 1), this.textureMask = new Jt.d(1, 1, 1, 1), this._isSubEmitter = !1, this._billboardMode = 7, this._isBillboardBased = !0, this._imageProcessingConfigurationDefines = new Ct.b, this.id = tt, this.name = tt
      }
      createPointEmitter(tt, jt) {
        const bt = function(tt, jt) {
          const bt = new Tt;
          return bt.direction1 = tt, bt.direction2 = jt, bt
        }(tt, jt);
        return this.particleEmitterType = bt, bt
      }
      createHemisphericEmitter() {
        const tt = function() {
          return new nt(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = tt, tt
      }
      createSphereEmitter() {
        const tt = function() {
          return new ot(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = tt, tt
      }
      createDirectedSphereEmitter() {
        const tt = function() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Kt.o(0, 1, 0),
            bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Kt.o(0, 1, 0);
          return new rt(tt, jt, bt)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Kt.o(0, 1, 0), arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Kt.o(0, 1, 0));
        return this.particleEmitterType = tt, tt
      }
      createCylinderEmitter() {
        const tt = function() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
            bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
          return new it.e(tt, jt, bt, dt)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
        return this.particleEmitterType = tt, tt
      }
      createDirectedCylinderEmitter() {
        const tt = function() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
            bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Kt.o(0, 1, 0),
            qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Kt.o(0, 1, 0);
          return new it.c(tt, jt, bt, dt, qt)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Kt.o(0, 1, 0), arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Kt.o(0, 1, 0));
        return this.particleEmitterType = tt, tt
      }
      createConeEmitter() {
        const tt = function() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4;
          return new Rt(tt, jt)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4);
        return this.particleEmitterType = tt, tt
      }
      createDirectedConeEmitter() {
        const tt = function() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4,
            bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Kt.o(0, 1, 0),
            dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Kt.o(0, 1, 0);
          return new zt(tt, jt, bt, dt)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Kt.o(0, 1, 0), arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Kt.o(0, 1, 0));
        return this.particleEmitterType = tt, tt
      }
      createBoxEmitter(tt, jt, bt, dt) {
        const qt = new Vt.d;
        return this.particleEmitterType = qt, this.direction1 = tt, this.direction2 = jt, this.minEmitBox = bt, this.maxEmitBox = dt, qt
      }
      createMeshEmitter() {
        const tt = function() {
          return new lt(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null);
        return this.particleEmitterType = tt, tt
      }
    }
    Bt.BLENDMODE_ONEONE = 0, Bt.BLENDMODE_STANDARD = 1, Bt.BLENDMODE_ADD = 2, Bt.BLENDMODE_MULTIPLY = 3, Bt.BLENDMODE_MULTIPLYADD = 4, Bt.BLENDMODE_SUBTRACT = -1;
    class Yt {
      constructor() {
        this.attachedSubEmitters = null, this.currentColor1 = new Jt.d(0, 0, 0, 0), this.currentColor2 = new Jt.d(0, 0, 0, 0), this.currentSize1 = 0, this.currentSize2 = 0, this.currentAngularSpeed1 = 0, this.currentAngularSpeed2 = 0, this.currentVelocity1 = 0, this.currentVelocity2 = 0, this.scaledDirection = Kt.o.Zero(), this.currentLimitVelocity1 = 0, this.currentLimitVelocity2 = 0, this.currentDrag1 = 0, this.currentDrag2 = 0
      }
      reset() {
        this.currentColorGradient = null, this.currentSizeGradient = null, this.currentAngularSpeedGradient = null, this.currentVelocityGradient = null, this.currentLimitVelocityGradient = null, this.currentDragGradient = null, this.randomCellOffset = void 0, this.randomNoiseCoordinates1 = null, this.randomNoiseCoordinates2 = null
      }
    }
    class Nt {
      constructor(tt) {
        this.particleSystem = tt, this.position = Kt.o.Zero(), this.direction = Kt.o.Zero(), this.color = new Jt.d(0, 0, 0, 0), this.colorStep = new Jt.d(0, 0, 0, 0), this.initialColor = new Jt.d(0, 0, 0, 0), this.colorDead = new Jt.d(0, 0, 0, 0), this.lifeTime = 1, this.age = 0, this.size = 0, this.scale = new Kt.n(1, 1), this.angle = 0, this.angularSpeed = 0, this.cellIndex = 0, this.metadata = null, this._properties = new Yt, this.id = Nt._Count++, this.particleSystem.isAnimationSheetEnabled && this._updateCellInfoFromSystem()
      }
      _updateCellInfoFromSystem() {
        this.cellIndex = this.particleSystem.startSpriteCellID
      }
      updateCellIndex() {
        let tt = this.age,
          jt = this.particleSystem.spriteCellChangeSpeed;
        this.particleSystem.spriteRandomStartCell && (void 0 === this._properties.randomCellOffset && (this._properties.randomCellOffset = Math.random() * this.lifeTime), 0 === jt ? (jt = 1, tt = this._properties.randomCellOffset) : tt += this._properties.randomCellOffset);
        const bt = this._properties.initialEndSpriteCellId - this._properties.initialStartSpriteCellId + 1;
        let dt;
        dt = this._properties.initialSpriteCellLoop ? (0, It.Clamp)(tt * jt % this.lifeTime / this.lifeTime) : (0, It.Clamp)(tt * jt / this.lifeTime), this.cellIndex = this._properties.initialStartSpriteCellId + dt * bt | 0
      }
      _inheritParticleInfoToSubEmitter(tt) {
        if (tt.particleSystem.emitter.position) {
          const jt = tt.particleSystem.emitter;
          if (jt.position.Tm(this.position), tt.inheritDirection) {
            const tt = Kt.j.sI[0];
            this.direction.normalizeToRef(tt), jt.setDirection(tt, 0, Math.PI / 2)
          }
        } else {
          tt.particleSystem.emitter.Tm(this.position)
        }
        this.direction.scaleToRef(tt.inheritedVelocityAmount / 2, Kt.j.sI[0]), tt.particleSystem._inheritedVelocityOffset.Tm(Kt.j.sI[0])
      }
      _inheritParticleInfoToSubEmitters() {
        if (this._properties.attachedSubEmitters && this._properties.attachedSubEmitters.length > 0)
          for (const tt of this._properties.attachedSubEmitters) this._inheritParticleInfoToSubEmitter(tt)
      }
      _reset() {
        this._properties.onReset && this._properties.onReset(), this.age = 0, this.id = Nt._Count++, this._properties.reset(), this.metadata = null, this.cellIndex = this.particleSystem.startSpriteCellID
      }
      copyTo(tt) {
        tt.position.Tm(this.position), this._properties.initialDirection ? tt._properties.initialDirection ? tt._properties.initialDirection.Tm(this._properties.initialDirection) : tt._properties.initialDirection = this._properties.initialDirection.clone() : tt._properties.initialDirection = null, tt.direction.Tm(this.direction), this._properties.localPosition && (tt._properties.localPosition ? tt._properties.localPosition.Tm(this._properties.localPosition) : tt._properties.localPosition = this._properties.localPosition.clone()), tt.color.Tm(this.color), tt.colorStep.Tm(this.colorStep), tt.initialColor.Tm(this.initialColor), tt.colorDead.Tm(this.colorDead), tt.lifeTime = this.lifeTime, tt.age = this.age, tt._properties.randomCellOffset = this._properties.randomCellOffset, tt.size = this.size, tt.scale.Tm(this.scale), tt.angle = this.angle, tt.angularSpeed = this.angularSpeed, tt.particleSystem = this.particleSystem, tt.cellIndex = this.cellIndex, tt.id = this.id, tt._properties.attachedSubEmitters = this._properties.attachedSubEmitters, this._properties.currentColorGradient && (tt._properties.currentColorGradient = this._properties.currentColorGradient, tt._properties.currentColor1.Tm(this._properties.currentColor1), tt._properties.currentColor2.Tm(this._properties.currentColor2)), this._properties.currentSizeGradient && (tt._properties.currentSizeGradient = this._properties.currentSizeGradient, tt._properties.currentSize1 = this._properties.currentSize1, tt._properties.currentSize2 = this._properties.currentSize2), this._properties.currentAngularSpeedGradient && (tt._properties.currentAngularSpeedGradient = this._properties.currentAngularSpeedGradient, tt._properties.currentAngularSpeed1 = this._properties.currentAngularSpeed1, tt._properties.currentAngularSpeed2 = this._properties.currentAngularSpeed2), this._properties.currentVelocityGradient && (tt._properties.currentVelocityGradient = this._properties.currentVelocityGradient, tt._properties.currentVelocity1 = this._properties.currentVelocity1, tt._properties.currentVelocity2 = this._properties.currentVelocity2), this._properties.currentLimitVelocityGradient && (tt._properties.currentLimitVelocityGradient = this._properties.currentLimitVelocityGradient, tt._properties.currentLimitVelocity1 = this._properties.currentLimitVelocity1, tt._properties.currentLimitVelocity2 = this._properties.currentLimitVelocity2), this._properties.currentDragGradient && (tt._properties.currentDragGradient = this._properties.currentDragGradient, tt._properties.currentDrag1 = this._properties.currentDrag1, tt._properties.currentDrag2 = this._properties.currentDrag2), this.particleSystem.isAnimationSheetEnabled && (tt._properties.initialStartSpriteCellId = this._properties.initialStartSpriteCellId, tt._properties.initialEndSpriteCellId = this._properties.initialEndSpriteCellId, tt._properties.initialSpriteCellLoop = this._properties.initialSpriteCellLoop), this.particleSystem.useRampGradients && (tt.remapData && this.remapData ? tt.remapData.Tm(this.remapData) : tt.remapData = new Kt.s(0, 0, 0, 0)), this._properties.randomNoiseCoordinates1 && this._properties.randomNoiseCoordinates2 && (tt._properties.randomNoiseCoordinates1 && tt._properties.randomNoiseCoordinates2 ? (tt._properties.randomNoiseCoordinates1.Tm(this._properties.randomNoiseCoordinates1), tt._properties.randomNoiseCoordinates2.Tm(this._properties.randomNoiseCoordinates2)) : (tt._properties.randomNoiseCoordinates1 = this._properties.randomNoiseCoordinates1.clone(), tt._properties.randomNoiseCoordinates2 = this._properties.randomNoiseCoordinates2.clone())), tt.metadata = this.metadata
      }
    }
    Nt._Count = 0;
    var vt = bt(42930);
    class Ot {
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
      constructor(tt, jt, bt, dt) {
        if (this._events = new Array, this._currentFrame = 0, this._originalValue = new Array, this._originalBlendValue = null, this._offsetsCache = {}, this._highLimitsCache = {}, this._stopped = !1, this._blendingFactor = 0, this._currentValue = null, this._currentActiveTarget = null, this._directTarget = null, this._targetPath = "", this._weight = 1, this._absoluteFrameOffset = 0, this._previousElapsedTime = 0, this._yoyoDirection = 1, this._previousAbsoluteFrame = 0, this._playbackFrom = 0, this._playbackTo = 0, this._playbackFrames = 0, this._playbackProgress = 0, this._playbackSyncRoot = null, this._playbackJumped = !1, this._playbackSyncMasterPlayed = 0, this._playbackSyncMasterFrame = 0, this._targetIsArray = !1, this._coreRuntimeAnimation = null, this._animation = jt, this.YJ = tt, this._scene = bt, this._host = dt, this._activeTargets = [], jt._runtimeAnimations.push(this), this._animationState = {
            key: 0,
            repeatCount: 0,
            zb: this._getCorrectLoopMode()
          }, this._animation.dataType === vt.b.ANIMATIONTYPE_MATRIX && (this._animationState.workValue = Kt.c.Zero()), this._keys = this._animation.getKeys(), this._minFrame = this._keys[0].frame, this._maxFrame = this._keys[this._keys.length - 1].frame, 0 !== this._minFrame) {
          const tt = {
            frame: 0,
            value: this._keys[0].value
          };
          this._keys.splice(0, 0, tt)
        }
        if (this.YJ instanceof Array) {
          let tt = 0;
          for (const jt of this.YJ) this._preparePath(jt, tt), this._getOriginalValues(tt), tt++;
          this._targetIsArray = !0
        } else this._preparePath(this.YJ), this._getOriginalValues(), this._targetIsArray = !1, this._directTarget = this._activeTargets[0];
        const qt = jt.getEvents();
        if (qt && qt.length > 0)
          for (const Kt of qt) this._events.push(Kt._clone());
        this._enableBlending = tt && tt.animationPropertiesOverride ? tt.animationPropertiesOverride.enableBlending : this._animation.enableBlending
      }
      _preparePath(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const bt = this._animation.targetPropertyPath;
        if (bt.length > 1) {
          let dt = tt;
          for (let tt = 0; tt < bt.length - 1; tt++) {
            const jt = bt[tt];
            if (dt = dt[jt], void 0 === dt) throw new Error(`Invalid property (${jt}) in property path (${bt.join(".")})`)
          }
          this._targetPath = bt[bt.length - 1], this._activeTargets[jt] = dt
        } else this._targetPath = bt[0], this._activeTargets[jt] = tt;
        if (void 0 === this._activeTargets[jt][this._targetPath]) throw new Error(`Invalid property (${this._targetPath}) in property path (${bt.join(".")})`)
      }
      get animation() {
        return this._animation
      }
      reset() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
          if (this.YJ instanceof Array) {
            let tt = 0;
            for (const jt of this.YJ) void 0 !== this._originalValue[tt] && this._setValue(jt, this._activeTargets[tt], this._originalValue[tt], -1, tt), tt++
          } else void 0 !== this._originalValue[0] && this._setValue(this.YJ, this._directTarget, this._originalValue[0], -1, 0);
        this._offsetsCache = {}, this._highLimitsCache = {}, this._currentFrame = 0, this._blendingFactor = 0;
        for (let tt = 0; tt < this._events.length; tt++) this._events[tt].isDone = !1
      }
      isStopped() {
        return this._stopped
      }
      dispose() {
        const tt = this._animation.runtimeAnimations.indexOf(this);
        tt > -1 && this._animation.runtimeAnimations.splice(tt, 1)
      }
      setValue(tt, jt) {
        if (this._targetIsArray)
          for (let bt = 0; bt < this.YJ.length; bt++) {
            const dt = this.YJ[bt];
            this._setValue(dt, this._activeTargets[bt], tt, jt, bt)
          } else this._setValue(this.YJ, this._directTarget, tt, jt, 0)
      }
      _getOriginalValues() {
        let tt, jt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        const bt = this._activeTargets[jt];
        if (vt.b.InheritOriginalValueFromActiveAnimations) {
          const tt = this._scene._activeAnimatables;
          for (let dt = 0; dt < tt.length; dt++) {
            const qt = tt[dt]._runtimeAnimations;
            for (let tt = 0; tt < qt.length; tt++) {
              const dt = qt[tt];
              if (dt !== this && dt._targetPath === this._targetPath)
                for (let tt = 0; tt < dt._activeTargets.length; tt++)
                  if (dt._activeTargets[tt] === bt && void 0 !== dt._originalValue[tt]) return void(dt._originalValue[tt] && dt._originalValue[tt].clone ? this._originalValue[jt] = dt._originalValue[tt].clone() : this._originalValue[jt] = dt._originalValue[tt])
            }
          }
        }
        tt = bt.getLocalMatrix && "_matrix" === this._targetPath ? bt.getLocalMatrix() : bt[this._targetPath], tt && tt.clone ? this._originalValue[jt] = tt.clone() : this._originalValue[jt] = tt
      }
      _registerTargetForLateAnimationBinding(tt, jt) {
        const bt = tt.target;
        this._scene._registeredForLateAnimationBindings.pushNoDuplicate(bt), bt._lateAnimationHolders || (bt._lateAnimationHolders = {}), bt._lateAnimationHolders[tt.targetPath] || (bt._lateAnimationHolders[tt.targetPath] = {
          totalWeight: 0,
          totalAdditiveWeight: 0,
          animations: [],
          additiveAnimations: [],
          originalValue: jt
        }), tt.isAdditive ? (bt._lateAnimationHolders[tt.targetPath].additiveAnimations.push(tt), bt._lateAnimationHolders[tt.targetPath].totalAdditiveWeight += tt.weight) : (bt._lateAnimationHolders[tt.targetPath].animations.push(tt), bt._lateAnimationHolders[tt.targetPath].totalWeight += tt.weight)
      }
      _setValue(tt, jt, bt, dt, qt) {
        const Wt = this._scene._animationWrites,
          Dt = this._scene._animationWriteCount++;
        let Qt = Wt[Dt];
        if (Qt || (Qt = Wt[Dt] = {
            runtimeAnimation: this,
            target: tt,
            weight: dt,
            additive: !1,
            blendingFactor: 1,
            pn: !1
          }), Qt.runtimeAnimation = this, Qt.target = tt, Qt.weight = dt, Qt.additive = this.isAdditive, Qt.pn = !1, this._currentActiveTarget = jt, this._weight = dt, this._enableBlending && this._blendingFactor <= 1) {
          if (!this._originalBlendValue) {
            const tt = jt[this._targetPath];
            tt.clone ? this._originalBlendValue = tt.clone() : this._originalBlendValue = tt
          }
          this._originalBlendValue.m ? vt.b.AllowMatrixDecomposeForInterpolation ? this._currentValue ? Kt.c.DecomposeLerpToRef(this._originalBlendValue, bt, this._blendingFactor, this._currentValue) : this._currentValue = Kt.c.DecomposeLerp(this._originalBlendValue, bt, this._blendingFactor) : this._currentValue ? Kt.c.LerpToRef(this._originalBlendValue, bt, this._blendingFactor, this._currentValue) : this._currentValue = Kt.c.Lerp(this._originalBlendValue, bt, this._blendingFactor) : this._currentValue = vt.b._UniversalLerp(this._originalBlendValue, bt, this._blendingFactor);
          const dt = tt && tt.animationPropertiesOverride ? tt.animationPropertiesOverride.blendingSpeed : this._animation.blendingSpeed;
          Qt.blendingFactor = this._blendingFactor, this._blendingFactor += dt
        } else Qt.blendingFactor = 1, this._currentValue ? this._currentValue.Tm ? this._currentValue.Tm(bt) : this._currentValue = bt : this._currentValue = bt?.clone ? bt.clone() : bt; - 1 !== dt ? this._registerTargetForLateAnimationBinding(this, this._originalValue[qt]) : this._animationState.zb === vt.b.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT ? this._currentValue.addToRef ? this._currentValue.addToRef(this._originalValue[qt], jt[this._targetPath]) : jt[this._targetPath] = this._originalValue[qt] + this._currentValue : jt[this._targetPath] = this._currentValue, tt.idt && tt.idt(this._animation.targetProperty)
      }
      _getCorrectLoopMode() {
        if (this.YJ && this.YJ.animationPropertiesOverride) {
          return "MorphTarget" === this.YJ.getClassName?.() && null == this.YJ._animationPropertiesOverride ? this._animation.zb : this.YJ.animationPropertiesOverride.zb
        }
        return this._animation.zb
      }
      goToFrame(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        const bt = this._animation.getKeys();
        tt < bt[0].frame ? tt = bt[0].frame : tt > bt[bt.length - 1].frame && (tt = bt[bt.length - 1].frame);
        const dt = this._events;
        if (dt.length)
          for (let Kt = 0; Kt < dt.length; Kt++) dt[Kt].onlyOnce || (dt[Kt].isDone = dt[Kt].frame < tt);
        this._currentFrame = tt;
        const qt = this._animation._interpolate(tt, this._animationState);
        this.setValue(qt, jt)
      }
      _prepareForSpeedRatioChange(tt) {
        const jt = this._previousElapsedTime * (this._animation.framePerSecond * tt) / 1e3;
        this._absoluteFrameOffset = this._previousAbsoluteFrame - jt
      }
      animate(tt, jt, bt, dt, qt) {
        let Kt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : -1;
        const Wt = this._animation,
          Dt = Wt.targetPropertyPath;
        if (!Dt || Dt.length < 1) return this._stopped = !0, !1;
        let Qt, Ct = !0;
        const Jt = this._events;
        let Vt;
        if (this._coreRuntimeAnimation) Vt = bt - jt, Qt = this._coreRuntimeAnimation.currentFrame, this._currentFrame = Qt, this._animationState.repeatCount = this._coreRuntimeAnimation._animationState.repeatCount, this._animationState.highLimitValue = this._coreRuntimeAnimation._animationState.highLimitValue, this._animationState.offsetValue = this._coreRuntimeAnimation._animationState.offsetValue, this._playbackFrom = this._coreRuntimeAnimation._playbackFrom, this._playbackTo = this._coreRuntimeAnimation._playbackTo, this._playbackFrames = this._coreRuntimeAnimation._playbackFrames, this._playbackProgress = this._coreRuntimeAnimation._playbackProgress, this._playbackJumped = this._coreRuntimeAnimation._playbackJumped, this._playbackSyncRoot = this._coreRuntimeAnimation._playbackSyncRoot;
        else {
          let Kt;
          (jt < this._minFrame || jt > this._maxFrame) && (jt = this._minFrame), (bt < this._minFrame || bt > this._maxFrame) && (bt = this._maxFrame), Vt = bt - jt;
          let Dt = tt * (Wt.framePerSecond * qt) / 1e3 + this._absoluteFrameOffset,
            pt = 0,
            It = !1;
          const Tt = dt && this._animationState.zb === vt.b.ANIMATIONLOOPMODE_YOYO;
          if (Tt) {
            const tt = (Dt - jt) / Vt,
              bt = Math.sin(tt * Math.PI);
            Dt = Math.abs(bt) * Vt + jt;
            const dt = bt >= 0 ? 1 : -1;
            this._yoyoDirection !== dt && (It = !0), this._yoyoDirection = dt
          }
          if (this._previousElapsedTime = tt, this._previousAbsoluteFrame = Dt, !dt && bt >= jt && (Dt >= Vt && qt > 0 || Dt <= 0 && qt < 0)) Ct = !1, pt = Wt.evaluate(bt);
          else if (!dt && jt >= bt && (Dt <= Vt && qt < 0 || Dt >= 0 && qt > 0)) Ct = !1, pt = Wt.evaluate(jt);
          else if (this._animationState.zb !== vt.b.ANIMATIONLOOPMODE_CYCLE) {
            const tt = bt.toString() + jt.toString();
            if (!this._offsetsCache[tt]) {
              this._animationState.repeatCount = 0, this._animationState.zb = vt.b.ANIMATIONLOOPMODE_CYCLE;
              const dt = Wt._interpolate(jt, this._animationState),
                qt = Wt._interpolate(bt, this._animationState);
              switch (this._animationState.zb = this._getCorrectLoopMode(), Wt.dataType) {
                case vt.b.ANIMATIONTYPE_FLOAT:
                  this._offsetsCache[tt] = qt - dt;
                  break;
                case vt.b.ANIMATIONTYPE_QUATERNION:
                case vt.b.ANIMATIONTYPE_VECTOR3:
                case vt.b.ANIMATIONTYPE_VECTOR2:
                case vt.b.ANIMATIONTYPE_SIZE:
                case vt.b.ANIMATIONTYPE_COLOR3:
                case vt.b.ANIMATIONTYPE_COLOR4:
                  this._offsetsCache[tt] = qt.subtract(dt)
              }
              this._highLimitsCache[tt] = qt
            }
            pt = this._highLimitsCache[tt], Kt = this._offsetsCache[tt]
          }
          if (void 0 === Kt) switch (Wt.dataType) {
            case vt.b.ANIMATIONTYPE_FLOAT:
              Kt = 0;
              break;
            case vt.b.ANIMATIONTYPE_QUATERNION:
              Kt = vt.q;
              break;
            case vt.b.ANIMATIONTYPE_VECTOR3:
              Kt = vt.A;
              break;
            case vt.b.ANIMATIONTYPE_VECTOR2:
              Kt = vt.w;
              break;
            case vt.b.ANIMATIONTYPE_SIZE:
              Kt = vt.u;
              break;
            case vt.b.ANIMATIONTYPE_COLOR3:
              Kt = vt.j;
              break;
            case vt.b.ANIMATIONTYPE_COLOR4:
              Kt = vt.n
          }
          const nt = this._host ? this._host.syncRoot : null;
          let ot, rt = this._playbackFrames,
            it = !1;
          if (nt) {
            const tt = nt.toFrame - nt.fromFrame,
              bt = nt.masterFrame,
              dt = (bt - nt.fromFrame) / tt;
            Qt = jt + Vt * dt;
            const qt = nt.getAnimations()[0];
            if (qt && 0 !== tt) {
              const tt = Vt * dt,
                jt = qt._playbackTo - qt._playbackFrom;
              if (0 !== jt && qt._playbackFrom <= nt.fromFrame && qt._playbackTo >= nt.toFrame) {
                rt = Vt * Math.round((qt._playbackFrames - (qt._currentFrame - qt._playbackFrom)) / jt) + tt
              } else it = (bt - this._playbackSyncMasterFrame) * (qt._playbackFrames - this._playbackSyncMasterPlayed) < 0, rt = tt;
              it = it || qt._playbackJumped, this._playbackSyncMasterPlayed = qt._playbackFrames, this._playbackSyncMasterFrame = bt
            }
          } else Qt = Dt > 0 && jt > bt || Dt < 0 && jt < bt ? Ct && 0 !== Vt ? bt + Dt % Vt : jt : Ct && 0 !== Vt ? jt + Dt % Vt : bt;
          if (!Tt && (qt > 0 && this.currentFrame > Qt || qt < 0 && this.currentFrame < Qt) || Tt && It) {
            this._onLoop();
            for (let tt = 0; tt < Jt.length; tt++) Jt[tt].onlyOnce || (Jt[tt].isDone = !1);
            this._animationState.key = qt > 0 ? 0 : Wt.getKeys().length - 1
          }
          if (this._currentFrame = Qt, this._animationState.repeatCount = 0 === Vt ? 0 : Dt / Vt | 0, this._animationState.highLimitValue = pt, this._animationState.offsetValue = Kt, this._playbackFrom = jt, this._playbackTo = bt, this._playbackJumped = it, this._playbackSyncRoot = nt, nt) ot = rt;
          else if (Ct) ot = Tt ? Qt === jt && Dt === bt ? Vt : Qt - jt : Dt;
          else {
            const tt = 0 !== Vt ? Math.floor(this._playbackFrames / Vt) : 0;
            ot = (Qt === bt ? tt + 1 : tt) * Vt
          }
          this._playbackFrames = ot, this._playbackProgress = this._animationState.zb === vt.b.ANIMATIONLOOPMODE_CONSTANT && this._animationState.repeatCount > 0 ? Vt : ot
        }
        const pt = Wt._interpolate(Qt, this._animationState);
        if (this.setValue(pt, Kt), Jt.length)
          for (let It = 0; It < Jt.length; It++)
            if (Vt >= 0 && Qt >= Jt[It].frame && Jt[It].frame >= jt || Vt < 0 && Qt <= Jt[It].frame && Jt[It].frame <= jt) {
              const tt = Jt[It];
              tt.isDone || (tt.onlyOnce && (Jt.splice(It, 1), It--), tt.isDone = !0, tt.action(Qt))
            } return Ct || (this._stopped = !0), Ct
      }
    }
    var St = bt(41723);
    class Mt {
      get syncRoot() {
        return this._syncRoot
      }
      get masterFrame() {
        return 0 === this._runtimeAnimations.length ? 0 : this._runtimeAnimations[0].currentFrame
      }
      get weight() {
        return this._weight
      }
      set weight(tt) {
        this._weight = -1 !== tt ? Math.min(Math.max(tt, 0), 1) : -1
      }
      get speedRatio() {
        return this._speedRatio
      }
      set speedRatio(tt) {
        for (let jt = 0; jt < this._runtimeAnimations.length; jt++) {
          this._runtimeAnimations[jt]._prepareForSpeedRatioChange(tt)
        }
        this._speedRatio = tt, null !== this._goToFrame && this.goToFrame(this._goToFrame)
      }
      get elapsedTime() {
        return null === this._localDelayOffset ? 0 : this._scene._animationTime - this._localDelayOffset
      }
      constructor(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 100,
          Kt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Wt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          Dt = arguments.length > 6 ? arguments[6] : void 0,
          Qt = arguments.length > 7 ? arguments[7] : void 0,
          Ct = arguments.length > 8 ? arguments[8] : void 0,
          Jt = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          Vt = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0;
        this.target = jt, this.fromFrame = bt, this.toFrame = dt, this.loopAnimation = Kt, this.onAnimationEnd = Dt, this.onAnimationLoop = Ct, this.isAdditive = Jt, this.playOrder = Vt, this._localDelayOffset = null, this._pausedDelay = null, this._manualJumpDelay = null, this._runtimeAnimations = new Array, this.lJ = !1, this._speedRatio = 1, this._weight = -1, this._previousWeight = -1, this._syncRoot = null, this._frameToSyncFromJump = null, this._goToFrame = null, this.disposeOnEnd = !0, this.animationStarted = !1, this.onAnimationEndObservable = new qt.d, this.onAnimationLoopObservable = new qt.d, this._scene = tt, Qt && this.appendAnimations(jt, Qt), this._speedRatio = Wt, tt._activeAnimatables.push(this)
      }
      syncWith(tt) {
        if (this._syncRoot = tt, tt) {
          const tt = this._scene._activeAnimatables.indexOf(this);
          tt > -1 && (this._scene._activeAnimatables.splice(tt, 1), this._scene._activeAnimatables.push(this))
        }
        return this
      }
      getAnimations() {
        return this._runtimeAnimations
      }
      appendAnimations(tt, jt) {
        for (let bt = 0; bt < jt.length; bt++) {
          const dt = jt[bt],
            qt = new Ot(tt, dt, this._scene, this);
          qt._onLoop = () => {
            this.onAnimationLoopObservable.notifyObservers(this), this.onAnimationLoop && this.onAnimationLoop()
          }, this._runtimeAnimations.push(qt)
        }
      }
      getAnimationByTargetProperty(tt) {
        const jt = this._runtimeAnimations;
        for (let bt = 0; bt < jt.length; bt++)
          if (jt[bt].animation.targetProperty === tt) return jt[bt].animation;
        return null
      }
      getRuntimeAnimationByTargetProperty(tt) {
        const jt = this._runtimeAnimations;
        for (let bt = 0; bt < jt.length; bt++)
          if (jt[bt].animation.targetProperty === tt) return jt[bt];
        return null
      }
      reset() {
        const tt = this._runtimeAnimations;
        for (let jt = 0; jt < tt.length; jt++) tt[jt].reset(!0);
        this._localDelayOffset = null, this._pausedDelay = null
      }
      enableBlending(tt) {
        const jt = this._runtimeAnimations;
        for (let bt = 0; bt < jt.length; bt++) jt[bt].animation.enableBlending = !0, jt[bt].animation.blendingSpeed = tt
      }
      disableBlending() {
        const tt = this._runtimeAnimations;
        for (let jt = 0; jt < tt.length; jt++) tt[jt].animation.enableBlending = !1
      }
      goToFrame(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const bt = this._runtimeAnimations;
        if (bt[0]) {
          const jt = bt[0].animation.framePerSecond;
          this._frameToSyncFromJump = this._frameToSyncFromJump ?? bt[0].currentFrame;
          const dt = 0 === this.speedRatio ? 0 : (tt - this._frameToSyncFromJump) / jt * 1e3 / this.speedRatio;
          this._manualJumpDelay = -dt
        }
        for (let dt = 0; dt < bt.length; dt++) bt[dt].goToFrame(tt, jt ? this._weight : -1);
        this._goToFrame = tt
      }
      get paused() {
        return this.lJ
      }
      pause() {
        this.lJ || (this.lJ = !0)
      }
      restart() {
        this.lJ = !1
      }
      _raiseOnAnimationEnd() {
        this.onAnimationEnd && this.onAnimationEnd(), this.onAnimationEndObservable.notifyObservers(this)
      }
      stop(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          dt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (tt || jt) {
          const qt = this._scene._activeAnimatables.indexOf(this);
          if (qt > -1) {
            const Kt = this._runtimeAnimations;
            for (let bt = Kt.length - 1; bt >= 0; bt--) {
              const dt = Kt[bt];
              tt && dt.animation.name != tt || (jt && !jt(dt.target) || (dt.dispose(), Kt.splice(bt, 1)))
            }
            0 == Kt.length && (bt || this._scene._activeAnimatables.splice(qt, 1), dt || this._raiseOnAnimationEnd())
          }
        } else {
          const tt = this._scene._activeAnimatables.indexOf(this);
          if (tt > -1) {
            bt || this._scene._activeAnimatables.splice(tt, 1);
            const jt = this._runtimeAnimations;
            for (let tt = 0; tt < jt.length; tt++) jt[tt].dispose();
            this._runtimeAnimations.length = 0, dt || this._raiseOnAnimationEnd()
          }
        }
      }
      async waitAsync() {
        return await new Promise((tt => {
          this.onAnimationEndObservable.add((() => {
            tt(this)
          }), void 0, void 0, this, !0)
        }))
      }
      _animate(tt) {
        if (this.lJ) return this.animationStarted = !1, null === this._pausedDelay && (this._pausedDelay = tt), !0;
        if (null === this._localDelayOffset ? (this._localDelayOffset = tt, this._pausedDelay = null) : null !== this._pausedDelay && (this._localDelayOffset += tt - this._pausedDelay, this._pausedDelay = null), null !== this._manualJumpDelay && (this._localDelayOffset += this.speedRatio < 0 ? -this._manualJumpDelay : this._manualJumpDelay, this._manualJumpDelay = null, this._frameToSyncFromJump = null), this._goToFrame = null, !Mt.ProcessPausedAnimatables && 0 === this._weight && 0 === this._previousWeight) return !0;
        this._previousWeight = this._weight;
        let jt = !1;
        const bt = this._runtimeAnimations;
        let dt;
        for (dt = 0; dt < bt.length; dt++) {
          const qt = bt[dt].animate(tt - this._localDelayOffset, this.fromFrame, this.toFrame, this.loopAnimation, this._speedRatio, this._weight);
          jt = jt || qt
        }
        if (this.animationStarted = jt, !jt) {
          if (this.disposeOnEnd)
            for (dt = this._scene._activeAnimatables.indexOf(this), this._scene._activeAnimatables.splice(dt, 1), dt = 0; dt < bt.length; dt++) bt[dt].dispose();
          this._raiseOnAnimationEnd(), this.disposeOnEnd && (this.onAnimationEnd = null, this.onAnimationLoop = null, this.onAnimationLoopObservable.clear(), this.onAnimationEndObservable.clear())
        }
        return jt
      }
    }

    function Ht(tt) {
      if (0 === tt.totalWeight && 0 === tt.totalAdditiveWeight) return tt.originalValue;
      let jt = 1;
      const bt = Kt.j.sI[0],
        dt = Kt.j.sI[1],
        qt = Kt.j.Quaternion[0];
      let Wt = 0;
      const Dt = tt.animations[0],
        Qt = tt.originalValue;
      let Ct, Jt = !1;
      if (tt.totalWeight < 1) Ct = 1 - tt.totalWeight, Qt.decompose(dt, qt, bt);
      else {
        if (Wt = 1, jt = tt.totalWeight, Ct = Dt.weight / jt, 1 == Ct) {
          if (!tt.totalAdditiveWeight) return Dt.currentValue;
          Jt = !0
        }
        Dt.currentValue.decompose(dt, qt, bt)
      }
      if (!Jt) {
        dt.scaleInPlace(Ct), bt.scaleInPlace(Ct), qt.scaleInPlace(Ct);
        for (let Dt = Wt; Dt < tt.animations.length; Dt++) {
          const Wt = tt.animations[Dt];
          if (0 === Wt.weight) continue;
          Ct = Wt.weight / jt;
          const Qt = Kt.j.sI[2],
            Jt = Kt.j.sI[3],
            Vt = Kt.j.Quaternion[1];
          Wt.currentValue.decompose(Jt, Vt, Qt), Jt.scaleAndAddToRef(Ct, dt), Vt.scaleAndAddToRef(Kt.e.Dot(qt, Vt) > 0 ? Ct : -Ct, qt), Qt.scaleAndAddToRef(Ct, bt)
        }
        qt.normalize()
      }
      for (let pt = 0; pt < tt.additiveAnimations.length; pt++) {
        const jt = tt.additiveAnimations[pt];
        if (0 === jt.weight) continue;
        const Wt = Kt.j.sI[2],
          Dt = Kt.j.sI[3],
          Qt = Kt.j.Quaternion[1];
        jt.currentValue.decompose(Dt, Qt, Wt), Dt.multiplyToRef(dt, Dt), Kt.o.LerpToRef(dt, Dt, jt.weight, dt), qt.multiplyToRef(Qt, Qt), Kt.e.SlerpToRef(qt, Qt, jt.weight, qt), Wt.scaleAndAddToRef(jt.weight, bt)
      }
      const Vt = Dt ? Dt._animationState.workValue : Kt.j.Matrix[0].clone();
      return Kt.c.ComposeToRef(dt, qt, bt, Vt), Vt
    }

    function ct(tt, jt) {
      if (0 === tt.totalWeight && 0 === tt.totalAdditiveWeight) return jt;
      const bt = tt.animations[0],
        dt = tt.originalValue;
      let qt = jt;
      if (0 === tt.totalWeight && tt.totalAdditiveWeight > 0) qt.Tm(dt);
      else if (1 === tt.animations.length) {
        if (Kt.e.SlerpToRef(dt, bt.currentValue, Math.min(1, tt.totalWeight), qt), 0 === tt.totalAdditiveWeight) return qt
      } else if (tt.animations.length > 1) {
        let bt, Wt, Dt = 1;
        if (tt.totalWeight < 1) {
          const jt = 1 - tt.totalWeight;
          bt = [], Wt = [], bt.push(dt), Wt.push(jt)
        } else {
          if (2 === tt.animations.length && (Kt.e.SlerpToRef(tt.animations[0].currentValue, tt.animations[1].currentValue, tt.animations[1].weight / tt.totalWeight, jt), 0 === tt.totalAdditiveWeight)) return jt;
          bt = [], Wt = [], Dt = tt.totalWeight
        }
        for (let jt = 0; jt < tt.animations.length; jt++) {
          const dt = tt.animations[jt];
          bt.push(dt.currentValue), Wt.push(dt.weight / Dt)
        }
        let Qt = 0;
        for (let tt = 0; tt < bt.length;) tt ? (Qt += Wt[tt], Kt.e.SlerpToRef(qt, bt[tt], Wt[tt] / Qt, qt), tt++) : (Kt.e.SlerpToRef(bt[tt], bt[tt + 1], Wt[tt + 1] / (Wt[tt] + Wt[tt + 1]), jt), qt = jt, Qt = Wt[tt] + Wt[tt + 1], tt += 2)
      }
      for (let Wt = 0; Wt < tt.additiveAnimations.length; Wt++) {
        const jt = tt.additiveAnimations[Wt];
        0 !== jt.weight && (qt.multiplyToRef(jt.currentValue, Kt.j.Quaternion[0]), Kt.e.SlerpToRef(qt, Kt.j.Quaternion[0], jt.weight, qt))
      }
      return qt
    }

    function st(tt, jt) {
      jt && (jt.prototype.copyAnimationRange = function(tt, jt, bt) {
        let dt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        0 === this.animations.length && (this.animations.push(new vt.b(this.name, "_matrix", tt.animations[0].framePerSecond, vt.b.ANIMATIONTYPE_MATRIX, 0)), this.animations[0].setKeys([]));
        const Kt = tt.animations[0].getRange(jt);
        if (!Kt) return !1;
        const Wt = Kt.from,
          Dt = Kt.to,
          Qt = tt.animations[0].getKeys(),
          Ct = tt.length,
          Jt = tt.getParent(),
          Vt = this.getParent(),
          pt = dt && Jt && Ct && this.length && Ct !== this.length,
          It = pt && Vt && Jt ? Vt.length / Jt.length : 1,
          Tt = dt && !Vt && qt && (1 !== qt.x || 1 !== qt.y || 1 !== qt.z),
          nt = this.animations[0].getKeys();
        let ot, rt, it;
        for (let Rt = 0, zt = Qt.length; Rt < zt; Rt++) ot = Qt[Rt], ot.frame >= Wt && ot.frame <= Dt && (dt ? (it = ot.value.clone(), pt ? (rt = it.getTranslation(), it.setTranslation(rt.scaleInPlace(It))) : Tt && qt ? (rt = it.getTranslation(), it.setTranslation(rt.multiplyInPlace(qt))) : it = ot.value) : it = ot.value, nt.push({
          frame: ot.frame + bt,
          value: it
        }));
        return this.animations[0].createRange(jt, Wt + bt, Dt + bt), !0
      }), tt && (tt.prototype._animate = function(tt) {
        const jt = this._animationWrites,
          bt = this._animationWriteCount;
        let dt = 0;
        for (let Kt = this._animationStepWriteCount; Kt < bt; Kt++) {
          const tt = jt[Kt];
          tt.pn && -1 === tt.weight || (tt.pn = !0, jt[Kt] = jt[dt], jt[dt] = tt, dt++)
        }
        for (let Kt = dt; Kt < bt; Kt++) {
          const tt = jt[Kt];
          tt.runtimeAnimation = null, tt.target = null
        }
        if (this._animationWriteCount = dt, this._animationStepWriteCount = 0, this._animationStepEvaluated = !1, !this.animationsEnabled) return;
        const qt = St.d.Now;
        if (!this._animationTimeLast) {
          if (this._pendingData.length > 0) return;
          this._animationTimeLast = qt
        }
        this.deltaTime = void 0 !== tt ? tt : this.useConstantAnimationDeltaTime ? 16 : (qt - this._animationTimeLast) * this.animationTimeScale, this._animationTimeLast = qt;
        const Wt = this._activeAnimatables;
        if (0 === Wt.length) return;
        this._animationTime += this.deltaTime;
        const Dt = this._animationTime;
        this._animationStepEvaluated = !0;
        for (let Kt = 0; Kt < Wt.length; Kt++) {
          const tt = Wt[Kt];
          !tt._animate(Dt) && tt.disposeOnEnd && Kt--
        }! function(tt) {
          if (tt._registeredForLateAnimationBindings.length) {
            for (let jt = 0; jt < tt._registeredForLateAnimationBindings.length; jt++) {
              const bt = tt._registeredForLateAnimationBindings.data[jt];
              for (const tt in bt._lateAnimationHolders) {
                const jt = bt._lateAnimationHolders[tt],
                  dt = jt.animations[0],
                  qt = jt.originalValue;
                if (void 0 === qt || null === qt) continue;
                const Wt = vt.b.AllowMatrixDecomposeForInterpolation && qt.m;
                let Dt = bt[tt];
                if (Wt) Dt = Ht(jt);
                else if (void 0 !== qt.w) Dt = ct(jt, Dt || Kt.e.Identity());
                else {
                  let tt = 0,
                    bt = 1;
                  const Kt = dt && dt._animationState.zb === vt.b.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT;
                  if (jt.totalWeight < 1) Dt = Kt ? qt.clone ? qt.clone() : qt : dt && qt.scale ? qt.scale(1 - jt.totalWeight) : dt ? qt * (1 - jt.totalWeight) : qt.clone ? qt.clone() : qt;
                  else if (dt) {
                    bt = jt.totalWeight;
                    const Wt = dt.weight / bt;
                    Dt = 1 !== Wt ? dt.currentValue.scale ? dt.currentValue.scale(Wt) : dt.currentValue * Wt : (jt.animations.length > 1 || jt.additiveAnimations.length > 0) && dt.currentValue.clone ? dt.currentValue.clone() : dt.currentValue, Kt && (Dt.addToRef ? Dt.addToRef(qt, Dt) : Dt += qt), tt = 1
                  }
                  for (let dt = tt; dt < jt.animations.length; dt++) {
                    const tt = jt.animations[dt],
                      qt = tt.weight / bt;
                    qt && (tt.currentValue.scaleAndAddToRef ? tt.currentValue.scaleAndAddToRef(qt, Dt) : Dt += tt.currentValue * qt)
                  }
                  for (let dt = 0; dt < jt.additiveAnimations.length; dt++) {
                    const tt = jt.additiveAnimations[dt],
                      bt = tt.weight;
                    bt && (tt.currentValue.scaleAndAddToRef ? tt.currentValue.scaleAndAddToRef(bt, Dt) : Dt += tt.currentValue * bt)
                  }
                }
                bt[tt] = Dt
              }
              bt._lateAnimationHolders = {}
            }
            tt._registeredForLateAnimationBindings.reset()
          }
        }(this), this._animationStepWriteCount = this._animationWriteCount
      }, tt.prototype.sortActiveAnimatables = function() {
        this._activeAnimatables.sort(((tt, jt) => tt.playOrder - jt.playOrder))
      }, tt.prototype.beginWeightedAnimation = function(tt, jt, bt) {
        let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          qt = arguments.length > 4 ? arguments[4] : void 0,
          Kt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          Wt = arguments.length > 6 ? arguments[6] : void 0,
          Dt = arguments.length > 7 ? arguments[7] : void 0,
          Qt = arguments.length > 8 ? arguments[8] : void 0,
          Ct = arguments.length > 9 ? arguments[9] : void 0,
          Jt = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const Vt = this.beginAnimation(tt, jt, bt, qt, Kt, Wt, Dt, !1, Qt, Ct, Jt);
        return Vt.weight = dt, Vt
      }, tt.prototype.beginAnimation = function(tt, jt, bt, dt) {
        let qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
          Kt = arguments.length > 5 ? arguments[5] : void 0,
          Wt = arguments.length > 6 ? arguments[6] : void 0,
          Dt = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          Qt = arguments.length > 8 ? arguments[8] : void 0,
          Ct = arguments.length > 9 ? arguments[9] : void 0,
          Jt = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        if (qt < 0) {
          const tt = jt;
          jt = bt, bt = tt, qt = -qt
        }
        jt > bt && (qt = -qt), Dt && this.stopAnimation(tt, void 0, Qt), Wt || (Wt = new Mt(this, tt, jt, bt, dt, qt, Kt, void 0, Ct, Jt));
        const Vt = !Qt || Qt(tt);
        if (tt.animations && Vt && Wt.appendAnimations(tt, tt.animations), tt.getAnimatables) {
          const Jt = tt.getAnimatables();
          for (let tt = 0; tt < Jt.length; tt++) this.beginAnimation(Jt[tt], jt, bt, dt, qt, Kt, Wt, Dt, Qt, Ct)
        }
        return Wt.reset(), Wt
      }, tt.prototype.beginHierarchyAnimation = function(tt, jt, bt, dt, qt) {
        let Kt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          Wt = arguments.length > 6 ? arguments[6] : void 0,
          Dt = arguments.length > 7 ? arguments[7] : void 0,
          Qt = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          Ct = arguments.length > 9 ? arguments[9] : void 0,
          Jt = arguments.length > 11 && void 0 !== arguments[11] && arguments[11];
        const Vt = tt.getDescendants(jt),
          pt = [];
        pt.push(this.beginAnimation(tt, bt, dt, qt, Kt, Wt, Dt, Qt, Ct, void 0, Jt));
        for (const It of Vt) pt.push(this.beginAnimation(It, bt, dt, qt, Kt, Wt, Dt, Qt, Ct, void 0, Jt));
        return pt
      }, tt.prototype.beginDirectAnimation = function(tt, jt, bt, dt, qt) {
        let Kt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1;
        if (Kt < 0) {
          const tt = bt;
          bt = dt, dt = tt, Kt = -Kt
        }
        bt > dt && (Kt = -Kt);
        return new Mt(this, tt, bt, dt, qt, Kt, arguments.length > 6 ? arguments[6] : void 0, jt, arguments.length > 7 ? arguments[7] : void 0, arguments.length > 8 && void 0 !== arguments[8] && arguments[8])
      }, tt.prototype.beginDirectHierarchyAnimation = function(tt, jt, bt, dt, qt, Kt, Wt, Dt, Qt) {
        let Ct = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
        const Jt = tt.getDescendants(jt),
          Vt = [];
        Vt.push(this.beginDirectAnimation(tt, bt, dt, qt, Kt, Wt, Dt, Qt, Ct));
        for (const pt of Jt) Vt.push(this.beginDirectAnimation(pt, bt, dt, qt, Kt, Wt, Dt, Qt, Ct));
        return Vt
      }, tt.prototype.getAnimatableByTarget = function(tt) {
        for (let jt = 0; jt < this._activeAnimatables.length; jt++)
          if (this._activeAnimatables[jt].target === tt) return this._activeAnimatables[jt];
        return null
      }, tt.prototype.getAllAnimatablesByTarget = function(tt) {
        const jt = [];
        for (let bt = 0; bt < this._activeAnimatables.length; bt++) this._activeAnimatables[bt].target === tt && jt.push(this._activeAnimatables[bt]);
        return jt
      }, tt.prototype.stopAnimation = function(tt, jt, bt) {
        const dt = this.getAllAnimatablesByTarget(tt);
        for (const qt of dt) qt.stop(jt, bt)
      }, tt.prototype.stopAllAnimations = function() {
        if (this._activeAnimatables) {
          for (let tt = 0; tt < this._activeAnimatables.length; tt++) this._activeAnimatables[tt].stop(void 0, void 0, !0);
          this._activeAnimatables.length = 0
        }
        for (const tt of this.animationGroups) tt.stop()
      })
    }
    Mt.ProcessPausedAnimatables = !1;
    var mt, et = bt(38561),
      Ut = bt(42037),
      Gt = bt(41707);
    class xt extends Ut.b {
      get _matrix() {
        return this._compose(), this._localMatrix
      }
      set _matrix(tt) {
        (tt.updateFlag !== this._localMatrix.updateFlag || this._needToCompose) && (this._needToCompose = !1, this._localMatrix.Tm(tt), this._markAsDirtyAndDecompose())
      }
      constructor(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          Wt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          Dt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        super(tt, jt.Hx(), !1), this.name = tt, this.children = [], this.animations = [], this._index = null, this._scalingDeterminant = 1, this._needToDecompose = !0, this._needToCompose = !1, this._linkedTransformNode = null, this._waitingTransformNodeId = null, this._waitingTransformNodeUniqueId = null, this._skeleton = jt, this._localMatrix = dt?.clone() ?? Kt.c.Identity(), this._restMatrix = qt ?? this._localMatrix.clone(), this._bindMatrix = Wt ?? this._localMatrix.clone(), this._index = Dt, this._absoluteMatrix = new Kt.c, this._absoluteBindMatrix = new Kt.c, this._absoluteInverseBindMatrix = new Kt.c, this._finalMatrix = new Kt.c, jt.bones.push(this), this.setParent(bt, !1), this._updateAbsoluteBindMatrices()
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
      set parent(tt) {
        this.setParent(tt)
      }
      setParent(tt) {
        let jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (this.parent !== tt) {
          if (this.parent) {
            const tt = this.parent.children.indexOf(this); - 1 !== tt && this.parent.children.splice(tt, 1)
          }
          this._parentNode = tt, this.parent && this.parent.children.push(this), jt && this._updateAbsoluteBindMatrices(), this.idt()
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
      setRestMatrix(tt) {
        this._restMatrix.Tm(tt)
      }
      setRestPose(tt) {
        this.setRestMatrix(tt)
      }
      getBindPose() {
        return this.getBindMatrix()
      }
      setBindMatrix(tt) {
        this.ajt(tt)
      }
      setBindPose(tt) {
        this.setBindMatrix(tt)
      }
      getFinalMatrix() {
        return this._finalMatrix
      }
      getWorldMatrix() {
        return this.getFinalMatrix()
      }
      returnToRest() {
        if (this._linkedTransformNode) {
          const tt = Kt.j.sI[0],
            jt = Kt.j.Quaternion[0],
            bt = Kt.j.sI[1];
          this.getRestMatrix().decompose(tt, jt, bt), this._linkedTransformNode.position.Tm(bt), this._linkedTransformNode.rotationQuaternion = this._linkedTransformNode.rotationQuaternion ?? Kt.e.Identity(), this._linkedTransformNode.rotationQuaternion.Tm(jt), this._linkedTransformNode.iJ.Tm(tt)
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
      linkTransformNode(tt) {
        this._linkedTransformNode && this._skeleton._numBonesWithLinkedTransformNode--, this._linkedTransformNode = tt, this._linkedTransformNode && this._skeleton._numBonesWithLinkedTransformNode++
      }
      getTransformNode() {
        return this._linkedTransformNode
      }
      get position() {
        return this._decompose(), this.Mbt
      }
      set position(tt) {
        this._decompose(), this.Mbt.Tm(tt), this._markAsDirtyAndCompose()
      }
      get rotation() {
        return this.getRotation()
      }
      set rotation(tt) {
        this.setRotation(tt)
      }
      get rotationQuaternion() {
        return this._decompose(), this._localRotation
      }
      set rotationQuaternion(tt) {
        this.setRotationQuaternion(tt)
      }
      get iJ() {
        return this.getScale()
      }
      set iJ(tt) {
        this.setScale(tt)
      }
      get animationPropertiesOverride() {
        return this._skeleton.animationPropertiesOverride
      }
      _decompose() {
        this._needToDecompose && (this._needToDecompose = !1, this._localScaling || (this._localScaling = Kt.o.Zero(), this._localRotation = Kt.e.Zero(), this.Mbt = Kt.o.Zero()), this._localMatrix.decompose(this._localScaling, this._localRotation, this.Mbt))
      }
      _compose() {
        this._needToCompose && (this._localScaling ? (this._needToCompose = !1, Kt.c.ComposeToRef(this._localScaling, this._localRotation, this.Mbt, this._localMatrix)) : this._needToCompose = !1)
      }
      ajt(tt) {
        let jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          bt = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._bindMatrix.Tm(tt), jt && this._updateAbsoluteBindMatrices(), bt ? this._matrix = tt : this.idt()
      }
      _updateAbsoluteBindMatrices(tt) {
        let jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (tt || (tt = this._bindMatrix), this.parent ? tt.multiplyToRef(this.parent._absoluteBindMatrix, this._absoluteBindMatrix) : this._absoluteBindMatrix.Tm(tt), this._absoluteBindMatrix.invertToRef(this._absoluteInverseBindMatrix), jt)
          for (let bt = 0; bt < this.children.length; bt++) this.children[bt]._updateAbsoluteBindMatrices();
        this._scalingDeterminant = this._absoluteBindMatrix.determinant() < 0 ? -1 : 1
      }
      idt() {
        return this._currentRenderId++, this._childUpdateId++, this._skeleton._markAsDirty(), this
      }
      _markAsDirtyAndCompose() {
        this.idt(), this._needToCompose = !0
      }
      _markAsDirtyAndDecompose() {
        this.idt(), this._needToDecompose = !0
      }
      _updatePosition(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          bt = arguments.length > 2 ? arguments[2] : void 0,
          dt = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const qt = this.getLocalMatrix();
        if (0 == jt) dt ? (qt.addAtIndex(12, tt.x), qt.addAtIndex(13, tt.y), qt.addAtIndex(14, tt.z)) : qt.setTranslationFromFloats(tt.x, tt.y, tt.z);
        else {
          const jt = xt._TmpMats[0],
            Wt = xt._TmpVecs[0];
          this.parent ? (jt.Tm(this.parent.getAbsoluteMatrix()), bt && jt.multiplyToRef(bt.getWorldMatrix(), jt)) : Kt.c.IdentityToRef(jt), dt && jt.setTranslationFromFloats(0, 0, 0), jt.invert(), Kt.o.TransformCoordinatesToRef(tt, jt, Wt), dt ? (qt.addAtIndex(12, Wt.x), qt.addAtIndex(13, Wt.y), qt.addAtIndex(14, Wt.z)) : qt.setTranslationFromFloats(Wt.x, Wt.y, Wt.z)
        }
        this._markAsDirtyAndDecompose()
      }
      translate(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          bt = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(tt, jt, bt, !0)
      }
      setPosition(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          bt = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(tt, jt, bt, !1)
      }
      setAbsolutePosition(tt, jt) {
        this.setPosition(tt, 1, jt)
      }
      scale(tt, jt, bt) {
        let dt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const qt = this.getLocalMatrix(),
          Wt = xt._TmpMats[0];
        Kt.c.ScalingToRef(tt, jt, bt, Wt), Wt.multiplyToRef(qt, qt), Wt.invert();
        for (const Kt of this.children) {
          const dt = Kt.getLocalMatrix();
          dt.multiplyToRef(Wt, dt), dt.multiplyAtIndex(12, tt), dt.multiplyAtIndex(13, jt), dt.multiplyAtIndex(14, bt), Kt._markAsDirtyAndDecompose()
        }
        if (this._markAsDirtyAndDecompose(), dt)
          for (const Kt of this.children) Kt.scale(tt, jt, bt, dt)
      }
      setScale(tt) {
        this._decompose(), this._localScaling.Tm(tt), this._markAsDirtyAndCompose()
      }
      getScale() {
        return this._decompose(), this._localScaling
      }
      getScaleToRef(tt) {
        this._decompose(), tt.Tm(this._localScaling)
      }
      setYawPitchRoll(tt, jt, bt) {
        let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          qt = arguments.length > 4 ? arguments[4] : void 0;
        if (0 === dt) {
          const Wt = xt._TmpQuat;
          return Kt.e.RotationYawPitchRollToRef(tt, jt, bt, Wt), void this.setRotationQuaternion(Wt, dt, qt)
        }
        const Wt = xt._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(Wt, qt)) return;
        const Dt = xt._TmpMats[1];
        Kt.c.RotationYawPitchRollToRef(tt, jt, bt, Dt), Wt.multiplyToRef(Dt, Dt), this._rotateWithMatrix(Dt, dt, qt)
      }
      rotate(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          dt = arguments.length > 3 ? arguments[3] : void 0;
        const qt = xt._TmpMats[0];
        qt.setTranslationFromFloats(0, 0, 0), Kt.c.RotationAxisToRef(tt, jt, qt), this._rotateWithMatrix(qt, bt, dt)
      }
      setAxisAngle(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          dt = arguments.length > 3 ? arguments[3] : void 0;
        if (0 === bt) {
          const qt = xt._TmpQuat;
          return Kt.e.RotationAxisToRef(tt, jt, qt), void this.setRotationQuaternion(qt, bt, dt)
        }
        const qt = xt._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(qt, dt)) return;
        const Wt = xt._TmpMats[1];
        Kt.c.RotationAxisToRef(tt, jt, Wt), qt.multiplyToRef(Wt, Wt), this._rotateWithMatrix(Wt, bt, dt)
      }
      setRotation(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          bt = arguments.length > 2 ? arguments[2] : void 0;
        this.setYawPitchRoll(tt.y, tt.x, tt.z, jt, bt)
      }
      setRotationQuaternion(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          bt = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === jt) return this._decompose(), this._localRotation.Tm(tt), void this._markAsDirtyAndCompose();
        const dt = xt._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(dt, bt)) return;
        const qt = xt._TmpMats[1];
        Kt.c.FromQuaternionToRef(tt, qt), dt.multiplyToRef(qt, qt), this._rotateWithMatrix(qt, jt, bt)
      }
      setRotationMatrix(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          bt = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === jt) {
          const dt = xt._TmpQuat;
          return Kt.e.FromRotationMatrixToRef(tt, dt), void this.setRotationQuaternion(dt, jt, bt)
        }
        const dt = xt._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(dt, bt)) return;
        const qt = xt._TmpMats[1];
        qt.Tm(tt), dt.multiplyToRef(tt, qt), this._rotateWithMatrix(qt, jt, bt)
      }
      _rotateWithMatrix(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          bt = arguments.length > 2 ? arguments[2] : void 0;
        const dt = this.getLocalMatrix(),
          qt = dt.m[12],
          Kt = dt.m[13],
          Wt = dt.m[14],
          Dt = this.getParent(),
          Qt = xt._TmpMats[3],
          Ct = xt._TmpMats[4];
        Dt && 1 == jt ? (bt ? (Qt.Tm(bt.getWorldMatrix()), Dt.getAbsoluteMatrix().multiplyToRef(Qt, Qt)) : Qt.Tm(Dt.getAbsoluteMatrix()), Ct.Tm(Qt), Ct.invert(), dt.multiplyToRef(Qt, dt), dt.multiplyToRef(tt, dt), dt.multiplyToRef(Ct, dt)) : 1 == jt && bt ? (Qt.Tm(bt.getWorldMatrix()), Ct.Tm(Qt), Ct.invert(), dt.multiplyToRef(Qt, dt), dt.multiplyToRef(tt, dt), dt.multiplyToRef(Ct, dt)) : dt.multiplyToRef(tt, dt), dt.setTranslationFromFloats(qt, Kt, Wt), this._markAsDirtyAndDecompose()
      }
      _getAbsoluteInverseMatrixUnscaledToRef(tt, jt) {
        const bt = xt._TmpMats[2];
        return tt.Tm(this.getAbsoluteMatrix()), jt ? (tt.multiplyToRef(jt.getWorldMatrix(), tt), Kt.c.ScalingToRef(jt.iJ.x, jt.iJ.y, jt.iJ.z, bt)) : Kt.c.IdentityToRef(bt), tt.invert(), !isNaN(tt.m[0]) && (bt.multiplyAtIndex(0, this._scalingDeterminant), tt.multiplyToRef(bt, tt), !0)
      }
      zB() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const bt = Kt.o.Zero();
        return this.getPositionToRef(tt, jt, bt), bt
      }
      getPositionToRef() {
        let tt = arguments.length > 1 ? arguments[1] : void 0,
          jt = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) {
          const tt = this.getLocalMatrix();
          jt.x = tt.m[12], jt.y = tt.m[13], jt.z = tt.m[14]
        } else {
          const bt = xt._TmpMats[0].Tm(this.getAbsoluteMatrix());
          tt && bt.multiplyToRef(tt.getWorldMatrix(), bt), jt.x = bt.m[12], jt.y = bt.m[13], jt.z = bt.m[14]
        }
      }
      getAbsolutePosition() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        const jt = Kt.o.Zero();
        return this.getPositionToRef(1, tt, jt), jt
      }
      getAbsolutePositionToRef(tt, jt) {
        this.getPositionToRef(1, tt, jt)
      }
      computeAbsoluteMatrices() {
        if (this._compose(), this.parent) this._localMatrix.multiplyToRef(this.parent._absoluteMatrix, this._absoluteMatrix);
        else {
          this._absoluteMatrix.Tm(this._localMatrix);
          const tt = this._skeleton.getPoseMatrix();
          tt && this._absoluteMatrix.multiplyToRef(tt, this._absoluteMatrix)
        }
        const tt = this.children,
          jt = tt.length;
        for (let bt = 0; bt < jt; bt++) tt[bt].computeAbsoluteMatrices()
      }
      computeAbsoluteTransforms() {
        this.computeAbsoluteMatrices()
      }
      h_(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const bt = Kt.o.Zero();
        return this.getDirectionToRef(tt, jt, bt), bt
      }
      getDirectionToRef(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          bt = arguments.length > 2 ? arguments[2] : void 0;
        const dt = xt._TmpMats[0].Tm(this.getAbsoluteMatrix());
        jt && dt.multiplyToRef(jt.getWorldMatrix(), dt), Kt.o.TransformNormalToRef(tt, dt, bt), bt.normalize()
      }
      getRotation() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const bt = Kt.o.Zero();
        return this.getRotationToRef(tt, jt, bt), bt
      }
      getRotationToRef() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          bt = arguments.length > 2 ? arguments[2] : void 0;
        const dt = xt._TmpQuat;
        this.getRotationQuaternionToRef(tt, jt, dt), dt.toEulerAnglesToRef(bt)
      }
      getRotationQuaternion() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const bt = Kt.e.Identity();
        return this.getRotationQuaternionToRef(tt, jt, bt), bt
      }
      getRotationQuaternionToRef() {
        let tt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          jt = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this._decompose(), jt.Tm(this._localRotation);
        else {
          const bt = xt._TmpMats[0],
            dt = this.getAbsoluteMatrix();
          tt ? dt.multiplyToRef(tt.getWorldMatrix(), bt) : bt.Tm(dt), bt.multiplyAtIndex(0, this._scalingDeterminant), bt.multiplyAtIndex(1, this._scalingDeterminant), bt.multiplyAtIndex(2, this._scalingDeterminant), bt.decompose(void 0, jt, void 0)
        }
      }
      getRotationMatrix() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jt = arguments.length > 1 ? arguments[1] : void 0;
        const bt = Kt.c.Identity();
        return this.getRotationMatrixToRef(tt, jt, bt), bt
      }
      getRotationMatrixToRef() {
        let tt = arguments.length > 1 ? arguments[1] : void 0,
          jt = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this.getLocalMatrix().getRotationMatrixToRef(jt);
        else {
          const bt = xt._TmpMats[0],
            dt = this.getAbsoluteMatrix();
          tt ? dt.multiplyToRef(tt.getWorldMatrix(), bt) : bt.Tm(dt), bt.multiplyAtIndex(0, this._scalingDeterminant), bt.multiplyAtIndex(1, this._scalingDeterminant), bt.multiplyAtIndex(2, this._scalingDeterminant), bt.getRotationMatrixToRef(jt)
        }
      }
      getAbsolutePositionFromLocal(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const bt = Kt.o.Zero();
        return this.getAbsolutePositionFromLocalToRef(tt, jt, bt), bt
      }
      getAbsolutePositionFromLocalToRef(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          bt = arguments.length > 2 ? arguments[2] : void 0;
        const dt = xt._TmpMats[0].Tm(this.getAbsoluteMatrix());
        jt && dt.multiplyToRef(jt.getWorldMatrix(), dt), Kt.o.TransformCoordinatesToRef(tt, dt, bt)
      }
      getLocalPositionFromAbsolute(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const bt = Kt.o.Zero();
        return this.getLocalPositionFromAbsoluteToRef(tt, jt, bt), bt
      }
      getLocalPositionFromAbsoluteToRef(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          bt = arguments.length > 2 ? arguments[2] : void 0;
        const dt = xt._TmpMats[0].Tm(this.getAbsoluteMatrix());
        jt && dt.multiplyToRef(jt.getWorldMatrix(), dt), dt.invert(), Kt.o.TransformCoordinatesToRef(tt, dt, bt)
      }
      setCurrentPoseAsRest() {
        this.setRestMatrix(this.getLocalMatrix())
      }
      dispose() {
        this._linkedTransformNode = null;
        const tt = this._skeleton.bones.indexOf(this);
        if (-1 !== tt && this._skeleton.bones.splice(tt, 1), this._parentNode && this._parentNode.children) {
          const tt = this._parentNode.children,
            jt = tt.indexOf(this); - 1 !== jt && tt.splice(jt, 1)
        }
        super.dispose()
      }
    }
    xt._TmpVecs = (0, et.e)(2, Kt.o.Zero), xt._TmpQuat = Kt.e.Identity(), xt._TmpMats = (0, et.e)(5, Kt.c.Identity), (mt = xt.prototype).copyAnimationRange ?? (mt.copyAnimationRange = (0, Gt.j)("Bone", "copyAnimationRange"));
    var ht = bt(41904);
    let Zt = !1;
    var Pt = bt(41775),
      ut = bt(42131),
      gt = bt(42144),
      Xt = bt(42136),
      Et = bt(41936);

    function Ft(tt, jt) {
      const bt = (0, It.RandomRange)(0, 1);
      Jt.d.LerpToRef(jt.color1, jt.color2, bt, tt.color)
    }

    function yt(tt, jt) {
      jt.colorDead.subtractToRef(tt.color, jt._colorDiff), jt._colorDiff.scaleToRef(1 / tt.lifeTime, tt.colorStep)
    }

    function Lt(tt, jt) {
      tt._properties.currentColorGradient = jt._colorGradients[0], tt._properties.currentColorGradient.getColorToRef(tt.color), tt._properties.currentColor1.Tm(tt.color), jt._colorGradients.length > 1 ? jt._colorGradients[1].getColorToRef(tt._properties.currentColor2) : tt._properties.currentColor2.Tm(tt.color)
    }

    function kt(tt, jt) {
      const bt = jt._colorGradients;
      dt.k.GetCurrentGradient(jt._ratio, bt, ((jt, bt, dt) => {
        jt !== tt._properties.currentColorGradient && (tt._properties.currentColor1.Tm(tt._properties.currentColor2), bt.getColorToRef(tt._properties.currentColor2), tt._properties.currentColorGradient = jt), Jt.d.LerpToRef(tt._properties.currentColor1, tt._properties.currentColor2, dt, tt.color), tt.color.a < 0 && (tt.color.a = 0)
      }))
    }

    function ft(tt, jt) {
      tt.colorStep.scaleToRef(jt._scaledUpdateSpeed, jt._scaledColorStep), tt.color.addInPlace(jt._scaledColorStep), tt.color.a < 0 && (tt.color.a = 0)
    }

    function wt(tt, jt) {
      dt.k.GetCurrentGradient(jt._ratio, jt._angularSpeedGradients, ((jt, bt, dt) => {
        jt !== tt._properties.currentAngularSpeedGradient && (tt._properties.currentAngularSpeed1 = tt._properties.currentAngularSpeed2, tt._properties.currentAngularSpeed2 = bt.getFactor(), tt._properties.currentAngularSpeedGradient = jt), tt.angularSpeed = (0, It.Lerp)(tt._properties.currentAngularSpeed1, tt._properties.currentAngularSpeed2, dt)
      }))
    }

    function At(tt, jt) {
      tt.angle += tt.angularSpeed * jt._scaledUpdateSpeed
    }

    function tj(tt, jt) {
      jt.particleEmitterType.startDirectionFunction(jt._emitterWorldMatrix, tt.direction, tt, jt.isLocal, jt._emitterInverseWorldMatrix)
    }

    function jj(tt, jt) {
      jt.startDirectionFunction(jt._emitterWorldMatrix, tt.direction, tt, jt.isLocal)
    }

    function bj(tt, jt) {
      tt._properties.currentVelocityGradient = jt._velocityGradients[0], tt._properties.currentVelocity1 = tt._properties.currentVelocityGradient.getFactor(), jt._velocityGradients.length > 1 ? tt._properties.currentVelocity2 = jt._velocityGradients[1].getFactor() : tt._properties.currentVelocity2 = tt._properties.currentVelocity1
    }

    function dj(tt, jt) {
      tt._properties.currentLimitVelocityGradient = jt._limitVelocityGradients[0], tt._properties.currentLimitVelocity1 = tt._properties.currentLimitVelocityGradient.getFactor(), jt._limitVelocityGradients.length > 1 ? tt._properties.currentLimitVelocity2 = jt._limitVelocityGradients[1].getFactor() : tt._properties.currentLimitVelocity2 = tt._properties.currentLimitVelocity1
    }

    function qj(tt, jt) {
      dt.k.GetCurrentGradient(jt._ratio, jt._velocityGradients, ((jt, bt, dt) => {
        jt !== tt._properties.currentVelocityGradient && (tt._properties.currentVelocity1 = tt._properties.currentVelocity2, tt._properties.currentVelocity2 = bt.getFactor(), tt._properties.currentVelocityGradient = jt), tt._properties.directionScale *= (0, It.Lerp)(tt._properties.currentVelocity1, tt._properties.currentVelocity2, dt)
      }))
    }

    function Kj(tt, jt) {
      dt.k.GetCurrentGradient(jt._ratio, jt._limitVelocityGradients, ((bt, dt, qt) => {
        bt !== tt._properties.currentLimitVelocityGradient && (tt._properties.currentLimitVelocity1 = tt._properties.currentLimitVelocity2, tt._properties.currentLimitVelocity2 = dt.getFactor(), tt._properties.currentLimitVelocityGradient = bt);
        const Kt = (0, It.Lerp)(tt._properties.currentLimitVelocity1, tt._properties.currentLimitVelocity2, qt);
        tt.direction.length() > Kt && tt.direction.scaleInPlace(jt.limitVelocityDamping)
      }))
    }

    function Wj(tt) {
      tt.direction.scaleToRef(tt._properties.directionScale, tt._properties.scaledDirection)
    }

    function Dj(tt, jt) {
      jt.particleEmitterType.startPositionFunction(jt._emitterWorldMatrix, tt.position, tt, jt.isLocal)
    }

    function aj(tt, jt) {
      jt.startPositionFunction(jt._emitterWorldMatrix, tt.position, tt, jt.isLocal)
    }

    function Qj(tt, jt) {
      tt._properties.localPosition ? tt._properties.localPosition.Tm(tt.position) : tt._properties.localPosition = tt.position.clone(), Kt.o.TransformCoordinatesToRef(tt._properties.localPosition, jt._emitterWorldMatrix, tt.position)
    }

    function Cj(tt, jt) {
      jt.isLocal && tt._properties.localPosition ? (tt._properties.localPosition.addInPlace(tt._properties.scaledDirection), Kt.o.TransformCoordinatesToRef(tt._properties.localPosition, jt._emitterWorldMatrix, tt.position)) : tt.position.addInPlace(tt._properties.scaledDirection)
    }

    function Jj(tt, jt) {
      tt._properties.currentDragGradient = jt._dragGradients[0], tt._properties.currentDrag1 = tt._properties.currentDragGradient.getFactor(), jt._dragGradients.length > 1 ? tt._properties.currentDrag2 = jt._dragGradients[1].getFactor() : tt._properties.currentDrag2 = tt._properties.currentDrag1
    }

    function Vj(tt, jt) {
      dt.k.GetCurrentGradient(jt._ratio, jt._dragGradients, ((jt, bt, dt) => {
        jt !== tt._properties.currentDragGradient && (tt._properties.currentDrag1 = tt._properties.currentDrag2, tt._properties.currentDrag2 = bt.getFactor(), tt._properties.currentDragGradient = jt);
        const qt = (0, It.Lerp)(tt._properties.currentDrag1, tt._properties.currentDrag2, dt);
        tt._properties.scaledDirection.scaleInPlace(1 - qt)
      }))
    }

    function pj(tt, jt) {
      tt._properties.randomNoiseCoordinates1 && tt._properties.randomNoiseCoordinates2 ? (tt._properties.randomNoiseCoordinates1.ljt(Math.random(), Math.random(), Math.random()), tt._properties.randomNoiseCoordinates2.ljt(Math.random(), Math.random(), Math.random())) : (tt._properties.randomNoiseCoordinates1 = new Kt.o(Math.random(), Math.random(), Math.random()), tt._properties.randomNoiseCoordinates2 = new Kt.o(Math.random(), Math.random(), Math.random()))
    }

    function Ij(tt, jt) {
      const bt = jt._noiseTextureData,
        dt = jt._noiseTextureSize;
      if (bt && dt && tt._properties.randomNoiseCoordinates1 && tt._properties.randomNoiseCoordinates2) {
        const qt = jt._fetchR(tt._properties.randomNoiseCoordinates1.x, tt._properties.randomNoiseCoordinates1.y, dt.width, dt.height, bt),
          Wt = jt._fetchR(tt._properties.randomNoiseCoordinates1.z, tt._properties.randomNoiseCoordinates2.x, dt.width, dt.height, bt),
          Dt = jt._fetchR(tt._properties.randomNoiseCoordinates2.y, tt._properties.randomNoiseCoordinates2.z, dt.width, dt.height, bt),
          Qt = Kt.j.sI[0],
          Ct = Kt.j.sI[1];
        Qt.ljt((2 * qt - 1) * jt.noiseStrength.x, (2 * Wt - 1) * jt.noiseStrength.y, (2 * Dt - 1) * jt.noiseStrength.z), Qt.scaleToRef(jt._tempScaledUpdateSpeed, Ct), tt.direction.addInPlace(Ct)
      }
    }

    function Tj(tt, jt) {
      jt.gravity.scaleToRef(jt._tempScaledUpdateSpeed, jt._scaledGravity), tt.direction.addInPlace(jt._scaledGravity)
    }

    function nj(tt, jt) {
      tt.size = (0, It.RandomRange)(jt.minSize, jt.maxSize), tt.scale.ljt((0, It.RandomRange)(jt.minScaleX, jt.maxScaleX), (0, It.RandomRange)(jt.minScaleY, jt.maxScaleY))
    }

    function oj(tt, jt) {
      tt._properties.currentSizeGradient = jt._sizeGradients[0], tt._properties.currentSize1 = tt._properties.currentSizeGradient.getFactor(), tt.size = tt._properties.currentSize1, jt._sizeGradients.length > 1 ? tt._properties.currentSize2 = jt._sizeGradients[1].getFactor() : tt._properties.currentSize2 = tt._properties.currentSize1, tt.scale.ljt((0, It.RandomRange)(jt.minScaleX, jt.maxScaleX), (0, It.RandomRange)(jt.minScaleY, jt.maxScaleY))
    }

    function rj(tt, jt) {
      const bt = jt._actualFrame / jt.targetStopDuration;
      dt.k.GetCurrentGradient(bt, jt._startSizeGradients, ((bt, dt, qt) => {
        bt !== jt._currentStartSizeGradient && (jt._currentStartSize1 = jt._currentStartSize2, jt._currentStartSize2 = dt.getFactor(), jt._currentStartSizeGradient = bt);
        const Kt = (0, It.Lerp)(jt._currentStartSize1, jt._currentStartSize2, qt);
        tt.scale.scaleInPlace(Kt)
      }))
    }

    function ij(tt, jt) {
      dt.k.GetCurrentGradient(jt._ratio, jt._sizeGradients, ((jt, bt, dt) => {
        jt !== tt._properties.currentSizeGradient && (tt._properties.currentSize1 = tt._properties.currentSize2, tt._properties.currentSize2 = bt.getFactor(), tt._properties.currentSizeGradient = jt), tt.size = (0, It.Lerp)(tt._properties.currentSize1, tt._properties.currentSize2, dt)
      }))
    }

    function Rj(tt, jt) {
      tt.remapData = new Kt.s(0, 1, 0, 1)
    }

    function zj(tt, jt) {
      jt._colorRemapGradients && jt._colorRemapGradients.length > 0 && dt.k.GetCurrentGradient(jt._ratio, jt._colorRemapGradients, ((jt, bt, dt) => {
        const qt = (0, It.Lerp)(jt.factor1, bt.factor1, dt),
          Kt = (0, It.Lerp)(jt.factor2, bt.factor2, dt);
        tt.remapData.x = qt, tt.remapData.y = Kt - qt
      })), jt._alphaRemapGradients && jt._alphaRemapGradients.length > 0 && dt.k.GetCurrentGradient(jt._ratio, jt._alphaRemapGradients, ((jt, bt, dt) => {
        const qt = (0, It.Lerp)(jt.factor1, bt.factor1, dt),
          Kt = (0, It.Lerp)(jt.factor2, bt.factor2, dt);
        tt.remapData.z = qt, tt.remapData.w = Kt - qt
      }))
    }

    function lj(tt, jt) {
      const bt = (0, It.Clamp)(jt._actualFrame / jt.targetStopDuration);
      dt.k.GetCurrentGradient(bt, jt._lifeTimeGradients, ((jt, dt) => {
        const qt = jt,
          Kt = dt,
          Wt = qt.getFactor(),
          Dt = Kt.getFactor(),
          Qt = (bt - qt.gradient) / (Kt.gradient - qt.gradient);
        tt.lifeTime = (0, It.Lerp)(Wt, Dt, Qt)
      })), jt._emitPower = (0, It.RandomRange)(jt.minEmitPower, jt.maxEmitPower)
    }

    function Bj(tt, jt) {
      tt.lifeTime = (0, It.RandomRange)(jt.minLifeTime, jt.maxLifeTime), jt._emitPower = (0, It.RandomRange)(jt.minEmitPower, jt.maxEmitPower)
    }

    function Yj(tt, jt) {
      0 === jt._emitPower ? (tt._properties.initialDirection ? tt._properties.initialDirection.Tm(tt.direction) : tt._properties.initialDirection = tt.direction.clone(), tt.direction.set(0, 0, 0)) : (tt._properties.initialDirection = null, tt.direction.scaleInPlace(jt._emitPower)), tt.direction.addInPlace(jt._inheritedVelocityOffset)
    }

    function Nj(tt, jt) {
      tt.angularSpeed = (0, It.RandomRange)(jt.minAngularSpeed, jt.maxAngularSpeed), tt.angle = (0, It.RandomRange)(jt.minInitialRotation, jt.maxInitialRotation)
    }

    function vj(tt, jt) {
      tt._properties.currentAngularSpeedGradient = jt._angularSpeedGradients[0], tt.angularSpeed = tt._properties.currentAngularSpeedGradient.getFactor(), tt._properties.currentAngularSpeed1 = tt.angularSpeed, jt._angularSpeedGradients.length > 1 ? tt._properties.currentAngularSpeed2 = jt._angularSpeedGradients[1].getFactor() : tt._properties.currentAngularSpeed2 = tt._properties.currentAngularSpeed1, tt.angle = (0, It.RandomRange)(jt.minInitialRotation, jt.maxInitialRotation)
    }

    function Oj(tt, jt) {
      tt._properties.initialStartSpriteCellId = jt.startSpriteCellID, tt._properties.initialEndSpriteCellId = jt.endSpriteCellID, tt._properties.initialSpriteCellLoop = jt.spriteCellLoop
    }

    function Sj(tt, jt) {
      tt.previousItem = jt.previousItem, tt.nextItem = jt, jt.previousItem && (jt.previousItem.nextItem = tt), jt.previousItem = tt
    }

    function Mj(tt, jt) {
      tt.previousItem = jt, tt.nextItem = jt.nextItem, jt.nextItem && (jt.nextItem.previousItem = tt), jt.nextItem = tt
    }

    function Hj(tt) {
      tt.previousItem && (tt.previousItem.nextItem = tt.nextItem), tt.nextItem && (tt.nextItem.previousItem = tt.previousItem)
    }
    var cj = bt(42187);
    class sj extends Bt {
      get startDirectionFunction() {
        return this._startDirectionFunction
      }
      set startDirectionFunction(tt) {
        this._startDirectionFunction !== tt && (this._startDirectionFunction = tt, this._directionCreation.process = tt ? jj : tj)
      }
      get startPositionFunction() {
        return this._startPositionFunction
      }
      set startPositionFunction(tt) {
        this._startPositionFunction !== tt && (this._startPositionFunction = tt, this._positionCreation.process = tt ? aj : Dj)
      }
      set onDispose(tt) {
        this._onDisposeObserver && this.Zx.remove(this._onDisposeObserver), this._onDisposeObserver = this.Zx.add(tt)
      }
      get bM() {
        return this._isDisposed
      }
      get useRampGradients() {
        return this._useRampGradients
      }
      set useRampGradients(tt) {
        this._useRampGradients !== tt && (this._useRampGradients = tt, this._resetEffect(), tt ? (this._rampCreation = {
          process: Rj,
          previousItem: null,
          nextItem: null
        }, Mj(this._rampCreation, this._colorDeadCreation), this._gravityProcessing && (this._remapGradientProcessing = {
          process: zj,
          previousItem: null,
          nextItem: null
        }, Mj(this._remapGradientProcessing, this._gravityProcessing))) : (Hj(this._rampCreation), Hj(this._remapGradientProcessing)))
      }
      get isLocal() {
        return this._isLocal
      }
      set isLocal(tt) {
        this._isLocal !== tt && (this._isLocal = tt, tt ? (this._isLocalCreation = {
          process: Qj,
          previousItem: null,
          nextItem: null
        }, Mj(this._isLocalCreation, this._positionCreation)) : Hj(this._isLocalCreation))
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
      set _isAnimationSheetEnabled(tt) {
        this._animationSheetEnabled !== tt && (this._animationSheetEnabled = tt, tt ? (this._sheetCreation = {
          process: Oj,
          previousItem: null,
          nextItem: null
        }, Mj(this._sheetCreation, this._colorDeadCreation)) : Hj(this._sheetCreation), this._reset())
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
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._customWrappers[tt]?.effect ?? this._customWrappers[0].effect
      }
      _getCustomDrawWrapper() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._customWrappers[tt] ?? this._customWrappers[0]
      }
      setCustomEffect(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this._customWrappers[jt] = new ut.d(this._engine), this._customWrappers[jt].effect = tt, this._customWrappers[jt].drawContext && (this._customWrappers[jt].drawContext.useInstancing = this._useInstancing)
      }
      get onBeforeDrawParticlesObservable() {
        return this._onBeforeDrawParticlesObservable || (this._onBeforeDrawParticlesObservable = new qt.d), this._onBeforeDrawParticlesObservable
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
      set noiseTexture(tt) {
        if (this.noiseTexture !== tt) {
          if (this._noiseTexture = tt, !tt) return Hj(this._noiseCreation), void Hj(this._noiseProcessing);
          this._noiseCreation = {
            process: pj,
            previousItem: null,
            nextItem: null
          }, Mj(this._noiseCreation, this._colorDeadCreation), this._noiseProcessing = {
            process: Ij,
            previousItem: null,
            nextItem: null
          }, Mj(this._noiseProcessing, this._positionProcessing)
        }
      }
      constructor(tt, jt, bt) {
        let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Wt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Dt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .01,
          Ct = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        Zt || (Zt = !0, st(ht.f, xt)), (0, Pt.d)(), super(tt), this._emitterInverseWorldMatrix = Kt.c.Identity(), this._startDirectionFunction = null, this._startPositionFunction = null, this._inheritedVelocityOffset = new Kt.o, this.Zx = new qt.d, this.onStoppedObservable = new qt.d, this.onStartedObservable = new qt.d, this._noiseTextureSize = null, this._noiseTextureData = null, this._particles = new Array, this._stockParticles = new Array, this._newPartsExcess = 0, this._vertexBuffers = {}, this._renderPassObserver = null, this._scaledColorStep = new Jt.d(0, 0, 0, 0), this._colorDiff = new Jt.d(0, 0, 0, 0), this._scaledGravity = Kt.o.Zero(), this._currentRenderId = -1, this._useInstancing = !1, this._useFixedCapacityForSnapshot = !1, this._fixedCapacityHighWaterMark = 0, this._isDisposed = !1, this._started = !1, this._stopped = !1, this._actualFrame = 0, this._currentEmitRate1 = 0, this._currentEmitRate2 = 0, this._currentStartSize1 = 0, this._currentStartSize2 = 0, this.updateInAnimate = !0, this._rawTextureWidth = 256, this._useRampGradients = !1, this._updateQueueStart = null, this._startSizeCreation = null, this._createQueueStart = null, this._isLocal = !1, this.isGPU = !1, this._shaderLanguage = 0, this._onBeforeDrawParticlesObservable = null, this._emitFromParticle = tt => {}, this.recycleParticle = tt => {
          const jt = this._particles.pop();
          jt !== tt && jt.copyTo(tt), jt.metadata = null, this._stockParticles.push(jt)
        }, this._createParticle = () => {
          let tt;
          return 0 !== this._stockParticles.length ? (tt = this._stockParticles.pop(), tt._reset()) : tt = new Nt(this), this._prepareParticle(tt), tt
        }, this.paused = !1, this._shadersLoaded = !1, this._capacity = jt, this._epsilon = Dt, bt && "Scene" !== bt.getClassName() ? (this._engine = bt, this.defaultProjectionMatrix = Kt.c.PerspectiveFovLH(.8, 1, .1, 100, this._engine.isNDCHalfZRange)) : (this._scene = bt || Qt.d.LastCreatedScene, this._engine = this._scene.HI(), this.uniqueId = this._scene.getUniqueId(), this.layerMask = this._scene.defaultRenderableLayerMask, this._scene.Dv.push(this)), this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._initShaderSourceAsync(), this._lifeTimeCreation = {
          process: Bj,
          previousItem: null,
          nextItem: null
        }, this._positionCreation = {
          process: Dj,
          previousItem: null,
          nextItem: null
        }, Mj(this._positionCreation, this._lifeTimeCreation), this._directionCreation = {
          process: tj,
          previousItem: null,
          nextItem: null
        }, Mj(this._directionCreation, this._positionCreation), this._emitPowerCreation = {
          process: Yj,
          previousItem: null,
          nextItem: null
        }, Mj(this._emitPowerCreation, this._directionCreation), this._sizeCreation = {
          process: nj,
          previousItem: null,
          nextItem: null
        }, Mj(this._sizeCreation, this._emitPowerCreation), this._angleCreation = {
          process: Nj,
          previousItem: null,
          nextItem: null
        }, Mj(this._angleCreation, this._sizeCreation), this._colorCreation = {
          process: Ft,
          previousItem: null,
          nextItem: null
        }, Mj(this._colorCreation, this._angleCreation), this._colorDeadCreation = {
          process: yt,
          previousItem: null,
          nextItem: null
        }, Mj(this._colorDeadCreation, this._colorCreation), this._createQueueStart = this._lifeTimeCreation, Ct || (this._colorProcessing = {
          process: ft,
          previousItem: null,
          nextItem: null
        }, this._angularSpeedProcessing = {
          process: At,
          previousItem: null,
          nextItem: null
        }, Mj(this._angularSpeedProcessing, this._colorProcessing), this._directionProcessing = {
          process: Wj,
          previousItem: null,
          nextItem: null
        }, Mj(this._directionProcessing, this._angularSpeedProcessing), this._positionProcessing = {
          process: Cj,
          previousItem: null,
          nextItem: null
        }, Mj(this._positionProcessing, this._directionProcessing), this._gravityProcessing = {
          process: Tj,
          previousItem: null,
          nextItem: null
        }, Mj(this._gravityProcessing, this._positionProcessing), this._updateQueueStart = this._colorProcessing), this._isAnimationSheetEnabled = Wt, this._attachImageProcessingConfiguration(null), this._customWrappers = {
          0: new ut.d(this._engine)
        }, this._customWrappers[0].effect = dt, this._drawWrappers = [], this._useInstancing = this._engine.getCaps().instancedArrays, this._createIndexBuffer(), this._createVertexBuffers(), this.particleEmitterType = new Vt.d, this.updateFunction = tt => {
          this.noiseTexture && (this._noiseTextureSize = this.noiseTexture.getSize(), this.noiseTexture.getContent()?.then((tt => {
            this._noiseTextureData = tt
          })));
          const jt = tt === this._particles;
          for (let bt = 0; bt < tt.length; bt++) {
            const dt = tt[bt];
            this._tempScaledUpdateSpeed = this._scaledUpdateSpeed;
            const qt = dt.age;
            if (dt.age += this._tempScaledUpdateSpeed, dt.age > dt.lifeTime) {
              const tt = dt.age - qt,
                jt = dt.lifeTime - qt;
              this._tempScaledUpdateSpeed = jt * this._tempScaledUpdateSpeed / tt, dt.age = dt.lifeTime
            }
            this._ratio = dt.age / dt.lifeTime, dt._properties.directionScale = this._tempScaledUpdateSpeed;
            let Kt = this._updateQueueStart;
            for (; Kt;) Kt.process(dt, this), Kt = Kt.nextItem;
            if (this._isAnimationSheetEnabled && !Ct && dt.updateCellIndex(), dt._inheritParticleInfoToSubEmitters(), dt.age >= dt.lifeTime) {
              if (this._emitFromParticle(dt), dt._properties.attachedSubEmitters) {
                for (const tt of dt._properties.attachedSubEmitters) tt.particleSystem.disposeOnStop = !0, tt.particleSystem.stop();
                dt._properties.attachedSubEmitters = null
              }
              this.recycleParticle(dt), jt && bt--
            } else;
          }
        }
      }
      serialize(tt) {
        throw new Error("Method not implemented.")
      }
      clone(tt, jt) {
        throw new Error("Method not implemented.")
      }
      _syncLifeTimeCreation() {
        this.targetStopDuration && this._lifeTimeGradients && this._lifeTimeGradients.length > 0 ? this._lifeTimeCreation.process = lj : this._lifeTimeCreation.process = Bj
      }
      _syncStartSizeCreation() {
        this._startSizeGradients && this._startSizeGradients[0] && this.targetStopDuration ? this._startSizeCreation || (this._startSizeCreation = {
          process: rj,
          previousItem: null,
          nextItem: null
        }, Mj(this._startSizeCreation, this._sizeCreation)) : this._startSizeCreation && (Hj(this._startSizeCreation), this._startSizeCreation = null)
      }
      get targetStopDuration() {
        return this._targetStopDuration
      }
      set targetStopDuration(tt) {
        this.targetStopDuration !== tt && (this._targetStopDuration = tt, this._syncLifeTimeCreation(), this._syncStartSizeCreation())
      }
      addLifeTimeGradient(tt, jt, bt) {
        return this._lifeTimeGradients || (this._lifeTimeGradients = []), this._addFactorGradient(this._lifeTimeGradients, tt, jt, bt), this._syncLifeTimeCreation(), this
      }
      removeLifeTimeGradient(tt) {
        return this._removeFactorGradient(this._lifeTimeGradients, tt), this._syncLifeTimeCreation(), this
      }
      addSizeGradient(tt, jt, bt) {
        return this._sizeGradients || (this._sizeGradients = []), 0 === this._sizeGradients.length && (this._sizeCreation.process = oj, this._sizeGradientProcessing = {
          process: ij,
          previousItem: null,
          nextItem: null
        }, Sj(this._sizeGradientProcessing, this._gravityProcessing)), this._addFactorGradient(this._sizeGradients, tt, jt, bt), this
      }
      removeSizeGradient(tt) {
        return this._removeFactorGradient(this._sizeGradients, tt), 0 === this._sizeGradients?.length && (Hj(this._sizeGradientProcessing), this._sizeCreation.process = nj), this
      }
      addColorRemapGradient(tt, jt, bt) {
        return this._colorRemapGradients || (this._colorRemapGradients = []), this._addFactorGradient(this._colorRemapGradients, tt, jt, bt), this
      }
      removeColorRemapGradient(tt) {
        return this._removeFactorGradient(this._colorRemapGradients, tt), this
      }
      addAlphaRemapGradient(tt, jt, bt) {
        return this._alphaRemapGradients || (this._alphaRemapGradients = []), this._addFactorGradient(this._alphaRemapGradients, tt, jt, bt), this
      }
      removeAlphaRemapGradient(tt) {
        return this._removeFactorGradient(this._alphaRemapGradients, tt), this
      }
      addAngularSpeedGradient(tt, jt, bt) {
        return this._angularSpeedGradients || (this._angularSpeedGradients = []), 0 === this._angularSpeedGradients.length && (this._angleCreation.process = vj, this._angularSpeedGradientProcessing = {
          process: wt,
          previousItem: null,
          nextItem: null
        }, Sj(this._angularSpeedGradientProcessing, this._angularSpeedProcessing)), this._addFactorGradient(this._angularSpeedGradients, tt, jt, bt), this
      }
      removeAngularSpeedGradient(tt) {
        return this._removeFactorGradient(this._angularSpeedGradients, tt), 0 === this._angularSpeedGradients?.length && (this._angleCreation.process = Nj, Hj(this._angularSpeedGradientProcessing)), this
      }
      addVelocityGradient(tt, jt, bt) {
        return this._velocityGradients || (this._velocityGradients = []), 0 === this._velocityGradients.length && (this._velocityCreation = {
          process: bj,
          previousItem: null,
          nextItem: null
        }, Mj(this._velocityCreation, this._angleCreation), this._velocityGradientProcessing = {
          process: qj,
          previousItem: null,
          nextItem: null
        }, Sj(this._velocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._velocityGradients, tt, jt, bt), this
      }
      removeVelocityGradient(tt) {
        return this._removeFactorGradient(this._velocityGradients, tt), 0 === this._velocityGradients?.length && (Hj(this._velocityCreation), Hj(this._velocityGradientProcessing)), this
      }
      addLimitVelocityGradient(tt, jt, bt) {
        return this._limitVelocityGradients || (this._limitVelocityGradients = []), 0 === this._limitVelocityGradients.length && (this._limitVelocityCreation = {
          process: dj,
          previousItem: null,
          nextItem: null
        }, Mj(this._limitVelocityCreation, this._angleCreation), this._limitVelocityGradientProcessing = {
          process: Kj,
          previousItem: null,
          nextItem: null
        }, Mj(this._limitVelocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._limitVelocityGradients, tt, jt, bt), this
      }
      removeLimitVelocityGradient(tt) {
        return this._removeFactorGradient(this._limitVelocityGradients, tt), 0 === this._limitVelocityGradients?.length && (Hj(this._limitVelocityCreation), Hj(this._limitVelocityGradientProcessing)), this
      }
      addDragGradient(tt, jt, bt) {
        return this._dragGradients || (this._dragGradients = []), 0 === this._dragGradients.length && (this._dragCreation = {
          process: Jj,
          previousItem: null,
          nextItem: null
        }, Sj(this._dragCreation, this._colorDeadCreation), this._dragGradientProcessing = {
          process: Vj,
          previousItem: null,
          nextItem: null
        }, Sj(this._dragGradientProcessing, this._positionProcessing)), this._addFactorGradient(this._dragGradients, tt, jt, bt), this
      }
      removeDragGradient(tt) {
        return this._removeFactorGradient(this._dragGradients, tt), 0 === this._dragGradients?.length && (Hj(this._dragCreation), Hj(this._dragGradientProcessing)), this
      }
      addStartSizeGradient(tt, jt, bt) {
        return this._startSizeGradients || (this._startSizeGradients = []), this._addFactorGradient(this._startSizeGradients, tt, jt, bt), this._syncStartSizeCreation(), this
      }
      removeStartSizeGradient(tt) {
        return this._removeFactorGradient(this._startSizeGradients, tt), this._syncStartSizeCreation(), this
      }
      _createRampGradientTexture() {
        if (!this._rampGradients || !this._rampGradients.length || this._rampGradientsTexture || !this._scene) return;
        const tt = new Uint8Array(4 * this._rawTextureWidth),
          jt = Jt.i.Color3[0];
        for (let bt = 0; bt < this._rawTextureWidth; bt++) {
          const qt = bt / this._rawTextureWidth;
          dt.k.GetCurrentGradient(qt, this._rampGradients, ((dt, qt, Kt) => {
            Jt.b.LerpToRef(dt.color, qt.color, Kt, jt), tt[4 * bt] = 255 * jt.r, tt[4 * bt + 1] = 255 * jt.g, tt[4 * bt + 2] = 255 * jt.b, tt[4 * bt + 3] = 255
          }))
        }
        this._rampGradientsTexture = Dt.d.CreateRGBATexture(tt, this._rawTextureWidth, 1, this._scene, !1, !1, 1)
      }
      getRampGradients() {
        return this._rampGradients
      }
      forceRefreshGradients() {
        this._syncRampGradientTexture()
      }
      _syncRampGradientTexture() {
        this._rampGradients && (this._rampGradients.sort(((tt, jt) => tt.gradient < jt.gradient ? -1 : tt.gradient > jt.gradient ? 1 : 0)), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._createRampGradientTexture())
      }
      addRampGradient(tt, jt) {
        this._rampGradients || (this._rampGradients = []);
        const bt = new dt.e(tt, jt);
        return this._rampGradients.push(bt), this._syncRampGradientTexture(), this
      }
      removeRampGradient(tt) {
        return this._removeGradientAndTexture(tt, this._rampGradients, this._rampGradientsTexture), this._rampGradientsTexture = null, this._rampGradients && this._rampGradients.length > 0 && this._createRampGradientTexture(), this
      }
      addColorGradient(tt, jt, bt) {
        this._colorGradients || (this._colorGradients = []), 0 === this._colorGradients.length && (this._colorCreation.process = Lt, this._colorProcessing.process = kt);
        const qt = new dt.d(tt, jt, bt);
        return this._colorGradients.push(qt), this._colorGradients.sort(((tt, jt) => tt.gradient < jt.gradient ? -1 : tt.gradient > jt.gradient ? 1 : 0)), this
      }
      removeColorGradient(tt) {
        if (!this._colorGradients) return this;
        let jt = 0;
        for (const bt of this._colorGradients) {
          if (bt.gradient === tt) {
            this._colorGradients.splice(jt, 1);
            break
          }
          jt++
        }
        return 0 === this._colorGradients.length && (this._colorCreation.process = Ft, this._colorProcessing.process = ft), this
      }
      resetDrawCache() {
        if (this._drawWrappers) {
          for (const tt of this._drawWrappers)
            if (tt)
              for (const jt of tt) jt?.dispose();
          this._drawWrappers = []
        }
      }
      _fetchR(tt, jt, bt, dt, qt) {
        return qt[4 * (((tt = .5 * Math.abs(tt) + .5) * bt % bt | 0) + ((jt = .5 * Math.abs(jt) + .5) * dt % dt | 0) * bt)] / 255
      }
      _reset() {
        this._resetEffect()
      }
      _resetEffect() {
        this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayObject = null), this._createVertexBuffers()
      }
      _createVertexBuffers() {
        this._vertexBufferSize = this._useInstancing ? 10 : 12, this._isAnimationSheetEnabled && (this._vertexBufferSize += 1), this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexBufferSize += 3), this._useRampGradients && (this._vertexBufferSize += 4);
        const tt = this._engine,
          jt = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
        this._vertexData = new Float32Array(this._capacity * jt), this._vertexBuffer = new Wt.b(tt, this._vertexData, !0, jt);
        let bt = 0;
        const dt = this._vertexBuffer.createVertexBuffer(Wt.m.PositionKind, bt, 3, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[Wt.m.PositionKind] = dt, bt += 3;
        const qt = this._vertexBuffer.createVertexBuffer(Wt.m.ColorKind, bt, 4, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[Wt.m.ColorKind] = qt, bt += 4;
        const Kt = this._vertexBuffer.createVertexBuffer("angle", bt, 1, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.angle = Kt, bt += 1;
        const Dt = this._vertexBuffer.createVertexBuffer("size", bt, 2, this._vertexBufferSize, this._useInstancing);
        if (this._vertexBuffers.size = Dt, bt += 2, this._isAnimationSheetEnabled) {
          const tt = this._vertexBuffer.createVertexBuffer("cellIndex", bt, 1, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.cellIndex = tt, bt += 1
        }
        if (!this._isBillboardBased || 8 === this.billboardMode || 9 === this.billboardMode) {
          const tt = this._vertexBuffer.createVertexBuffer("direction", bt, 3, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.direction = tt, bt += 3
        }
        if (this._useRampGradients) {
          const tt = this._vertexBuffer.createVertexBuffer("remapData", bt, 4, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.remapData = tt, bt += 4
        }
        let Qt;
        if (this._useInstancing) {
          const jt = new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]);
          this._spriteBuffer = new Wt.b(tt, jt, !1, 2), Qt = this._spriteBuffer.createVertexBuffer("offset", 0, 2)
        } else Qt = this._vertexBuffer.createVertexBuffer("offset", bt, 2, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.offset = Qt, this.resetDrawCache()
      }
      _createIndexBuffer() {
        if (this._useInstancing) return void(this._linesIndexBufferUseInstancing = this._engine.createIndexBuffer(new Uint32Array([0, 1, 1, 3, 3, 2, 2, 0, 0, 3])));
        const tt = [],
          jt = [];
        let bt = 0;
        for (let dt = 0; dt < this._capacity; dt++) tt.push(bt), tt.push(bt + 1), tt.push(bt + 2), tt.push(bt), tt.push(bt + 2), tt.push(bt + 3), jt.push(bt, bt + 1, bt + 1, bt + 2, bt + 2, bt + 3, bt + 3, bt, bt, bt + 3), bt += 4;
        this._indexBuffer = this._engine.createIndexBuffer(tt), this._linesIndexBuffer = this._engine.createIndexBuffer(jt)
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
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
        if (!this.targetStopDuration && this._hasTargetStopDurationDependantGradient()) throw "Particle system started with a targetStopDuration dependant gradient (eg. startSizeGradients) but no targetStopDuration set";
        if (tt) return this.startDelay = tt, void setTimeout((() => {
          this.start(0)
        }), tt);
        if (this._started = !0, this._stopped = !1, this._actualFrame = 0, this._preStart(), this._emitRateGradients && (this._emitRateGradients.length > 0 && (this._currentEmitRateGradient = this._emitRateGradients[0], this._currentEmitRate1 = this._currentEmitRateGradient.getFactor(), this._currentEmitRate2 = this._currentEmitRate1), this._emitRateGradients.length > 1 && (this._currentEmitRate2 = this._emitRateGradients[1].getFactor())), this._startSizeGradients && (this._startSizeGradients.length > 0 && (this._currentStartSizeGradient = this._startSizeGradients[0], this._currentStartSize1 = this._currentStartSizeGradient.getFactor(), this._currentStartSize2 = this._currentStartSize1), this._startSizeGradients.length > 1 && (this._currentStartSize2 = this._startSizeGradients[1].getFactor())), this.preWarmCycles) {
          -1 !== this.emitter?.getClassName().indexOf("Mesh") && this.emitter.computeWorldMatrix(!0), this._scene?.updateTransformMatrix();
          const tt = this.noiseTexture;
          if (tt && tt.onGeneratedObservable) tt.onGeneratedObservable.addOnce((() => {
            setTimeout((() => {
              for (let jt = 0; jt < this.preWarmCycles; jt++) this.animate(!0), tt.render()
            }))
          }));
          else
            for (let jt = 0; jt < this.preWarmCycles; jt++) this.animate(!0)
        }
        this.beginAnimationOnStart && this.animations && this.animations.length > 0 && this._scene && this._scene.beginAnimation(this, this.beginAnimationFrom, this.beginAnimationTo, this.beginAnimationLoop), this.onStartedObservable.notifyObservers(this)
      }
      stop() {
        let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._stopped || (this.onStoppedObservable.notifyObservers(this), this._stopped = !0, this._postStop(tt))
      }
      _postStop(tt) {}
      reset() {
        this._stockParticles.length = 0, this._particles.length = 0
      }
      _appendParticleVertex(tt, jt, bt, dt) {
        let qt = tt * this._vertexBufferSize;
        const Wt = Kt.j.sI[0].Tm(this._scene?.floatingOriginOffset || Kt.o.ZeroReadOnly);
        if (this._vertexData[qt++] = jt.position.x + this.worldOffset.x - Wt.x, this._vertexData[qt++] = jt.position.y + this.worldOffset.y - Wt.y, this._vertexData[qt++] = jt.position.z + this.worldOffset.z - Wt.z, this._vertexData[qt++] = jt.color.r, this._vertexData[qt++] = jt.color.g, this._vertexData[qt++] = jt.color.b, this._vertexData[qt++] = jt.color.a, this._vertexData[qt++] = jt.angle, this._vertexData[qt++] = jt.scale.x * jt.size, this._vertexData[qt++] = jt.scale.y * jt.size, this._isAnimationSheetEnabled && (this._vertexData[qt++] = jt.cellIndex), this._isBillboardBased) 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexData[qt++] = jt.direction.x, this._vertexData[qt++] = jt.direction.y, this._vertexData[qt++] = jt.direction.z);
        else if (jt._properties.initialDirection) {
          let tt = jt._properties.initialDirection;
          this.isLocal && (Kt.o.TransformNormalToRef(tt, this._emitterWorldMatrix, Kt.j.sI[0]), tt = Kt.j.sI[0]), 0 === tt.x && 0 === tt.z && (tt.x = .001), this._vertexData[qt++] = tt.x, this._vertexData[qt++] = tt.y, this._vertexData[qt++] = tt.z
        } else {
          let tt = jt.direction;
          this.isLocal && (Kt.o.TransformNormalToRef(tt, this._emitterWorldMatrix, Kt.j.sI[0]), tt = Kt.j.sI[0]), 0 === tt.x && 0 === tt.z && (tt.x = .001), this._vertexData[qt++] = tt.x, this._vertexData[qt++] = tt.y, this._vertexData[qt++] = tt.z
        }
        this._useRampGradients && jt.remapData && (this._vertexData[qt++] = jt.remapData.x, this._vertexData[qt++] = jt.remapData.y, this._vertexData[qt++] = jt.remapData.z, this._vertexData[qt++] = jt.remapData.w), this._useInstancing || (this._isAnimationSheetEnabled && (0 === bt ? bt = this._epsilon : 1 === bt && (bt = 1 - this._epsilon), 0 === dt ? dt = this._epsilon : 1 === dt && (dt = 1 - this._epsilon)), this._vertexData[qt++] = bt, this._vertexData[qt] = dt)
      }
      _prepareParticle(tt) {}
      _createNewOnes(tt) {
        let jt;
        for (let bt = 0; bt < tt && this._particles.length !== this._capacity; bt++) {
          jt = this._createParticle(), this._particles.push(jt);
          let tt = this._createQueueStart;
          for (; tt;) tt.process(jt, this), tt = tt.nextItem;
          jt._inheritParticleInfoToSubEmitters()
        }
      }
      _update(tt) {
        if (this._alive = this._particles.length > 0, this.emitter.position) {
          const tt = this.emitter;
          this._emitterWorldMatrix = tt.getWorldMatrix()
        } else {
          const tt = this.emitter;
          this._emitterWorldMatrix = Kt.c.Translation(tt.x, tt.y, tt.z)
        }
        this._emitterWorldMatrix.invertToRef(this._emitterInverseWorldMatrix), this.updateFunction(this._particles), this._createNewOnes(tt)
      }
      static _GetAttributeNamesOrOptions() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const dt = [Wt.m.PositionKind, Wt.m.ColorKind, "angle", "offset", "size"];
        return tt && dt.push("cellIndex"), jt || dt.push("direction"), bt && dt.push("remapData"), dt
      }
      static _GetEffectCreationOptions() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const dt = ["invView", "view", "projection", "textureMask", "translationPivot", "eyePosition"];
        return (0, gt.d)(dt), tt && dt.push("particlesInfos"), jt && dt.push("logarithmicDepthConstant"), bt && (dt.push("vFogInfos"), dt.push("vFogColor")), dt
      }
      fillDefines(tt, jt) {
        let bt = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._scene && ((0, gt.o)(this, this._scene, tt), this.applyFog && this._scene.fogEnabled && 0 !== this._scene.fogMode && tt.push("#define FOG")), this._isAnimationSheetEnabled && tt.push("#define ANIMATESHEET"), this.useLogarithmicDepth && tt.push("#define LOGARITHMICDEPTH"), jt === Bt.BLENDMODE_MULTIPLY && tt.push("#define BLENDMULTIPLYMODE"), this.isLocal && tt.push("#define LOCAL"), this._useRampGradients && tt.push("#define RAMPGRADIENT"), this._isBillboardBased) switch (tt.push("#define BILLBOARD"), this.billboardMode) {
          case 2:
            tt.push("#define BILLBOARDY");
            break;
          case 8:
          case 9:
            tt.push("#define BILLBOARDSTRETCHED"), 9 === this.billboardMode && tt.push("#define BILLBOARDSTRETCHED_LOCAL");
            break;
          case 7:
            tt.push("#define BILLBOARDMODE_ALL")
        }
        bt && this._imageProcessingConfiguration && (this._imageProcessingConfiguration.prepareDefines(this._imageProcessingConfigurationDefines), tt.push(this._imageProcessingConfigurationDefines.toString()))
      }
      fillUniformsAttributesAndSamplerNames(tt, jt, bt) {
        jt.push(...sj._GetAttributeNamesOrOptions(this._isAnimationSheetEnabled, this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode, this._useRampGradients)), tt.push(...sj._GetEffectCreationOptions(this._isAnimationSheetEnabled, this.useLogarithmicDepth, this.applyFog)), bt.push("diffuseSampler", "rampSampler"), this._imageProcessingConfiguration && ((0, Et.g)(tt, this._imageProcessingConfigurationDefines), (0, Et.d)(bt, this._imageProcessingConfigurationDefines))
      }
      _getWrapper(tt) {
        var jt;
        const bt = this._getCustomDrawWrapper(tt);
        if (bt?.effect) return bt;
        const dt = [];
        this.fillDefines(dt, tt);
        const Kt = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          Wt = cj.e._PrepareStringDefines(Kt, dt),
          Dt = Wt ? cj.e.GetConfiguration(Kt) : void 0;
        let Qt = this._drawWrappers[Kt];
        Qt || (Qt = this._drawWrappers[Kt] = [], 0 === Kt || this._renderPassObserver || (this._renderPassObserver = ((jt = this._engine)._onReleaseRenderPassObservable ?? (jt._onReleaseRenderPassObservable = new qt.d)).add((tt => {
          const jt = this._drawWrappers[tt];
          if (jt) {
            for (const tt of jt) tt?.dispose();
            delete this._drawWrappers[tt]
          }
        }))));
        let Ct = Qt[tt];
        Ct || (Ct = new ut.d(this._engine), Ct.drawContext && (Ct.drawContext.useInstancing = this._useInstancing), Qt[tt] = Ct);
        const Jt = dt.join("\n");
        if (Ct.defines !== Jt) {
          const tt = [],
            jt = [],
            bt = [];
          this.fillUniformsAttributesAndSamplerNames(jt, tt, bt), Wt && (jt.push("cameraInfo", "objectId", "meshBlendTag", "geometryZeroAlphaDiscard"), this.isLocal && void 0 !== Dt?.defines.PREPASS_LOCAL_POSITION_INDEX && jt.push("inverseEmitterWM", "geometryWorldOffset")), Ct.setEffect(this._engine.createEffect("particles", {
            attributes: tt,
            uniformsNames: jt,
            samplers: bt,
            defines: Jt,
            shaderLanguage: this._shaderLanguage,
            multiTarget: Wt,
            indexParameters: Wt ? {
              buffersCount: Dt?._mrtCount ?? 0
            } : void 0
          }, this._engine), Jt)
        }
        return Ct
      }
      _bindGeometryRendering(tt) {
        const jt = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          bt = cj.e.GetConfiguration(jt);
        if (!bt?._defines) return;
        tt.setFloat("objectId", 0), tt.setInt("meshBlendTag", 0);
        const dt = this._scene?.activeCamera;
        if (tt.setFloat2("cameraInfo", dt?.minZ ?? 0, dt?.maxZ ?? 1), this.isLocal && void 0 !== bt.defines.PREPASS_LOCAL_POSITION_INDEX) {
          tt.setMatrix("inverseEmitterWM", this._emitterInverseWorldMatrix);
          const jt = this.worldOffset.subtractToRef(this._scene?.floatingOriginOffset || Kt.o.ZeroReadOnly, Kt.j.sI[0]);
          tt.setVector3("geometryWorldOffset", jt)
        }
      }
      animate() {
        let tt, jt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._started && !this.paused) {
          if (!jt && this._scene) {
            if (!this.isReady()) return;
            if (this._currentRenderId === this._scene.getFrameId()) return;
            this._currentRenderId = this._scene.getFrameId()
          }
          if (this._scaledUpdateSpeed = this.updateSpeed * (jt ? this.preWarmStepOffset : this._scene?.getAnimationRatio() || 1), this.manualEmitCount > -1) tt = this.manualEmitCount, this._newPartsExcess = 0, this.manualEmitCount = 0;
          else {
            const jt = this._calculateEmitRate();
            tt = jt * this._scaledUpdateSpeed | 0, this._newPartsExcess += jt * this._scaledUpdateSpeed - tt
          }
          if (this._newPartsExcess > 1 && (tt += this._newPartsExcess | 0, this._newPartsExcess -= this._newPartsExcess | 0), this._alive = !1, this._stopped ? tt = 0 : (this._actualFrame += this._scaledUpdateSpeed, this.targetStopDuration && this._actualFrame >= this.targetStopDuration && this.stop()), this._update(tt), this._stopped && (this._alive || (this._started = !1, this.onAnimationEnd && this.onAnimationEnd(), this.disposeOnStop && this._scene && this._scene._toBeDisposed.push(this))), !jt) {
            let tt = 0;
            for (let jt = 0; jt < this._particles.length; jt++) {
              const bt = this._particles[jt];
              this._appendParticleVertices(tt, bt), tt += this._useInstancing ? 1 : 4
            }
            if (this._vertexBuffer)
              if (this._useFixedCapacityForSnapshot) {
                const tt = this._vertexBufferSize * (this._useInstancing ? 1 : 4),
                  jt = this._particles.length;
                jt < this._fixedCapacityHighWaterMark && this._vertexData.fill(0, jt * tt, this._fixedCapacityHighWaterMark * tt), this._fixedCapacityHighWaterMark = jt, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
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
        const tt = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
        this._vertexData.fill(0, 0, this._fixedCapacityHighWaterMark * tt), this._fixedCapacityHighWaterMark = 0, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
      }
      _calculateEmitRate() {
        let tt = this.emitRate;
        if (this._emitRateGradients && this._emitRateGradients.length > 0 && this.targetStopDuration) {
          const jt = this._actualFrame / this.targetStopDuration;
          dt.k.GetCurrentGradient(jt, this._emitRateGradients, ((jt, bt, dt) => {
            jt !== this._currentEmitRateGradient && (this._currentEmitRate1 = this._currentEmitRate2, this._currentEmitRate2 = bt.getFactor(), this._currentEmitRateGradient = jt), tt = (0, It.Lerp)(this._currentEmitRate1, this._currentEmitRate2, dt)
          }))
        }
        return tt
      }
      _appendParticleVertices(tt, jt) {
        this._appendParticleVertex(tt++, jt, 0, 0), this._useInstancing || (this._appendParticleVertex(tt++, jt, 1, 0), this._appendParticleVertex(tt++, jt, 1, 1), this._appendParticleVertex(tt, jt, 0, 1))
      }
      rebuild() {
        this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._createIndexBuffer(), this._spriteBuffer?._rebuild(), this._createVertexBuffers(), this.resetDrawCache()
      }
      async _initShaderSourceAsync() {
        this._engine.isWebGPU && !sj.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([bt.e(665).then((() => bt(64687))), bt.e(659).then((() => bt(64694)))])) : await Promise.all([bt.e(648).then((() => bt(64698))), Promise.all([bt.e(641), bt.e(674)]).then((() => bt(64705)))]), this._shadersLoaded = !0
      }
      isReady() {
        if (!this._shadersLoaded) return !1;
        if (!this.emitter || this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady() || !this.particleTexture || !this.particleTexture.isReady()) return !1;
        if (this.blendMode !== Bt.BLENDMODE_MULTIPLYADD) {
          if (!this._getWrapper(this.blendMode).effect.isReady()) return !1
        } else {
          if (!this._getWrapper(Bt.BLENDMODE_MULTIPLY).effect.isReady()) return !1;
          if (!this._getWrapper(Bt.BLENDMODE_ADD).effect.isReady()) return !1
        }
        return !0
      }
      _render(tt) {
        const jt = this._getWrapper(tt),
          bt = jt.effect,
          dt = this._engine;
        dt.enableEffect(jt);
        const qt = this.defaultViewMatrix ?? this._scene.getViewMatrix();
        bt.setTexture("diffuseSampler", this.particleTexture), bt.setMatrix("view", qt);
        const Wt = this.defaultProjectionMatrix ?? this._scene.getProjectionMatrix();
        if (bt.setMatrix("projection", Wt), this._isAnimationSheetEnabled && this.particleTexture) {
          const tt = this.particleTexture.getBaseSize();
          bt.setFloat3("particlesInfos", this.spriteCellWidth / tt.width, this.spriteCellHeight / tt.height, this.spriteCellWidth / tt.width)
        }
        if (bt.setVector2("translationPivot", this.translationPivot), bt.setFloat4("textureMask", this.textureMask.r, this.textureMask.g, this.textureMask.b, this.textureMask.a), this._isBillboardBased && this._scene) {
          const tt = this._scene.activeCamera;
          bt.setVector3("eyePosition", tt.globalPosition)
        }
        this._rampGradientsTexture && (this._rampGradients && this._rampGradients.length || (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), bt.setTexture("rampSampler", this._rampGradientsTexture));
        const Dt = bt.defines;
        this._scene && ((0, gt.g)(bt, this, this._scene), this.applyFog && (0, Xt.k)(this._scene, void 0, bt)), Dt.indexOf("#define BILLBOARDMODE_ALL") >= 0 && (qt.invertToRef(Kt.j.Matrix[0]), bt.setMatrix("invView", Kt.j.Matrix[0])), bt._multiTarget && this._bindGeometryRendering(bt), void 0 !== this._vertexArrayObject ? this._scene?.forceWireframe ? dt.bindBuffers(this._vertexBuffers, this._linesIndexBufferUseInstancing, bt) : (this._vertexArrayObject || (this._vertexArrayObject = this._engine.recordVertexArrayObject(this._vertexBuffers, this._indexBuffer, bt)), this._engine.bindVertexArrayObject(this._vertexArrayObject, this._indexBuffer)) : this._indexBuffer ? dt.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBuffer : this._indexBuffer, bt) : dt.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBufferUseInstancing : null, bt), this.useLogarithmicDepth && this._scene && (0, Xt.s)(Dt, bt, this._scene), this._imageProcessingConfiguration && !this._imageProcessingConfiguration.applyByPostProcess && this._imageProcessingConfiguration.bind(bt), this._setEngineBasedOnBlendMode(tt), bt._multiTarget && cj.e._BindZeroAlphaDiscard(dt, bt);
        let Qt = !1;
        try {
          cj.e._BindAttachmentsForEffect(dt, bt) && (this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.notifyObservers(bt), this._useInstancing ? this._scene?.forceWireframe ? dt.drawElementsType(6, 0, 10, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : dt.drawArraysType(7, 0, 4, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : this._scene?.forceWireframe ? dt.drawElementsType(1, 0, 10 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)) : dt.drawElementsType(0, 0, 6 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)), Qt = !0)
        } finally {
          cj.e._RestoreAttachments(dt)
        }
        return Qt ? this._particles.length : 0
      }
      render() {
        if (!this.isReady() || !this._particles.length && !this._useFixedCapacityForSnapshot) return 0;
        const tt = this._engine;
        let jt;
        return tt.setState && (tt.setState(!1), this.forceDepthWrite && tt.setDepthWrite(!0)), jt = this.blendMode === Bt.BLENDMODE_MULTIPLYADD ? this._render(Bt.BLENDMODE_MULTIPLY) + this._render(Bt.BLENDMODE_ADD) : this._render(this.blendMode), this._engine.unbindInstanceAttributes(), this._engine.setAlphaMode(0), jt
      }
      _onDispose() {}
      dispose() {
        let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this._engine._onReleaseRenderPassObservable?.remove(this._renderPassObserver), this._renderPassObserver = null, this.resetDrawCache(), this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._indexBuffer && (this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null), this._linesIndexBuffer && (this._engine._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null), this._linesIndexBufferUseInstancing && (this._engine._releaseBuffer(this._linesIndexBufferUseInstancing), this._linesIndexBufferUseInstancing = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayObject = null), tt && this.particleTexture && (this.particleTexture.dispose(), this.particleTexture = null), tt && this.noiseTexture && (this.noiseTexture.dispose(), this.noiseTexture = null), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._onDispose(jt, bt), this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.clear(), this._scene) {
          const tt = this._scene.Dv.indexOf(this);
          tt > -1 && this._scene.Dv.splice(tt, 1), this._scene._activeParticleSystems.dispose()
        }
        this.Zx.notifyObservers(this), this.Zx.clear(), this.onStoppedObservable.clear(), this.onStartedObservable.clear(), this.reset(), this._isDisposed = !0
      }
    }
    sj.ForceGLSL = !1;
    var mj, ej = bt(38591);
    ! function(tt) {
      tt[tt.ATTACHED = 0] = "ATTACHED", tt[tt.END = 1] = "END"
    }(mj || (mj = {}));
    class Uj {
      constructor(tt) {
        if (this.particleSystem = tt, this.type = 1, this.inheritDirection = !1, this.inheritedVelocityAmount = 0, !tt.emitter || !tt.emitter.dispose) {
          const jt = (0, ej.c)("BABYLON.AbstractMesh");
          tt.emitter = new jt("SubemitterSystemEmitter", tt.Hx()), tt._disposeEmitterOnDispose = !0
        }
      }
      clone() {
        let tt = this.particleSystem.emitter;
        if (tt) {
          if (tt instanceof Kt.o) tt = tt.clone();
          else if (-1 !== tt.getClassName().indexOf("Mesh")) {
            tt = new((0, ej.c)("BABYLON.Mesh"))("", tt.Hx()), tt.isVisible = !1
          }
        } else tt = new Kt.o;
        const jt = new Uj(this.particleSystem.clone(this.particleSystem.name, tt));
        return jt.particleSystem.name += "Clone", jt.type = this.type, jt.inheritDirection = this.inheritDirection, jt.inheritedVelocityAmount = this.inheritedVelocityAmount, jt.particleSystem._disposeEmitterOnDispose = !0, jt.particleSystem.disposeOnStop = !0, jt
      }
      serialize() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const jt = {};
        return jt.type = this.type, jt.inheritDirection = this.inheritDirection, jt.inheritedVelocityAmount = this.inheritedVelocityAmount, jt.particleSystem = this.particleSystem.serialize(tt), jt
      }
      static _ParseParticleSystem(tt, jt, bt) {
        throw (0, Gt.m)("ParseParticle")
      }
      static Parse(tt, jt, bt) {
        const dt = tt.particleSystem,
          qt = new Uj(Uj._ParseParticleSystem(dt, jt, bt, !0));
        return qt.type = tt.type, qt.inheritDirection = tt.inheritDirection, qt.inheritedVelocityAmount = tt.inheritedVelocityAmount, qt.particleSystem._isSubEmitter = !0, qt
      }
      dispose() {
        this.particleSystem.dispose()
      }
    }
    var Gj = bt(41720),
      xj = bt(41818);
    const hj = () => {};
    class Zj {
      constructor() {
        this.particlePositionGenerator = hj, this.particleDestinationGenerator = hj, this.particleDirectionGenerator = hj
      }
      startDirectionFunction(tt, jt, bt, dt) {
        const qt = Kt.j.sI[0];
        if (this.particleDirectionGenerator && this.particleDirectionGenerator !== hj) this.particleDirectionGenerator(-1, bt, qt);
        else if (this.particleDestinationGenerator && this.particleDestinationGenerator !== hj) {
          this.particleDestinationGenerator(-1, bt, qt);
          const tt = Kt.j.sI[1];
          qt.subtractToRef(bt.position, tt), tt.scaleToRef(1 / bt.lifeTime, qt)
        } else qt.set(0, 0, 0);
        dt ? jt.Tm(qt) : Kt.o.TransformNormalToRef(qt, tt, jt)
      }
      startPositionFunction(tt, jt, bt, dt) {
        const qt = Kt.j.sI[0];
        this.particlePositionGenerator && this.particlePositionGenerator !== hj ? this.particlePositionGenerator(-1, bt, qt) : qt.set(0, 0, 0), dt ? jt.Tm(qt) : Kt.o.TransformCoordinatesToRef(qt, tt, jt)
      }
      clone() {
        const tt = new Zj;
        return pt.d.DeepCopy(this, tt), tt
      }
      applyToShader(tt) {}
      buildUniformLayout(tt) {}
      getEffectDefines() {
        return "#define CUSTOMEMITTER"
      }
      getClassName() {
        return "CustomParticleEmitter"
      }
      serialize() {
        const tt = {};
        return tt.type = this.getClassName(), tt.particlePositionGenerator = this.particlePositionGenerator, tt.particleDestinationGenerator = this.particleDestinationGenerator, tt
      }
      parse(tt) {
        tt.particlePositionGenerator && (this.particlePositionGenerator = tt.particlePositionGenerator), tt.particleDestinationGenerator && (this.particleDestinationGenerator = tt.particleDestinationGenerator)
      }
    }
    const Pj = Kt.o.Zero(),
      uj = Kt.o.Zero(),
      gj = Kt.o.Zero();
    class Xj {
      constructor() {
        this.strength = 0, this.position = Kt.o.Zero()
      }
      _processParticle(tt, jt) {
        this.position.subtractToRef(tt.position, Pj);
        const bt = Pj.lengthSquared() + 1;
        Pj.normalize().scaleToRef(this.strength / bt, uj), uj.scaleToRef(jt._tempScaledUpdateSpeed, gj), tt.direction.addInPlace(gj)
      }
      serialize() {
        return {
          position: this.position.RKt(),
          strength: this.strength
        }
      }
    }
    const Ej = ["level", "hasAlpha", "getAlphaFromRGB", "gammaSpace", "coordinatesIndex", "coordinatesMode", "wrapU", "wrapV", "wrapR", "anisotropicFilteringLevel", "uOffset", "vOffset", "uScale", "vScale", "uAng", "vAng", "wAng", "uRotationCenter", "vRotationCenter", "wRotationCenter"];
    class Fj extends sj {
      constructor() {
        super(...arguments), this._disposeEmitterOnDispose = !1, this.doNotSerialize = !1, this.canStart = () => !0, this._flowMap = null, this._flowMapUpdate = null, this._source = null, this._blockReference = 0, this.flowMapStrength = 1, this._attractorUpdate = null, this.metadata = null, this._emitFromParticle = tt => {
          if (!this._subEmitters || 0 === this._subEmitters.length) return;
          const jt = Math.floor(Math.random() * this._subEmitters.length);
          for (const bt of this._subEmitters[jt])
            if (1 === bt.type) {
              const jt = bt.clone();
              tt._inheritParticleInfoToSubEmitter(jt), jt.particleSystem._rootParticleSystem = this, this.activeSubSystems.push(jt.particleSystem), jt.particleSystem.start()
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
      set flowMap(tt) {
        this._flowMap !== tt && (this._flowMap = tt, this._flowMapUpdate && (Hj(this._flowMapUpdate), this._flowMapUpdate = null), tt && (this._flowMapUpdate = {
          process: tt => {
            const jt = this.Hx()?.getTransformMatrix();
            this._flowMap._processParticle(tt, this.flowMapStrength * this._tempScaledUpdateSpeed, jt)
          },
          previousItem: null,
          nextItem: null
        }, Mj(this._flowMapUpdate, this._directionProcessing)))
      }
      addAttractor(tt) {
        super.addAttractor(tt), 1 === this._attractors.length && (this._attractorUpdate = {
          process: tt => {
            for (const jt of this._attractors) jt._processParticle(tt, this)
          },
          previousItem: null,
          nextItem: null
        }, Mj(this._attractorUpdate, this._directionProcessing))
      }
      removeAttractor(tt) {
        super.removeAttractor(tt), 0 === this._attractors.length && this._attractorUpdate && Hj(this._attractorUpdate)
      }
      start() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
        this.canStart() && super.start(tt)
      }
      _prepareSubEmitterInternalArray() {
        if (this._subEmitters = new Array, this.subEmitters)
          for (const tt of this.subEmitters) tt instanceof Fj ? this._subEmitters.push([new Uj(tt)]) : tt instanceof Uj ? this._subEmitters.push([tt]) : tt instanceof Array && this._subEmitters.push(tt)
      }
      _stopSubEmitters() {
        if (this.activeSubSystems) {
          for (const tt of this.activeSubSystems) tt.stop(!0);
          this.activeSubSystems = []
        }
      }
      _removeFromRoot() {
        if (!this._rootParticleSystem) return;
        const tt = this._rootParticleSystem.activeSubSystems.indexOf(this); - 1 !== tt && this._rootParticleSystem.activeSubSystems.splice(tt, 1), this._rootParticleSystem = null
      }
      _preStart() {
        this._prepareSubEmitterInternalArray(), this._subEmitters && 0 != this._subEmitters.length && (this.activeSubSystems = [])
      }
      _postStop(tt) {
        tt && this._stopSubEmitters()
      }
      _prepareParticle(tt) {
        if (this._subEmitters && this._subEmitters.length > 0) {
          const jt = this._subEmitters[Math.floor(Math.random() * this._subEmitters.length)];
          tt._properties.attachedSubEmitters = [];
          for (const bt of jt)
            if (0 === bt.type) {
              const jt = bt.clone();
              tt._properties.attachedSubEmitters.push(jt), jt.particleSystem.start()
            }
        }
      }
      _onDispose() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._removeFromRoot(), this.subEmitters && !this._subEmitters && this._prepareSubEmitterInternalArray(), tt && this.particles)
          for (const bt of this.particles)
            if (bt._properties.attachedSubEmitters)
              for (let tt = bt._properties.attachedSubEmitters.length - 1; tt >= 0; tt -= 1) bt._properties.attachedSubEmitters[tt].dispose();
        if (jt && this.activeSubSystems)
          for (let bt = this.activeSubSystems.length - 1; bt >= 0; bt -= 1) this.activeSubSystems[bt].dispose();
        if (this._subEmitters && this._subEmitters.length) {
          for (let tt = 0; tt < this._subEmitters.length; tt++)
            for (const jt of this._subEmitters[tt]) jt.dispose();
          this._subEmitters = [], this.subEmitters = []
        }
        this._disposeEmitterOnDispose && this.emitter && this.emitter.dispose && this.emitter.dispose(!0)
      }
      static _Parse(tt, jt, bt, dt) {
        let qt;
        qt = bt instanceof Gj.e ? null : bt;
        const Wt = (0, ej.c)("BABYLON.Texture");
        if (Wt && qt)
          if (tt.texture) jt.particleTexture = Wt.Parse(tt.texture, qt, dt);
          else if (tt.textureName) {
          const bt = tt.textureSettings;
          if (jt.particleTexture = new Wt(dt + tt.textureName, qt, !1, void 0 === tt.invertY || tt.invertY, bt ? bt.samplingMode : void 0), jt.particleTexture.name = tt.textureName, bt) {
            const tt = jt.particleTexture;
            for (const jt of Ej) void 0 !== bt[jt] && (tt[jt] = bt[jt])
          }
        }
        if (tt.emitterId || 0 === tt.emitterId || void 0 !== tt.emitter ? (tt.emitterId || 0 === tt.emitterId) && qt ? (jt.emitter = qt.getLastMeshById(tt.emitterId), jt.emitter || (jt.emitter = Kt.o.Zero())) : jt.emitter = Kt.o.FromArray(tt.emitter) : jt.emitter = Kt.o.Zero(), jt.isLocal = !!tt.isLocal, void 0 !== tt.renderingGroupId && (jt.renderingGroupId = tt.renderingGroupId), void 0 !== tt.isBillboardBased && (jt.isBillboardBased = tt.isBillboardBased), void 0 !== tt.billboardMode && (jt.billboardMode = tt.billboardMode), void 0 !== tt.useLogarithmicDepth && (jt.useLogarithmicDepth = tt.useLogarithmicDepth), tt.animations) {
          for (let bt = 0; bt < tt.animations.length; bt++) {
            const dt = tt.animations[bt],
              qt = (0, ej.c)("BABYLON.Animation");
            qt && jt.animations.push(qt.Parse(dt))
          }
          jt.beginAnimationOnStart = tt.beginAnimationOnStart, jt.beginAnimationFrom = tt.beginAnimationFrom, jt.beginAnimationTo = tt.beginAnimationTo, jt.beginAnimationLoop = tt.beginAnimationLoop
        }
        if (tt.autoAnimate && qt && qt.beginAnimation(jt, tt.autoAnimateFrom, tt.autoAnimateTo, tt.autoAnimateLoop, tt.autoAnimateSpeed || 1), jt.startDelay = 0 | tt.startDelay, jt.minAngularSpeed = tt.minAngularSpeed, jt.maxAngularSpeed = tt.maxAngularSpeed, jt.minSize = tt.minSize, jt.maxSize = tt.maxSize, tt.minScaleX && (jt.minScaleX = tt.minScaleX, jt.maxScaleX = tt.maxScaleX, jt.minScaleY = tt.minScaleY, jt.maxScaleY = tt.maxScaleY), void 0 !== tt.preWarmCycles && (jt.preWarmCycles = tt.preWarmCycles, jt.preWarmStepOffset = tt.preWarmStepOffset), void 0 !== tt.minInitialRotation && (jt.minInitialRotation = tt.minInitialRotation, jt.maxInitialRotation = tt.maxInitialRotation), jt.minLifeTime = tt.minLifeTime, jt.maxLifeTime = tt.maxLifeTime, jt.minEmitPower = tt.minEmitPower, jt.maxEmitPower = tt.maxEmitPower, jt.emitRate = tt.emitRate, jt.gravity = Kt.o.FromArray(tt.gravity), tt.noiseStrength && (jt.noiseStrength = Kt.o.FromArray(tt.noiseStrength)), jt.color1 = Jt.d.FromArray(tt.color1), jt.color2 = Jt.d.FromArray(tt.color2), jt.colorDead = Jt.d.FromArray(tt.colorDead), jt.updateSpeed = tt.updateSpeed, jt.targetStopDuration = tt.targetStopDuration, jt.blendMode = tt.blendMode, tt.colorGradients)
          for (const Kt of tt.colorGradients) jt.addColorGradient(Kt.gradient, Jt.d.FromArray(Kt.color1), Kt.color2 ? Jt.d.FromArray(Kt.color2) : void 0);
        if (tt.rampGradients) {
          for (const bt of tt.rampGradients) jt.addRampGradient(bt.gradient, Jt.b.FromArray(bt.color));
          jt.useRampGradients = tt.useRampGradients
        }
        if (tt.colorRemapGradients)
          for (const Kt of tt.colorRemapGradients) jt.addColorRemapGradient(Kt.gradient, void 0 !== Kt.factor1 ? Kt.factor1 : Kt.factor, Kt.factor2);
        if (tt.alphaRemapGradients)
          for (const Kt of tt.alphaRemapGradients) jt.addAlphaRemapGradient(Kt.gradient, void 0 !== Kt.factor1 ? Kt.factor1 : Kt.factor, Kt.factor2);
        if (tt.sizeGradients)
          for (const Kt of tt.sizeGradients) jt.addSizeGradient(Kt.gradient, void 0 !== Kt.factor1 ? Kt.factor1 : Kt.factor, Kt.factor2);
        if (tt.angularSpeedGradients)
          for (const Kt of tt.angularSpeedGradients) jt.addAngularSpeedGradient(Kt.gradient, void 0 !== Kt.factor1 ? Kt.factor1 : Kt.factor, Kt.factor2);
        if (tt.velocityGradients)
          for (const Kt of tt.velocityGradients) jt.addVelocityGradient(Kt.gradient, void 0 !== Kt.factor1 ? Kt.factor1 : Kt.factor, Kt.factor2);
        if (tt.dragGradients)
          for (const Kt of tt.dragGradients) jt.addDragGradient(Kt.gradient, void 0 !== Kt.factor1 ? Kt.factor1 : Kt.factor, Kt.factor2);
        if (tt.emitRateGradients)
          for (const Kt of tt.emitRateGradients) jt.addEmitRateGradient(Kt.gradient, void 0 !== Kt.factor1 ? Kt.factor1 : Kt.factor, Kt.factor2);
        if (tt.startSizeGradients)
          for (const Kt of tt.startSizeGradients) jt.addStartSizeGradient(Kt.gradient, void 0 !== Kt.factor1 ? Kt.factor1 : Kt.factor, Kt.factor2);
        if (tt.lifeTimeGradients)
          for (const Kt of tt.lifeTimeGradients) jt.addLifeTimeGradient(Kt.gradient, void 0 !== Kt.factor1 ? Kt.factor1 : Kt.factor, Kt.factor2);
        if (tt.limitVelocityGradients) {
          for (const bt of tt.limitVelocityGradients) jt.addLimitVelocityGradient(bt.gradient, void 0 !== bt.factor1 ? bt.factor1 : bt.factor, bt.factor2);
          jt.limitVelocityDamping = tt.limitVelocityDamping
        }
        if (tt.noiseTexture && qt) {
          const bt = (0, ej.c)("BABYLON.ProceduralTexture");
          jt.noiseTexture = bt.Parse(tt.noiseTexture, qt, dt)
        }
        let Dt;
        if (tt.particleEmitterType) {
          switch (tt.particleEmitterType.type) {
            case "SphereParticleEmitter":
              Dt = new ot;
              break;
            case "SphereDirectedParticleEmitter":
              Dt = new rt;
              break;
            case "ConeEmitter":
            case "ConeParticleEmitter":
              Dt = new Rt;
              break;
            case "ConeDirectedParticleEmitter":
              Dt = new zt;
              break;
            case "CylinderParticleEmitter":
              Dt = new it.e;
              break;
            case "CylinderDirectedParticleEmitter":
              Dt = new it.c;
              break;
            case "HemisphericParticleEmitter":
              Dt = new nt;
              break;
            case "PointParticleEmitter":
              Dt = new Tt;
              break;
            case "MeshParticleEmitter":
              Dt = new lt;
              break;
            case "CustomParticleEmitter":
              Dt = new Zj;
              break;
            default:
              Dt = new Vt.d
          }
          Dt.parse(tt.particleEmitterType, qt)
        } else Dt = new Vt.d, Dt.parse(tt, qt);
        jt.particleEmitterType = Dt, jt.startSpriteCellID = tt.startSpriteCellID, jt.endSpriteCellID = tt.endSpriteCellID, jt.spriteCellLoop = tt.spriteCellLoop ?? !0, jt.spriteCellWidth = tt.spriteCellWidth, jt.spriteCellHeight = tt.spriteCellHeight, jt.spriteCellChangeSpeed = tt.spriteCellChangeSpeed, jt.spriteRandomStartCell = tt.spriteRandomStartCell, jt.disposeOnStop = tt.disposeOnStop ?? !1, jt.manualEmitCount = tt.manualEmitCount ?? -1
      }
      static Parse(tt, jt, bt) {
        let dt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          qt = arguments.length > 4 ? arguments[4] : void 0;
        const Wt = tt.name;
        let Dt, Qt, Ct = null,
          Vt = null;
        if (jt instanceof Gj.e ? Dt = jt : (Qt = jt, Dt = Qt.HI()), tt.customShader && (0, Gt.c)(Dt.createEffectForParticles)) {
          Vt = tt.customShader;
          const jt = Vt.shaderOptions.defines.length > 0 ? Vt.shaderOptions.defines.join("\n") : "";
          Ct = Dt.createEffectForParticles(Vt.shaderPath.fragmentElement, Vt.shaderOptions.uniforms, Vt.shaderOptions.samplers, jt)
        }
        const pt = new Fj(Wt, qt || tt.EJ, jt, Ct, tt.isAnimationSheetEnabled);
        if (pt.customShader = Vt, pt._rootUrl = bt, tt.id && (pt.id = tt.id), tt.subEmitters) {
          pt.subEmitters = [];
          for (const dt of tt.subEmitters) {
            const tt = [];
            for (const qt of dt) tt.push(Uj.Parse(qt, jt, bt));
            pt.subEmitters.push(tt)
          }
        }
        if (tt.attractors)
          for (const Jt of tt.attractors) {
            const tt = new Xj;
            tt.position = Kt.o.FromArray(Jt.position), tt.strength = Jt.strength, pt.addAttractor(tt)
          }
        return Fj._Parse(tt, pt, jt, bt), tt.textureMask && (pt.textureMask = Jt.d.FromArray(tt.textureMask)), tt.worldOffset && (pt.worldOffset = Kt.o.FromArray(tt.worldOffset)), tt.preventAutoStart && (pt.preventAutoStart = tt.preventAutoStart), tt.metadata && (pt.metadata = tt.metadata), dt || pt.preventAutoStart || pt.start(), pt
      }
      serialize() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const jt = {};
        if (Fj._Serialize(jt, this, tt), jt.textureMask = this.textureMask.RKt(), jt.customShader = this.customShader, jt.preventAutoStart = this.preventAutoStart, jt.worldOffset = this.worldOffset.RKt(), this.metadata && (jt.metadata = this.metadata), this.subEmitters) {
          jt.subEmitters = [], this._subEmitters || this._prepareSubEmitterInternalArray();
          for (const bt of this._subEmitters) {
            const dt = [];
            for (const jt of bt) jt.particleSystem.doNotSerialize || dt.push(jt.serialize(tt));
            jt.subEmitters.push(dt)
          }
        }
        if (this._attractors && this._attractors.length) {
          jt.attractors = [];
          for (const tt of this._attractors) jt.attractors.push(tt.serialize())
        }
        return jt
      }
      static _Serialize(tt, jt, bt) {
        if (tt.name = jt.name, tt.id = jt.id, tt.EJ = jt.getCapacity(), tt.disposeOnStop = jt.disposeOnStop, tt.manualEmitCount = jt.manualEmitCount, jt.emitter.position) {
          const bt = jt.emitter;
          tt.emitterId = bt.id
        } else {
          const bt = jt.emitter;
          tt.emitter = bt.RKt()
        }
        if (jt.particleEmitterType && (tt.particleEmitterType = jt.particleEmitterType.serialize()), jt.particleTexture)
          if (bt) tt.texture = jt.particleTexture.serialize();
          else {
            const bt = jt.particleTexture;
            tt.textureName = jt.particleTexture.name, tt.invertY = !!bt._invertY;
            const dt = {};
            for (const tt of Ej) dt[tt] = bt[tt];
            dt.samplingMode = bt.samplingMode, tt.textureSettings = dt
          } tt.isLocal = jt.isLocal, xj.e.AppendSerializedAnimations(jt, tt), tt.beginAnimationOnStart = jt.beginAnimationOnStart, tt.beginAnimationFrom = jt.beginAnimationFrom, tt.beginAnimationTo = jt.beginAnimationTo, tt.beginAnimationLoop = jt.beginAnimationLoop, tt.startDelay = jt.startDelay, tt.renderingGroupId = jt.renderingGroupId, tt.isBillboardBased = jt.isBillboardBased, tt.billboardMode = jt.billboardMode, tt.minAngularSpeed = jt.minAngularSpeed, tt.maxAngularSpeed = jt.maxAngularSpeed, tt.minSize = jt.minSize, tt.maxSize = jt.maxSize, tt.minScaleX = jt.minScaleX, tt.maxScaleX = jt.maxScaleX, tt.minScaleY = jt.minScaleY, tt.maxScaleY = jt.maxScaleY, tt.minEmitPower = jt.minEmitPower, tt.maxEmitPower = jt.maxEmitPower, tt.minLifeTime = jt.minLifeTime, tt.maxLifeTime = jt.maxLifeTime, tt.emitRate = jt.emitRate, tt.gravity = jt.gravity.RKt(), tt.noiseStrength = jt.noiseStrength.RKt(), tt.color1 = jt.color1.RKt(), tt.color2 = jt.color2.RKt(), tt.colorDead = jt.colorDead.RKt(), tt.updateSpeed = jt.updateSpeed, tt.targetStopDuration = jt.targetStopDuration, tt.blendMode = jt.blendMode, tt.preWarmCycles = jt.preWarmCycles, tt.preWarmStepOffset = jt.preWarmStepOffset, tt.minInitialRotation = jt.minInitialRotation, tt.maxInitialRotation = jt.maxInitialRotation, tt.startSpriteCellID = jt.startSpriteCellID, tt.spriteCellLoop = jt.spriteCellLoop, tt.endSpriteCellID = jt.endSpriteCellID, tt.spriteCellChangeSpeed = jt.spriteCellChangeSpeed, tt.spriteCellWidth = jt.spriteCellWidth, tt.spriteCellHeight = jt.spriteCellHeight, tt.spriteRandomStartCell = jt.spriteRandomStartCell, tt.isAnimationSheetEnabled = jt.isAnimationSheetEnabled, tt.useLogarithmicDepth = jt.useLogarithmicDepth;
        const dt = jt.getColorGradients();
        if (dt) {
          tt.colorGradients = [];
          for (const jt of dt) {
            const bt = {
              gradient: jt.gradient,
              color1: jt.color1.RKt()
            };
            jt.color2 ? bt.color2 = jt.color2.RKt() : bt.color2 = jt.color1.RKt(), tt.colorGradients.push(bt)
          }
        }
        const qt = jt.getRampGradients();
        if (qt) {
          tt.rampGradients = [];
          for (const jt of qt) {
            const bt = {
              gradient: jt.gradient,
              color: jt.color.RKt()
            };
            tt.rampGradients.push(bt)
          }
          tt.useRampGradients = jt.useRampGradients
        }
        const Kt = jt.getColorRemapGradients();
        if (Kt) {
          tt.colorRemapGradients = [];
          for (const jt of Kt) {
            const bt = {
              gradient: jt.gradient,
              factor1: jt.factor1
            };
            void 0 !== jt.factor2 ? bt.factor2 = jt.factor2 : bt.factor2 = jt.factor1, tt.colorRemapGradients.push(bt)
          }
        }
        const Wt = jt.getAlphaRemapGradients();
        if (Wt) {
          tt.alphaRemapGradients = [];
          for (const jt of Wt) {
            const bt = {
              gradient: jt.gradient,
              factor1: jt.factor1
            };
            void 0 !== jt.factor2 ? bt.factor2 = jt.factor2 : bt.factor2 = jt.factor1, tt.alphaRemapGradients.push(bt)
          }
        }
        const Dt = jt.getSizeGradients();
        if (Dt) {
          tt.sizeGradients = [];
          for (const jt of Dt) {
            const bt = {
              gradient: jt.gradient,
              factor1: jt.factor1
            };
            void 0 !== jt.factor2 ? bt.factor2 = jt.factor2 : bt.factor2 = jt.factor1, tt.sizeGradients.push(bt)
          }
        }
        const Qt = jt.getAngularSpeedGradients();
        if (Qt) {
          tt.angularSpeedGradients = [];
          for (const jt of Qt) {
            const bt = {
              gradient: jt.gradient,
              factor1: jt.factor1
            };
            void 0 !== jt.factor2 ? bt.factor2 = jt.factor2 : bt.factor2 = jt.factor1, tt.angularSpeedGradients.push(bt)
          }
        }
        const Ct = jt.getVelocityGradients();
        if (Ct) {
          tt.velocityGradients = [];
          for (const jt of Ct) {
            const bt = {
              gradient: jt.gradient,
              factor1: jt.factor1
            };
            void 0 !== jt.factor2 ? bt.factor2 = jt.factor2 : bt.factor2 = jt.factor1, tt.velocityGradients.push(bt)
          }
        }
        const Jt = jt.getDragGradients();
        if (Jt) {
          tt.dragGradients = [];
          for (const jt of Jt) {
            const bt = {
              gradient: jt.gradient,
              factor1: jt.factor1
            };
            void 0 !== jt.factor2 ? bt.factor2 = jt.factor2 : bt.factor2 = jt.factor1, tt.dragGradients.push(bt)
          }
        }
        const Vt = jt.getEmitRateGradients();
        if (Vt) {
          tt.emitRateGradients = [];
          for (const jt of Vt) {
            const bt = {
              gradient: jt.gradient,
              factor1: jt.factor1
            };
            void 0 !== jt.factor2 ? bt.factor2 = jt.factor2 : bt.factor2 = jt.factor1, tt.emitRateGradients.push(bt)
          }
        }
        const pt = jt.getStartSizeGradients();
        if (pt) {
          tt.startSizeGradients = [];
          for (const jt of pt) {
            const bt = {
              gradient: jt.gradient,
              factor1: jt.factor1
            };
            void 0 !== jt.factor2 ? bt.factor2 = jt.factor2 : bt.factor2 = jt.factor1, tt.startSizeGradients.push(bt)
          }
        }
        const It = jt.getLifeTimeGradients();
        if (It) {
          tt.lifeTimeGradients = [];
          for (const jt of It) {
            const bt = {
              gradient: jt.gradient,
              factor1: jt.factor1
            };
            void 0 !== jt.factor2 ? bt.factor2 = jt.factor2 : bt.factor2 = jt.factor1, tt.lifeTimeGradients.push(bt)
          }
        }
        const Tt = jt.getLimitVelocityGradients();
        if (Tt) {
          tt.limitVelocityGradients = [];
          for (const jt of Tt) {
            const bt = {
              gradient: jt.gradient,
              factor1: jt.factor1
            };
            void 0 !== jt.factor2 ? bt.factor2 = jt.factor2 : bt.factor2 = jt.factor1, tt.limitVelocityGradients.push(bt)
          }
          tt.limitVelocityDamping = jt.limitVelocityDamping
        }
        jt.noiseTexture && (tt.noiseTexture = jt.noiseTexture.serialize())
      }
      clone(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const dt = {
          ...this._customWrappers
        };
        let qt = null;
        const Kt = this._engine;
        if ((0, Gt.c)(Kt.createEffectForParticles) && null != this.customShader) {
          qt = this.customShader;
          const tt = qt.shaderOptions.defines.length > 0 ? qt.shaderOptions.defines.join("\n") : "",
            jt = Kt.createEffectForParticles(qt.shaderPath.fragmentElement, qt.shaderOptions.uniforms, qt.shaderOptions.samplers, tt);
          dt[0] ? dt[0].effect = jt : this.setCustomEffect(jt, 0)
        }
        const Wt = this.serialize(bt),
          Dt = !1 === bt && this.particleTexture ? this.particleTexture.clone() : null;
        Dt && (Wt.textureName = void 0);
        const Qt = Fj.Parse(Wt, this._scene || this._engine, this._rootUrl);
        return Qt.name = tt, Qt.customShader = qt, Qt._customWrappers = dt, Dt && (Qt.particleTexture = Dt), void 0 === jt && (jt = this.emitter), this.noiseTexture && (Qt.noiseTexture = this.noiseTexture.clone()), Qt.emitter = jt, this.preventAutoStart || Qt.start(), Qt
      }
    }
    Fj.BILLBOARDMODE_Y = 2, Fj.BILLBOARDMODE_ALL = 7, Fj.BILLBOARDMODE_STRETCHED = 8, Fj.BILLBOARDMODE_STRETCHED_LOCAL = 9;
    let yj = !1;
    yj || (yj = !0, Uj._ParseParticleSystem = Fj.Parse)
  },
  53991: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      SkyMaterial: () => Rt,
      _MaxColorValueForRenderTarget: () => it
    });
    var dt = bt(41802),
      qt = bt(41805),
      Kt = bt(41818),
      Wt = bt(38543),
      Dt = bt(42096),
      Qt = bt(42159),
      Ct = bt(53951),
      Jt = bt(42994),
      Vt = bt(41896),
      pt = bt(38591),
      It = bt(42180),
      Tt = bt(42162),
      nt = bt(42144),
      ot = bt(42136);
    class rt extends Dt.d {
      constructor() {
        super(), this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.VERTEXCOLOR = !1, this.VERTEXALPHA = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.SKIPFINALCOLORCLAMP = !1, this.DITHER = !1, this.LOGARITHMICDEPTH = !1, this.SKY_RAW_HDR_OUTPUT = !1, this.rebuild()
      }
    }

    function it(tt) {
      switch (tt) {
        case Ct.c.TEXTURETYPE_HALF_FLOAT:
          return 65504;
        case Ct.c.TEXTURETYPE_FLOAT:
          return 3e38;
        default:
          return 1
      }
    }
    let Rt = (() => {
      var tt;
      let jt, Dt, Ct, pt, Rt, zt, lt, Bt, Yt, Nt, vt, Ot, St, Mt, Ht, ct = Qt.c,
        st = [],
        mt = [],
        et = [],
        Ut = [],
        Gt = [],
        xt = [],
        ht = [],
        Zt = [],
        Pt = [],
        ut = [],
        gt = [],
        Xt = [],
        Et = [],
        Ft = [],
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
        Qj = [];
      return tt = class extends ct {
        constructor(tt, jt) {
          super(tt, jt, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.luminance = (0, dt.l)(this, st, 1), this.turbidity = ((0, dt.l)(this, mt), (0, dt.l)(this, et, 10)), this.rayleigh = ((0, dt.l)(this, Ut), (0, dt.l)(this, Gt, 2)), this.mieCoefficient = ((0, dt.l)(this, xt), (0, dt.l)(this, ht, .005)), this.mieDirectionalG = ((0, dt.l)(this, Zt), (0, dt.l)(this, Pt, .8)), this.distance = ((0, dt.l)(this, ut), (0, dt.l)(this, gt, 500)), this.inclination = ((0, dt.l)(this, Xt), (0, dt.l)(this, Et, .49)), this.azimuth = ((0, dt.l)(this, Ft), (0, dt.l)(this, yt, .25)), this.sunPosition = ((0, dt.l)(this, Lt), (0, dt.l)(this, kt, new Wt.sI(0, 100, 0))), this.useSunPosition = ((0, dt.l)(this, ft), (0, dt.l)(this, wt, !1)), this.cameraOffset = ((0, dt.l)(this, At), (0, dt.l)(this, tj, Wt.sI.Zero())), this.up = ((0, dt.l)(this, jj), (0, dt.l)(this, bj, Wt.sI.Up())), this.dithering = ((0, dt.l)(this, dj), (0, dt.l)(this, qj, !1)), this.rawHdrOutput = ((0, dt.l)(this, Kj), (0, dt.l)(this, Wj, !1)), this.cloudiness = ((0, dt.l)(this, Dj), (0, dt.l)(this, aj, 0)), this._cameraPosition = ((0, dt.l)(this, Qj), Wt.sI.Zero()), this._skyOrientation = new Wt.Quaternion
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
        isReadyForSubMesh(jt, bt) {
          const dt = bt._drawWrapper;
          if (this.isFrozen && dt.effect && dt._wasPreviouslyReady) return !0;
          bt.materialDefines || (bt.materialDefines = new rt);
          const qt = bt.materialDefines,
            Kt = this.Hx();
          if (this._isReadyForSubMesh(bt)) return !0;
          if ((0, ot.X)(jt, Kt, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, !1, qt, void 0, void 0, void 0, this._isVertexOutputInvariant), (0, ot.L)(jt, qt, !0, !1), qt.IMAGEPROCESSINGPOSTPROCESS !== Kt.imageProcessingConfiguration.applyByPostProcess && qt.markAsMiscDirty(), qt.DITHER !== this.dithering && qt.markAsMiscDirty(), qt.SKY_RAW_HDR_OUTPUT !== this.rawHdrOutput && qt.markAsMiscDirty(), qt.isDirty) {
            qt.markAsProcessed(), Kt.resetCachedMaterial();
            const jt = new Tt.b;
            qt.FOG && jt.addFallback(1, "FOG"), qt.IMAGEPROCESSINGPOSTPROCESS = Kt.imageProcessingConfiguration.applyByPostProcess, qt.DITHER = this.dithering, qt.SKY_RAW_HDR_OUTPUT = this.rawHdrOutput;
            const dt = [Jt.g.PositionKind];
            qt.VERTEXCOLOR && dt.push(Jt.g.ColorKind);
            const Wt = "sky",
              Dt = ["world", "viewProjection", "view", "vFogInfos", "vFogColor", "logarithmicDepthConstant", "pointSize", "luminance", "turbidity", "rayleigh", "mieCoefficient", "mieDirectionalG", "sunPosition", "cameraPosition", "cameraOffset", "up", "cloudiness", "maxColorValue"];
            (0, nt.d)(Dt);
            const Qt = qt.toString();
            bt.setEffect(Kt.HI().createEffect(Wt, {
              attributes: dt,
              uniformsNames: Dt,
              uniformBuffersNames: [],
              samplers: [],
              defines: Qt,
              fallbacks: jt,
              onCompiled: this.onCompiled,
              onError: this.onError,
              shaderLanguage: this._shaderLanguage,
              extraInitializationsAsync: tt._ShaderLoader.getLoadCallback(this._shaderLanguage)
            }, Kt.HI()), qt, this._materialContext)
          }
          return !(!bt.effect || !bt.effect.isReady()) && (qt._renderId = Kt.getRenderId(), dt._wasPreviouslyReady = !0, !0)
        }
        bindForSubMesh(tt, jt, bt) {
          const dt = this.Hx(),
            qt = bt.materialDefines;
          if (!qt) return;
          const Kt = bt.effect;
          if (!Kt) return;
          this._activeEffect = Kt, this.bindOnlyWorldMatrix(tt), this._activeEffect.setMatrix("viewProjection", dt.getTransformMatrix()), this._mustRebind(dt, Kt, bt) && ((0, nt.g)(Kt, this, dt), this.pointsCloud && this._activeEffect.setFloat("pointSize", this.pointSize), this._useLogarithmicDepth && (0, ot.s)(qt, Kt, dt)), dt.fogEnabled && jt.applyFog && dt.fogMode !== Vt.c.FOGMODE_NONE && this._activeEffect.setMatrix("view", dt.getViewMatrix()), (0, ot.k)(dt, jt, this._activeEffect, this.rawHdrOutput);
          const Dt = dt.activeCamera;
          if (Dt) {
            const tt = Dt.getWorldMatrix();
            this._cameraPosition.x = tt.m[12], this._cameraPosition.y = tt.m[13], this._cameraPosition.z = tt.m[14], this._activeEffect.setVector3("cameraPosition", Wt.TmpVectors.sI[0].Tm(this._cameraPosition).GKt(dt.floatingOriginOffset))
          }
          if (this._activeEffect.setVector3("cameraOffset", this.cameraOffset), this._activeEffect.setVector3("up", this.up), (this.rawHdrOutput || this.luminance > 0) && this._activeEffect.setFloat("luminance", this.luminance), this._activeEffect.setFloat("turbidity", this.turbidity), this._activeEffect.setFloat("rayleigh", this.rayleigh), this._activeEffect.setFloat("mieCoefficient", this.mieCoefficient), this._activeEffect.setFloat("mieDirectionalG", this.mieDirectionalG), this._activeEffect.setFloat("cloudiness", this.cloudiness), this.rawHdrOutput) {
            const tt = dt.HI()._currentRenderTarget;
            this._activeEffect.setFloat("maxColorValue", it(tt?.texture?.type))
          }
          if (!this.useSunPosition) {
            const tt = Math.PI * (this.inclination - .5),
              jt = 2 * Math.PI * (this.azimuth - .5);
            this.sunPosition.x = this.distance * Math.cos(jt) * Math.cos(tt), this.sunPosition.y = this.distance * Math.sin(-tt), this.sunPosition.z = this.distance * Math.sin(jt) * Math.cos(tt), Wt.Quaternion.FromUnitVectorsToRef(Wt.sI.UpReadOnly, this.up, this._skyOrientation), this.sunPosition.rotateByQuaternionToRef(this._skyOrientation, this.sunPosition)
          }
          this._activeEffect.setVector3("sunPosition", this.sunPosition), this._afterBind(jt, this._activeEffect, bt)
        }
        getAnimatables() {
          return []
        }
        dispose(tt) {
          super.dispose(tt)
        }
        clone(jt) {
          return Kt.e.Clone((() => new tt(jt, this.Hx())), this)
        }
        serialize() {
          const tt = super.serialize();
          return tt.customType = "BABYLON.SkyMaterial", tt
        }
        getClassName() {
          return "SkyMaterial"
        }
        static Parse(jt, bt, dt) {
          return Kt.e.Parse((() => new tt(jt.name, bt)), jt, bt, dt)
        }
      }, (() => {
        const bt = "function" === typeof Symbol && Symbol.metadata ? Object.create(ct[Symbol.metadata] ?? null) : void 0;
        jt = [(0, qt.J)()], Dt = [(0, qt.J)()], Ct = [(0, qt.J)()], pt = [(0, qt.J)()], Rt = [(0, qt.J)()], zt = [(0, qt.J)()], lt = [(0, qt.J)()], Bt = [(0, qt.J)()], Yt = [(0, qt.I)()], Nt = [(0, qt.J)()], vt = [(0, qt.I)()], Ot = [(0, qt.I)()], St = [(0, qt.J)()], Mt = [(0, qt.J)()], Ht = [(0, qt.J)()], (0, dt.i)(null, null, jt, {
          kind: "field",
          name: "luminance",
          static: !1,
          private: !1,
          access: {
            has: tt => "luminance" in tt,
            get: tt => tt.luminance,
            set: (tt, jt) => {
              tt.luminance = jt
            }
          },
          metadata: bt
        }, st, mt), (0, dt.i)(null, null, Dt, {
          kind: "field",
          name: "turbidity",
          static: !1,
          private: !1,
          access: {
            has: tt => "turbidity" in tt,
            get: tt => tt.turbidity,
            set: (tt, jt) => {
              tt.turbidity = jt
            }
          },
          metadata: bt
        }, et, Ut), (0, dt.i)(null, null, Ct, {
          kind: "field",
          name: "rayleigh",
          static: !1,
          private: !1,
          access: {
            has: tt => "rayleigh" in tt,
            get: tt => tt.rayleigh,
            set: (tt, jt) => {
              tt.rayleigh = jt
            }
          },
          metadata: bt
        }, Gt, xt), (0, dt.i)(null, null, pt, {
          kind: "field",
          name: "mieCoefficient",
          static: !1,
          private: !1,
          access: {
            has: tt => "mieCoefficient" in tt,
            get: tt => tt.mieCoefficient,
            set: (tt, jt) => {
              tt.mieCoefficient = jt
            }
          },
          metadata: bt
        }, ht, Zt), (0, dt.i)(null, null, Rt, {
          kind: "field",
          name: "mieDirectionalG",
          static: !1,
          private: !1,
          access: {
            has: tt => "mieDirectionalG" in tt,
            get: tt => tt.mieDirectionalG,
            set: (tt, jt) => {
              tt.mieDirectionalG = jt
            }
          },
          metadata: bt
        }, Pt, ut), (0, dt.i)(null, null, zt, {
          kind: "field",
          name: "distance",
          static: !1,
          private: !1,
          access: {
            has: tt => "distance" in tt,
            get: tt => tt.distance,
            set: (tt, jt) => {
              tt.distance = jt
            }
          },
          metadata: bt
        }, gt, Xt), (0, dt.i)(null, null, lt, {
          kind: "field",
          name: "inclination",
          static: !1,
          private: !1,
          access: {
            has: tt => "inclination" in tt,
            get: tt => tt.inclination,
            set: (tt, jt) => {
              tt.inclination = jt
            }
          },
          metadata: bt
        }, Et, Ft), (0, dt.i)(null, null, Bt, {
          kind: "field",
          name: "azimuth",
          static: !1,
          private: !1,
          access: {
            has: tt => "azimuth" in tt,
            get: tt => tt.azimuth,
            set: (tt, jt) => {
              tt.azimuth = jt
            }
          },
          metadata: bt
        }, yt, Lt), (0, dt.i)(null, null, Yt, {
          kind: "field",
          name: "sunPosition",
          static: !1,
          private: !1,
          access: {
            has: tt => "sunPosition" in tt,
            get: tt => tt.sunPosition,
            set: (tt, jt) => {
              tt.sunPosition = jt
            }
          },
          metadata: bt
        }, kt, ft), (0, dt.i)(null, null, Nt, {
          kind: "field",
          name: "useSunPosition",
          static: !1,
          private: !1,
          access: {
            has: tt => "useSunPosition" in tt,
            get: tt => tt.useSunPosition,
            set: (tt, jt) => {
              tt.useSunPosition = jt
            }
          },
          metadata: bt
        }, wt, At), (0, dt.i)(null, null, vt, {
          kind: "field",
          name: "cameraOffset",
          static: !1,
          private: !1,
          access: {
            has: tt => "cameraOffset" in tt,
            get: tt => tt.cameraOffset,
            set: (tt, jt) => {
              tt.cameraOffset = jt
            }
          },
          metadata: bt
        }, tj, jj), (0, dt.i)(null, null, Ot, {
          kind: "field",
          name: "up",
          static: !1,
          private: !1,
          access: {
            has: tt => "up" in tt,
            get: tt => tt.up,
            set: (tt, jt) => {
              tt.up = jt
            }
          },
          metadata: bt
        }, bj, dj), (0, dt.i)(null, null, St, {
          kind: "field",
          name: "dithering",
          static: !1,
          private: !1,
          access: {
            has: tt => "dithering" in tt,
            get: tt => tt.dithering,
            set: (tt, jt) => {
              tt.dithering = jt
            }
          },
          metadata: bt
        }, qj, Kj), (0, dt.i)(null, null, Mt, {
          kind: "field",
          name: "rawHdrOutput",
          static: !1,
          private: !1,
          access: {
            has: tt => "rawHdrOutput" in tt,
            get: tt => tt.rawHdrOutput,
            set: (tt, jt) => {
              tt.rawHdrOutput = jt
            }
          },
          metadata: bt
        }, Wj, Dj), (0, dt.i)(null, null, Ht, {
          kind: "field",
          name: "cloudiness",
          static: !1,
          private: !1,
          access: {
            has: tt => "cloudiness" in tt,
            get: tt => tt.cloudiness,
            set: (tt, jt) => {
              tt.cloudiness = jt
            }
          },
          metadata: bt
        }, aj, Qj), bt && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: bt
        })
      })(), tt._ShaderLoader = new It.e((() => [bt.e(649).then((() => bt(64707))), bt.e(642).then((() => bt(64710)))]), (() => [bt.e(666).then((() => bt(64718))), bt.e(660).then((() => bt(64727)))])), tt
    })();
    (0, pt.g)("BABYLON.SkyMaterial", Rt)
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);