export const id = 315;
export const ids = [315];
export const modules = {
  57779: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => At
    });
    var Lt = ht(44943),
      Rt = ht(57788);
    class At {
      constructor(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.maxDepth = ht, this.fkt = [], this._maxBlockCapacity = pt || 64, this._selectionContent = new Lt.e(1024), this._creationFunc = tt
      }
      update(tt, pt, ht) {
        Rt.c._CreateBlocks(tt, pt, ht, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
      }
      LUt(tt) {
        for (let pt = 0; pt < this.blocks.length; pt++) {
          this.blocks[pt].addEntry(tt)
        }
      }
      xJ(tt) {
        for (let pt = 0; pt < this.blocks.length; pt++) {
          this.blocks[pt].removeEntry(tt)
        }
      }
      select(tt, pt) {
        this._selectionContent.reset();
        for (let ht = 0; ht < this.blocks.length; ht++) {
          this.blocks[ht].select(tt, this._selectionContent, pt)
        }
        return pt ? this._selectionContent.concat(this.fkt) : this._selectionContent.concatWithNoDuplicate(this.fkt), this._selectionContent
      }
      intersects(tt, pt, ht) {
        this._selectionContent.reset();
        for (let Lt = 0; Lt < this.blocks.length; Lt++) {
          this.blocks[Lt].intersects(tt, pt, this._selectionContent, ht)
        }
        return ht ? this._selectionContent.concat(this.fkt) : this._selectionContent.concatWithNoDuplicate(this.fkt), this._selectionContent
      }
      intersectsRay(tt) {
        this._selectionContent.reset();
        for (let pt = 0; pt < this.blocks.length; pt++) {
          this.blocks[pt].intersectsRay(tt, this._selectionContent)
        }
        return this._selectionContent.concatWithNoDuplicate(this.fkt), this._selectionContent
      }
    }
    At.CreationFuncForMeshes = (tt, pt) => {
      const ht = tt.I6();
      !tt.isBlocked && ht.boundingBox.intersectsMinMax(pt.Ukt, pt.bkt) && pt.entries.push(tt)
    }, At.CreationFuncForSubMeshes = (tt, pt) => {
      tt.I6().boundingBox.intersectsMinMax(pt.Ukt, pt.bkt) && pt.entries.push(tt)
    }
  },
  57788: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => At
    });
    var Lt = ht(41225),
      Rt = ht(45146);
    class At {
      constructor(tt, pt, ht, Lt, Rt, At) {
        this.entries = [], this.Kkt = new Array, this._capacity = ht, this._depth = Lt, this._maxDepth = Rt, this._creationFunc = At, this._minPoint = tt, this._maxPoint = pt, this.Kkt.push(tt.clone()), this.Kkt.push(pt.clone()), this.Kkt.push(tt.clone()), this.Kkt[2].x = pt.x, this.Kkt.push(tt.clone()), this.Kkt[3].y = pt.y, this.Kkt.push(tt.clone()), this.Kkt[4].z = pt.z, this.Kkt.push(pt.clone()), this.Kkt[5].z = tt.z, this.Kkt.push(pt.clone()), this.Kkt[6].x = tt.x, this.Kkt.push(pt.clone()), this.Kkt[7].y = tt.y
      }
      get capacity() {
        return this._capacity
      }
      get Ukt() {
        return this._minPoint
      }
      get bkt() {
        return this._maxPoint
      }
      addEntry(tt) {
        if (this.blocks)
          for (let pt = 0; pt < this.blocks.length; pt++) {
            this.blocks[pt].addEntry(tt)
          } else this._creationFunc(tt, this), this.entries.length > this.capacity && this._depth < this._maxDepth && this.createInnerBlocks()
      }
      removeEntry(tt) {
        if (this.blocks) {
          for (let pt = 0; pt < this.blocks.length; pt++) {
            this.blocks[pt].removeEntry(tt)
          }
          return
        }
        const pt = this.entries.indexOf(tt);
        pt > -1 && this.entries.splice(pt, 1)
      }
      addEntries(tt) {
        for (let pt = 0; pt < tt.length; pt++) {
          const ht = tt[pt];
          this.addEntry(ht)
        }
      }
      select(tt, pt, ht) {
        if (Rt.e.IsInFrustum(this.Kkt, tt)) {
          if (this.blocks) {
            for (let Lt = 0; Lt < this.blocks.length; Lt++) {
              this.blocks[Lt].select(tt, pt, ht)
            }
            return
          }
          ht ? pt.concat(this.entries) : pt.concatWithNoDuplicate(this.entries)
        }
      }
      intersects(tt, pt, ht, Lt) {
        if (Rt.e.IntersectsSphere(this._minPoint, this._maxPoint, tt, pt)) {
          if (this.blocks) {
            for (let Rt = 0; Rt < this.blocks.length; Rt++) {
              this.blocks[Rt].intersects(tt, pt, ht, Lt)
            }
            return
          }
          Lt ? ht.concat(this.entries) : ht.concatWithNoDuplicate(this.entries)
        }
      }
      intersectsRay(tt, pt) {
        if (tt.intersectsBoxMinMax(this._minPoint, this._maxPoint)) {
          if (this.blocks) {
            for (let ht = 0; ht < this.blocks.length; ht++) {
              this.blocks[ht].intersectsRay(tt, pt)
            }
            return
          }
          pt.concatWithNoDuplicate(this.entries)
        }
      }
      createInnerBlocks() {
        At._CreateBlocks(this._minPoint, this._maxPoint, this.entries, this._capacity, this._depth, this._maxDepth, this, this._creationFunc), this.entries.splice(0)
      }
      static _CreateBlocks(tt, pt, ht, Rt, bt, Ut, Gt, et) {
        Gt.blocks = new Array;
        const kt = new Lt.s((pt.x - tt.x) / 2, (pt.y - tt.y) / 2, (pt.z - tt.z) / 2);
        for (let Lt = 0; Lt < 2; Lt++)
          for (let pt = 0; pt < 2; pt++)
            for (let mt = 0; mt < 2; mt++) {
              const Tt = tt.add(kt.multiplyByFloats(Lt, pt, mt)),
                Ot = tt.add(kt.multiplyByFloats(Lt + 1, pt + 1, mt + 1)),
                rt = new At(Tt, Ot, Rt, bt + 1, Ut, et);
              rt.addEntries(ht), Gt.blocks.push(rt)
            }
      }
    }
  },
  57794: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => kt
    });
    var Lt = ht(44923),
      Rt = ht(41225),
      At = ht(45280),
      bt = ht(57729),
      Ut = ht(45004),
      Gt = ht(41251),
      et = ht(57779);
    class kt {
      constructor(tt) {
        this.name = Ut.e.NAME_OCTREE, this.checksIsEnabled = !0, this._tempRay = new bt.B(Rt.s.Zero(), new Rt.s(1, 1, 1)), (tt = tt || Gt.d.LastCreatedScene) && (this.bK = tt, this.bK.getActiveMeshCandidates = () => this.getActiveMeshCandidates(), this.bK.getActiveSubMeshCandidates = tt => this.getActiveSubMeshCandidates(tt), this.bK.getCollidingSubMeshCandidates = (tt, pt) => this.getCollidingSubMeshCandidates(tt, pt), this.bK.getIntersectingSubMeshCandidates = (tt, pt) => this.getIntersectingSubMeshCandidates(tt, pt))
      }
      register() {
        this.bK.onMeshRemovedObservable.add((tt => {
          const pt = this.bK.selectionOctree;
          if (void 0 !== pt && null !== pt) {
            const ht = pt.fkt.indexOf(tt); - 1 !== ht && pt.fkt.splice(ht, 1)
          }
        })), this.bK.onMeshImportedObservable.add((tt => {
          const pt = this.bK.selectionOctree;
          void 0 !== pt && null !== pt && pt.LUt(tt)
        }))
      }
      getActiveMeshCandidates() {
        return this.bK.Ykt?.select(this.bK.frustumPlanes) || this.bK._getDefaultMeshCandidates()
      }
      getActiveSubMeshCandidates(tt) {
        if (tt._submeshesOctree && tt.useOctreeForRenderingSelection) {
          return tt._submeshesOctree.select(this.bK.frustumPlanes)
        }
        return this.bK._getDefaultSubMeshCandidates(tt)
      }
      getIntersectingSubMeshCandidates(tt, pt) {
        if (tt._submeshesOctree && tt.useOctreeForPicking) {
          bt.B.TransformToRef(pt, tt.getWorldMatrix(), this._tempRay);
          return tt._submeshesOctree.intersectsRay(this._tempRay)
        }
        return this.bK._getDefaultSubMeshCandidates(tt)
      }
      getCollidingSubMeshCandidates(tt, pt) {
        if (tt._submeshesOctree && tt.useOctreeForCollisions) {
          const ht = pt._velocityWorldLength + Math.max(pt._radius.x, pt._radius.y, pt._radius.z);
          return tt._submeshesOctree.intersects(pt._basePointWorld, ht)
        }
        return this.bK._getDefaultSubMeshCandidates(tt)
      }
      rebuild() {}
      dispose() {}
    }
    let mt = !1;
    mt || (mt = !0, Lt.g.prototype.createOrUpdateSelectionOctree = function() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2,
        ht = this._getComponent(Ut.e.NAME_OCTREE);
      ht || (ht = new kt(this), this.sbt(ht)), this.Ykt || (this.Ykt = new et.e(et.e.CreationFuncForMeshes, tt, pt));
      const Lt = this.getWorldExtends();
      return this.Ykt.update(Lt.min, Lt.max, this.meshes), this.Ykt
    }, Object.defineProperty(Lt.g.prototype, "selectionOctree", {
      get: function() {
        return this.Ykt
      },
      enumerable: !0,
      configurable: !0
    }), At.e.prototype.createOrUpdateSubmeshesOctree = function() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
      const ht = this.bJ();
      let Lt = ht._getComponent(Ut.e.NAME_OCTREE);
      Lt || (Lt = new kt(ht), ht.sbt(Lt)), this._submeshesOctree || (this._submeshesOctree = new et.e(et.e.CreationFuncForSubMeshes, tt, pt)), this.computeWorldMatrix(!0);
      const Rt = this.I6().boundingBox;
      return this._submeshesOctree.update(Rt.minimumWorld, Rt.maximumWorld, this.FX), this._submeshesOctree
    })
  },
  57729: (tt, pt, ht) => {
    ht.d(pt, {
      B: () => mt,
      c: () => Xt,
      g: () => ft,
      h: () => rt,
      k: () => Ot,
      o: () => jt,
      r: () => Ct,
      s: () => Bt,
      u: () => Mt,
      y: () => Dt
    });
    var Lt = ht(41232),
      Rt = ht(41225),
      At = ht(41239),
      bt = ht(45136),
      Ut = ht(44971),
      Gt = ht(41251),
      et = ht(45026);
    const kt = {
      internalPickerForMesh: void 0
    };
    class mt {
      constructor(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Number.MAX_VALUE,
          Rt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Lt.d;
        this.origin = tt, this.direction = pt, this.length = ht, this.epsilon = Rt
      }
      clone() {
        return new mt(this.origin.clone(), this.direction.clone(), this.length)
      }
      intersectsBoxMinMax(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const Lt = mt._TmpVector3[0].MLt(tt.x - ht, tt.y - ht, tt.z - ht),
          Rt = mt._TmpVector3[1].MLt(pt.x + ht, pt.y + ht, pt.z + ht);
        let At, bt, Ut, Gt, et = 0,
          kt = Number.MAX_VALUE;
        if (Math.abs(this.direction.x) < 1e-7) {
          if (this.origin.x < Lt.x || this.origin.x > Rt.x) return !1
        } else if (At = 1 / this.direction.x, bt = (Lt.x - this.origin.x) * At, Ut = (Rt.x - this.origin.x) * At, Ut === -1 / 0 && (Ut = 1 / 0), bt > Ut && (Gt = bt, bt = Ut, Ut = Gt), et = Math.max(bt, et), kt = Math.min(Ut, kt), et > kt) return !1;
        if (Math.abs(this.direction.y) < 1e-7) {
          if (this.origin.y < Lt.y || this.origin.y > Rt.y) return !1
        } else if (At = 1 / this.direction.y, bt = (Lt.y - this.origin.y) * At, Ut = (Rt.y - this.origin.y) * At, Ut === -1 / 0 && (Ut = 1 / 0), bt > Ut && (Gt = bt, bt = Ut, Ut = Gt), et = Math.max(bt, et), kt = Math.min(Ut, kt), et > kt) return !1;
        if (Math.abs(this.direction.z) < 1e-7) {
          if (this.origin.z < Lt.z || this.origin.z > Rt.z) return !1
        } else if (At = 1 / this.direction.z, bt = (Lt.z - this.origin.z) * At, Ut = (Rt.z - this.origin.z) * At, Ut === -1 / 0 && (Ut = 1 / 0), bt > Ut && (Gt = bt, bt = Ut, Ut = Gt), et = Math.max(bt, et), kt = Math.min(Ut, kt), et > kt) return !1;
        return !0
      }
      intersectsBox(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.intersectsBoxMinMax(tt.minimum, tt.maximum, pt)
      }
      intersectsSphere(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const ht = tt.center.x - this.origin.x,
          Lt = tt.center.y - this.origin.y,
          Rt = tt.center.z - this.origin.z,
          At = ht * ht + Lt * Lt + Rt * Rt,
          bt = tt.radius + pt,
          Ut = bt * bt;
        if (At <= Ut) return !0;
        const Gt = ht * this.direction.x + Lt * this.direction.y + Rt * this.direction.z;
        if (Gt < 0) return !1;
        return At - Gt * Gt <= Ut
      }
      intersectsTriangle(tt, pt, ht) {
        const Lt = mt._TmpVector3[0],
          At = mt._TmpVector3[1],
          Ut = mt._TmpVector3[2],
          Gt = mt._TmpVector3[3],
          et = mt._TmpVector3[4];
        pt.subtractToRef(tt, Lt), ht.subtractToRef(tt, At), Rt.s.CrossToRef(this.direction, At, Ut);
        const kt = Rt.s.Dot(Lt, Ut);
        if (0 === kt) return null;
        const Tt = 1 / kt;
        this.origin.subtractToRef(tt, Gt);
        const Ot = Rt.s.Dot(Gt, Ut) * Tt;
        if (Ot < -this.epsilon || Ot > 1 + this.epsilon) return null;
        Rt.s.CrossToRef(Gt, Lt, et);
        const rt = Rt.s.Dot(this.direction, et) * Tt;
        if (rt < -this.epsilon || Ot + rt > 1 + this.epsilon) return null;
        const ft = Rt.s.Dot(At, et) * Tt;
        return ft > this.length || ft < 0 ? null : new bt.d(1 - Ot - rt, Ot, ft)
      }
      intersectsPlane(tt) {
        let pt;
        const ht = Rt.s.Dot(tt.normal, this.direction);
        if (Math.abs(ht) < 9.99999997475243e-7) return null;
        {
          const Lt = Rt.s.Dot(tt.normal, this.origin);
          return pt = (-tt.d - Lt) / ht, pt < 0 ? pt < -9.99999997475243e-7 ? null : 0 : pt
        }
      }
      intersectsAxis(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        switch (tt) {
          case "y": {
            const tt = (this.origin.y - pt) / this.direction.y;
            return tt > 0 ? null : new Rt.s(this.origin.x + this.direction.x * -tt, pt, this.origin.z + this.direction.z * -tt)
          }
          case "x": {
            const tt = (this.origin.x - pt) / this.direction.x;
            return tt > 0 ? null : new Rt.s(pt, this.origin.y + this.direction.y * -tt, this.origin.z + this.direction.z * -tt)
          }
          case "z": {
            const tt = (this.origin.z - pt) / this.direction.z;
            return tt > 0 ? null : new Rt.s(this.origin.x + this.direction.x * -tt, this.origin.y + this.direction.y * -tt, pt)
          }
          default:
            return null
        }
      }
      Nkt(tt, pt, ht) {
        let Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          At = arguments.length > 4 ? arguments[4] : void 0,
          bt = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const Ut = Rt.n.Matrix[0];
        return tt.getWorldMatrix().invertToRef(Ut), this._tmpRay ? mt.TransformToRef(this, Ut, this._tmpRay) : this._tmpRay = mt.Transform(this, Ut), tt.intersects(this._tmpRay, pt, ht, Lt, At, bt)
      }
      intersectsMeshes(tt, pt, ht) {
        ht ? ht.length = 0 : ht = [];
        for (let Lt = 0; Lt < tt.length; Lt++) {
          const Rt = this.Nkt(tt[Lt], pt);
          Rt.hit && ht.push(Rt)
        }
        return ht.sort(this._comparePickingInfo), ht
      }
      _comparePickingInfo(tt, pt) {
        return tt.LO < pt.LO ? -1 : tt.LO > pt.LO ? 1 : 0
      }
      intersectionSegment(tt, pt, ht) {
        const Lt = this.origin,
          At = Rt.n.ar[0],
          bt = Rt.n.ar[1],
          Ut = Rt.n.ar[2],
          Gt = Rt.n.ar[3];
        pt.subtractToRef(tt, At), this.direction.scaleToRef(mt._Rayl, Ut), Lt.addToRef(Ut, bt), tt.subtractToRef(Lt, Gt);
        const et = Rt.s.Dot(At, At),
          kt = Rt.s.Dot(At, Ut),
          Tt = Rt.s.Dot(Ut, Ut),
          Ot = Rt.s.Dot(At, Gt),
          rt = Rt.s.Dot(Ut, Gt),
          ft = et * Tt - kt * kt;
        let Kt, it, qt = ft,
          ot = ft;
        ft < mt._Smallnum ? (Kt = 0, qt = 1, it = rt, ot = Tt) : (Kt = kt * rt - Tt * Ot, it = et * rt - kt * Ot, Kt < 0 ? (Kt = 0, it = rt, ot = Tt) : Kt > qt && (Kt = qt, it = rt + kt, ot = Tt)), it < 0 ? (it = 0, -Ot < 0 ? Kt = 0 : -Ot > et ? Kt = qt : (Kt = -Ot, qt = et)) : it > ot && (it = ot, -Ot + kt < 0 ? Kt = 0 : -Ot + kt > et ? Kt = qt : (Kt = -Ot + kt, qt = et));
        const It = Math.abs(Kt) < mt._Smallnum ? 0 : Kt / qt,
          Qt = Math.abs(it) < mt._Smallnum ? 0 : it / ot,
          Yt = Rt.n.ar[4];
        Ut.scaleToRef(Qt, Yt);
        const Bt = Rt.n.ar[5];
        At.scaleToRef(It, Bt), Bt.addInPlace(Gt);
        const Dt = Rt.n.ar[6];
        Bt.subtractToRef(Yt, Dt);
        return Qt > 0 && Qt <= this.length && Dt.lengthSquared() < ht * ht ? Bt.length() : -1
      }
      update(tt, pt, ht, Lt, At, bt, Ut) {
        if (arguments.length > 7 && void 0 !== arguments[7] && arguments[7]) {
          mt._RayDistant || (mt._RayDistant = mt.Zero()), mt._RayDistant.unprojectRayToRef(tt, pt, ht, Lt, Rt.c.IdentityReadOnly, bt, Ut);
          const Gt = Rt.n.Matrix[0];
          At.invertToRef(Gt), mt.TransformToRef(mt._RayDistant, Gt, this)
        } else this.unprojectRayToRef(tt, pt, ht, Lt, At, bt, Ut);
        return this
      }
      static Zero() {
        return new mt(Rt.s.Zero(), Rt.s.Zero())
      }
      static CreateNew(tt, pt, ht, Lt, Rt, At, bt) {
        return mt.Zero().update(tt, pt, ht, Lt, Rt, At, bt)
      }
      static CreateNewFromTo(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Rt.c.IdentityReadOnly;
        const Lt = new mt(new Rt.s(0, 0, 0), new Rt.s(0, 0, 0));
        return mt.CreateFromToToRef(tt, pt, Lt, ht)
      }
      static CreateFromToToRef(tt, pt, ht) {
        let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Rt.c.IdentityReadOnly;
        ht.origin.Jw(tt);
        const At = pt.subtractToRef(tt, ht.direction),
          bt = Math.sqrt(At.x * At.x + At.y * At.y + At.z * At.z);
        return ht.length = bt, ht.direction.normalize(), mt.TransformToRef(ht, Lt, ht)
      }
      static Transform(tt, pt) {
        const ht = new mt(new Rt.s(0, 0, 0), new Rt.s(0, 0, 0));
        return mt.TransformToRef(tt, pt, ht), ht
      }
      static TransformToRef(tt, pt, ht) {
        Rt.s.TransformCoordinatesToRef(tt.origin, pt, ht.origin), Rt.s.TransformNormalToRef(tt.direction, pt, ht.direction), ht.length = tt.length, ht.epsilon = tt.epsilon;
        const Lt = ht.direction,
          At = Lt.length();
        if (0 !== At && 1 !== At) {
          const tt = 1 / At;
          Lt.x *= tt, Lt.y *= tt, Lt.z *= tt, ht.length *= At
        }
        return ht
      }
      unprojectRayToRef(tt, pt, ht, Lt, At, bt, Ut) {
        const et = Rt.n.Matrix[0];
        At.multiplyToRef(bt, et), et.multiplyToRef(Ut, et), et.invert();
        const kt = Gt.d.LastCreatedEngine,
          mt = Rt.n.ar[0];
        mt.x = tt / ht * 2 - 1, mt.y = -(pt / Lt * 2 - 1), mt.z = kt?.RUt ? 1 : kt?.isNDCHalfZRange ? 0 : -1;
        const Tt = Rt.n.ar[1].MLt(mt.x, mt.y, 1 - 1e-8),
          Ot = Rt.n.ar[2],
          rt = Rt.n.ar[3];
        Rt.s.TransformCoordinatesToRef(mt, et, Ot), Rt.s.TransformCoordinatesToRef(Tt, et, rt), this.origin.Jw(Ot), rt.subtractToRef(Ot, this.direction), this.direction.normalize()
      }
    }

    function Tt(tt, pt, ht, Lt, Rt) {
      let At = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const bt = mt.Zero();
      return Ot(tt, pt, ht, Lt, bt, Rt, At), bt
    }

    function Ot(tt, pt, ht, Lt, At, bt) {
      let Ut = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        Gt = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      const et = tt.Vr();
      if (!bt && !(bt = tt.activeCamera) && !(bt = tt.cameraToUseForPointers)) return tt;
      const kt = bt.viewport,
        mt = et.getRenderHeight(),
        {
          x: Tt,
          y: Ot,
          width: rt,
          height: ft
        } = kt.toGlobal(et.getRenderWidth(), mt),
        Kt = 1 / et.getHardwareScalingLevel();
      return pt = pt * Kt - Tt, ht = ht * Kt - (mt - Ot - ft), At.update(pt, ht, rt, ft, Lt || Rt.c.IdentityReadOnly, Ut ? Rt.c.IdentityReadOnly : bt.getViewMatrix(), bt.getProjectionMatrix(), Gt), tt
    }

    function rt(tt, pt, ht, Lt) {
      const Rt = mt.Zero();
      return ft(tt, pt, ht, Rt, Lt), Rt
    }

    function ft(tt, pt, ht, Lt, At) {
      if (!Ut.c) return tt;
      const bt = tt.Vr();
      if (!At && !(At = tt.activeCamera) && !(At = tt.cameraToUseForPointers)) throw new Error("Active camera not set");
      const Gt = At.viewport,
        et = bt.getRenderHeight(),
        {
          x: kt,
          y: mt,
          width: Tt,
          height: Ot
        } = Gt.toGlobal(bt.getRenderWidth(), et),
        rt = Rt.c.Identity(),
        ft = 1 / bt.getHardwareScalingLevel();
      return pt = pt * ft - kt, ht = ht * ft - (et - mt - Ot), Lt.update(pt, ht, Tt, Ot, rt, rt, At.getProjectionMatrix()), tt
    }

    function Kt(tt, pt, ht, Lt, Rt, At, bt, Ut) {
      return it(tt, ht, Lt, pt(Lt, ht.enableDistantPicking), Rt, At, bt, Ut)
    }

    function it(tt, pt, ht, Lt, Rt, At, bt, Ut) {
      const Gt = pt.intersects(Lt, Rt, bt, At, ht, Ut);
      return Gt && Gt.hit ? !Rt && null != tt && Gt.LO >= tt.LO ? null : Gt : null
    }

    function qt(tt, pt) {
      return "InstancedLinesMesh" === tt || "LinesMesh" === tt ? pt.intersectionThreshold : 0
    }

    function ot(tt) {
      const pt = tt.getClassName();
      if ("GreasedLineMesh" === pt) return {
        rawBoundingInfo: null,
        intersectionThreshold: 0
      };
      const ht = tt.rawBoundingInfo;
      return {
        rawBoundingInfo: ht,
        intersectionThreshold: ht ? qt(pt, tt) : 0
      }
    }

    function It(tt, pt, ht, Lt, Rt) {
      const At = tt(ht, pt.enableDistantPicking);
      return At.intersectsSphere(Lt.Dkt, Rt) && At.intersectsBox(Lt.boundingBox, Rt) ? At : null
    }

    function Qt(tt, pt, ht, Lt, At, bt) {
      let Gt = null;
      const et = !!(tt.activeCameras && tt.activeCameras.length > 1 && tt.cameraToUseForPointers !== tt.activeCamera),
        mt = tt.cameraToUseForPointers || tt.activeCamera,
        Tt = kt.internalPickerForMesh || Kt,
        Ot = Tt === Kt;
      for (let Ut = 0; Ut < tt.meshes.length; Ut++) {
        const kt = tt.meshes[Ut];
        if (ht) {
          if (!ht(kt, -1)) continue
        } else if (!kt.isEnabled() || !kt.isVisible || !kt.GK) continue;
        const rt = et && kt.isWorldMatrixCameraDependent(),
          ft = kt.computeWorldMatrix(rt, mt);
        if (kt.hasThinInstances && kt.hAt) {
          const tt = Tt(Gt, pt, kt, ft, !0, !0, bt);
          if (tt) {
            if (At) return tt;
            const {
              rawBoundingInfo: Ut,
              intersectionThreshold: et
            } = ot(kt), mt = kt._thinInstanceDataStorage.matrixData;
            if (mt) {
              const tt = Rt.n.Matrix[0],
                rt = Rt.n.Matrix[1],
                Kt = Math.min(kt.LLt, mt.length >> 4);
              for (let qt = 0; qt < Kt; qt++) {
                if (ht && !ht(kt, qt)) continue;
                Rt.c.FromArrayToRef(mt, qt << 4, tt), tt.multiplyToRef(ft, rt);
                const Kt = Ot && Ut ? It(pt, kt, rt, Ut, et) : null;
                if (Ot && Ut && !Kt) continue;
                const ot = Ot && Kt ? it(Gt, kt, rt, Kt, Lt, At, bt, !0) : Tt(Gt, pt, kt, rt, Lt, At, bt, !0);
                if (ot && (Gt = ot, Gt.thinInstanceIndex = qt, Lt)) return Gt
              }
            }
          }
        } else {
          const tt = Tt(Gt, pt, kt, ft, Lt, At, bt);
          if (tt && (Gt = tt, Lt)) return Gt
        }
      }
      return Gt || new Ut.c
    }

    function Yt(tt, pt, ht, Lt) {
      if (!Ut.c) return null;
      const At = [],
        bt = !!(tt.activeCameras && tt.activeCameras.length > 1 && tt.cameraToUseForPointers !== tt.activeCamera),
        Gt = tt.cameraToUseForPointers || tt.activeCamera,
        et = kt.internalPickerForMesh || Kt,
        mt = et === Kt;
      for (let Ut = 0; Ut < tt.meshes.length; Ut++) {
        const kt = tt.meshes[Ut];
        if (ht) {
          if (!ht(kt, -1)) continue
        } else if (!kt.isEnabled() || !kt.isVisible || !kt.GK) continue;
        const Tt = bt && kt.isWorldMatrixCameraDependent(),
          Ot = kt.computeWorldMatrix(Tt, Gt);
        if (kt.hasThinInstances && kt.hAt) {
          if (et(null, pt, kt, Ot, !0, !0, Lt)) {
            const {
              rawBoundingInfo: tt,
              intersectionThreshold: bt
            } = ot(kt), Ut = kt._thinInstanceDataStorage.matrixData;
            if (Ut) {
              const Gt = Rt.n.Matrix[0],
                Tt = Rt.n.Matrix[1],
                rt = Math.min(kt.LLt, Ut.length >> 4);
              for (let ft = 0; ft < rt; ft++) {
                if (ht && !ht(kt, ft)) continue;
                Rt.c.FromArrayToRef(Ut, ft << 4, Gt), Gt.multiplyToRef(Ot, Tt);
                const rt = mt && tt ? It(pt, kt, Tt, tt, bt) : null;
                if (mt && tt && !rt) continue;
                const Kt = mt && rt ? it(null, kt, Tt, rt, !1, !1, Lt, !0) : et(null, pt, kt, Tt, !1, !1, Lt, !0);
                Kt && (Kt.thinInstanceIndex = ft, At.push(Kt))
              }
            }
          }
        } else {
          const tt = et(null, pt, kt, Ot, !1, !1, Lt);
          tt && At.push(tt)
        }
      }
      return At
    }

    function Bt(tt, pt, ht, Lt, At, bt) {
      if (!Ut.c) return null;
      const Gt = Qt(tt, (Lt => (tt._tempPickingRay || (tt._tempPickingRay = mt.Zero()), Ot(tt, pt, ht, Lt, tt._tempPickingRay, bt || null), tt._tempPickingRay)), Lt, At, !0);
      return Gt && (Gt.ray = Tt(tt, pt, ht, Rt.c.Identity(), bt || null)), Gt
    }

    function Dt(tt, pt, ht, Lt, At, bt, Ut) {
      const Gt = Qt(tt, ((Lt, Rt) => (tt._tempPickingRay || (tt._tempPickingRay = mt.Zero()), Ot(tt, pt, ht, Lt, tt._tempPickingRay, bt || null, !1, Rt), tt._tempPickingRay)), Lt, At, !1, Ut);
      return Gt && (Gt.ray = Tt(tt, pt, ht, Rt.c.Identity(), bt || null)), Gt
    }

    function Mt(tt, pt, ht, Lt, At) {
      const bt = Qt(tt, (ht => (tt._pickWithRayInverseMatrix || (tt._pickWithRayInverseMatrix = Rt.c.Identity()), ht.invertToRef(tt._pickWithRayInverseMatrix), tt._cachedRayForTransform || (tt._cachedRayForTransform = mt.Zero()), mt.TransformToRef(pt, tt._pickWithRayInverseMatrix, tt._cachedRayForTransform), tt._cachedRayForTransform)), ht, Lt, !1, At);
      return bt && (bt.ray = pt), bt
    }

    function Ct(tt, pt, ht, Lt, Rt, At) {
      return Yt(tt, (Lt => Tt(tt, pt, ht, Lt, Rt || null)), Lt, At)
    }

    function jt(tt, pt, ht, Lt) {
      return Yt(tt, (ht => (tt._pickWithRayInverseMatrix || (tt._pickWithRayInverseMatrix = Rt.c.Identity()), ht.invertToRef(tt._pickWithRayInverseMatrix), tt._cachedRayForTransform || (tt._cachedRayForTransform = mt.Zero()), mt.TransformToRef(pt, tt._pickWithRayInverseMatrix, tt._cachedRayForTransform), tt._cachedRayForTransform)), ht, Lt)
    }

    function lt(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        Lt = arguments.length > 3 ? arguments[3] : void 0,
        At = arguments.length > 4 ? arguments[4] : void 0;
      Lt || (Lt = tt.getWorldMatrix()), pt.length = ht, At ? pt.origin.Jw(At) : pt.origin.Jw(tt.position);
      const bt = Rt.n.ar[2];
      bt.set(0, 0, tt._scene.useRightHandedSystem ? -1 : 1);
      const Ut = Rt.n.ar[3];
      return Rt.s.TransformNormalToRef(bt, Lt, Ut), Rt.s.NormalizeToRef(Ut, pt.direction), pt
    }

    function Xt(tt, pt) {
      pt && (pt.prototype.getForwardRay = function() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 100,
          pt = arguments.length > 1 ? arguments[1] : void 0,
          ht = arguments.length > 2 ? arguments[2] : void 0;
        return lt(this, new mt(Rt.s.Zero(), Rt.s.Zero(), tt), tt, pt, ht)
      }, pt.prototype.getForwardRayToRef = function(tt) {
        return lt(this, tt, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100, arguments.length > 2 ? arguments[2] : void 0, arguments.length > 3 ? arguments[3] : void 0)
      }), tt && (et.c._IsPickingAvailable = !0, tt.prototype.createPickingRay = function(tt, pt, ht, Lt) {
        return Tt(this, tt, pt, ht, Lt, arguments.length > 4 && void 0 !== arguments[4] && arguments[4])
      })
    }
    mt._TmpVector3 = (0, At.c)(6, Rt.s.Zero), mt._RayDistant = mt.Zero(), mt._Smallnum = 1e-8, mt._Rayl = 1e9
  },
  57720: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => At.B
    });
    var Lt = ht(44923),
      Rt = ht(45044),
      At = ht(57729);
    let bt = !1;
    bt || (bt = !0, (0, At.c)(Lt.g, Rt.c), Lt.g.prototype.createPickingRayToRef = function(tt, pt, ht, Lt, Rt) {
      let bt = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Ut = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, At.k)(this, tt, pt, ht, Lt, Rt, bt, Ut)
    }, Lt.g.prototype.createPickingRayInCameraSpace = function(tt, pt, ht) {
      return (0, At.h)(this, tt, pt, ht)
    }, Lt.g.prototype.createPickingRayInCameraSpaceToRef = function(tt, pt, ht, Lt) {
      return (0, At.g)(this, tt, pt, ht, Lt)
    }, Lt.g.prototype.pickWithBoundingInfo = function(tt, pt, ht, Lt, Rt) {
      return (0, At.s)(this, tt, pt, ht, Lt, Rt)
    }, Lt.g.prototype.BO = function(tt, pt, ht, Lt, Rt, bt) {
      let Ut = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, At.y)(this, tt, pt, ht, Lt, Rt, bt, Ut)
    }, Lt.g.prototype.pickWithRay = function(tt, pt, ht, Lt) {
      return (0, At.u)(this, tt, pt, ht, Lt)
    }, Lt.g.prototype.multiPick = function(tt, pt, ht, Lt, Rt) {
      return (0, At.r)(this, tt, pt, ht, Lt, Rt)
    }, Lt.g.prototype.multiPickWithRay = function(tt, pt, ht) {
      return (0, At.o)(this, tt, pt, ht)
    })
  },
  57737: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => kt
    });
    var Lt = ht(44827),
      Rt = ht(44835),
      At = ht(41225),
      bt = ht(45084),
      Ut = ht(57741),
      Gt = ht(45047),
      et = ht(41278);
    let kt = (() => {
        var tt;
        let pt, ht, Gt, et, kt, mt, Tt, Ot, rt = Ut.d,
          ft = [],
          Kt = [],
          it = [],
          qt = [],
          ot = [],
          It = [],
          Qt = [],
          Yt = [],
          Bt = [],
          Dt = [],
          Mt = [],
          Ct = [],
          jt = [];
        return tt = class extends rt {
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
          constructor(tt, pt, ht, Rt) {
            super(tt, ht, Rt), this._shadowFrustumSize = ((0, Lt.l)(this, ft), 0), this._shadowOrthoScale = .1, this.autoUpdateExtends = (0, Lt.l)(this, Kt, !0), this.autoCalcShadowZBounds = ((0, Lt.l)(this, it), (0, Lt.l)(this, qt, !1)), this._orthoLeft = ((0, Lt.l)(this, ot), (0, Lt.l)(this, It, Number.MAX_VALUE)), this._orthoRight = ((0, Lt.l)(this, Qt), (0, Lt.l)(this, Yt, Number.MIN_VALUE)), this._orthoTop = ((0, Lt.l)(this, Bt), (0, Lt.l)(this, Dt, Number.MIN_VALUE)), this._orthoBottom = ((0, Lt.l)(this, Mt), (0, Lt.l)(this, Ct, Number.MAX_VALUE)), (0, Lt.l)(this, jt), this.position = pt.scale(-1), this.direction = pt
          }
          getClassName() {
            return "DirectionalLight"
          }
          getTypeID() {
            return bt.d.LIGHTTYPEID_DIRECTIONALLIGHT
          }
          _setDefaultShadowProjectionMatrix(tt, pt, ht) {
            this.shadowFrustumSize > 0 ? this._setDefaultFixedFrustumShadowProjectionMatrix(tt) : this._setDefaultAutoExtendShadowProjectionMatrix(tt, pt, ht)
          }
          _setDefaultFixedFrustumShadowProjectionMatrix(tt) {
            const pt = this.bJ().activeCamera;
            At.c.OrthoLHToRef(this.shadowFrustumSize, this.shadowFrustumSize, void 0 !== this.shadowMinZ ? this.shadowMinZ : pt ? pt.minZ : 0, void 0 !== this.shadowMaxZ ? this.shadowMaxZ : pt ? pt.maxZ : 1e4, tt, this.bJ().Vr().isNDCHalfZRange)
          }
          _setDefaultAutoExtendShadowProjectionMatrix(tt, pt, ht) {
            const Lt = this.bJ().activeCamera;
            if (this.autoUpdateExtends || this._orthoLeft === Number.MAX_VALUE) {
              const tt = At.s.Zero();
              this._orthoLeft = Number.MAX_VALUE, this._orthoRight = -Number.MAX_VALUE, this._orthoTop = -Number.MAX_VALUE, this._orthoBottom = Number.MAX_VALUE;
              let Lt = Number.MAX_VALUE,
                Rt = -Number.MAX_VALUE;
              for (let bt = 0; bt < ht.length; bt++) {
                const Ut = ht[bt];
                if (!Ut) continue;
                const Gt = Ut.I6().boundingBox;
                for (let ht = 0; ht < Gt.vectorsWorld.length; ht++) At.s.TransformCoordinatesToRef(Gt.vectorsWorld[ht], pt, tt), tt.x < this._orthoLeft && (this._orthoLeft = tt.x), tt.y < this._orthoBottom && (this._orthoBottom = tt.y), tt.x > this._orthoRight && (this._orthoRight = tt.x), tt.y > this._orthoTop && (this._orthoTop = tt.y), this.autoCalcShadowZBounds && (tt.z < Lt && (Lt = tt.z), tt.z > Rt && (Rt = tt.z))
              }
              this.autoCalcShadowZBounds && (this._shadowMinZ = Lt, this._shadowMaxZ = Rt)
            }
            const Rt = this._orthoRight - this._orthoLeft,
              bt = this._orthoTop - this._orthoBottom,
              Ut = void 0 !== this.shadowMinZ ? this.shadowMinZ : Lt?.minZ || 0,
              Gt = void 0 !== this.shadowMaxZ ? this.shadowMaxZ : Lt?.maxZ || 1e4,
              et = this.bJ().Vr().RUt;
            At.c.OrthoOffCenterLHToRef(this._orthoLeft - Rt * this.shadowOrthoScale, this._orthoRight + Rt * this.shadowOrthoScale, this._orthoBottom - bt * this.shadowOrthoScale, this._orthoTop + bt * this.shadowOrthoScale, et ? Gt : Ut, et ? Ut : Gt, tt, this.bJ().Vr().isNDCHalfZRange)
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          transferToEffect(tt, pt) {
            return this.computeTransformedInformation() ? (this._uniformBuffer.updateFloat4("vLightData", this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z, 1, pt), this) : (this._uniformBuffer.updateFloat4("vLightData", this.direction.x, this.direction.y, this.direction.z, 1, pt), this)
          }
          transferToNodeMaterialEffect(tt, pt) {
            return this.computeTransformedInformation() ? (tt.setFloat3(pt, this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z), this) : (tt.setFloat3(pt, this.direction.x, this.direction.y, this.direction.z), this)
          }
          getDepthMinZ(tt) {
            const pt = this._scene.Vr();
            return !pt.RUt && pt.isNDCHalfZRange ? 0 : 1
          }
          getDepthMaxZ(tt) {
            const pt = this._scene.Vr();
            return pt.RUt && pt.isNDCHalfZRange ? 0 : 1
          }
          prepareLightSpecificDefines(tt, pt) {
            tt["DIRLIGHT" + pt] = !0
          }
        }, (() => {
          const At = "function" === typeof Symbol && Symbol.metadata ? Object.create(rt[Symbol.metadata] ?? null) : void 0;
          pt = [(0, Rt.I)()], ht = [(0, Rt.I)()], Gt = [(0, Rt.I)()], et = [(0, Rt.I)()], kt = [(0, Rt.I)("orthoLeft")], mt = [(0, Rt.I)("orthoRight")], Tt = [(0, Rt.I)("orthoTop")], Ot = [(0, Rt.I)("orthoBottom")], (0, Lt.h)(tt, null, pt, {
            kind: "getter",
            name: "shadowFrustumSize",
            static: !1,
            private: !1,
            access: {
              has: tt => "shadowFrustumSize" in tt,
              get: tt => tt.shadowFrustumSize
            },
            metadata: At
          }, null, ft), (0, Lt.h)(tt, null, ht, {
            kind: "getter",
            name: "shadowOrthoScale",
            static: !1,
            private: !1,
            access: {
              has: tt => "shadowOrthoScale" in tt,
              get: tt => tt.shadowOrthoScale
            },
            metadata: At
          }, null, ft), (0, Lt.h)(null, null, Gt, {
            kind: "field",
            name: "autoUpdateExtends",
            static: !1,
            private: !1,
            access: {
              has: tt => "autoUpdateExtends" in tt,
              get: tt => tt.autoUpdateExtends,
              set: (tt, pt) => {
                tt.autoUpdateExtends = pt
              }
            },
            metadata: At
          }, Kt, it), (0, Lt.h)(null, null, et, {
            kind: "field",
            name: "autoCalcShadowZBounds",
            static: !1,
            private: !1,
            access: {
              has: tt => "autoCalcShadowZBounds" in tt,
              get: tt => tt.autoCalcShadowZBounds,
              set: (tt, pt) => {
                tt.autoCalcShadowZBounds = pt
              }
            },
            metadata: At
          }, qt, ot), (0, Lt.h)(null, null, kt, {
            kind: "field",
            name: "_orthoLeft",
            static: !1,
            private: !1,
            access: {
              has: tt => "_orthoLeft" in tt,
              get: tt => tt._orthoLeft,
              set: (tt, pt) => {
                tt._orthoLeft = pt
              }
            },
            metadata: At
          }, It, Qt), (0, Lt.h)(null, null, mt, {
            kind: "field",
            name: "_orthoRight",
            static: !1,
            private: !1,
            access: {
              has: tt => "_orthoRight" in tt,
              get: tt => tt._orthoRight,
              set: (tt, pt) => {
                tt._orthoRight = pt
              }
            },
            metadata: At
          }, Yt, Bt), (0, Lt.h)(null, null, Tt, {
            kind: "field",
            name: "_orthoTop",
            static: !1,
            private: !1,
            access: {
              has: tt => "_orthoTop" in tt,
              get: tt => tt._orthoTop,
              set: (tt, pt) => {
                tt._orthoTop = pt
              }
            },
            metadata: At
          }, Dt, Mt), (0, Lt.h)(null, null, Ot, {
            kind: "field",
            name: "_orthoBottom",
            static: !1,
            private: !1,
            access: {
              has: tt => "_orthoBottom" in tt,
              get: tt => tt._orthoBottom,
              set: (tt, pt) => {
                tt._orthoBottom = pt
              }
            },
            metadata: At
          }, Ct, jt), At && Object.defineProperty(tt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: At
          })
        })(), tt
      })(),
      mt = !1;
    mt || (mt = !0, Gt.c.AddNodeConstructor("Light_Type_1", ((tt, pt) => () => new kt(tt, At.s.Zero(), pt))), (0, et.e)("BABYLON.DirectionalLight", kt))
  },
  43006: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Rt,
      d: () => At,
      e: () => bt,
      i: () => Ut
    });
    var Lt = ht(41329);
    class Rt {
      constructor(tt, pt, ht) {
        this.gradient = tt, this.color1 = pt, this.color2 = ht
      }
      getColorToRef(tt) {
        this.color2 ? Lt.e.LerpToRef(this.color1, this.color2, Math.random(), tt) : tt.Jw(this.color1)
      }
    }
    class At {
      constructor(tt, pt) {
        this.gradient = tt, this.color = pt
      }
    }
    class bt {
      constructor(tt, pt, ht) {
        this.gradient = tt, this.factor1 = pt, this.factor2 = ht
      }
      getFactor() {
        return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
      }
    }
    class Ut {
      static GetCurrentGradient(tt, pt, ht) {
        if (pt[0].gradient > tt) return void ht(pt[0], pt[0], 1);
        for (let Rt = 0; Rt < pt.length - 1; Rt++) {
          const Lt = pt[Rt],
            At = pt[Rt + 1];
          if (tt >= Lt.gradient && tt <= At.gradient) {
            return void ht(Lt, At, (tt - Lt.gradient) / (At.gradient - Lt.gradient))
          }
        }
        const Lt = pt.length - 1;
        ht(pt[Lt], pt[Lt], 1)
      }
    }
  },
  43015: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => bt
    });
    var Lt = ht(41225),
      Rt = ht(41267),
      At = ht(42956);
    class bt {
      constructor() {
        this.direction1 = new Lt.s(0, 1, 0), this.direction2 = new Lt.s(0, 1, 0), this.minEmitBox = new Lt.s(-.5, -.5, -.5), this.maxEmitBox = new Lt.s(.5, .5, .5)
      }
      startDirectionFunction(tt, pt, ht, At) {
        const bt = (0, Rt.RandomRange)(this.direction1.x, this.direction2.x),
          Ut = (0, Rt.RandomRange)(this.direction1.y, this.direction2.y),
          Gt = (0, Rt.RandomRange)(this.direction1.z, this.direction2.z);
        if (At) return pt.x = bt, pt.y = Ut, void(pt.z = Gt);
        Lt.s.TransformNormalFromFloatsToRef(bt, Ut, Gt, tt, pt)
      }
      startPositionFunction(tt, pt, ht, At) {
        const bt = (0, Rt.RandomRange)(this.minEmitBox.x, this.maxEmitBox.x),
          Ut = (0, Rt.RandomRange)(this.minEmitBox.y, this.maxEmitBox.y),
          Gt = (0, Rt.RandomRange)(this.minEmitBox.z, this.maxEmitBox.z);
        if (At) return pt.x = bt, pt.y = Ut, void(pt.z = Gt);
        Lt.s.TransformCoordinatesFromFloatsToRef(bt, Ut, Gt, tt, pt)
      }
      clone() {
        const tt = new bt;
        return At.b.DeepCopy(this, tt), tt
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
        return tt.type = this.getClassName(), tt.direction1 = this.direction1.bUt(), tt.direction2 = this.direction2.bUt(), tt.minEmitBox = this.minEmitBox.bUt(), tt.maxEmitBox = this.maxEmitBox.bUt(), tt
      }
      parse(tt) {
        Lt.s.FromArrayToRef(tt.direction1, 0, this.direction1), Lt.s.FromArrayToRef(tt.direction2, 0, this.direction2), Lt.s.FromArrayToRef(tt.minEmitBox, 0, this.minEmitBox), Lt.s.FromArrayToRef(tt.maxEmitBox, 0, this.maxEmitBox)
      }
    }
  },
  42951: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Ut,
      c: () => bt
    });
    var Lt = ht(41225),
      Rt = ht(41267),
      At = ht(42956);
    class bt {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          Rt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.radius = tt, this.height = pt, this.radiusRange = ht, this.directionRandomizer = Rt, this._tempVector = Lt.s.Zero()
      }
      startDirectionFunction(tt, pt, ht, At, bt) {
        ht.position.subtractToRef(tt.getTranslation(), this._tempVector), this._tempVector.normalize(), Lt.s.TransformNormalToRef(this._tempVector, bt, this._tempVector);
        const Ut = (0, Rt.RandomRange)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
        let Gt = Math.atan2(this._tempVector.x, this._tempVector.z);
        Gt += (0, Rt.RandomRange)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = Ut, this._tempVector.x = Math.sin(Gt), this._tempVector.z = Math.cos(Gt), this._tempVector.normalize(), At ? pt.Jw(this._tempVector) : Lt.s.TransformNormalFromFloatsToRef(this._tempVector.x, this._tempVector.y, this._tempVector.z, tt, pt)
      }
      startPositionFunction(tt, pt, ht, At) {
        const bt = (0, Rt.RandomRange)(-this.height / 2, this.height / 2),
          Ut = (0, Rt.RandomRange)(0, 2 * Math.PI),
          Gt = (0, Rt.RandomRange)((1 - this.radiusRange) * (1 - this.radiusRange), 1),
          et = Math.sqrt(Gt) * this.radius,
          kt = et * Math.cos(Ut),
          mt = et * Math.sin(Ut);
        At ? pt.MLt(kt, bt, mt) : Lt.s.TransformCoordinatesFromFloatsToRef(kt, bt, mt, tt, pt)
      }
      clone() {
        const tt = new bt(this.radius, this.directionRandomizer);
        return At.b.DeepCopy(this, tt), tt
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
    class Ut extends bt {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          Rt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Lt.s(0, 1, 0),
          At = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Lt.s(0, 1, 0);
        super(tt, pt, ht), this.direction1 = Rt, this.direction2 = At
      }
      startDirectionFunction(tt, pt, ht, At) {
        const bt = (0, Rt.RandomRange)(this.direction1.x, this.direction2.x),
          Ut = (0, Rt.RandomRange)(this.direction1.y, this.direction2.y),
          Gt = (0, Rt.RandomRange)(this.direction1.z, this.direction2.z);
        At ? pt.MLt(bt, Ut, Gt) : Lt.s.TransformNormalFromFloatsToRef(bt, Ut, Gt, tt, pt)
      }
      clone() {
        const tt = new Ut(this.radius, this.height, this.radiusRange, this.direction1, this.direction2);
        return At.b.DeepCopy(this, tt), tt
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
        return tt.direction1 = this.direction1.bUt(), tt.direction2 = this.direction2.bUt(), tt
      }
      parse(tt) {
        super.parse(tt), Lt.s.FromArrayToRef(tt.direction1, 0, this.direction1), Lt.s.FromArrayToRef(tt.direction2, 0, this.direction2)
      }
    }
  },
  57750: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => cp
    });
    var Lt = ht(43006),
      Rt = ht(41258),
      At = ht(41225),
      bt = ht(44980),
      Ut = ht(57758),
      Gt = ht(41251),
      et = ht(45103),
      kt = ht(41329),
      mt = ht(43015),
      Tt = ht(42956),
      Ot = ht(41267);
    class rt {
      constructor() {
        this.direction1 = new At.s(0, 1, 0), this.direction2 = new At.s(0, 1, 0)
      }
      startDirectionFunction(tt, pt, ht, Lt) {
        const Rt = (0, Ot.RandomRange)(this.direction1.x, this.direction2.x),
          bt = (0, Ot.RandomRange)(this.direction1.y, this.direction2.y),
          Ut = (0, Ot.RandomRange)(this.direction1.z, this.direction2.z);
        Lt ? pt.MLt(Rt, bt, Ut) : At.s.TransformNormalFromFloatsToRef(Rt, bt, Ut, tt, pt)
      }
      startPositionFunction(tt, pt, ht, Lt) {
        Lt ? pt.MLt(0, 0, 0) : At.s.TransformCoordinatesFromFloatsToRef(0, 0, 0, tt, pt)
      }
      clone() {
        const tt = new rt;
        return Tt.b.DeepCopy(this, tt), tt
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
        return tt.type = this.getClassName(), tt.direction1 = this.direction1.bUt(), tt.direction2 = this.direction2.bUt(), tt
      }
      parse(tt) {
        At.s.FromArrayToRef(tt.direction1, 0, this.direction1), At.s.FromArrayToRef(tt.direction2, 0, this.direction2)
      }
    }
    class ft {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = tt, this.radiusRange = pt, this.directionRandomizer = ht
      }
      startDirectionFunction(tt, pt, ht, Lt) {
        const Rt = ht.position.subtract(tt.getTranslation()).normalize(),
          bt = (0, Ot.RandomRange)(0, this.directionRandomizer),
          Ut = (0, Ot.RandomRange)(0, this.directionRandomizer),
          Gt = (0, Ot.RandomRange)(0, this.directionRandomizer);
        Rt.x += bt, Rt.y += Ut, Rt.z += Gt, Rt.normalize(), Lt ? pt.Jw(Rt) : At.s.TransformNormalFromFloatsToRef(Rt.x, Rt.y, Rt.z, tt, pt)
      }
      startPositionFunction(tt, pt, ht, Lt) {
        const Rt = this.radius - (0, Ot.RandomRange)(0, this.radius * this.radiusRange),
          bt = (0, Ot.RandomRange)(0, 1),
          Ut = (0, Ot.RandomRange)(0, 2 * Math.PI),
          Gt = Math.acos(2 * bt - 1),
          et = Rt * Math.cos(Ut) * Math.sin(Gt),
          kt = Rt * Math.cos(Gt),
          mt = Rt * Math.sin(Ut) * Math.sin(Gt);
        Lt ? pt.MLt(et, Math.abs(kt), mt) : At.s.TransformCoordinatesFromFloatsToRef(et, Math.abs(kt), mt, tt, pt)
      }
      clone() {
        const tt = new ft(this.radius, this.directionRandomizer);
        return Tt.b.DeepCopy(this, tt), tt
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
    class Kt {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = tt, this.radiusRange = pt, this.directionRandomizer = ht
      }
      startDirectionFunction(tt, pt, ht, Lt) {
        const Rt = ht.position.subtract(tt.getTranslation()).normalize(),
          bt = (0, Ot.RandomRange)(0, this.directionRandomizer),
          Ut = (0, Ot.RandomRange)(0, this.directionRandomizer),
          Gt = (0, Ot.RandomRange)(0, this.directionRandomizer);
        Rt.x += bt, Rt.y += Ut, Rt.z += Gt, Rt.normalize(), Lt ? pt.Jw(Rt) : At.s.TransformNormalFromFloatsToRef(Rt.x, Rt.y, Rt.z, tt, pt)
      }
      startPositionFunction(tt, pt, ht, Lt) {
        const Rt = this.radius - (0, Ot.RandomRange)(0, this.radius * this.radiusRange),
          bt = (0, Ot.RandomRange)(0, 1),
          Ut = (0, Ot.RandomRange)(0, 2 * Math.PI),
          Gt = Math.acos(2 * bt - 1),
          et = Rt * Math.cos(Ut) * Math.sin(Gt),
          kt = Rt * Math.cos(Gt),
          mt = Rt * Math.sin(Ut) * Math.sin(Gt);
        Lt ? pt.MLt(et, kt, mt) : At.s.TransformCoordinatesFromFloatsToRef(et, kt, mt, tt, pt)
      }
      clone() {
        const tt = new Kt(this.radius, this.directionRandomizer);
        return Tt.b.DeepCopy(this, tt), tt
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
    class it extends Kt {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new At.s(0, 1, 0),
          ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new At.s(0, 1, 0);
        super(tt), this.direction1 = pt, this.direction2 = ht
      }
      startDirectionFunction(tt, pt, ht, Lt) {
        const Rt = (0, Ot.RandomRange)(this.direction1.x, this.direction2.x),
          bt = (0, Ot.RandomRange)(this.direction1.y, this.direction2.y),
          Ut = (0, Ot.RandomRange)(this.direction1.z, this.direction2.z);
        Lt ? pt.MLt(Rt, bt, Ut) : At.s.TransformNormalFromFloatsToRef(Rt, bt, Ut, tt, pt)
      }
      clone() {
        const tt = new it(this.radius, this.direction1, this.direction2);
        return Tt.b.DeepCopy(this, tt), tt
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
        return tt.direction1 = this.direction1.bUt(), tt.direction2 = this.direction2.bUt(), tt
      }
      parse(tt) {
        super.parse(tt), At.s.FromArrayToRef(tt.direction1, 0, this.direction1), At.s.FromArrayToRef(tt.direction2, 0, this.direction2)
      }
    }
    var qt = ht(42951);
    class ot {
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
          pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.directionRandomizer = ht, this.radiusRange = 1, this.heightRange = 1, this.emitFromSpawnPointOnly = !1, this.angle = pt, this.radius = tt
      }
      startDirectionFunction(tt, pt, ht, Lt) {
        const Rt = ht.position.subtract(tt.getTranslation()).normalize(),
          bt = (0, Ot.RandomRange)(0, this.directionRandomizer),
          Ut = (0, Ot.RandomRange)(0, this.directionRandomizer),
          Gt = (0, Ot.RandomRange)(0, this.directionRandomizer);
        Rt.x += bt, Rt.y += Ut, Rt.z += Gt, Rt.normalize(), Lt ? pt.Jw(Rt) : At.s.TransformNormalFromFloatsToRef(Rt.x, Rt.y, Rt.z, tt, pt)
      }
      startPositionFunction(tt, pt, ht, Lt) {
        const Rt = (0, Ot.RandomRange)(0, 2 * Math.PI);
        let bt;
        this.emitFromSpawnPointOnly ? bt = 1e-4 : (bt = (0, Ot.RandomRange)(0, this.heightRange), bt = 1 - bt * bt);
        let Ut = this._radius - (0, Ot.RandomRange)(0, this._radius * this.radiusRange);
        Ut *= bt;
        const Gt = Ut * Math.sin(Rt),
          et = Ut * Math.cos(Rt),
          kt = bt * this._height;
        if (Lt) return pt.x = Gt, pt.y = kt, void(pt.z = et);
        At.s.TransformCoordinatesFromFloatsToRef(Gt, kt, et, tt, pt)
      }
      clone() {
        const tt = new ot(this._radius, this._angle, this.directionRandomizer);
        return Tt.b.DeepCopy(this, tt), tt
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
    class It extends ot {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new At.s(0, 1, 0),
          Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new At.s(0, 1, 0);
        super(tt, pt), this.direction1 = ht, this.direction2 = Lt
      }
      startDirectionFunction(tt, pt, ht, Lt) {
        const Rt = (0, Ot.RandomRange)(this.direction1.x, this.direction2.x),
          bt = (0, Ot.RandomRange)(this.direction1.y, this.direction2.y),
          Ut = (0, Ot.RandomRange)(this.direction1.z, this.direction2.z);
        Lt ? pt.MLt(Rt, bt, Ut) : At.s.TransformNormalFromFloatsToRef(Rt, bt, Ut, tt, pt)
      }
      clone() {
        const tt = new It(this.radius, this.angle, this.direction1, this.direction2);
        return Tt.b.DeepCopy(this, tt), tt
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
        return tt.direction1 = this.direction1.bUt(), tt.direction2 = this.direction2.bUt(), tt
      }
      parse(tt) {
        super.parse(tt), At.s.FromArrayToRef(tt.direction1, 0, this.direction1), At.s.FromArrayToRef(tt.direction2, 0, this.direction2)
      }
    }
    class Qt {
      get mesh() {
        return this._mesh
      }
      set mesh(tt) {
        this._mesh !== tt && (this._mesh = tt, tt ? (this._indices = tt.UUt(), this._positions = tt.getVerticesData(bt.l.PositionKind), this._normals = tt.getVerticesData(bt.l.NormalKind)) : (this._indices = null, this._positions = null, this._normals = null))
      }
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this._indices = null, this._positions = null, this._normals = null, this._storedNormal = At.s.Zero(), this._mesh = null, this.direction1 = new At.s(0, 1, 0), this.direction2 = new At.s(0, 1, 0), this.useMeshNormalsForDirection = !0, this.mesh = tt
      }
      startDirectionFunction(tt, pt, ht, Lt) {
        if (this.useMeshNormalsForDirection && this._normals) return void At.s.TransformNormalToRef(this._storedNormal, tt, pt);
        const Rt = (0, Ot.RandomRange)(this.direction1.x, this.direction2.x),
          bt = (0, Ot.RandomRange)(this.direction1.y, this.direction2.y),
          Ut = (0, Ot.RandomRange)(this.direction1.z, this.direction2.z);
        Lt ? pt.MLt(Rt, bt, Ut) : At.s.TransformNormalFromFloatsToRef(Rt, bt, Ut, tt, pt)
      }
      startPositionFunction(tt, pt, ht, Lt) {
        if (!this._indices || !this._positions) return;
        const Rt = 3 * (Math.random() * (this._indices.length / 3) | 0),
          bt = Math.random(),
          Ut = Math.random() * (1 - bt),
          Gt = 1 - bt - Ut,
          et = this._indices[Rt],
          kt = this._indices[Rt + 1],
          mt = this._indices[Rt + 2],
          Tt = At.n.ar[0],
          Ot = At.n.ar[1],
          rt = At.n.ar[2],
          ft = At.n.ar[3];
        At.s.FromArrayToRef(this._positions, 3 * et, Tt), At.s.FromArrayToRef(this._positions, 3 * kt, Ot), At.s.FromArrayToRef(this._positions, 3 * mt, rt), ft.x = bt * Tt.x + Ut * Ot.x + Gt * rt.x, ft.y = bt * Tt.y + Ut * Ot.y + Gt * rt.y, ft.z = bt * Tt.z + Ut * Ot.z + Gt * rt.z, Lt ? pt.MLt(ft.x, ft.y, ft.z) : At.s.TransformCoordinatesFromFloatsToRef(ft.x, ft.y, ft.z, tt, pt), this.useMeshNormalsForDirection && this._normals && (At.s.FromArrayToRef(this._normals, 3 * et, Tt), At.s.FromArrayToRef(this._normals, 3 * kt, Ot), At.s.FromArrayToRef(this._normals, 3 * mt, rt), this._storedNormal.x = bt * Tt.x + Ut * Ot.x + Gt * rt.x, this._storedNormal.y = bt * Tt.y + Ut * Ot.y + Gt * rt.y, this._storedNormal.z = bt * Tt.z + Ut * Ot.z + Gt * rt.z)
      }
      clone() {
        const tt = new Qt(this.mesh);
        return Tt.b.DeepCopy(this, tt), tt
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
        return tt.type = this.getClassName(), tt.direction1 = this.direction1.bUt(), tt.direction2 = this.direction2.bUt(), tt.meshId = this.mesh?.id, tt.useMeshNormalsForDirection = this.useMeshNormalsForDirection, tt
      }
      parse(tt, pt) {
        At.s.FromArrayToRef(tt.direction1, 0, this.direction1), At.s.FromArrayToRef(tt.direction2, 0, this.direction2), tt.meshId && pt && (this.mesh = pt.getLastMeshById(tt.meshId)), this.useMeshNormalsForDirection = tt.useMeshNormalsForDirection
      }
    }
    class Yt {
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
        const pt = this._attractors.indexOf(tt); - 1 !== pt && this._attractors.splice(pt, 1)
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
        this._useLogarithmicDepth = tt && this.bJ().Vr().getCaps().fragmentDepthSupported
      }
      bJ() {
        return this._scene
      }
      _hasTargetStopDurationDependantGradient() {
        return this._startSizeGradients && this._startSizeGradients.length > 0 || this._emitRateGradients && this._emitRateGradients.length > 0 || this._lifeTimeGradients && this._lifeTimeGradients.length > 0
      }
      _setEngineBasedOnBlendMode(tt) {
        switch (tt) {
          case Yt.BLENDMODE_MULTIPLYADD:
            return;
          case Yt.BLENDMODE_ADD:
            tt = 1;
            break;
          case Yt.BLENDMODE_ONEONE:
            tt = 6;
            break;
          case Yt.BLENDMODE_STANDARD:
            tt = 2;
            break;
          case Yt.BLENDMODE_MULTIPLY:
            tt = 4;
            break;
          case Yt.BLENDMODE_SUBTRACT:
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
      addEmitRateGradient(tt, pt, ht) {
        return this._emitRateGradients || (this._emitRateGradients = []), this._addFactorGradient(this._emitRateGradients, tt, pt, ht), this
      }
      removeEmitRateGradient(tt) {
        return this._removeFactorGradient(this._emitRateGradients, tt), this
      }
      get direction1() {
        return this.particleEmitterType.direction1 ? this.particleEmitterType.direction1 : At.s.Zero()
      }
      set direction1(tt) {
        this.particleEmitterType.direction1 && (this.particleEmitterType.direction1 = tt)
      }
      get direction2() {
        return this.particleEmitterType.direction2 ? this.particleEmitterType.direction2 : At.s.Zero()
      }
      set direction2(tt) {
        this.particleEmitterType.direction2 && (this.particleEmitterType.direction2 = tt)
      }
      get minEmitBox() {
        return this.particleEmitterType.minEmitBox ? this.particleEmitterType.minEmitBox : At.s.Zero()
      }
      set minEmitBox(tt) {
        this.particleEmitterType.minEmitBox && (this.particleEmitterType.minEmitBox = tt)
      }
      get maxEmitBox() {
        return this.particleEmitterType.maxEmitBox ? this.particleEmitterType.maxEmitBox : At.s.Zero()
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
      _addFactorGradient(tt, pt, ht, Rt) {
        const At = new Lt.e(pt, ht, Rt);
        tt.push(At), tt.sort(((tt, pt) => tt.gradient < pt.gradient ? -1 : tt.gradient > pt.gradient ? 1 : 0))
      }
      _removeFactorGradient(tt, pt) {
        if (!tt) return;
        let ht = 0;
        for (const Lt of tt) {
          if (Lt.gradient === pt) {
            tt.splice(ht, 1);
            break
          }
          ht++
        }
      }
      _removeGradientAndTexture(tt, pt, ht) {
        if (!pt) return this;
        let Lt = 0;
        for (const Rt of pt) {
          if (Rt.gradient === tt) {
            pt.splice(Lt, 1);
            break
          }
          Lt++
        }
        return ht && ht.dispose(), this
      }
      constructor(tt) {
        this.animations = [], this.renderingGroupId = 0, this.emitter = At.s.Zero(), this.emitRate = 10, this.manualEmitCount = -1, this.updateSpeed = .01, this._targetStopDuration = 0, this.disposeOnStop = !1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minSize = 1, this.maxSize = 1, this.minScaleX = 1, this.maxScaleX = 1, this.minScaleY = 1, this.maxScaleY = 1, this.minInitialRotation = 0, this.maxInitialRotation = 0, this.minAngularSpeed = 0, this.maxAngularSpeed = 0, this.layerMask = 268435455, this.customShader = null, this.preventAutoStart = !1, this.applyFog = !1, this._wasDispatched = !1, this._rootUrl = "", this.noiseStrength = new At.s(10, 10, 10), this._attractors = [], this.onAnimationEnd = null, this.blendMode = Yt.BLENDMODE_ONEONE, this.forceDepthWrite = !1, this.preWarmCycles = 0, this.preWarmStepOffset = 1, this.spriteCellChangeSpeed = 1, this.startSpriteCellID = 0, this.endSpriteCellID = 0, this.spriteCellWidth = 0, this.spriteCellHeight = 0, this.spriteCellLoop = !0, this.spriteRandomStartCell = !1, this.translationPivot = new At.p(0, 0), this._animationSheetEnabled = !1, this.beginAnimationOnStart = !1, this.beginAnimationFrom = 0, this.beginAnimationTo = 60, this.beginAnimationLoop = !1, this.worldOffset = new At.s(0, 0, 0), this._useLogarithmicDepth = !1, this.gravity = At.s.Zero(), this._colorGradients = null, this._sizeGradients = null, this._lifeTimeGradients = null, this._angularSpeedGradients = null, this._velocityGradients = null, this._limitVelocityGradients = null, this._dragGradients = null, this._emitRateGradients = null, this._startSizeGradients = null, this._rampGradients = null, this._colorRemapGradients = null, this._alphaRemapGradients = null, this.startDelay = 0, this.limitVelocityDamping = .4, this.color1 = new kt.e(1, 1, 1, 1), this.color2 = new kt.e(1, 1, 1, 1), this.colorDead = new kt.e(0, 0, 0, 1), this.textureMask = new kt.e(1, 1, 1, 1), this._isSubEmitter = !1, this._billboardMode = 7, this._isBillboardBased = !0, this._imageProcessingConfigurationDefines = new et.d, this.id = tt, this.name = tt
      }
      createPointEmitter(tt, pt) {
        const ht = function(tt, pt) {
          const ht = new rt;
          return ht.direction1 = tt, ht.direction2 = pt, ht
        }(tt, pt);
        return this.particleEmitterType = ht, ht
      }
      createHemisphericEmitter() {
        const tt = function() {
          return new ft(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = tt, tt
      }
      createSphereEmitter() {
        const tt = function() {
          return new Kt(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = tt, tt
      }
      createDirectedSphereEmitter() {
        const tt = function() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new At.s(0, 1, 0),
            ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new At.s(0, 1, 0);
          return new it(tt, pt, ht)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new At.s(0, 1, 0), arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new At.s(0, 1, 0));
        return this.particleEmitterType = tt, tt
      }
      createCylinderEmitter() {
        const tt = function() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
            ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
          return new qt.c(tt, pt, ht, Lt)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
        return this.particleEmitterType = tt, tt
      }
      createDirectedCylinderEmitter() {
        const tt = function() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
            ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new At.s(0, 1, 0),
            Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new At.s(0, 1, 0);
          return new qt.b(tt, pt, ht, Lt, Rt)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new At.s(0, 1, 0), arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new At.s(0, 1, 0));
        return this.particleEmitterType = tt, tt
      }
      createConeEmitter() {
        const tt = function() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4;
          return new ot(tt, pt)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4);
        return this.particleEmitterType = tt, tt
      }
      createDirectedConeEmitter() {
        const tt = function() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4,
            ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new At.s(0, 1, 0),
            Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new At.s(0, 1, 0);
          return new It(tt, pt, ht, Lt)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new At.s(0, 1, 0), arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new At.s(0, 1, 0));
        return this.particleEmitterType = tt, tt
      }
      createBoxEmitter(tt, pt, ht, Lt) {
        const Rt = new mt.c;
        return this.particleEmitterType = Rt, this.direction1 = tt, this.direction2 = pt, this.minEmitBox = ht, this.maxEmitBox = Lt, Rt
      }
      createMeshEmitter() {
        const tt = function() {
          return new Qt(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null);
        return this.particleEmitterType = tt, tt
      }
    }
    Yt.BLENDMODE_ONEONE = 0, Yt.BLENDMODE_STANDARD = 1, Yt.BLENDMODE_ADD = 2, Yt.BLENDMODE_MULTIPLY = 3, Yt.BLENDMODE_MULTIPLYADD = 4, Yt.BLENDMODE_SUBTRACT = -1;
    class Bt {
      constructor() {
        this.attachedSubEmitters = null, this.currentColor1 = new kt.e(0, 0, 0, 0), this.currentColor2 = new kt.e(0, 0, 0, 0), this.currentSize1 = 0, this.currentSize2 = 0, this.currentAngularSpeed1 = 0, this.currentAngularSpeed2 = 0, this.currentVelocity1 = 0, this.currentVelocity2 = 0, this.scaledDirection = At.s.Zero(), this.currentLimitVelocity1 = 0, this.currentLimitVelocity2 = 0, this.currentDrag1 = 0, this.currentDrag2 = 0
      }
      reset() {
        this.currentColorGradient = null, this.currentSizeGradient = null, this.currentAngularSpeedGradient = null, this.currentVelocityGradient = null, this.currentLimitVelocityGradient = null, this.currentDragGradient = null, this.randomCellOffset = void 0, this.randomNoiseCoordinates1 = null, this.randomNoiseCoordinates2 = null
      }
    }
    class Dt {
      constructor(tt) {
        this.particleSystem = tt, this.position = At.s.Zero(), this.direction = At.s.Zero(), this.color = new kt.e(0, 0, 0, 0), this.colorStep = new kt.e(0, 0, 0, 0), this.initialColor = new kt.e(0, 0, 0, 0), this.colorDead = new kt.e(0, 0, 0, 0), this.lifeTime = 1, this.age = 0, this.size = 0, this.scale = new At.p(1, 1), this.angle = 0, this.angularSpeed = 0, this.cellIndex = 0, this.metadata = null, this._properties = new Bt, this.id = Dt._Count++, this.particleSystem.isAnimationSheetEnabled && this._updateCellInfoFromSystem()
      }
      _updateCellInfoFromSystem() {
        this.cellIndex = this.particleSystem.startSpriteCellID
      }
      updateCellIndex() {
        let tt = this.age,
          pt = this.particleSystem.spriteCellChangeSpeed;
        this.particleSystem.spriteRandomStartCell && (void 0 === this._properties.randomCellOffset && (this._properties.randomCellOffset = Math.random() * this.lifeTime), 0 === pt ? (pt = 1, tt = this._properties.randomCellOffset) : tt += this._properties.randomCellOffset);
        const ht = this._properties.initialEndSpriteCellId - this._properties.initialStartSpriteCellId + 1;
        let Lt;
        Lt = this._properties.initialSpriteCellLoop ? (0, Ot.Clamp)(tt * pt % this.lifeTime / this.lifeTime) : (0, Ot.Clamp)(tt * pt / this.lifeTime), this.cellIndex = this._properties.initialStartSpriteCellId + Lt * ht | 0
      }
      _inheritParticleInfoToSubEmitter(tt) {
        if (tt.particleSystem.emitter.position) {
          const pt = tt.particleSystem.emitter;
          if (pt.position.Jw(this.position), tt.inheritDirection) {
            const tt = At.n.ar[0];
            this.direction.normalizeToRef(tt), pt.setDirection(tt, 0, Math.PI / 2)
          }
        } else {
          tt.particleSystem.emitter.Jw(this.position)
        }
        this.direction.scaleToRef(tt.inheritedVelocityAmount / 2, At.n.ar[0]), tt.particleSystem._inheritedVelocityOffset.Jw(At.n.ar[0])
      }
      _inheritParticleInfoToSubEmitters() {
        if (this._properties.attachedSubEmitters && this._properties.attachedSubEmitters.length > 0)
          for (const tt of this._properties.attachedSubEmitters) this._inheritParticleInfoToSubEmitter(tt)
      }
      _reset() {
        this._properties.onReset && this._properties.onReset(), this.age = 0, this.id = Dt._Count++, this._properties.reset(), this.metadata = null, this.cellIndex = this.particleSystem.startSpriteCellID
      }
      copyTo(tt) {
        tt.position.Jw(this.position), this._properties.initialDirection ? tt._properties.initialDirection ? tt._properties.initialDirection.Jw(this._properties.initialDirection) : tt._properties.initialDirection = this._properties.initialDirection.clone() : tt._properties.initialDirection = null, tt.direction.Jw(this.direction), this._properties.localPosition && (tt._properties.localPosition ? tt._properties.localPosition.Jw(this._properties.localPosition) : tt._properties.localPosition = this._properties.localPosition.clone()), tt.color.Jw(this.color), tt.colorStep.Jw(this.colorStep), tt.initialColor.Jw(this.initialColor), tt.colorDead.Jw(this.colorDead), tt.lifeTime = this.lifeTime, tt.age = this.age, tt._properties.randomCellOffset = this._properties.randomCellOffset, tt.size = this.size, tt.scale.Jw(this.scale), tt.angle = this.angle, tt.angularSpeed = this.angularSpeed, tt.particleSystem = this.particleSystem, tt.cellIndex = this.cellIndex, tt.id = this.id, tt._properties.attachedSubEmitters = this._properties.attachedSubEmitters, this._properties.currentColorGradient && (tt._properties.currentColorGradient = this._properties.currentColorGradient, tt._properties.currentColor1.Jw(this._properties.currentColor1), tt._properties.currentColor2.Jw(this._properties.currentColor2)), this._properties.currentSizeGradient && (tt._properties.currentSizeGradient = this._properties.currentSizeGradient, tt._properties.currentSize1 = this._properties.currentSize1, tt._properties.currentSize2 = this._properties.currentSize2), this._properties.currentAngularSpeedGradient && (tt._properties.currentAngularSpeedGradient = this._properties.currentAngularSpeedGradient, tt._properties.currentAngularSpeed1 = this._properties.currentAngularSpeed1, tt._properties.currentAngularSpeed2 = this._properties.currentAngularSpeed2), this._properties.currentVelocityGradient && (tt._properties.currentVelocityGradient = this._properties.currentVelocityGradient, tt._properties.currentVelocity1 = this._properties.currentVelocity1, tt._properties.currentVelocity2 = this._properties.currentVelocity2), this._properties.currentLimitVelocityGradient && (tt._properties.currentLimitVelocityGradient = this._properties.currentLimitVelocityGradient, tt._properties.currentLimitVelocity1 = this._properties.currentLimitVelocity1, tt._properties.currentLimitVelocity2 = this._properties.currentLimitVelocity2), this._properties.currentDragGradient && (tt._properties.currentDragGradient = this._properties.currentDragGradient, tt._properties.currentDrag1 = this._properties.currentDrag1, tt._properties.currentDrag2 = this._properties.currentDrag2), this.particleSystem.isAnimationSheetEnabled && (tt._properties.initialStartSpriteCellId = this._properties.initialStartSpriteCellId, tt._properties.initialEndSpriteCellId = this._properties.initialEndSpriteCellId, tt._properties.initialSpriteCellLoop = this._properties.initialSpriteCellLoop), this.particleSystem.useRampGradients && (tt.remapData && this.remapData ? tt.remapData.Jw(this.remapData) : tt.remapData = new At.w(0, 0, 0, 0)), this._properties.randomNoiseCoordinates1 && this._properties.randomNoiseCoordinates2 && (tt._properties.randomNoiseCoordinates1 && tt._properties.randomNoiseCoordinates2 ? (tt._properties.randomNoiseCoordinates1.Jw(this._properties.randomNoiseCoordinates1), tt._properties.randomNoiseCoordinates2.Jw(this._properties.randomNoiseCoordinates2)) : (tt._properties.randomNoiseCoordinates1 = this._properties.randomNoiseCoordinates1.clone(), tt._properties.randomNoiseCoordinates2 = this._properties.randomNoiseCoordinates2.clone())), tt.metadata = this.metadata
      }
    }
    Dt._Count = 0;
    var Mt = ht(45890);
    class Ct {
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
      constructor(tt, pt, ht, Lt) {
        if (this._events = new Array, this._currentFrame = 0, this._originalValue = new Array, this._originalBlendValue = null, this._offsetsCache = {}, this._highLimitsCache = {}, this._stopped = !1, this._blendingFactor = 0, this._currentValue = null, this._currentActiveTarget = null, this._directTarget = null, this._targetPath = "", this._weight = 1, this._absoluteFrameOffset = 0, this._previousElapsedTime = 0, this._yoyoDirection = 1, this._previousAbsoluteFrame = 0, this._playbackFrom = 0, this._playbackTo = 0, this._playbackFrames = 0, this._playbackProgress = 0, this._playbackSyncRoot = null, this._playbackJumped = !1, this._playbackSyncMasterPlayed = 0, this._playbackSyncMasterFrame = 0, this._targetIsArray = !1, this._coreRuntimeAnimation = null, this._animation = pt, this.gm = tt, this._scene = ht, this._host = Lt, this._activeTargets = [], pt._runtimeAnimations.push(this), this._animationState = {
            key: 0,
            repeatCount: 0,
            Jh: this._getCorrectLoopMode()
          }, this._animation.dataType === Mt.b.ANIMATIONTYPE_MATRIX && (this._animationState.workValue = At.c.Zero()), this._keys = this._animation.getKeys(), this._minFrame = this._keys[0].frame, this._maxFrame = this._keys[this._keys.length - 1].frame, 0 !== this._minFrame) {
          const tt = {
            frame: 0,
            value: this._keys[0].value
          };
          this._keys.splice(0, 0, tt)
        }
        if (this.gm instanceof Array) {
          let tt = 0;
          for (const pt of this.gm) this._preparePath(pt, tt), this._getOriginalValues(tt), tt++;
          this._targetIsArray = !0
        } else this._preparePath(this.gm), this._getOriginalValues(), this._targetIsArray = !1, this._directTarget = this._activeTargets[0];
        const Rt = pt.getEvents();
        if (Rt && Rt.length > 0)
          for (const At of Rt) this._events.push(At._clone());
        this._enableBlending = tt && tt.animationPropertiesOverride ? tt.animationPropertiesOverride.enableBlending : this._animation.enableBlending
      }
      _preparePath(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const ht = this._animation.targetPropertyPath;
        if (ht.length > 1) {
          let Lt = tt;
          for (let tt = 0; tt < ht.length - 1; tt++) {
            const pt = ht[tt];
            if (Lt = Lt[pt], void 0 === Lt) throw new Error(`Invalid property (${pt}) in property path (${ht.join(".")})`)
          }
          this._targetPath = ht[ht.length - 1], this._activeTargets[pt] = Lt
        } else this._targetPath = ht[0], this._activeTargets[pt] = tt;
        if (void 0 === this._activeTargets[pt][this._targetPath]) throw new Error(`Invalid property (${this._targetPath}) in property path (${ht.join(".")})`)
      }
      get animation() {
        return this._animation
      }
      reset() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
          if (this.gm instanceof Array) {
            let tt = 0;
            for (const pt of this.gm) void 0 !== this._originalValue[tt] && this._setValue(pt, this._activeTargets[tt], this._originalValue[tt], -1, tt), tt++
          } else void 0 !== this._originalValue[0] && this._setValue(this.gm, this._directTarget, this._originalValue[0], -1, 0);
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
      setValue(tt, pt) {
        if (this._targetIsArray)
          for (let ht = 0; ht < this.gm.length; ht++) {
            const Lt = this.gm[ht];
            this._setValue(Lt, this._activeTargets[ht], tt, pt, ht)
          } else this._setValue(this.gm, this._directTarget, tt, pt, 0)
      }
      _getOriginalValues() {
        let tt, pt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        const ht = this._activeTargets[pt];
        if (Mt.b.InheritOriginalValueFromActiveAnimations) {
          const tt = this._scene._activeAnimatables;
          for (let Lt = 0; Lt < tt.length; Lt++) {
            const Rt = tt[Lt]._runtimeAnimations;
            for (let tt = 0; tt < Rt.length; tt++) {
              const Lt = Rt[tt];
              if (Lt !== this && Lt._targetPath === this._targetPath)
                for (let tt = 0; tt < Lt._activeTargets.length; tt++)
                  if (Lt._activeTargets[tt] === ht && void 0 !== Lt._originalValue[tt]) return void(Lt._originalValue[tt] && Lt._originalValue[tt].clone ? this._originalValue[pt] = Lt._originalValue[tt].clone() : this._originalValue[pt] = Lt._originalValue[tt])
            }
          }
        }
        tt = ht.getLocalMatrix && "_matrix" === this._targetPath ? ht.getLocalMatrix() : ht[this._targetPath], tt && tt.clone ? this._originalValue[pt] = tt.clone() : this._originalValue[pt] = tt
      }
      _registerTargetForLateAnimationBinding(tt, pt) {
        const ht = tt.target;
        this._scene._registeredForLateAnimationBindings.pushNoDuplicate(ht), ht._lateAnimationHolders || (ht._lateAnimationHolders = {}), ht._lateAnimationHolders[tt.targetPath] || (ht._lateAnimationHolders[tt.targetPath] = {
          totalWeight: 0,
          totalAdditiveWeight: 0,
          animations: [],
          additiveAnimations: [],
          originalValue: pt
        }), tt.isAdditive ? (ht._lateAnimationHolders[tt.targetPath].additiveAnimations.push(tt), ht._lateAnimationHolders[tt.targetPath].totalAdditiveWeight += tt.weight) : (ht._lateAnimationHolders[tt.targetPath].animations.push(tt), ht._lateAnimationHolders[tt.targetPath].totalWeight += tt.weight)
      }
      _setValue(tt, pt, ht, Lt, Rt) {
        const bt = this._scene._animationWrites,
          Ut = this._scene._animationWriteCount++;
        let Gt = bt[Ut];
        if (Gt || (Gt = bt[Ut] = {
            runtimeAnimation: this,
            target: tt,
            weight: Lt,
            additive: !1,
            blendingFactor: 1,
            WK: !1
          }), Gt.runtimeAnimation = this, Gt.target = tt, Gt.weight = Lt, Gt.additive = this.isAdditive, Gt.WK = !1, this._currentActiveTarget = pt, this._weight = Lt, this._enableBlending && this._blendingFactor <= 1) {
          if (!this._originalBlendValue) {
            const tt = pt[this._targetPath];
            tt.clone ? this._originalBlendValue = tt.clone() : this._originalBlendValue = tt
          }
          this._originalBlendValue.m ? Mt.b.AllowMatrixDecomposeForInterpolation ? this._currentValue ? At.c.DecomposeLerpToRef(this._originalBlendValue, ht, this._blendingFactor, this._currentValue) : this._currentValue = At.c.DecomposeLerp(this._originalBlendValue, ht, this._blendingFactor) : this._currentValue ? At.c.LerpToRef(this._originalBlendValue, ht, this._blendingFactor, this._currentValue) : this._currentValue = At.c.Lerp(this._originalBlendValue, ht, this._blendingFactor) : this._currentValue = Mt.b._UniversalLerp(this._originalBlendValue, ht, this._blendingFactor);
          const Lt = tt && tt.animationPropertiesOverride ? tt.animationPropertiesOverride.blendingSpeed : this._animation.blendingSpeed;
          Gt.blendingFactor = this._blendingFactor, this._blendingFactor += Lt
        } else Gt.blendingFactor = 1, this._currentValue ? this._currentValue.Jw ? this._currentValue.Jw(ht) : this._currentValue = ht : this._currentValue = ht?.clone ? ht.clone() : ht; - 1 !== Lt ? this._registerTargetForLateAnimationBinding(this, this._originalValue[Rt]) : this._animationState.Jh === Mt.b.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT ? this._currentValue.addToRef ? this._currentValue.addToRef(this._originalValue[Rt], pt[this._targetPath]) : pt[this._targetPath] = this._originalValue[Rt] + this._currentValue : pt[this._targetPath] = this._currentValue, tt.TAt && tt.TAt(this._animation.targetProperty)
      }
      _getCorrectLoopMode() {
        if (this.gm && this.gm.animationPropertiesOverride) {
          return "MorphTarget" === this.gm.getClassName?.() && null == this.gm._animationPropertiesOverride ? this._animation.Jh : this.gm.animationPropertiesOverride.Jh
        }
        return this._animation.Jh
      }
      goToFrame(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        const ht = this._animation.getKeys();
        tt < ht[0].frame ? tt = ht[0].frame : tt > ht[ht.length - 1].frame && (tt = ht[ht.length - 1].frame);
        const Lt = this._events;
        if (Lt.length)
          for (let At = 0; At < Lt.length; At++) Lt[At].onlyOnce || (Lt[At].isDone = Lt[At].frame < tt);
        this._currentFrame = tt;
        const Rt = this._animation._interpolate(tt, this._animationState);
        this.setValue(Rt, pt)
      }
      _prepareForSpeedRatioChange(tt) {
        const pt = this._previousElapsedTime * (this._animation.framePerSecond * tt) / 1e3;
        this._absoluteFrameOffset = this._previousAbsoluteFrame - pt
      }
      animate(tt, pt, ht, Lt, Rt) {
        let At = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : -1;
        const bt = this._animation,
          Ut = bt.targetPropertyPath;
        if (!Ut || Ut.length < 1) return this._stopped = !0, !1;
        let Gt, et = !0;
        const kt = this._events;
        let mt;
        if (this._coreRuntimeAnimation) mt = ht - pt, Gt = this._coreRuntimeAnimation.currentFrame, this._currentFrame = Gt, this._animationState.repeatCount = this._coreRuntimeAnimation._animationState.repeatCount, this._animationState.highLimitValue = this._coreRuntimeAnimation._animationState.highLimitValue, this._animationState.offsetValue = this._coreRuntimeAnimation._animationState.offsetValue, this._playbackFrom = this._coreRuntimeAnimation._playbackFrom, this._playbackTo = this._coreRuntimeAnimation._playbackTo, this._playbackFrames = this._coreRuntimeAnimation._playbackFrames, this._playbackProgress = this._coreRuntimeAnimation._playbackProgress, this._playbackJumped = this._coreRuntimeAnimation._playbackJumped, this._playbackSyncRoot = this._coreRuntimeAnimation._playbackSyncRoot;
        else {
          let At;
          (pt < this._minFrame || pt > this._maxFrame) && (pt = this._minFrame), (ht < this._minFrame || ht > this._maxFrame) && (ht = this._maxFrame), mt = ht - pt;
          let Ut = tt * (bt.framePerSecond * Rt) / 1e3 + this._absoluteFrameOffset,
            Tt = 0,
            Ot = !1;
          const rt = Lt && this._animationState.Jh === Mt.b.ANIMATIONLOOPMODE_YOYO;
          if (rt) {
            const tt = (Ut - pt) / mt,
              ht = Math.sin(tt * Math.PI);
            Ut = Math.abs(ht) * mt + pt;
            const Lt = ht >= 0 ? 1 : -1;
            this._yoyoDirection !== Lt && (Ot = !0), this._yoyoDirection = Lt
          }
          if (this._previousElapsedTime = tt, this._previousAbsoluteFrame = Ut, !Lt && ht >= pt && (Ut >= mt && Rt > 0 || Ut <= 0 && Rt < 0)) et = !1, Tt = bt.evaluate(ht);
          else if (!Lt && pt >= ht && (Ut <= mt && Rt < 0 || Ut >= 0 && Rt > 0)) et = !1, Tt = bt.evaluate(pt);
          else if (this._animationState.Jh !== Mt.b.ANIMATIONLOOPMODE_CYCLE) {
            const tt = ht.toString() + pt.toString();
            if (!this._offsetsCache[tt]) {
              this._animationState.repeatCount = 0, this._animationState.Jh = Mt.b.ANIMATIONLOOPMODE_CYCLE;
              const Lt = bt._interpolate(pt, this._animationState),
                Rt = bt._interpolate(ht, this._animationState);
              switch (this._animationState.Jh = this._getCorrectLoopMode(), bt.dataType) {
                case Mt.b.ANIMATIONTYPE_FLOAT:
                  this._offsetsCache[tt] = Rt - Lt;
                  break;
                case Mt.b.ANIMATIONTYPE_QUATERNION:
                case Mt.b.ANIMATIONTYPE_VECTOR3:
                case Mt.b.ANIMATIONTYPE_VECTOR2:
                case Mt.b.ANIMATIONTYPE_SIZE:
                case Mt.b.ANIMATIONTYPE_COLOR3:
                case Mt.b.ANIMATIONTYPE_COLOR4:
                  this._offsetsCache[tt] = Rt.subtract(Lt)
              }
              this._highLimitsCache[tt] = Rt
            }
            Tt = this._highLimitsCache[tt], At = this._offsetsCache[tt]
          }
          if (void 0 === At) switch (bt.dataType) {
            case Mt.b.ANIMATIONTYPE_FLOAT:
              At = 0;
              break;
            case Mt.b.ANIMATIONTYPE_QUATERNION:
              At = Mt.m;
              break;
            case Mt.b.ANIMATIONTYPE_VECTOR3:
              At = Mt.t;
              break;
            case Mt.b.ANIMATIONTYPE_VECTOR2:
              At = Mt.r;
              break;
            case Mt.b.ANIMATIONTYPE_SIZE:
              At = Mt.o;
              break;
            case Mt.b.ANIMATIONTYPE_COLOR3:
              At = Mt.i;
              break;
            case Mt.b.ANIMATIONTYPE_COLOR4:
              At = Mt.k
          }
          const ft = this._host ? this._host.syncRoot : null;
          let Kt, it = this._playbackFrames,
            qt = !1;
          if (ft) {
            const tt = ft.toFrame - ft.fromFrame,
              ht = ft.masterFrame,
              Lt = (ht - ft.fromFrame) / tt;
            Gt = pt + mt * Lt;
            const Rt = ft.getAnimations()[0];
            if (Rt && 0 !== tt) {
              const tt = mt * Lt,
                pt = Rt._playbackTo - Rt._playbackFrom;
              if (0 !== pt && Rt._playbackFrom <= ft.fromFrame && Rt._playbackTo >= ft.toFrame) {
                it = mt * Math.round((Rt._playbackFrames - (Rt._currentFrame - Rt._playbackFrom)) / pt) + tt
              } else qt = (ht - this._playbackSyncMasterFrame) * (Rt._playbackFrames - this._playbackSyncMasterPlayed) < 0, it = tt;
              qt = qt || Rt._playbackJumped, this._playbackSyncMasterPlayed = Rt._playbackFrames, this._playbackSyncMasterFrame = ht
            }
          } else Gt = Ut > 0 && pt > ht || Ut < 0 && pt < ht ? et && 0 !== mt ? ht + Ut % mt : pt : et && 0 !== mt ? pt + Ut % mt : ht;
          if (!rt && (Rt > 0 && this.currentFrame > Gt || Rt < 0 && this.currentFrame < Gt) || rt && Ot) {
            this._onLoop();
            for (let tt = 0; tt < kt.length; tt++) kt[tt].onlyOnce || (kt[tt].isDone = !1);
            this._animationState.key = Rt > 0 ? 0 : bt.getKeys().length - 1
          }
          if (this._currentFrame = Gt, this._animationState.repeatCount = 0 === mt ? 0 : Ut / mt | 0, this._animationState.highLimitValue = Tt, this._animationState.offsetValue = At, this._playbackFrom = pt, this._playbackTo = ht, this._playbackJumped = qt, this._playbackSyncRoot = ft, ft) Kt = it;
          else if (et) Kt = rt ? Gt === pt && Ut === ht ? mt : Gt - pt : Ut;
          else {
            const tt = 0 !== mt ? Math.floor(this._playbackFrames / mt) : 0;
            Kt = (Gt === ht ? tt + 1 : tt) * mt
          }
          this._playbackFrames = Kt, this._playbackProgress = this._animationState.Jh === Mt.b.ANIMATIONLOOPMODE_CONSTANT && this._animationState.repeatCount > 0 ? mt : Kt
        }
        const Tt = bt._interpolate(Gt, this._animationState);
        if (this.setValue(Tt, At), kt.length)
          for (let Ot = 0; Ot < kt.length; Ot++)
            if (mt >= 0 && Gt >= kt[Ot].frame && kt[Ot].frame >= pt || mt < 0 && Gt <= kt[Ot].frame && kt[Ot].frame <= pt) {
              const tt = kt[Ot];
              tt.isDone || (tt.onlyOnce && (kt.splice(Ot, 1), Ot--), tt.isDone = !0, tt.action(Gt))
            } return et || (this._stopped = !0), et
      }
    }
    var jt = ht(44747);
    class lt {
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
        for (let pt = 0; pt < this._runtimeAnimations.length; pt++) {
          this._runtimeAnimations[pt]._prepareForSpeedRatioChange(tt)
        }
        this._speedRatio = tt, null !== this._goToFrame && this.goToFrame(this._goToFrame)
      }
      get elapsedTime() {
        return null === this._localDelayOffset ? 0 : this._scene._animationTime - this._localDelayOffset
      }
      constructor(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 100,
          At = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          bt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          Ut = arguments.length > 6 ? arguments[6] : void 0,
          Gt = arguments.length > 7 ? arguments[7] : void 0,
          et = arguments.length > 8 ? arguments[8] : void 0,
          kt = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          mt = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0;
        this.target = pt, this.fromFrame = ht, this.toFrame = Lt, this.loopAnimation = At, this.onAnimationEnd = Ut, this.onAnimationLoop = et, this.isAdditive = kt, this.playOrder = mt, this._localDelayOffset = null, this._pausedDelay = null, this._manualJumpDelay = null, this._runtimeAnimations = new Array, this.um = !1, this._speedRatio = 1, this._weight = -1, this._previousWeight = -1, this._syncRoot = null, this._frameToSyncFromJump = null, this._goToFrame = null, this.disposeOnEnd = !0, this.animationStarted = !1, this.onAnimationEndObservable = new Rt.c, this.onAnimationLoopObservable = new Rt.c, this._scene = tt, Gt && this.appendAnimations(pt, Gt), this._speedRatio = bt, tt._activeAnimatables.push(this)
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
      appendAnimations(tt, pt) {
        for (let ht = 0; ht < pt.length; ht++) {
          const Lt = pt[ht],
            Rt = new Ct(tt, Lt, this._scene, this);
          Rt._onLoop = () => {
            this.onAnimationLoopObservable.notifyObservers(this), this.onAnimationLoop && this.onAnimationLoop()
          }, this._runtimeAnimations.push(Rt)
        }
      }
      getAnimationByTargetProperty(tt) {
        const pt = this._runtimeAnimations;
        for (let ht = 0; ht < pt.length; ht++)
          if (pt[ht].animation.targetProperty === tt) return pt[ht].animation;
        return null
      }
      getRuntimeAnimationByTargetProperty(tt) {
        const pt = this._runtimeAnimations;
        for (let ht = 0; ht < pt.length; ht++)
          if (pt[ht].animation.targetProperty === tt) return pt[ht];
        return null
      }
      reset() {
        const tt = this._runtimeAnimations;
        for (let pt = 0; pt < tt.length; pt++) tt[pt].reset(!0);
        this._localDelayOffset = null, this._pausedDelay = null
      }
      enableBlending(tt) {
        const pt = this._runtimeAnimations;
        for (let ht = 0; ht < pt.length; ht++) pt[ht].animation.enableBlending = !0, pt[ht].animation.blendingSpeed = tt
      }
      disableBlending() {
        const tt = this._runtimeAnimations;
        for (let pt = 0; pt < tt.length; pt++) tt[pt].animation.enableBlending = !1
      }
      goToFrame(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const ht = this._runtimeAnimations;
        if (ht[0]) {
          const pt = ht[0].animation.framePerSecond;
          this._frameToSyncFromJump = this._frameToSyncFromJump ?? ht[0].currentFrame;
          const Lt = 0 === this.speedRatio ? 0 : (tt - this._frameToSyncFromJump) / pt * 1e3 / this.speedRatio;
          this._manualJumpDelay = -Lt
        }
        for (let Lt = 0; Lt < ht.length; Lt++) ht[Lt].goToFrame(tt, pt ? this._weight : -1);
        this._goToFrame = tt
      }
      get paused() {
        return this.um
      }
      pause() {
        this.um || (this.um = !0)
      }
      restart() {
        this.um = !1
      }
      _raiseOnAnimationEnd() {
        this.onAnimationEnd && this.onAnimationEnd(), this.onAnimationEndObservable.notifyObservers(this)
      }
      stop(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (tt || pt) {
          const Rt = this._scene._activeAnimatables.indexOf(this);
          if (Rt > -1) {
            const At = this._runtimeAnimations;
            for (let ht = At.length - 1; ht >= 0; ht--) {
              const Lt = At[ht];
              tt && Lt.animation.name != tt || (pt && !pt(Lt.target) || (Lt.dispose(), At.splice(ht, 1)))
            }
            0 == At.length && (ht || this._scene._activeAnimatables.splice(Rt, 1), Lt || this._raiseOnAnimationEnd())
          }
        } else {
          const tt = this._scene._activeAnimatables.indexOf(this);
          if (tt > -1) {
            ht || this._scene._activeAnimatables.splice(tt, 1);
            const pt = this._runtimeAnimations;
            for (let tt = 0; tt < pt.length; tt++) pt[tt].dispose();
            this._runtimeAnimations.length = 0, Lt || this._raiseOnAnimationEnd()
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
        if (this.um) return this.animationStarted = !1, null === this._pausedDelay && (this._pausedDelay = tt), !0;
        if (null === this._localDelayOffset ? (this._localDelayOffset = tt, this._pausedDelay = null) : null !== this._pausedDelay && (this._localDelayOffset += tt - this._pausedDelay, this._pausedDelay = null), null !== this._manualJumpDelay && (this._localDelayOffset += this.speedRatio < 0 ? -this._manualJumpDelay : this._manualJumpDelay, this._manualJumpDelay = null, this._frameToSyncFromJump = null), this._goToFrame = null, !lt.ProcessPausedAnimatables && 0 === this._weight && 0 === this._previousWeight) return !0;
        this._previousWeight = this._weight;
        let pt = !1;
        const ht = this._runtimeAnimations;
        let Lt;
        for (Lt = 0; Lt < ht.length; Lt++) {
          const Rt = ht[Lt].animate(tt - this._localDelayOffset, this.fromFrame, this.toFrame, this.loopAnimation, this._speedRatio, this._weight);
          pt = pt || Rt
        }
        if (this.animationStarted = pt, !pt) {
          if (this.disposeOnEnd)
            for (Lt = this._scene._activeAnimatables.indexOf(this), this._scene._activeAnimatables.splice(Lt, 1), Lt = 0; Lt < ht.length; Lt++) ht[Lt].dispose();
          this._raiseOnAnimationEnd(), this.disposeOnEnd && (this.onAnimationEnd = null, this.onAnimationLoop = null, this.onAnimationLoopObservable.clear(), this.onAnimationEndObservable.clear())
        }
        return pt
      }
    }

    function Xt(tt) {
      if (0 === tt.totalWeight && 0 === tt.totalAdditiveWeight) return tt.originalValue;
      let pt = 1;
      const ht = At.n.ar[0],
        Lt = At.n.ar[1],
        Rt = At.n.Quaternion[0];
      let bt = 0;
      const Ut = tt.animations[0],
        Gt = tt.originalValue;
      let et, kt = !1;
      if (tt.totalWeight < 1) et = 1 - tt.totalWeight, Gt.decompose(Lt, Rt, ht);
      else {
        if (bt = 1, pt = tt.totalWeight, et = Ut.weight / pt, 1 == et) {
          if (!tt.totalAdditiveWeight) return Ut.currentValue;
          kt = !0
        }
        Ut.currentValue.decompose(Lt, Rt, ht)
      }
      if (!kt) {
        Lt.scaleInPlace(et), ht.scaleInPlace(et), Rt.scaleInPlace(et);
        for (let Ut = bt; Ut < tt.animations.length; Ut++) {
          const bt = tt.animations[Ut];
          if (0 === bt.weight) continue;
          et = bt.weight / pt;
          const Gt = At.n.ar[2],
            kt = At.n.ar[3],
            mt = At.n.Quaternion[1];
          bt.currentValue.decompose(kt, mt, Gt), kt.scaleAndAddToRef(et, Lt), mt.scaleAndAddToRef(At.g.Dot(Rt, mt) > 0 ? et : -et, Rt), Gt.scaleAndAddToRef(et, ht)
        }
        Rt.normalize()
      }
      for (let Tt = 0; Tt < tt.additiveAnimations.length; Tt++) {
        const pt = tt.additiveAnimations[Tt];
        if (0 === pt.weight) continue;
        const bt = At.n.ar[2],
          Ut = At.n.ar[3],
          Gt = At.n.Quaternion[1];
        pt.currentValue.decompose(Ut, Gt, bt), Ut.multiplyToRef(Lt, Ut), At.s.LerpToRef(Lt, Ut, pt.weight, Lt), Rt.multiplyToRef(Gt, Gt), At.g.SlerpToRef(Rt, Gt, pt.weight, Rt), bt.scaleAndAddToRef(pt.weight, ht)
      }
      const mt = Ut ? Ut._animationState.workValue : At.n.Matrix[0].clone();
      return At.c.ComposeToRef(Lt, Rt, ht, mt), mt
    }

    function st(tt, pt) {
      if (0 === tt.totalWeight && 0 === tt.totalAdditiveWeight) return pt;
      const ht = tt.animations[0],
        Lt = tt.originalValue;
      let Rt = pt;
      if (0 === tt.totalWeight && tt.totalAdditiveWeight > 0) Rt.Jw(Lt);
      else if (1 === tt.animations.length) {
        if (At.g.SlerpToRef(Lt, ht.currentValue, Math.min(1, tt.totalWeight), Rt), 0 === tt.totalAdditiveWeight) return Rt
      } else if (tt.animations.length > 1) {
        let ht, bt, Ut = 1;
        if (tt.totalWeight < 1) {
          const pt = 1 - tt.totalWeight;
          ht = [], bt = [], ht.push(Lt), bt.push(pt)
        } else {
          if (2 === tt.animations.length && (At.g.SlerpToRef(tt.animations[0].currentValue, tt.animations[1].currentValue, tt.animations[1].weight / tt.totalWeight, pt), 0 === tt.totalAdditiveWeight)) return pt;
          ht = [], bt = [], Ut = tt.totalWeight
        }
        for (let pt = 0; pt < tt.animations.length; pt++) {
          const Lt = tt.animations[pt];
          ht.push(Lt.currentValue), bt.push(Lt.weight / Ut)
        }
        let Gt = 0;
        for (let tt = 0; tt < ht.length;) tt ? (Gt += bt[tt], At.g.SlerpToRef(Rt, ht[tt], bt[tt] / Gt, Rt), tt++) : (At.g.SlerpToRef(ht[tt], ht[tt + 1], bt[tt + 1] / (bt[tt] + bt[tt + 1]), pt), Rt = pt, Gt = bt[tt] + bt[tt + 1], tt += 2)
      }
      for (let bt = 0; bt < tt.additiveAnimations.length; bt++) {
        const pt = tt.additiveAnimations[bt];
        0 !== pt.weight && (Rt.multiplyToRef(pt.currentValue, At.n.Quaternion[0]), At.g.SlerpToRef(Rt, At.n.Quaternion[0], pt.weight, Rt))
      }
      return Rt
    }

    function dt(tt, pt) {
      pt && (pt.prototype.copyAnimationRange = function(tt, pt, ht) {
        let Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        0 === this.animations.length && (this.animations.push(new Mt.b(this.name, "_matrix", tt.animations[0].framePerSecond, Mt.b.ANIMATIONTYPE_MATRIX, 0)), this.animations[0].setKeys([]));
        const At = tt.animations[0].getRange(pt);
        if (!At) return !1;
        const bt = At.from,
          Ut = At.to,
          Gt = tt.animations[0].getKeys(),
          et = tt.length,
          kt = tt.getParent(),
          mt = this.getParent(),
          Tt = Lt && kt && et && this.length && et !== this.length,
          Ot = Tt && mt && kt ? mt.length / kt.length : 1,
          rt = Lt && !mt && Rt && (1 !== Rt.x || 1 !== Rt.y || 1 !== Rt.z),
          ft = this.animations[0].getKeys();
        let Kt, it, qt;
        for (let ot = 0, It = Gt.length; ot < It; ot++) Kt = Gt[ot], Kt.frame >= bt && Kt.frame <= Ut && (Lt ? (qt = Kt.value.clone(), Tt ? (it = qt.getTranslation(), qt.setTranslation(it.scaleInPlace(Ot))) : rt && Rt ? (it = qt.getTranslation(), qt.setTranslation(it.multiplyInPlace(Rt))) : qt = Kt.value) : qt = Kt.value, ft.push({
          frame: Kt.frame + ht,
          value: qt
        }));
        return this.animations[0].createRange(pt, bt + ht, Ut + ht), !0
      }), tt && (tt.prototype._animate = function(tt) {
        const pt = this._animationWrites,
          ht = this._animationWriteCount;
        let Lt = 0;
        for (let At = this._animationStepWriteCount; At < ht; At++) {
          const tt = pt[At];
          tt.WK && -1 === tt.weight || (tt.WK = !0, pt[At] = pt[Lt], pt[Lt] = tt, Lt++)
        }
        for (let At = Lt; At < ht; At++) {
          const tt = pt[At];
          tt.runtimeAnimation = null, tt.target = null
        }
        if (this._animationWriteCount = Lt, this._animationStepWriteCount = 0, this._animationStepEvaluated = !1, !this.animationsEnabled) return;
        const Rt = jt.b.Now;
        if (!this._animationTimeLast) {
          if (this._pendingData.length > 0) return;
          this._animationTimeLast = Rt
        }
        this.deltaTime = void 0 !== tt ? tt : this.useConstantAnimationDeltaTime ? 16 : (Rt - this._animationTimeLast) * this.animationTimeScale, this._animationTimeLast = Rt;
        const bt = this._activeAnimatables;
        if (0 === bt.length) return;
        this._animationTime += this.deltaTime;
        const Ut = this._animationTime;
        this._animationStepEvaluated = !0;
        for (let At = 0; At < bt.length; At++) {
          const tt = bt[At];
          !tt._animate(Ut) && tt.disposeOnEnd && At--
        }! function(tt) {
          if (tt._registeredForLateAnimationBindings.length) {
            for (let pt = 0; pt < tt._registeredForLateAnimationBindings.length; pt++) {
              const ht = tt._registeredForLateAnimationBindings.data[pt];
              for (const tt in ht._lateAnimationHolders) {
                const pt = ht._lateAnimationHolders[tt],
                  Lt = pt.animations[0],
                  Rt = pt.originalValue;
                if (void 0 === Rt || null === Rt) continue;
                const bt = Mt.b.AllowMatrixDecomposeForInterpolation && Rt.m;
                let Ut = ht[tt];
                if (bt) Ut = Xt(pt);
                else if (void 0 !== Rt.w) Ut = st(pt, Ut || At.g.Identity());
                else {
                  let tt = 0,
                    ht = 1;
                  const At = Lt && Lt._animationState.Jh === Mt.b.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT;
                  if (pt.totalWeight < 1) Ut = At ? Rt.clone ? Rt.clone() : Rt : Lt && Rt.scale ? Rt.scale(1 - pt.totalWeight) : Lt ? Rt * (1 - pt.totalWeight) : Rt.clone ? Rt.clone() : Rt;
                  else if (Lt) {
                    ht = pt.totalWeight;
                    const bt = Lt.weight / ht;
                    Ut = 1 !== bt ? Lt.currentValue.scale ? Lt.currentValue.scale(bt) : Lt.currentValue * bt : (pt.animations.length > 1 || pt.additiveAnimations.length > 0) && Lt.currentValue.clone ? Lt.currentValue.clone() : Lt.currentValue, At && (Ut.addToRef ? Ut.addToRef(Rt, Ut) : Ut += Rt), tt = 1
                  }
                  for (let Lt = tt; Lt < pt.animations.length; Lt++) {
                    const tt = pt.animations[Lt],
                      Rt = tt.weight / ht;
                    Rt && (tt.currentValue.scaleAndAddToRef ? tt.currentValue.scaleAndAddToRef(Rt, Ut) : Ut += tt.currentValue * Rt)
                  }
                  for (let Lt = 0; Lt < pt.additiveAnimations.length; Lt++) {
                    const tt = pt.additiveAnimations[Lt],
                      ht = tt.weight;
                    ht && (tt.currentValue.scaleAndAddToRef ? tt.currentValue.scaleAndAddToRef(ht, Ut) : Ut += tt.currentValue * ht)
                  }
                }
                ht[tt] = Ut
              }
              ht._lateAnimationHolders = {}
            }
            tt._registeredForLateAnimationBindings.reset()
          }
        }(this), this._animationStepWriteCount = this._animationWriteCount
      }, tt.prototype.sortActiveAnimatables = function() {
        this._activeAnimatables.sort(((tt, pt) => tt.playOrder - pt.playOrder))
      }, tt.prototype.beginWeightedAnimation = function(tt, pt, ht) {
        let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          Rt = arguments.length > 4 ? arguments[4] : void 0,
          At = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          bt = arguments.length > 6 ? arguments[6] : void 0,
          Ut = arguments.length > 7 ? arguments[7] : void 0,
          Gt = arguments.length > 8 ? arguments[8] : void 0,
          et = arguments.length > 9 ? arguments[9] : void 0,
          kt = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const mt = this.beginAnimation(tt, pt, ht, Rt, At, bt, Ut, !1, Gt, et, kt);
        return mt.weight = Lt, mt
      }, tt.prototype.beginAnimation = function(tt, pt, ht, Lt) {
        let Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
          At = arguments.length > 5 ? arguments[5] : void 0,
          bt = arguments.length > 6 ? arguments[6] : void 0,
          Ut = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          Gt = arguments.length > 8 ? arguments[8] : void 0,
          et = arguments.length > 9 ? arguments[9] : void 0,
          kt = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        if (Rt < 0) {
          const tt = pt;
          pt = ht, ht = tt, Rt = -Rt
        }
        pt > ht && (Rt = -Rt), Ut && this.stopAnimation(tt, void 0, Gt), bt || (bt = new lt(this, tt, pt, ht, Lt, Rt, At, void 0, et, kt));
        const mt = !Gt || Gt(tt);
        if (tt.animations && mt && bt.appendAnimations(tt, tt.animations), tt.getAnimatables) {
          const kt = tt.getAnimatables();
          for (let tt = 0; tt < kt.length; tt++) this.beginAnimation(kt[tt], pt, ht, Lt, Rt, At, bt, Ut, Gt, et)
        }
        return bt.reset(), bt
      }, tt.prototype.beginHierarchyAnimation = function(tt, pt, ht, Lt, Rt) {
        let At = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          bt = arguments.length > 6 ? arguments[6] : void 0,
          Ut = arguments.length > 7 ? arguments[7] : void 0,
          Gt = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          et = arguments.length > 9 ? arguments[9] : void 0,
          kt = arguments.length > 11 && void 0 !== arguments[11] && arguments[11];
        const mt = tt.getDescendants(pt),
          Tt = [];
        Tt.push(this.beginAnimation(tt, ht, Lt, Rt, At, bt, Ut, Gt, et, void 0, kt));
        for (const Ot of mt) Tt.push(this.beginAnimation(Ot, ht, Lt, Rt, At, bt, Ut, Gt, et, void 0, kt));
        return Tt
      }, tt.prototype.beginDirectAnimation = function(tt, pt, ht, Lt, Rt) {
        let At = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1;
        if (At < 0) {
          const tt = ht;
          ht = Lt, Lt = tt, At = -At
        }
        ht > Lt && (At = -At);
        return new lt(this, tt, ht, Lt, Rt, At, arguments.length > 6 ? arguments[6] : void 0, pt, arguments.length > 7 ? arguments[7] : void 0, arguments.length > 8 && void 0 !== arguments[8] && arguments[8])
      }, tt.prototype.beginDirectHierarchyAnimation = function(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt) {
        let et = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
        const kt = tt.getDescendants(pt),
          mt = [];
        mt.push(this.beginDirectAnimation(tt, ht, Lt, Rt, At, bt, Ut, Gt, et));
        for (const Tt of kt) mt.push(this.beginDirectAnimation(Tt, ht, Lt, Rt, At, bt, Ut, Gt, et));
        return mt
      }, tt.prototype.getAnimatableByTarget = function(tt) {
        for (let pt = 0; pt < this._activeAnimatables.length; pt++)
          if (this._activeAnimatables[pt].target === tt) return this._activeAnimatables[pt];
        return null
      }, tt.prototype.getAllAnimatablesByTarget = function(tt) {
        const pt = [];
        for (let ht = 0; ht < this._activeAnimatables.length; ht++) this._activeAnimatables[ht].target === tt && pt.push(this._activeAnimatables[ht]);
        return pt
      }, tt.prototype.stopAnimation = function(tt, pt, ht) {
        const Lt = this.getAllAnimatablesByTarget(tt);
        for (const Rt of Lt) Rt.stop(pt, ht)
      }, tt.prototype.stopAllAnimations = function() {
        if (this._activeAnimatables) {
          for (let tt = 0; tt < this._activeAnimatables.length; tt++) this._activeAnimatables[tt].stop(void 0, void 0, !0);
          this._activeAnimatables.length = 0
        }
        for (const tt of this.animationGroups) tt.stop()
      })
    }
    lt.ProcessPausedAnimatables = !1;
    var Wt, ut = ht(41239),
      Pt = ht(45047),
      gt = ht(44716);
    class Ft extends Pt.c {
      get _matrix() {
        return this._compose(), this._localMatrix
      }
      set _matrix(tt) {
        (tt.updateFlag !== this._localMatrix.updateFlag || this._needToCompose) && (this._needToCompose = !1, this._localMatrix.Jw(tt), this._markAsDirtyAndDecompose())
      }
      constructor(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          bt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          Ut = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        super(tt, pt.bJ(), !1), this.name = tt, this.children = [], this.animations = [], this._index = null, this._scalingDeterminant = 1, this._needToDecompose = !0, this._needToCompose = !1, this._linkedTransformNode = null, this._waitingTransformNodeId = null, this._waitingTransformNodeUniqueId = null, this._skeleton = pt, this._localMatrix = Lt?.clone() ?? At.c.Identity(), this._restMatrix = Rt ?? this._localMatrix.clone(), this._bindMatrix = bt ?? this._localMatrix.clone(), this._index = Ut, this._absoluteMatrix = new At.c, this._absoluteBindMatrix = new At.c, this._absoluteInverseBindMatrix = new At.c, this._finalMatrix = new At.c, pt.bones.push(this), this.setParent(ht, !1), this._updateAbsoluteBindMatrices()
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
        let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (this.parent !== tt) {
          if (this.parent) {
            const tt = this.parent.children.indexOf(this); - 1 !== tt && this.parent.children.splice(tt, 1)
          }
          this._parentNode = tt, this.parent && this.parent.children.push(this), pt && this._updateAbsoluteBindMatrices(), this.TAt()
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
        this._restMatrix.Jw(tt)
      }
      setRestPose(tt) {
        this.setRestMatrix(tt)
      }
      getBindPose() {
        return this.getBindMatrix()
      }
      setBindMatrix(tt) {
        this.kLt(tt)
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
          const tt = At.n.ar[0],
            pt = At.n.Quaternion[0],
            ht = At.n.ar[1];
          this.getRestMatrix().decompose(tt, pt, ht), this._linkedTransformNode.position.Jw(ht), this._linkedTransformNode.rotationQuaternion = this._linkedTransformNode.rotationQuaternion ?? At.g.Identity(), this._linkedTransformNode.rotationQuaternion.Jw(pt), this._linkedTransformNode.sm.Jw(tt)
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
        return this._decompose(), this.CRt
      }
      set position(tt) {
        this._decompose(), this.CRt.Jw(tt), this._markAsDirtyAndCompose()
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
      get sm() {
        return this.getScale()
      }
      set sm(tt) {
        this.setScale(tt)
      }
      get animationPropertiesOverride() {
        return this._skeleton.animationPropertiesOverride
      }
      _decompose() {
        this._needToDecompose && (this._needToDecompose = !1, this._localScaling || (this._localScaling = At.s.Zero(), this._localRotation = At.g.Zero(), this.CRt = At.s.Zero()), this._localMatrix.decompose(this._localScaling, this._localRotation, this.CRt))
      }
      _compose() {
        this._needToCompose && (this._localScaling ? (this._needToCompose = !1, At.c.ComposeToRef(this._localScaling, this._localRotation, this.CRt, this._localMatrix)) : this._needToCompose = !1)
      }
      kLt(tt) {
        let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          ht = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._bindMatrix.Jw(tt), pt && this._updateAbsoluteBindMatrices(), ht ? this._matrix = tt : this.TAt()
      }
      _updateAbsoluteBindMatrices(tt) {
        let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (tt || (tt = this._bindMatrix), this.parent ? tt.multiplyToRef(this.parent._absoluteBindMatrix, this._absoluteBindMatrix) : this._absoluteBindMatrix.Jw(tt), this._absoluteBindMatrix.invertToRef(this._absoluteInverseBindMatrix), pt)
          for (let ht = 0; ht < this.children.length; ht++) this.children[ht]._updateAbsoluteBindMatrices();
        this._scalingDeterminant = this._absoluteBindMatrix.determinant() < 0 ? -1 : 1
      }
      TAt() {
        return this._currentRenderId++, this._childUpdateId++, this._skeleton._markAsDirty(), this
      }
      _markAsDirtyAndCompose() {
        this.TAt(), this._needToCompose = !0
      }
      _markAsDirtyAndDecompose() {
        this.TAt(), this._needToDecompose = !0
      }
      _updatePosition(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          ht = arguments.length > 2 ? arguments[2] : void 0,
          Lt = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const Rt = this.getLocalMatrix();
        if (0 == pt) Lt ? (Rt.addAtIndex(12, tt.x), Rt.addAtIndex(13, tt.y), Rt.addAtIndex(14, tt.z)) : Rt.setTranslationFromFloats(tt.x, tt.y, tt.z);
        else {
          const pt = Ft._TmpMats[0],
            bt = Ft._TmpVecs[0];
          this.parent ? (pt.Jw(this.parent.getAbsoluteMatrix()), ht && pt.multiplyToRef(ht.getWorldMatrix(), pt)) : At.c.IdentityToRef(pt), Lt && pt.setTranslationFromFloats(0, 0, 0), pt.invert(), At.s.TransformCoordinatesToRef(tt, pt, bt), Lt ? (Rt.addAtIndex(12, bt.x), Rt.addAtIndex(13, bt.y), Rt.addAtIndex(14, bt.z)) : Rt.setTranslationFromFloats(bt.x, bt.y, bt.z)
        }
        this._markAsDirtyAndDecompose()
      }
      translate(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          ht = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(tt, pt, ht, !0)
      }
      setPosition(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          ht = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(tt, pt, ht, !1)
      }
      setAbsolutePosition(tt, pt) {
        this.setPosition(tt, 1, pt)
      }
      scale(tt, pt, ht) {
        let Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const Rt = this.getLocalMatrix(),
          bt = Ft._TmpMats[0];
        At.c.ScalingToRef(tt, pt, ht, bt), bt.multiplyToRef(Rt, Rt), bt.invert();
        for (const At of this.children) {
          const Lt = At.getLocalMatrix();
          Lt.multiplyToRef(bt, Lt), Lt.multiplyAtIndex(12, tt), Lt.multiplyAtIndex(13, pt), Lt.multiplyAtIndex(14, ht), At._markAsDirtyAndDecompose()
        }
        if (this._markAsDirtyAndDecompose(), Lt)
          for (const At of this.children) At.scale(tt, pt, ht, Lt)
      }
      setScale(tt) {
        this._decompose(), this._localScaling.Jw(tt), this._markAsDirtyAndCompose()
      }
      getScale() {
        return this._decompose(), this._localScaling
      }
      getScaleToRef(tt) {
        this._decompose(), tt.Jw(this._localScaling)
      }
      setYawPitchRoll(tt, pt, ht) {
        let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Rt = arguments.length > 4 ? arguments[4] : void 0;
        if (0 === Lt) {
          const bt = Ft._TmpQuat;
          return At.g.RotationYawPitchRollToRef(tt, pt, ht, bt), void this.setRotationQuaternion(bt, Lt, Rt)
        }
        const bt = Ft._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(bt, Rt)) return;
        const Ut = Ft._TmpMats[1];
        At.c.RotationYawPitchRollToRef(tt, pt, ht, Ut), bt.multiplyToRef(Ut, Ut), this._rotateWithMatrix(Ut, Lt, Rt)
      }
      rotate(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Lt = arguments.length > 3 ? arguments[3] : void 0;
        const Rt = Ft._TmpMats[0];
        Rt.setTranslationFromFloats(0, 0, 0), At.c.RotationAxisToRef(tt, pt, Rt), this._rotateWithMatrix(Rt, ht, Lt)
      }
      setAxisAngle(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Lt = arguments.length > 3 ? arguments[3] : void 0;
        if (0 === ht) {
          const Rt = Ft._TmpQuat;
          return At.g.RotationAxisToRef(tt, pt, Rt), void this.setRotationQuaternion(Rt, ht, Lt)
        }
        const Rt = Ft._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(Rt, Lt)) return;
        const bt = Ft._TmpMats[1];
        At.c.RotationAxisToRef(tt, pt, bt), Rt.multiplyToRef(bt, bt), this._rotateWithMatrix(bt, ht, Lt)
      }
      setRotation(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          ht = arguments.length > 2 ? arguments[2] : void 0;
        this.setYawPitchRoll(tt.y, tt.x, tt.z, pt, ht)
      }
      setRotationQuaternion(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          ht = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === pt) return this._decompose(), this._localRotation.Jw(tt), void this._markAsDirtyAndCompose();
        const Lt = Ft._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(Lt, ht)) return;
        const Rt = Ft._TmpMats[1];
        At.c.FromQuaternionToRef(tt, Rt), Lt.multiplyToRef(Rt, Rt), this._rotateWithMatrix(Rt, pt, ht)
      }
      setRotationMatrix(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          ht = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === pt) {
          const Lt = Ft._TmpQuat;
          return At.g.FromRotationMatrixToRef(tt, Lt), void this.setRotationQuaternion(Lt, pt, ht)
        }
        const Lt = Ft._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(Lt, ht)) return;
        const Rt = Ft._TmpMats[1];
        Rt.Jw(tt), Lt.multiplyToRef(tt, Rt), this._rotateWithMatrix(Rt, pt, ht)
      }
      _rotateWithMatrix(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          ht = arguments.length > 2 ? arguments[2] : void 0;
        const Lt = this.getLocalMatrix(),
          Rt = Lt.m[12],
          At = Lt.m[13],
          bt = Lt.m[14],
          Ut = this.getParent(),
          Gt = Ft._TmpMats[3],
          et = Ft._TmpMats[4];
        Ut && 1 == pt ? (ht ? (Gt.Jw(ht.getWorldMatrix()), Ut.getAbsoluteMatrix().multiplyToRef(Gt, Gt)) : Gt.Jw(Ut.getAbsoluteMatrix()), et.Jw(Gt), et.invert(), Lt.multiplyToRef(Gt, Lt), Lt.multiplyToRef(tt, Lt), Lt.multiplyToRef(et, Lt)) : 1 == pt && ht ? (Gt.Jw(ht.getWorldMatrix()), et.Jw(Gt), et.invert(), Lt.multiplyToRef(Gt, Lt), Lt.multiplyToRef(tt, Lt), Lt.multiplyToRef(et, Lt)) : Lt.multiplyToRef(tt, Lt), Lt.setTranslationFromFloats(Rt, At, bt), this._markAsDirtyAndDecompose()
      }
      _getAbsoluteInverseMatrixUnscaledToRef(tt, pt) {
        const ht = Ft._TmpMats[2];
        return tt.Jw(this.getAbsoluteMatrix()), pt ? (tt.multiplyToRef(pt.getWorldMatrix(), tt), At.c.ScalingToRef(pt.sm.x, pt.sm.y, pt.sm.z, ht)) : At.c.IdentityToRef(ht), tt.invert(), !isNaN(tt.m[0]) && (ht.multiplyAtIndex(0, this._scalingDeterminant), tt.multiplyToRef(ht, tt), !0)
      }
      EY() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const ht = At.s.Zero();
        return this.getPositionToRef(tt, pt, ht), ht
      }
      getPositionToRef() {
        let tt = arguments.length > 1 ? arguments[1] : void 0,
          pt = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) {
          const tt = this.getLocalMatrix();
          pt.x = tt.m[12], pt.y = tt.m[13], pt.z = tt.m[14]
        } else {
          const ht = Ft._TmpMats[0].Jw(this.getAbsoluteMatrix());
          tt && ht.multiplyToRef(tt.getWorldMatrix(), ht), pt.x = ht.m[12], pt.y = ht.m[13], pt.z = ht.m[14]
        }
      }
      getAbsolutePosition() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        const pt = At.s.Zero();
        return this.getPositionToRef(1, tt, pt), pt
      }
      getAbsolutePositionToRef(tt, pt) {
        this.getPositionToRef(1, tt, pt)
      }
      computeAbsoluteMatrices() {
        if (this._compose(), this.parent) this._localMatrix.multiplyToRef(this.parent._absoluteMatrix, this._absoluteMatrix);
        else {
          this._absoluteMatrix.Jw(this._localMatrix);
          const tt = this._skeleton.getPoseMatrix();
          tt && this._absoluteMatrix.multiplyToRef(tt, this._absoluteMatrix)
        }
        const tt = this.children,
          pt = tt.length;
        for (let ht = 0; ht < pt; ht++) tt[ht].computeAbsoluteMatrices()
      }
      computeAbsoluteTransforms() {
        this.computeAbsoluteMatrices()
      }
      jpt(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const ht = At.s.Zero();
        return this.getDirectionToRef(tt, pt, ht), ht
      }
      getDirectionToRef(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          ht = arguments.length > 2 ? arguments[2] : void 0;
        const Lt = Ft._TmpMats[0].Jw(this.getAbsoluteMatrix());
        pt && Lt.multiplyToRef(pt.getWorldMatrix(), Lt), At.s.TransformNormalToRef(tt, Lt, ht), ht.normalize()
      }
      getRotation() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const ht = At.s.Zero();
        return this.getRotationToRef(tt, pt, ht), ht
      }
      getRotationToRef() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          ht = arguments.length > 2 ? arguments[2] : void 0;
        const Lt = Ft._TmpQuat;
        this.getRotationQuaternionToRef(tt, pt, Lt), Lt.toEulerAnglesToRef(ht)
      }
      getRotationQuaternion() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const ht = At.g.Identity();
        return this.getRotationQuaternionToRef(tt, pt, ht), ht
      }
      getRotationQuaternionToRef() {
        let tt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          pt = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this._decompose(), pt.Jw(this._localRotation);
        else {
          const ht = Ft._TmpMats[0],
            Lt = this.getAbsoluteMatrix();
          tt ? Lt.multiplyToRef(tt.getWorldMatrix(), ht) : ht.Jw(Lt), ht.multiplyAtIndex(0, this._scalingDeterminant), ht.multiplyAtIndex(1, this._scalingDeterminant), ht.multiplyAtIndex(2, this._scalingDeterminant), ht.decompose(void 0, pt, void 0)
        }
      }
      getRotationMatrix() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          pt = arguments.length > 1 ? arguments[1] : void 0;
        const ht = At.c.Identity();
        return this.getRotationMatrixToRef(tt, pt, ht), ht
      }
      getRotationMatrixToRef() {
        let tt = arguments.length > 1 ? arguments[1] : void 0,
          pt = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this.getLocalMatrix().getRotationMatrixToRef(pt);
        else {
          const ht = Ft._TmpMats[0],
            Lt = this.getAbsoluteMatrix();
          tt ? Lt.multiplyToRef(tt.getWorldMatrix(), ht) : ht.Jw(Lt), ht.multiplyAtIndex(0, this._scalingDeterminant), ht.multiplyAtIndex(1, this._scalingDeterminant), ht.multiplyAtIndex(2, this._scalingDeterminant), ht.getRotationMatrixToRef(pt)
        }
      }
      getAbsolutePositionFromLocal(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const ht = At.s.Zero();
        return this.getAbsolutePositionFromLocalToRef(tt, pt, ht), ht
      }
      getAbsolutePositionFromLocalToRef(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          ht = arguments.length > 2 ? arguments[2] : void 0;
        const Lt = Ft._TmpMats[0].Jw(this.getAbsoluteMatrix());
        pt && Lt.multiplyToRef(pt.getWorldMatrix(), Lt), At.s.TransformCoordinatesToRef(tt, Lt, ht)
      }
      getLocalPositionFromAbsolute(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const ht = At.s.Zero();
        return this.getLocalPositionFromAbsoluteToRef(tt, pt, ht), ht
      }
      getLocalPositionFromAbsoluteToRef(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          ht = arguments.length > 2 ? arguments[2] : void 0;
        const Lt = Ft._TmpMats[0].Jw(this.getAbsoluteMatrix());
        pt && Lt.multiplyToRef(pt.getWorldMatrix(), Lt), Lt.invert(), At.s.TransformCoordinatesToRef(tt, Lt, ht)
      }
      setCurrentPoseAsRest() {
        this.setRestMatrix(this.getLocalMatrix())
      }
      dispose() {
        this._linkedTransformNode = null;
        const tt = this._skeleton.bones.indexOf(this);
        if (-1 !== tt && this._skeleton.bones.splice(tt, 1), this._parentNode && this._parentNode.children) {
          const tt = this._parentNode.children,
            pt = tt.indexOf(this); - 1 !== pt && tt.splice(pt, 1)
        }
        super.dispose()
      }
    }
    Ft._TmpVecs = (0, ut.c)(2, At.s.Zero), Ft._TmpQuat = At.g.Identity(), Ft._TmpMats = (0, ut.c)(5, At.c.Identity), (Wt = Ft.prototype).copyAnimationRange ?? (Wt.copyAnimationRange = (0, gt.j)("Bone", "copyAnimationRange"));
    var nt = ht(44923);
    let vt = !1;
    var Zt = ht(44800),
      yt = ht(45161),
      Nt = ht(45170),
      wt = ht(45164),
      xt = ht(44960);

    function Ht(tt, pt) {
      const ht = (0, Ot.RandomRange)(0, 1);
      kt.e.LerpToRef(pt.color1, pt.color2, ht, tt.color)
    }

    function Vt(tt, pt) {
      pt.colorDead.subtractToRef(tt.color, pt._colorDiff), pt._colorDiff.scaleToRef(1 / tt.lifeTime, tt.colorStep)
    }

    function ct(tt, pt) {
      tt._properties.currentColorGradient = pt._colorGradients[0], tt._properties.currentColorGradient.getColorToRef(tt.color), tt._properties.currentColor1.Jw(tt.color), pt._colorGradients.length > 1 ? pt._colorGradients[1].getColorToRef(tt._properties.currentColor2) : tt._properties.currentColor2.Jw(tt.color)
    }

    function zt(tt, pt) {
      const ht = pt._colorGradients;
      Lt.i.GetCurrentGradient(pt._ratio, ht, ((pt, ht, Lt) => {
        pt !== tt._properties.currentColorGradient && (tt._properties.currentColor1.Jw(tt._properties.currentColor2), ht.getColorToRef(tt._properties.currentColor2), tt._properties.currentColorGradient = pt), kt.e.LerpToRef(tt._properties.currentColor1, tt._properties.currentColor2, Lt, tt.color), tt.color.a < 0 && (tt.color.a = 0)
      }))
    }

    function Et(tt, pt) {
      tt.colorStep.scaleToRef(pt._scaledUpdateSpeed, pt._scaledColorStep), tt.color.addInPlace(pt._scaledColorStep), tt.color.a < 0 && (tt.color.a = 0)
    }

    function St(tt, pt) {
      Lt.i.GetCurrentGradient(pt._ratio, pt._angularSpeedGradients, ((pt, ht, Lt) => {
        pt !== tt._properties.currentAngularSpeedGradient && (tt._properties.currentAngularSpeed1 = tt._properties.currentAngularSpeed2, tt._properties.currentAngularSpeed2 = ht.getFactor(), tt._properties.currentAngularSpeedGradient = pt), tt.angularSpeed = (0, Ot.Lerp)(tt._properties.currentAngularSpeed1, tt._properties.currentAngularSpeed2, Lt)
      }))
    }

    function Jt(tt, pt) {
      tt.angle += tt.angularSpeed * pt._scaledUpdateSpeed
    }

    function tp(tt, pt) {
      pt.particleEmitterType.startDirectionFunction(pt._emitterWorldMatrix, tt.direction, tt, pt.isLocal, pt._emitterInverseWorldMatrix)
    }

    function pp(tt, pt) {
      pt.startDirectionFunction(pt._emitterWorldMatrix, tt.direction, tt, pt.isLocal)
    }

    function hp(tt, pt) {
      tt._properties.currentVelocityGradient = pt._velocityGradients[0], tt._properties.currentVelocity1 = tt._properties.currentVelocityGradient.getFactor(), pt._velocityGradients.length > 1 ? tt._properties.currentVelocity2 = pt._velocityGradients[1].getFactor() : tt._properties.currentVelocity2 = tt._properties.currentVelocity1
    }

    function Lp(tt, pt) {
      tt._properties.currentLimitVelocityGradient = pt._limitVelocityGradients[0], tt._properties.currentLimitVelocity1 = tt._properties.currentLimitVelocityGradient.getFactor(), pt._limitVelocityGradients.length > 1 ? tt._properties.currentLimitVelocity2 = pt._limitVelocityGradients[1].getFactor() : tt._properties.currentLimitVelocity2 = tt._properties.currentLimitVelocity1
    }

    function Rp(tt, pt) {
      Lt.i.GetCurrentGradient(pt._ratio, pt._velocityGradients, ((pt, ht, Lt) => {
        pt !== tt._properties.currentVelocityGradient && (tt._properties.currentVelocity1 = tt._properties.currentVelocity2, tt._properties.currentVelocity2 = ht.getFactor(), tt._properties.currentVelocityGradient = pt), tt._properties.directionScale *= (0, Ot.Lerp)(tt._properties.currentVelocity1, tt._properties.currentVelocity2, Lt)
      }))
    }

    function Ap(tt, pt) {
      Lt.i.GetCurrentGradient(pt._ratio, pt._limitVelocityGradients, ((ht, Lt, Rt) => {
        ht !== tt._properties.currentLimitVelocityGradient && (tt._properties.currentLimitVelocity1 = tt._properties.currentLimitVelocity2, tt._properties.currentLimitVelocity2 = Lt.getFactor(), tt._properties.currentLimitVelocityGradient = ht);
        const At = (0, Ot.Lerp)(tt._properties.currentLimitVelocity1, tt._properties.currentLimitVelocity2, Rt);
        tt.direction.length() > At && tt.direction.scaleInPlace(pt.limitVelocityDamping)
      }))
    }

    function bp(tt) {
      tt.direction.scaleToRef(tt._properties.directionScale, tt._properties.scaledDirection)
    }

    function Up(tt, pt) {
      pt.particleEmitterType.startPositionFunction(pt._emitterWorldMatrix, tt.position, tt, pt.isLocal)
    }

    function Gp(tt, pt) {
      pt.startPositionFunction(pt._emitterWorldMatrix, tt.position, tt, pt.isLocal)
    }

    function ep(tt, pt) {
      tt._properties.localPosition ? tt._properties.localPosition.Jw(tt.position) : tt._properties.localPosition = tt.position.clone(), At.s.TransformCoordinatesToRef(tt._properties.localPosition, pt._emitterWorldMatrix, tt.position)
    }

    function kp(tt, pt) {
      pt.isLocal && tt._properties.localPosition ? (tt._properties.localPosition.addInPlace(tt._properties.scaledDirection), At.s.TransformCoordinatesToRef(tt._properties.localPosition, pt._emitterWorldMatrix, tt.position)) : tt.position.addInPlace(tt._properties.scaledDirection)
    }

    function mp(tt, pt) {
      tt._properties.currentDragGradient = pt._dragGradients[0], tt._properties.currentDrag1 = tt._properties.currentDragGradient.getFactor(), pt._dragGradients.length > 1 ? tt._properties.currentDrag2 = pt._dragGradients[1].getFactor() : tt._properties.currentDrag2 = tt._properties.currentDrag1
    }

    function Tp(tt, pt) {
      Lt.i.GetCurrentGradient(pt._ratio, pt._dragGradients, ((pt, ht, Lt) => {
        pt !== tt._properties.currentDragGradient && (tt._properties.currentDrag1 = tt._properties.currentDrag2, tt._properties.currentDrag2 = ht.getFactor(), tt._properties.currentDragGradient = pt);
        const Rt = (0, Ot.Lerp)(tt._properties.currentDrag1, tt._properties.currentDrag2, Lt);
        tt._properties.scaledDirection.scaleInPlace(1 - Rt)
      }))
    }

    function Op(tt, pt) {
      tt._properties.randomNoiseCoordinates1 && tt._properties.randomNoiseCoordinates2 ? (tt._properties.randomNoiseCoordinates1.MLt(Math.random(), Math.random(), Math.random()), tt._properties.randomNoiseCoordinates2.MLt(Math.random(), Math.random(), Math.random())) : (tt._properties.randomNoiseCoordinates1 = new At.s(Math.random(), Math.random(), Math.random()), tt._properties.randomNoiseCoordinates2 = new At.s(Math.random(), Math.random(), Math.random()))
    }

    function rp(tt, pt) {
      const ht = pt._noiseTextureData,
        Lt = pt._noiseTextureSize;
      if (ht && Lt && tt._properties.randomNoiseCoordinates1 && tt._properties.randomNoiseCoordinates2) {
        const Rt = pt._fetchR(tt._properties.randomNoiseCoordinates1.x, tt._properties.randomNoiseCoordinates1.y, Lt.width, Lt.height, ht),
          bt = pt._fetchR(tt._properties.randomNoiseCoordinates1.z, tt._properties.randomNoiseCoordinates2.x, Lt.width, Lt.height, ht),
          Ut = pt._fetchR(tt._properties.randomNoiseCoordinates2.y, tt._properties.randomNoiseCoordinates2.z, Lt.width, Lt.height, ht),
          Gt = At.n.ar[0],
          et = At.n.ar[1];
        Gt.MLt((2 * Rt - 1) * pt.noiseStrength.x, (2 * bt - 1) * pt.noiseStrength.y, (2 * Ut - 1) * pt.noiseStrength.z), Gt.scaleToRef(pt._tempScaledUpdateSpeed, et), tt.direction.addInPlace(et)
      }
    }

    function fp(tt, pt) {
      pt.gravity.scaleToRef(pt._tempScaledUpdateSpeed, pt._scaledGravity), tt.direction.addInPlace(pt._scaledGravity)
    }

    function Kp(tt, pt) {
      tt.size = (0, Ot.RandomRange)(pt.minSize, pt.maxSize), tt.scale.MLt((0, Ot.RandomRange)(pt.minScaleX, pt.maxScaleX), (0, Ot.RandomRange)(pt.minScaleY, pt.maxScaleY))
    }

    function ip(tt, pt) {
      tt._properties.currentSizeGradient = pt._sizeGradients[0], tt._properties.currentSize1 = tt._properties.currentSizeGradient.getFactor(), tt.size = tt._properties.currentSize1, pt._sizeGradients.length > 1 ? tt._properties.currentSize2 = pt._sizeGradients[1].getFactor() : tt._properties.currentSize2 = tt._properties.currentSize1, tt.scale.MLt((0, Ot.RandomRange)(pt.minScaleX, pt.maxScaleX), (0, Ot.RandomRange)(pt.minScaleY, pt.maxScaleY))
    }

    function qp(tt, pt) {
      const ht = pt._actualFrame / pt.targetStopDuration;
      Lt.i.GetCurrentGradient(ht, pt._startSizeGradients, ((ht, Lt, Rt) => {
        ht !== pt._currentStartSizeGradient && (pt._currentStartSize1 = pt._currentStartSize2, pt._currentStartSize2 = Lt.getFactor(), pt._currentStartSizeGradient = ht);
        const At = (0, Ot.Lerp)(pt._currentStartSize1, pt._currentStartSize2, Rt);
        tt.scale.scaleInPlace(At)
      }))
    }

    function op(tt, pt) {
      Lt.i.GetCurrentGradient(pt._ratio, pt._sizeGradients, ((pt, ht, Lt) => {
        pt !== tt._properties.currentSizeGradient && (tt._properties.currentSize1 = tt._properties.currentSize2, tt._properties.currentSize2 = ht.getFactor(), tt._properties.currentSizeGradient = pt), tt.size = (0, Ot.Lerp)(tt._properties.currentSize1, tt._properties.currentSize2, Lt)
      }))
    }

    function Ip(tt, pt) {
      tt.remapData = new At.w(0, 1, 0, 1)
    }

    function Qp(tt, pt) {
      pt._colorRemapGradients && pt._colorRemapGradients.length > 0 && Lt.i.GetCurrentGradient(pt._ratio, pt._colorRemapGradients, ((pt, ht, Lt) => {
        const Rt = (0, Ot.Lerp)(pt.factor1, ht.factor1, Lt),
          At = (0, Ot.Lerp)(pt.factor2, ht.factor2, Lt);
        tt.remapData.x = Rt, tt.remapData.y = At - Rt
      })), pt._alphaRemapGradients && pt._alphaRemapGradients.length > 0 && Lt.i.GetCurrentGradient(pt._ratio, pt._alphaRemapGradients, ((pt, ht, Lt) => {
        const Rt = (0, Ot.Lerp)(pt.factor1, ht.factor1, Lt),
          At = (0, Ot.Lerp)(pt.factor2, ht.factor2, Lt);
        tt.remapData.z = Rt, tt.remapData.w = At - Rt
      }))
    }

    function Yp(tt, pt) {
      const ht = (0, Ot.Clamp)(pt._actualFrame / pt.targetStopDuration);
      Lt.i.GetCurrentGradient(ht, pt._lifeTimeGradients, ((pt, Lt) => {
        const Rt = pt,
          At = Lt,
          bt = Rt.getFactor(),
          Ut = At.getFactor(),
          Gt = (ht - Rt.gradient) / (At.gradient - Rt.gradient);
        tt.lifeTime = (0, Ot.Lerp)(bt, Ut, Gt)
      })), pt._emitPower = (0, Ot.RandomRange)(pt.minEmitPower, pt.maxEmitPower)
    }

    function Bp(tt, pt) {
      tt.lifeTime = (0, Ot.RandomRange)(pt.minLifeTime, pt.maxLifeTime), pt._emitPower = (0, Ot.RandomRange)(pt.minEmitPower, pt.maxEmitPower)
    }

    function Dp(tt, pt) {
      0 === pt._emitPower ? (tt._properties.initialDirection ? tt._properties.initialDirection.Jw(tt.direction) : tt._properties.initialDirection = tt.direction.clone(), tt.direction.set(0, 0, 0)) : (tt._properties.initialDirection = null, tt.direction.scaleInPlace(pt._emitPower)), tt.direction.addInPlace(pt._inheritedVelocityOffset)
    }

    function Mp(tt, pt) {
      tt.angularSpeed = (0, Ot.RandomRange)(pt.minAngularSpeed, pt.maxAngularSpeed), tt.angle = (0, Ot.RandomRange)(pt.minInitialRotation, pt.maxInitialRotation)
    }

    function Cp(tt, pt) {
      tt._properties.currentAngularSpeedGradient = pt._angularSpeedGradients[0], tt.angularSpeed = tt._properties.currentAngularSpeedGradient.getFactor(), tt._properties.currentAngularSpeed1 = tt.angularSpeed, pt._angularSpeedGradients.length > 1 ? tt._properties.currentAngularSpeed2 = pt._angularSpeedGradients[1].getFactor() : tt._properties.currentAngularSpeed2 = tt._properties.currentAngularSpeed1, tt.angle = (0, Ot.RandomRange)(pt.minInitialRotation, pt.maxInitialRotation)
    }

    function jp(tt, pt) {
      tt._properties.initialStartSpriteCellId = pt.startSpriteCellID, tt._properties.initialEndSpriteCellId = pt.endSpriteCellID, tt._properties.initialSpriteCellLoop = pt.spriteCellLoop
    }

    function lp(tt, pt) {
      tt.previousItem = pt.previousItem, tt.nextItem = pt, pt.previousItem && (pt.previousItem.nextItem = tt), pt.previousItem = tt
    }

    function Xp(tt, pt) {
      tt.previousItem = pt, tt.nextItem = pt.nextItem, pt.nextItem && (pt.nextItem.previousItem = tt), pt.nextItem = tt
    }

    function sp(tt) {
      tt.previousItem && (tt.previousItem.nextItem = tt.nextItem), tt.nextItem && (tt.nextItem.previousItem = tt.previousItem)
    }
    var dp = ht(45213);
    class Wp extends Yt {
      get startDirectionFunction() {
        return this._startDirectionFunction
      }
      set startDirectionFunction(tt) {
        this._startDirectionFunction !== tt && (this._startDirectionFunction = tt, this._directionCreation.process = tt ? pp : tp)
      }
      get startPositionFunction() {
        return this._startPositionFunction
      }
      set startPositionFunction(tt) {
        this._startPositionFunction !== tt && (this._startPositionFunction = tt, this._positionCreation.process = tt ? Gp : Up)
      }
      set onDispose(tt) {
        this._onDisposeObserver && this.iJ.remove(this._onDisposeObserver), this._onDisposeObserver = this.iJ.add(tt)
      }
      get mF() {
        return this._isDisposed
      }
      get useRampGradients() {
        return this._useRampGradients
      }
      set useRampGradients(tt) {
        this._useRampGradients !== tt && (this._useRampGradients = tt, this._resetEffect(), tt ? (this._rampCreation = {
          process: Ip,
          previousItem: null,
          nextItem: null
        }, Xp(this._rampCreation, this._colorDeadCreation), this._gravityProcessing && (this._remapGradientProcessing = {
          process: Qp,
          previousItem: null,
          nextItem: null
        }, Xp(this._remapGradientProcessing, this._gravityProcessing))) : (sp(this._rampCreation), sp(this._remapGradientProcessing)))
      }
      get isLocal() {
        return this._isLocal
      }
      set isLocal(tt) {
        this._isLocal !== tt && (this._isLocal = tt, tt ? (this._isLocalCreation = {
          process: ep,
          previousItem: null,
          nextItem: null
        }, Xp(this._isLocalCreation, this._positionCreation)) : sp(this._isLocalCreation))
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
          process: jp,
          previousItem: null,
          nextItem: null
        }, Xp(this._sheetCreation, this._colorDeadCreation)) : sp(this._sheetCreation), this._reset())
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
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this._customWrappers[pt] = new yt.c(this._engine), this._customWrappers[pt].effect = tt, this._customWrappers[pt].drawContext && (this._customWrappers[pt].drawContext.useInstancing = this._useInstancing)
      }
      get onBeforeDrawParticlesObservable() {
        return this._onBeforeDrawParticlesObservable || (this._onBeforeDrawParticlesObservable = new Rt.c), this._onBeforeDrawParticlesObservable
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
          if (this._noiseTexture = tt, !tt) return sp(this._noiseCreation), void sp(this._noiseProcessing);
          this._noiseCreation = {
            process: Op,
            previousItem: null,
            nextItem: null
          }, Xp(this._noiseCreation, this._colorDeadCreation), this._noiseProcessing = {
            process: rp,
            previousItem: null,
            nextItem: null
          }, Xp(this._noiseProcessing, this._positionProcessing)
        }
      }
      constructor(tt, pt, ht) {
        let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          bt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Ut = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .01,
          et = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        vt || (vt = !0, dt(nt.g, Ft)), (0, Zt.d)(), super(tt), this._emitterInverseWorldMatrix = At.c.Identity(), this._startDirectionFunction = null, this._startPositionFunction = null, this._inheritedVelocityOffset = new At.s, this.iJ = new Rt.c, this.onStoppedObservable = new Rt.c, this.onStartedObservable = new Rt.c, this._noiseTextureSize = null, this._noiseTextureData = null, this._particles = new Array, this._stockParticles = new Array, this._newPartsExcess = 0, this._vertexBuffers = {}, this._renderPassObserver = null, this._scaledColorStep = new kt.e(0, 0, 0, 0), this._colorDiff = new kt.e(0, 0, 0, 0), this._scaledGravity = At.s.Zero(), this._currentRenderId = -1, this._useInstancing = !1, this._useFixedCapacityForSnapshot = !1, this._fixedCapacityHighWaterMark = 0, this._isDisposed = !1, this._started = !1, this._stopped = !1, this._actualFrame = 0, this._currentEmitRate1 = 0, this._currentEmitRate2 = 0, this._currentStartSize1 = 0, this._currentStartSize2 = 0, this.updateInAnimate = !0, this._rawTextureWidth = 256, this._useRampGradients = !1, this._updateQueueStart = null, this._startSizeCreation = null, this._createQueueStart = null, this._isLocal = !1, this.isGPU = !1, this._shaderLanguage = 0, this._onBeforeDrawParticlesObservable = null, this._emitFromParticle = tt => {}, this.recycleParticle = tt => {
          const pt = this._particles.pop();
          pt !== tt && pt.copyTo(tt), pt.metadata = null, this._stockParticles.push(pt)
        }, this._createParticle = () => {
          let tt;
          return 0 !== this._stockParticles.length ? (tt = this._stockParticles.pop(), tt._reset()) : tt = new Dt(this), this._prepareParticle(tt), tt
        }, this.paused = !1, this._shadersLoaded = !1, this._capacity = pt, this._epsilon = Ut, ht && "Scene" !== ht.getClassName() ? (this._engine = ht, this.defaultProjectionMatrix = At.c.PerspectiveFovLH(.8, 1, .1, 100, this._engine.isNDCHalfZRange)) : (this._scene = ht || Gt.d.LastCreatedScene, this._engine = this._scene.Vr(), this.uniqueId = this._scene.getUniqueId(), this.layerMask = this._scene.defaultRenderableLayerMask, this._scene.eW.push(this)), this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._initShaderSourceAsync(), this._lifeTimeCreation = {
          process: Bp,
          previousItem: null,
          nextItem: null
        }, this._positionCreation = {
          process: Up,
          previousItem: null,
          nextItem: null
        }, Xp(this._positionCreation, this._lifeTimeCreation), this._directionCreation = {
          process: tp,
          previousItem: null,
          nextItem: null
        }, Xp(this._directionCreation, this._positionCreation), this._emitPowerCreation = {
          process: Dp,
          previousItem: null,
          nextItem: null
        }, Xp(this._emitPowerCreation, this._directionCreation), this._sizeCreation = {
          process: Kp,
          previousItem: null,
          nextItem: null
        }, Xp(this._sizeCreation, this._emitPowerCreation), this._angleCreation = {
          process: Mp,
          previousItem: null,
          nextItem: null
        }, Xp(this._angleCreation, this._sizeCreation), this._colorCreation = {
          process: Ht,
          previousItem: null,
          nextItem: null
        }, Xp(this._colorCreation, this._angleCreation), this._colorDeadCreation = {
          process: Vt,
          previousItem: null,
          nextItem: null
        }, Xp(this._colorDeadCreation, this._colorCreation), this._createQueueStart = this._lifeTimeCreation, et || (this._colorProcessing = {
          process: Et,
          previousItem: null,
          nextItem: null
        }, this._angularSpeedProcessing = {
          process: Jt,
          previousItem: null,
          nextItem: null
        }, Xp(this._angularSpeedProcessing, this._colorProcessing), this._directionProcessing = {
          process: bp,
          previousItem: null,
          nextItem: null
        }, Xp(this._directionProcessing, this._angularSpeedProcessing), this._positionProcessing = {
          process: kp,
          previousItem: null,
          nextItem: null
        }, Xp(this._positionProcessing, this._directionProcessing), this._gravityProcessing = {
          process: fp,
          previousItem: null,
          nextItem: null
        }, Xp(this._gravityProcessing, this._positionProcessing), this._updateQueueStart = this._colorProcessing), this._isAnimationSheetEnabled = bt, this._attachImageProcessingConfiguration(null), this._customWrappers = {
          0: new yt.c(this._engine)
        }, this._customWrappers[0].effect = Lt, this._drawWrappers = [], this._useInstancing = this._engine.getCaps().instancedArrays, this._createIndexBuffer(), this._createVertexBuffers(), this.particleEmitterType = new mt.c, this.updateFunction = tt => {
          this.noiseTexture && (this._noiseTextureSize = this.noiseTexture.getSize(), this.noiseTexture.getContent()?.then((tt => {
            this._noiseTextureData = tt
          })));
          const pt = tt === this._particles;
          for (let ht = 0; ht < tt.length; ht++) {
            const Lt = tt[ht];
            this._tempScaledUpdateSpeed = this._scaledUpdateSpeed;
            const Rt = Lt.age;
            if (Lt.age += this._tempScaledUpdateSpeed, Lt.age > Lt.lifeTime) {
              const tt = Lt.age - Rt,
                pt = Lt.lifeTime - Rt;
              this._tempScaledUpdateSpeed = pt * this._tempScaledUpdateSpeed / tt, Lt.age = Lt.lifeTime
            }
            this._ratio = Lt.age / Lt.lifeTime, Lt._properties.directionScale = this._tempScaledUpdateSpeed;
            let At = this._updateQueueStart;
            for (; At;) At.process(Lt, this), At = At.nextItem;
            if (this._isAnimationSheetEnabled && !et && Lt.updateCellIndex(), Lt._inheritParticleInfoToSubEmitters(), Lt.age >= Lt.lifeTime) {
              if (this._emitFromParticle(Lt), Lt._properties.attachedSubEmitters) {
                for (const tt of Lt._properties.attachedSubEmitters) tt.particleSystem.disposeOnStop = !0, tt.particleSystem.stop();
                Lt._properties.attachedSubEmitters = null
              }
              this.recycleParticle(Lt), pt && ht--
            } else;
          }
        }
      }
      serialize(tt) {
        throw new Error("Method not implemented.")
      }
      clone(tt, pt) {
        throw new Error("Method not implemented.")
      }
      _syncLifeTimeCreation() {
        this.targetStopDuration && this._lifeTimeGradients && this._lifeTimeGradients.length > 0 ? this._lifeTimeCreation.process = Yp : this._lifeTimeCreation.process = Bp
      }
      _syncStartSizeCreation() {
        this._startSizeGradients && this._startSizeGradients[0] && this.targetStopDuration ? this._startSizeCreation || (this._startSizeCreation = {
          process: qp,
          previousItem: null,
          nextItem: null
        }, Xp(this._startSizeCreation, this._sizeCreation)) : this._startSizeCreation && (sp(this._startSizeCreation), this._startSizeCreation = null)
      }
      get targetStopDuration() {
        return this._targetStopDuration
      }
      set targetStopDuration(tt) {
        this.targetStopDuration !== tt && (this._targetStopDuration = tt, this._syncLifeTimeCreation(), this._syncStartSizeCreation())
      }
      addLifeTimeGradient(tt, pt, ht) {
        return this._lifeTimeGradients || (this._lifeTimeGradients = []), this._addFactorGradient(this._lifeTimeGradients, tt, pt, ht), this._syncLifeTimeCreation(), this
      }
      removeLifeTimeGradient(tt) {
        return this._removeFactorGradient(this._lifeTimeGradients, tt), this._syncLifeTimeCreation(), this
      }
      addSizeGradient(tt, pt, ht) {
        return this._sizeGradients || (this._sizeGradients = []), 0 === this._sizeGradients.length && (this._sizeCreation.process = ip, this._sizeGradientProcessing = {
          process: op,
          previousItem: null,
          nextItem: null
        }, lp(this._sizeGradientProcessing, this._gravityProcessing)), this._addFactorGradient(this._sizeGradients, tt, pt, ht), this
      }
      removeSizeGradient(tt) {
        return this._removeFactorGradient(this._sizeGradients, tt), 0 === this._sizeGradients?.length && (sp(this._sizeGradientProcessing), this._sizeCreation.process = Kp), this
      }
      addColorRemapGradient(tt, pt, ht) {
        return this._colorRemapGradients || (this._colorRemapGradients = []), this._addFactorGradient(this._colorRemapGradients, tt, pt, ht), this
      }
      removeColorRemapGradient(tt) {
        return this._removeFactorGradient(this._colorRemapGradients, tt), this
      }
      addAlphaRemapGradient(tt, pt, ht) {
        return this._alphaRemapGradients || (this._alphaRemapGradients = []), this._addFactorGradient(this._alphaRemapGradients, tt, pt, ht), this
      }
      removeAlphaRemapGradient(tt) {
        return this._removeFactorGradient(this._alphaRemapGradients, tt), this
      }
      addAngularSpeedGradient(tt, pt, ht) {
        return this._angularSpeedGradients || (this._angularSpeedGradients = []), 0 === this._angularSpeedGradients.length && (this._angleCreation.process = Cp, this._angularSpeedGradientProcessing = {
          process: St,
          previousItem: null,
          nextItem: null
        }, lp(this._angularSpeedGradientProcessing, this._angularSpeedProcessing)), this._addFactorGradient(this._angularSpeedGradients, tt, pt, ht), this
      }
      removeAngularSpeedGradient(tt) {
        return this._removeFactorGradient(this._angularSpeedGradients, tt), 0 === this._angularSpeedGradients?.length && (this._angleCreation.process = Mp, sp(this._angularSpeedGradientProcessing)), this
      }
      addVelocityGradient(tt, pt, ht) {
        return this._velocityGradients || (this._velocityGradients = []), 0 === this._velocityGradients.length && (this._velocityCreation = {
          process: hp,
          previousItem: null,
          nextItem: null
        }, Xp(this._velocityCreation, this._angleCreation), this._velocityGradientProcessing = {
          process: Rp,
          previousItem: null,
          nextItem: null
        }, lp(this._velocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._velocityGradients, tt, pt, ht), this
      }
      removeVelocityGradient(tt) {
        return this._removeFactorGradient(this._velocityGradients, tt), 0 === this._velocityGradients?.length && (sp(this._velocityCreation), sp(this._velocityGradientProcessing)), this
      }
      addLimitVelocityGradient(tt, pt, ht) {
        return this._limitVelocityGradients || (this._limitVelocityGradients = []), 0 === this._limitVelocityGradients.length && (this._limitVelocityCreation = {
          process: Lp,
          previousItem: null,
          nextItem: null
        }, Xp(this._limitVelocityCreation, this._angleCreation), this._limitVelocityGradientProcessing = {
          process: Ap,
          previousItem: null,
          nextItem: null
        }, Xp(this._limitVelocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._limitVelocityGradients, tt, pt, ht), this
      }
      removeLimitVelocityGradient(tt) {
        return this._removeFactorGradient(this._limitVelocityGradients, tt), 0 === this._limitVelocityGradients?.length && (sp(this._limitVelocityCreation), sp(this._limitVelocityGradientProcessing)), this
      }
      addDragGradient(tt, pt, ht) {
        return this._dragGradients || (this._dragGradients = []), 0 === this._dragGradients.length && (this._dragCreation = {
          process: mp,
          previousItem: null,
          nextItem: null
        }, lp(this._dragCreation, this._colorDeadCreation), this._dragGradientProcessing = {
          process: Tp,
          previousItem: null,
          nextItem: null
        }, lp(this._dragGradientProcessing, this._positionProcessing)), this._addFactorGradient(this._dragGradients, tt, pt, ht), this
      }
      removeDragGradient(tt) {
        return this._removeFactorGradient(this._dragGradients, tt), 0 === this._dragGradients?.length && (sp(this._dragCreation), sp(this._dragGradientProcessing)), this
      }
      addStartSizeGradient(tt, pt, ht) {
        return this._startSizeGradients || (this._startSizeGradients = []), this._addFactorGradient(this._startSizeGradients, tt, pt, ht), this._syncStartSizeCreation(), this
      }
      removeStartSizeGradient(tt) {
        return this._removeFactorGradient(this._startSizeGradients, tt), this._syncStartSizeCreation(), this
      }
      _createRampGradientTexture() {
        if (!this._rampGradients || !this._rampGradients.length || this._rampGradientsTexture || !this._scene) return;
        const tt = new Uint8Array(4 * this._rawTextureWidth),
          pt = kt.h.Color3[0];
        for (let ht = 0; ht < this._rawTextureWidth; ht++) {
          const Rt = ht / this._rawTextureWidth;
          Lt.i.GetCurrentGradient(Rt, this._rampGradients, ((Lt, Rt, At) => {
            kt.c.LerpToRef(Lt.color, Rt.color, At, pt), tt[4 * ht] = 255 * pt.r, tt[4 * ht + 1] = 255 * pt.g, tt[4 * ht + 2] = 255 * pt.b, tt[4 * ht + 3] = 255
          }))
        }
        this._rampGradientsTexture = Ut.d.CreateRGBATexture(tt, this._rawTextureWidth, 1, this._scene, !1, !1, 1)
      }
      getRampGradients() {
        return this._rampGradients
      }
      forceRefreshGradients() {
        this._syncRampGradientTexture()
      }
      _syncRampGradientTexture() {
        this._rampGradients && (this._rampGradients.sort(((tt, pt) => tt.gradient < pt.gradient ? -1 : tt.gradient > pt.gradient ? 1 : 0)), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._createRampGradientTexture())
      }
      addRampGradient(tt, pt) {
        this._rampGradients || (this._rampGradients = []);
        const ht = new Lt.d(tt, pt);
        return this._rampGradients.push(ht), this._syncRampGradientTexture(), this
      }
      removeRampGradient(tt) {
        return this._removeGradientAndTexture(tt, this._rampGradients, this._rampGradientsTexture), this._rampGradientsTexture = null, this._rampGradients && this._rampGradients.length > 0 && this._createRampGradientTexture(), this
      }
      addColorGradient(tt, pt, ht) {
        this._colorGradients || (this._colorGradients = []), 0 === this._colorGradients.length && (this._colorCreation.process = ct, this._colorProcessing.process = zt);
        const Rt = new Lt.c(tt, pt, ht);
        return this._colorGradients.push(Rt), this._colorGradients.sort(((tt, pt) => tt.gradient < pt.gradient ? -1 : tt.gradient > pt.gradient ? 1 : 0)), this
      }
      removeColorGradient(tt) {
        if (!this._colorGradients) return this;
        let pt = 0;
        for (const ht of this._colorGradients) {
          if (ht.gradient === tt) {
            this._colorGradients.splice(pt, 1);
            break
          }
          pt++
        }
        return 0 === this._colorGradients.length && (this._colorCreation.process = Ht, this._colorProcessing.process = Et), this
      }
      resetDrawCache() {
        if (this._drawWrappers) {
          for (const tt of this._drawWrappers)
            if (tt)
              for (const pt of tt) pt?.dispose();
          this._drawWrappers = []
        }
      }
      _fetchR(tt, pt, ht, Lt, Rt) {
        return Rt[4 * (((tt = .5 * Math.abs(tt) + .5) * ht % ht | 0) + ((pt = .5 * Math.abs(pt) + .5) * Lt % Lt | 0) * ht)] / 255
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
          pt = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
        this._vertexData = new Float32Array(this._capacity * pt), this._vertexBuffer = new bt.b(tt, this._vertexData, !0, pt);
        let ht = 0;
        const Lt = this._vertexBuffer.createVertexBuffer(bt.l.PositionKind, ht, 3, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[bt.l.PositionKind] = Lt, ht += 3;
        const Rt = this._vertexBuffer.createVertexBuffer(bt.l.ColorKind, ht, 4, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[bt.l.ColorKind] = Rt, ht += 4;
        const At = this._vertexBuffer.createVertexBuffer("angle", ht, 1, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.angle = At, ht += 1;
        const Ut = this._vertexBuffer.createVertexBuffer("size", ht, 2, this._vertexBufferSize, this._useInstancing);
        if (this._vertexBuffers.size = Ut, ht += 2, this._isAnimationSheetEnabled) {
          const tt = this._vertexBuffer.createVertexBuffer("cellIndex", ht, 1, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.cellIndex = tt, ht += 1
        }
        if (!this._isBillboardBased || 8 === this.billboardMode || 9 === this.billboardMode) {
          const tt = this._vertexBuffer.createVertexBuffer("direction", ht, 3, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.direction = tt, ht += 3
        }
        if (this._useRampGradients) {
          const tt = this._vertexBuffer.createVertexBuffer("remapData", ht, 4, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.remapData = tt, ht += 4
        }
        let Gt;
        if (this._useInstancing) {
          const pt = new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]);
          this._spriteBuffer = new bt.b(tt, pt, !1, 2), Gt = this._spriteBuffer.createVertexBuffer("offset", 0, 2)
        } else Gt = this._vertexBuffer.createVertexBuffer("offset", ht, 2, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.offset = Gt, this.resetDrawCache()
      }
      _createIndexBuffer() {
        if (this._useInstancing) return void(this._linesIndexBufferUseInstancing = this._engine.createIndexBuffer(new Uint32Array([0, 1, 1, 3, 3, 2, 2, 0, 0, 3])));
        const tt = [],
          pt = [];
        let ht = 0;
        for (let Lt = 0; Lt < this._capacity; Lt++) tt.push(ht), tt.push(ht + 1), tt.push(ht + 2), tt.push(ht), tt.push(ht + 2), tt.push(ht + 3), pt.push(ht, ht + 1, ht + 1, ht + 2, ht + 2, ht + 3, ht + 3, ht, ht, ht + 3), ht += 4;
        this._indexBuffer = this._engine.createIndexBuffer(tt), this._linesIndexBuffer = this._engine.createIndexBuffer(pt)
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
              for (let pt = 0; pt < this.preWarmCycles; pt++) this.animate(!0), tt.render()
            }))
          }));
          else
            for (let pt = 0; pt < this.preWarmCycles; pt++) this.animate(!0)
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
      _appendParticleVertex(tt, pt, ht, Lt) {
        let Rt = tt * this._vertexBufferSize;
        const bt = At.n.ar[0].Jw(this._scene?.floatingOriginOffset || At.s.ZeroReadOnly);
        if (this._vertexData[Rt++] = pt.position.x + this.worldOffset.x - bt.x, this._vertexData[Rt++] = pt.position.y + this.worldOffset.y - bt.y, this._vertexData[Rt++] = pt.position.z + this.worldOffset.z - bt.z, this._vertexData[Rt++] = pt.color.r, this._vertexData[Rt++] = pt.color.g, this._vertexData[Rt++] = pt.color.b, this._vertexData[Rt++] = pt.color.a, this._vertexData[Rt++] = pt.angle, this._vertexData[Rt++] = pt.scale.x * pt.size, this._vertexData[Rt++] = pt.scale.y * pt.size, this._isAnimationSheetEnabled && (this._vertexData[Rt++] = pt.cellIndex), this._isBillboardBased) 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexData[Rt++] = pt.direction.x, this._vertexData[Rt++] = pt.direction.y, this._vertexData[Rt++] = pt.direction.z);
        else if (pt._properties.initialDirection) {
          let tt = pt._properties.initialDirection;
          this.isLocal && (At.s.TransformNormalToRef(tt, this._emitterWorldMatrix, At.n.ar[0]), tt = At.n.ar[0]), 0 === tt.x && 0 === tt.z && (tt.x = .001), this._vertexData[Rt++] = tt.x, this._vertexData[Rt++] = tt.y, this._vertexData[Rt++] = tt.z
        } else {
          let tt = pt.direction;
          this.isLocal && (At.s.TransformNormalToRef(tt, this._emitterWorldMatrix, At.n.ar[0]), tt = At.n.ar[0]), 0 === tt.x && 0 === tt.z && (tt.x = .001), this._vertexData[Rt++] = tt.x, this._vertexData[Rt++] = tt.y, this._vertexData[Rt++] = tt.z
        }
        this._useRampGradients && pt.remapData && (this._vertexData[Rt++] = pt.remapData.x, this._vertexData[Rt++] = pt.remapData.y, this._vertexData[Rt++] = pt.remapData.z, this._vertexData[Rt++] = pt.remapData.w), this._useInstancing || (this._isAnimationSheetEnabled && (0 === ht ? ht = this._epsilon : 1 === ht && (ht = 1 - this._epsilon), 0 === Lt ? Lt = this._epsilon : 1 === Lt && (Lt = 1 - this._epsilon)), this._vertexData[Rt++] = ht, this._vertexData[Rt] = Lt)
      }
      _prepareParticle(tt) {}
      _createNewOnes(tt) {
        let pt;
        for (let ht = 0; ht < tt && this._particles.length !== this._capacity; ht++) {
          pt = this._createParticle(), this._particles.push(pt);
          let tt = this._createQueueStart;
          for (; tt;) tt.process(pt, this), tt = tt.nextItem;
          pt._inheritParticleInfoToSubEmitters()
        }
      }
      _update(tt) {
        if (this._alive = this._particles.length > 0, this.emitter.position) {
          const tt = this.emitter;
          this._emitterWorldMatrix = tt.getWorldMatrix()
        } else {
          const tt = this.emitter;
          this._emitterWorldMatrix = At.c.Translation(tt.x, tt.y, tt.z)
        }
        this._emitterWorldMatrix.invertToRef(this._emitterInverseWorldMatrix), this.updateFunction(this._particles), this._createNewOnes(tt)
      }
      static _GetAttributeNamesOrOptions() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Lt = [bt.l.PositionKind, bt.l.ColorKind, "angle", "offset", "size"];
        return tt && Lt.push("cellIndex"), pt || Lt.push("direction"), ht && Lt.push("remapData"), Lt
      }
      static _GetEffectCreationOptions() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Lt = ["invView", "view", "projection", "textureMask", "translationPivot", "eyePosition"];
        return (0, Nt.e)(Lt), tt && Lt.push("particlesInfos"), pt && Lt.push("logarithmicDepthConstant"), ht && (Lt.push("vFogInfos"), Lt.push("vFogColor")), Lt
      }
      fillDefines(tt, pt) {
        let ht = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._scene && ((0, Nt.n)(this, this._scene, tt), this.applyFog && this._scene.fogEnabled && 0 !== this._scene.fogMode && tt.push("#define FOG")), this._isAnimationSheetEnabled && tt.push("#define ANIMATESHEET"), this.useLogarithmicDepth && tt.push("#define LOGARITHMICDEPTH"), pt === Yt.BLENDMODE_MULTIPLY && tt.push("#define BLENDMULTIPLYMODE"), this.isLocal && tt.push("#define LOCAL"), this._useRampGradients && tt.push("#define RAMPGRADIENT"), this._isBillboardBased) switch (tt.push("#define BILLBOARD"), this.billboardMode) {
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
        ht && this._imageProcessingConfiguration && (this._imageProcessingConfiguration.prepareDefines(this._imageProcessingConfigurationDefines), tt.push(this._imageProcessingConfigurationDefines.toString()))
      }
      fillUniformsAttributesAndSamplerNames(tt, pt, ht) {
        pt.push(...Wp._GetAttributeNamesOrOptions(this._isAnimationSheetEnabled, this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode, this._useRampGradients)), tt.push(...Wp._GetEffectCreationOptions(this._isAnimationSheetEnabled, this.useLogarithmicDepth, this.applyFog)), ht.push("diffuseSampler", "rampSampler"), this._imageProcessingConfiguration && ((0, xt.d)(tt, this._imageProcessingConfigurationDefines), (0, xt.c)(ht, this._imageProcessingConfigurationDefines))
      }
      _getWrapper(tt) {
        var pt;
        const ht = this._getCustomDrawWrapper(tt);
        if (ht?.effect) return ht;
        const Lt = [];
        this.fillDefines(Lt, tt);
        const At = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          bt = dp.c._PrepareStringDefines(At, Lt),
          Ut = bt ? dp.c.GetConfiguration(At) : void 0;
        let Gt = this._drawWrappers[At];
        Gt || (Gt = this._drawWrappers[At] = [], 0 === At || this._renderPassObserver || (this._renderPassObserver = ((pt = this._engine)._onReleaseRenderPassObservable ?? (pt._onReleaseRenderPassObservable = new Rt.c)).add((tt => {
          const pt = this._drawWrappers[tt];
          if (pt) {
            for (const tt of pt) tt?.dispose();
            delete this._drawWrappers[tt]
          }
        }))));
        let et = Gt[tt];
        et || (et = new yt.c(this._engine), et.drawContext && (et.drawContext.useInstancing = this._useInstancing), Gt[tt] = et);
        const kt = Lt.join("\n");
        if (et.defines !== kt) {
          const tt = [],
            pt = [],
            ht = [];
          this.fillUniformsAttributesAndSamplerNames(pt, tt, ht), bt && (pt.push("cameraInfo", "objectId", "meshBlendTag", "geometryZeroAlphaDiscard"), this.isLocal && void 0 !== Ut?.defines.PREPASS_LOCAL_POSITION_INDEX && pt.push("inverseEmitterWM", "geometryWorldOffset")), et.setEffect(this._engine.createEffect("particles", {
            attributes: tt,
            uniformsNames: pt,
            samplers: ht,
            defines: kt,
            shaderLanguage: this._shaderLanguage,
            multiTarget: bt,
            indexParameters: bt ? {
              buffersCount: Ut?._mrtCount ?? 0
            } : void 0
          }, this._engine), kt)
        }
        return et
      }
      _bindGeometryRendering(tt) {
        const pt = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          ht = dp.c.GetConfiguration(pt);
        if (!ht?._defines) return;
        tt.setFloat("objectId", 0), tt.setInt("meshBlendTag", 0);
        const Lt = this._scene?.activeCamera;
        if (tt.setFloat2("cameraInfo", Lt?.minZ ?? 0, Lt?.maxZ ?? 1), this.isLocal && void 0 !== ht.defines.PREPASS_LOCAL_POSITION_INDEX) {
          tt.setMatrix("inverseEmitterWM", this._emitterInverseWorldMatrix);
          const pt = this.worldOffset.subtractToRef(this._scene?.floatingOriginOffset || At.s.ZeroReadOnly, At.n.ar[0]);
          tt.setVector3("geometryWorldOffset", pt)
        }
      }
      animate() {
        let tt, pt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._started && !this.paused) {
          if (!pt && this._scene) {
            if (!this.isReady()) return;
            if (this._currentRenderId === this._scene.getFrameId()) return;
            this._currentRenderId = this._scene.getFrameId()
          }
          if (this._scaledUpdateSpeed = this.updateSpeed * (pt ? this.preWarmStepOffset : this._scene?.getAnimationRatio() || 1), this.manualEmitCount > -1) tt = this.manualEmitCount, this._newPartsExcess = 0, this.manualEmitCount = 0;
          else {
            const pt = this._calculateEmitRate();
            tt = pt * this._scaledUpdateSpeed | 0, this._newPartsExcess += pt * this._scaledUpdateSpeed - tt
          }
          if (this._newPartsExcess > 1 && (tt += this._newPartsExcess | 0, this._newPartsExcess -= this._newPartsExcess | 0), this._alive = !1, this._stopped ? tt = 0 : (this._actualFrame += this._scaledUpdateSpeed, this.targetStopDuration && this._actualFrame >= this.targetStopDuration && this.stop()), this._update(tt), this._stopped && (this._alive || (this._started = !1, this.onAnimationEnd && this.onAnimationEnd(), this.disposeOnStop && this._scene && this._scene._toBeDisposed.push(this))), !pt) {
            let tt = 0;
            for (let pt = 0; pt < this._particles.length; pt++) {
              const ht = this._particles[pt];
              this._appendParticleVertices(tt, ht), tt += this._useInstancing ? 1 : 4
            }
            if (this._vertexBuffer)
              if (this._useFixedCapacityForSnapshot) {
                const tt = this._vertexBufferSize * (this._useInstancing ? 1 : 4),
                  pt = this._particles.length;
                pt < this._fixedCapacityHighWaterMark && this._vertexData.fill(0, pt * tt, this._fixedCapacityHighWaterMark * tt), this._fixedCapacityHighWaterMark = pt, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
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
          const pt = this._actualFrame / this.targetStopDuration;
          Lt.i.GetCurrentGradient(pt, this._emitRateGradients, ((pt, ht, Lt) => {
            pt !== this._currentEmitRateGradient && (this._currentEmitRate1 = this._currentEmitRate2, this._currentEmitRate2 = ht.getFactor(), this._currentEmitRateGradient = pt), tt = (0, Ot.Lerp)(this._currentEmitRate1, this._currentEmitRate2, Lt)
          }))
        }
        return tt
      }
      _appendParticleVertices(tt, pt) {
        this._appendParticleVertex(tt++, pt, 0, 0), this._useInstancing || (this._appendParticleVertex(tt++, pt, 1, 0), this._appendParticleVertex(tt++, pt, 1, 1), this._appendParticleVertex(tt, pt, 0, 1))
      }
      rebuild() {
        this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._createIndexBuffer(), this._spriteBuffer?._rebuild(), this._createVertexBuffers(), this.resetDrawCache()
      }
      async _initShaderSourceAsync() {
        this._engine.isWebGPU && !Wp.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([ht.e(712).then((() => ht(68476))), ht.e(706).then((() => ht(68484)))])) : await Promise.all([ht.e(695).then((() => ht(68489))), Promise.all([ht.e(688), ht.e(722)]).then((() => ht(68491)))]), this._shadersLoaded = !0
      }
      isReady() {
        if (!this._shadersLoaded) return !1;
        if (!this.emitter || this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady() || !this.particleTexture || !this.particleTexture.isReady()) return !1;
        if (this.blendMode !== Yt.BLENDMODE_MULTIPLYADD) {
          if (!this._getWrapper(this.blendMode).effect.isReady()) return !1
        } else {
          if (!this._getWrapper(Yt.BLENDMODE_MULTIPLY).effect.isReady()) return !1;
          if (!this._getWrapper(Yt.BLENDMODE_ADD).effect.isReady()) return !1
        }
        return !0
      }
      _render(tt) {
        const pt = this._getWrapper(tt),
          ht = pt.effect,
          Lt = this._engine;
        Lt.enableEffect(pt);
        const Rt = this.defaultViewMatrix ?? this._scene.getViewMatrix();
        ht.setTexture("diffuseSampler", this.particleTexture), ht.setMatrix("view", Rt);
        const bt = this.defaultProjectionMatrix ?? this._scene.getProjectionMatrix();
        if (ht.setMatrix("projection", bt), this._isAnimationSheetEnabled && this.particleTexture) {
          const tt = this.particleTexture.getBaseSize();
          ht.setFloat3("particlesInfos", this.spriteCellWidth / tt.width, this.spriteCellHeight / tt.height, this.spriteCellWidth / tt.width)
        }
        if (ht.setVector2("translationPivot", this.translationPivot), ht.setFloat4("textureMask", this.textureMask.r, this.textureMask.g, this.textureMask.b, this.textureMask.a), this._isBillboardBased && this._scene) {
          const tt = this._scene.activeCamera;
          ht.setVector3("eyePosition", tt.globalPosition)
        }
        this._rampGradientsTexture && (this._rampGradients && this._rampGradients.length || (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), ht.setTexture("rampSampler", this._rampGradientsTexture));
        const Ut = ht.defines;
        this._scene && ((0, Nt.i)(ht, this, this._scene), this.applyFog && (0, wt.d)(this._scene, void 0, ht)), Ut.indexOf("#define BILLBOARDMODE_ALL") >= 0 && (Rt.invertToRef(At.n.Matrix[0]), ht.setMatrix("invView", At.n.Matrix[0])), ht._multiTarget && this._bindGeometryRendering(ht), void 0 !== this._vertexArrayObject ? this._scene?.forceWireframe ? Lt.bindBuffers(this._vertexBuffers, this._linesIndexBufferUseInstancing, ht) : (this._vertexArrayObject || (this._vertexArrayObject = this._engine.recordVertexArrayObject(this._vertexBuffers, this._indexBuffer, ht)), this._engine.bindVertexArrayObject(this._vertexArrayObject, this._indexBuffer)) : this._indexBuffer ? Lt.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBuffer : this._indexBuffer, ht) : Lt.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBufferUseInstancing : null, ht), this.useLogarithmicDepth && this._scene && (0, wt.q)(Ut, ht, this._scene), this._imageProcessingConfiguration && !this._imageProcessingConfiguration.applyByPostProcess && this._imageProcessingConfiguration.bind(ht), this._setEngineBasedOnBlendMode(tt), ht._multiTarget && dp.c._BindZeroAlphaDiscard(Lt, ht);
        let Gt = !1;
        try {
          dp.c._BindAttachmentsForEffect(Lt, ht) && (this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.notifyObservers(ht), this._useInstancing ? this._scene?.forceWireframe ? Lt.drawElementsType(6, 0, 10, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : Lt.drawArraysType(7, 0, 4, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : this._scene?.forceWireframe ? Lt.drawElementsType(1, 0, 10 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)) : Lt.drawElementsType(0, 0, 6 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)), Gt = !0)
        } finally {
          dp.c._RestoreAttachments(Lt)
        }
        return Gt ? this._particles.length : 0
      }
      render() {
        if (!this.isReady() || !this._particles.length && !this._useFixedCapacityForSnapshot) return 0;
        const tt = this._engine;
        let pt;
        return tt.setState && (tt.setState(!1), this.forceDepthWrite && tt.setDepthWrite(!0)), pt = this.blendMode === Yt.BLENDMODE_MULTIPLYADD ? this._render(Yt.BLENDMODE_MULTIPLY) + this._render(Yt.BLENDMODE_ADD) : this._render(this.blendMode), this._engine.unbindInstanceAttributes(), this._engine.setAlphaMode(0), pt
      }
      _onDispose() {}
      dispose() {
        let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this._engine._onReleaseRenderPassObservable?.remove(this._renderPassObserver), this._renderPassObserver = null, this.resetDrawCache(), this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._indexBuffer && (this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null), this._linesIndexBuffer && (this._engine._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null), this._linesIndexBufferUseInstancing && (this._engine._releaseBuffer(this._linesIndexBufferUseInstancing), this._linesIndexBufferUseInstancing = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayObject = null), tt && this.particleTexture && (this.particleTexture.dispose(), this.particleTexture = null), tt && this.noiseTexture && (this.noiseTexture.dispose(), this.noiseTexture = null), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._onDispose(pt, ht), this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.clear(), this._scene) {
          const tt = this._scene.eW.indexOf(this);
          tt > -1 && this._scene.eW.splice(tt, 1), this._scene._activeParticleSystems.dispose()
        }
        this.iJ.notifyObservers(this), this.iJ.clear(), this.onStoppedObservable.clear(), this.onStartedObservable.clear(), this.reset(), this._isDisposed = !0
      }
    }
    Wp.ForceGLSL = !1;
    var Pp, gp = ht(41278);
    ! function(tt) {
      tt[tt.ATTACHED = 0] = "ATTACHED", tt[tt.END = 1] = "END"
    }(Pp || (Pp = {}));
    class Fp {
      constructor(tt) {
        if (this.particleSystem = tt, this.type = 1, this.inheritDirection = !1, this.inheritedVelocityAmount = 0, !tt.emitter || !tt.emitter.dispose) {
          const pt = (0, gp.d)("BABYLON.AbstractMesh");
          tt.emitter = new pt("SubemitterSystemEmitter", tt.bJ()), tt._disposeEmitterOnDispose = !0
        }
      }
      clone() {
        let tt = this.particleSystem.emitter;
        if (tt) {
          if (tt instanceof At.s) tt = tt.clone();
          else if (-1 !== tt.getClassName().indexOf("Mesh")) {
            tt = new((0, gp.d)("BABYLON.Mesh"))("", tt.bJ()), tt.isVisible = !1
          }
        } else tt = new At.s;
        const pt = new Fp(this.particleSystem.clone(this.particleSystem.name, tt));
        return pt.particleSystem.name += "Clone", pt.type = this.type, pt.inheritDirection = this.inheritDirection, pt.inheritedVelocityAmount = this.inheritedVelocityAmount, pt.particleSystem._disposeEmitterOnDispose = !0, pt.particleSystem.disposeOnStop = !0, pt
      }
      serialize() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const pt = {};
        return pt.type = this.type, pt.inheritDirection = this.inheritDirection, pt.inheritedVelocityAmount = this.inheritedVelocityAmount, pt.particleSystem = this.particleSystem.serialize(tt), pt
      }
      static _ParseParticleSystem(tt, pt, ht) {
        throw (0, gt.k)("ParseParticle")
      }
      static Parse(tt, pt, ht) {
        const Lt = tt.particleSystem,
          Rt = new Fp(Fp._ParseParticleSystem(Lt, pt, ht, !0));
        return Rt.type = tt.type, Rt.inheritDirection = tt.inheritDirection, Rt.inheritedVelocityAmount = tt.inheritedVelocityAmount, Rt.particleSystem._isSubEmitter = !0, Rt
      }
      dispose() {
        this.particleSystem.dispose()
      }
    }
    var np = ht(44738),
      vp = ht(44854);
    const Zp = () => {};
    class yp {
      constructor() {
        this.particlePositionGenerator = Zp, this.particleDestinationGenerator = Zp, this.particleDirectionGenerator = Zp
      }
      startDirectionFunction(tt, pt, ht, Lt) {
        const Rt = At.n.ar[0];
        if (this.particleDirectionGenerator && this.particleDirectionGenerator !== Zp) this.particleDirectionGenerator(-1, ht, Rt);
        else if (this.particleDestinationGenerator && this.particleDestinationGenerator !== Zp) {
          this.particleDestinationGenerator(-1, ht, Rt);
          const tt = At.n.ar[1];
          Rt.subtractToRef(ht.position, tt), tt.scaleToRef(1 / ht.lifeTime, Rt)
        } else Rt.set(0, 0, 0);
        Lt ? pt.Jw(Rt) : At.s.TransformNormalToRef(Rt, tt, pt)
      }
      startPositionFunction(tt, pt, ht, Lt) {
        const Rt = At.n.ar[0];
        this.particlePositionGenerator && this.particlePositionGenerator !== Zp ? this.particlePositionGenerator(-1, ht, Rt) : Rt.set(0, 0, 0), Lt ? pt.Jw(Rt) : At.s.TransformCoordinatesToRef(Rt, tt, pt)
      }
      clone() {
        const tt = new yp;
        return Tt.b.DeepCopy(this, tt), tt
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
    const Np = At.s.Zero(),
      wp = At.s.Zero(),
      xp = At.s.Zero();
    class Hp {
      constructor() {
        this.strength = 0, this.position = At.s.Zero()
      }
      _processParticle(tt, pt) {
        this.position.subtractToRef(tt.position, Np);
        const ht = Np.lengthSquared() + 1;
        Np.normalize().scaleToRef(this.strength / ht, wp), wp.scaleToRef(pt._tempScaledUpdateSpeed, xp), tt.direction.addInPlace(xp)
      }
      serialize() {
        return {
          position: this.position.bUt(),
          strength: this.strength
        }
      }
    }
    const Vp = ["level", "hasAlpha", "getAlphaFromRGB", "gammaSpace", "coordinatesIndex", "coordinatesMode", "wrapU", "wrapV", "wrapR", "anisotropicFilteringLevel", "uOffset", "vOffset", "uScale", "vScale", "uAng", "vAng", "wAng", "uRotationCenter", "vRotationCenter", "wRotationCenter"];
    class cp extends Wp {
      constructor() {
        super(...arguments), this._disposeEmitterOnDispose = !1, this.doNotSerialize = !1, this.canStart = () => !0, this._flowMap = null, this._flowMapUpdate = null, this._source = null, this._blockReference = 0, this.flowMapStrength = 1, this._attractorUpdate = null, this.metadata = null, this._emitFromParticle = tt => {
          if (!this._subEmitters || 0 === this._subEmitters.length) return;
          const pt = Math.floor(Math.random() * this._subEmitters.length);
          for (const ht of this._subEmitters[pt])
            if (1 === ht.type) {
              const pt = ht.clone();
              tt._inheritParticleInfoToSubEmitter(pt), pt.particleSystem._rootParticleSystem = this, this.activeSubSystems.push(pt.particleSystem), pt.particleSystem.start()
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
        this._flowMap !== tt && (this._flowMap = tt, this._flowMapUpdate && (sp(this._flowMapUpdate), this._flowMapUpdate = null), tt && (this._flowMapUpdate = {
          process: tt => {
            const pt = this.bJ()?.getTransformMatrix();
            this._flowMap._processParticle(tt, this.flowMapStrength * this._tempScaledUpdateSpeed, pt)
          },
          previousItem: null,
          nextItem: null
        }, Xp(this._flowMapUpdate, this._directionProcessing)))
      }
      addAttractor(tt) {
        super.addAttractor(tt), 1 === this._attractors.length && (this._attractorUpdate = {
          process: tt => {
            for (const pt of this._attractors) pt._processParticle(tt, this)
          },
          previousItem: null,
          nextItem: null
        }, Xp(this._attractorUpdate, this._directionProcessing))
      }
      removeAttractor(tt) {
        super.removeAttractor(tt), 0 === this._attractors.length && this._attractorUpdate && sp(this._attractorUpdate)
      }
      start() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
        this.canStart() && super.start(tt)
      }
      _prepareSubEmitterInternalArray() {
        if (this._subEmitters = new Array, this.subEmitters)
          for (const tt of this.subEmitters) tt instanceof cp ? this._subEmitters.push([new Fp(tt)]) : tt instanceof Fp ? this._subEmitters.push([tt]) : tt instanceof Array && this._subEmitters.push(tt)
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
          const pt = this._subEmitters[Math.floor(Math.random() * this._subEmitters.length)];
          tt._properties.attachedSubEmitters = [];
          for (const ht of pt)
            if (0 === ht.type) {
              const pt = ht.clone();
              tt._properties.attachedSubEmitters.push(pt), pt.particleSystem.start()
            }
        }
      }
      _onDispose() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._removeFromRoot(), this.subEmitters && !this._subEmitters && this._prepareSubEmitterInternalArray(), tt && this.particles)
          for (const ht of this.particles)
            if (ht._properties.attachedSubEmitters)
              for (let tt = ht._properties.attachedSubEmitters.length - 1; tt >= 0; tt -= 1) ht._properties.attachedSubEmitters[tt].dispose();
        if (pt && this.activeSubSystems)
          for (let ht = this.activeSubSystems.length - 1; ht >= 0; ht -= 1) this.activeSubSystems[ht].dispose();
        if (this._subEmitters && this._subEmitters.length) {
          for (let tt = 0; tt < this._subEmitters.length; tt++)
            for (const pt of this._subEmitters[tt]) pt.dispose();
          this._subEmitters = [], this.subEmitters = []
        }
        this._disposeEmitterOnDispose && this.emitter && this.emitter.dispose && this.emitter.dispose(!0)
      }
      static _Parse(tt, pt, ht, Lt) {
        let Rt;
        Rt = ht instanceof np.b ? null : ht;
        const bt = (0, gp.d)("BABYLON.Texture");
        if (bt && Rt)
          if (tt.texture) pt.particleTexture = bt.Parse(tt.texture, Rt, Lt);
          else if (tt.textureName) {
          const ht = tt.textureSettings;
          if (pt.particleTexture = new bt(Lt + tt.textureName, Rt, !1, void 0 === tt.invertY || tt.invertY, ht ? ht.samplingMode : void 0), pt.particleTexture.name = tt.textureName, ht) {
            const tt = pt.particleTexture;
            for (const pt of Vp) void 0 !== ht[pt] && (tt[pt] = ht[pt])
          }
        }
        if (tt.emitterId || 0 === tt.emitterId || void 0 !== tt.emitter ? (tt.emitterId || 0 === tt.emitterId) && Rt ? (pt.emitter = Rt.getLastMeshById(tt.emitterId), pt.emitter || (pt.emitter = At.s.Zero())) : pt.emitter = At.s.FromArray(tt.emitter) : pt.emitter = At.s.Zero(), pt.isLocal = !!tt.isLocal, void 0 !== tt.renderingGroupId && (pt.renderingGroupId = tt.renderingGroupId), void 0 !== tt.isBillboardBased && (pt.isBillboardBased = tt.isBillboardBased), void 0 !== tt.billboardMode && (pt.billboardMode = tt.billboardMode), void 0 !== tt.useLogarithmicDepth && (pt.useLogarithmicDepth = tt.useLogarithmicDepth), tt.animations) {
          for (let ht = 0; ht < tt.animations.length; ht++) {
            const Lt = tt.animations[ht],
              Rt = (0, gp.d)("BABYLON.Animation");
            Rt && pt.animations.push(Rt.Parse(Lt))
          }
          pt.beginAnimationOnStart = tt.beginAnimationOnStart, pt.beginAnimationFrom = tt.beginAnimationFrom, pt.beginAnimationTo = tt.beginAnimationTo, pt.beginAnimationLoop = tt.beginAnimationLoop
        }
        if (tt.autoAnimate && Rt && Rt.beginAnimation(pt, tt.autoAnimateFrom, tt.autoAnimateTo, tt.autoAnimateLoop, tt.autoAnimateSpeed || 1), pt.startDelay = 0 | tt.startDelay, pt.minAngularSpeed = tt.minAngularSpeed, pt.maxAngularSpeed = tt.maxAngularSpeed, pt.minSize = tt.minSize, pt.maxSize = tt.maxSize, tt.minScaleX && (pt.minScaleX = tt.minScaleX, pt.maxScaleX = tt.maxScaleX, pt.minScaleY = tt.minScaleY, pt.maxScaleY = tt.maxScaleY), void 0 !== tt.preWarmCycles && (pt.preWarmCycles = tt.preWarmCycles, pt.preWarmStepOffset = tt.preWarmStepOffset), void 0 !== tt.minInitialRotation && (pt.minInitialRotation = tt.minInitialRotation, pt.maxInitialRotation = tt.maxInitialRotation), pt.minLifeTime = tt.minLifeTime, pt.maxLifeTime = tt.maxLifeTime, pt.minEmitPower = tt.minEmitPower, pt.maxEmitPower = tt.maxEmitPower, pt.emitRate = tt.emitRate, pt.gravity = At.s.FromArray(tt.gravity), tt.noiseStrength && (pt.noiseStrength = At.s.FromArray(tt.noiseStrength)), pt.color1 = kt.e.FromArray(tt.color1), pt.color2 = kt.e.FromArray(tt.color2), pt.colorDead = kt.e.FromArray(tt.colorDead), pt.updateSpeed = tt.updateSpeed, pt.targetStopDuration = tt.targetStopDuration, pt.blendMode = tt.blendMode, tt.colorGradients)
          for (const At of tt.colorGradients) pt.addColorGradient(At.gradient, kt.e.FromArray(At.color1), At.color2 ? kt.e.FromArray(At.color2) : void 0);
        if (tt.rampGradients) {
          for (const ht of tt.rampGradients) pt.addRampGradient(ht.gradient, kt.c.FromArray(ht.color));
          pt.useRampGradients = tt.useRampGradients
        }
        if (tt.colorRemapGradients)
          for (const At of tt.colorRemapGradients) pt.addColorRemapGradient(At.gradient, void 0 !== At.factor1 ? At.factor1 : At.factor, At.factor2);
        if (tt.alphaRemapGradients)
          for (const At of tt.alphaRemapGradients) pt.addAlphaRemapGradient(At.gradient, void 0 !== At.factor1 ? At.factor1 : At.factor, At.factor2);
        if (tt.sizeGradients)
          for (const At of tt.sizeGradients) pt.addSizeGradient(At.gradient, void 0 !== At.factor1 ? At.factor1 : At.factor, At.factor2);
        if (tt.angularSpeedGradients)
          for (const At of tt.angularSpeedGradients) pt.addAngularSpeedGradient(At.gradient, void 0 !== At.factor1 ? At.factor1 : At.factor, At.factor2);
        if (tt.velocityGradients)
          for (const At of tt.velocityGradients) pt.addVelocityGradient(At.gradient, void 0 !== At.factor1 ? At.factor1 : At.factor, At.factor2);
        if (tt.dragGradients)
          for (const At of tt.dragGradients) pt.addDragGradient(At.gradient, void 0 !== At.factor1 ? At.factor1 : At.factor, At.factor2);
        if (tt.emitRateGradients)
          for (const At of tt.emitRateGradients) pt.addEmitRateGradient(At.gradient, void 0 !== At.factor1 ? At.factor1 : At.factor, At.factor2);
        if (tt.startSizeGradients)
          for (const At of tt.startSizeGradients) pt.addStartSizeGradient(At.gradient, void 0 !== At.factor1 ? At.factor1 : At.factor, At.factor2);
        if (tt.lifeTimeGradients)
          for (const At of tt.lifeTimeGradients) pt.addLifeTimeGradient(At.gradient, void 0 !== At.factor1 ? At.factor1 : At.factor, At.factor2);
        if (tt.limitVelocityGradients) {
          for (const ht of tt.limitVelocityGradients) pt.addLimitVelocityGradient(ht.gradient, void 0 !== ht.factor1 ? ht.factor1 : ht.factor, ht.factor2);
          pt.limitVelocityDamping = tt.limitVelocityDamping
        }
        if (tt.noiseTexture && Rt) {
          const ht = (0, gp.d)("BABYLON.ProceduralTexture");
          pt.noiseTexture = ht.Parse(tt.noiseTexture, Rt, Lt)
        }
        let Ut;
        if (tt.particleEmitterType) {
          switch (tt.particleEmitterType.type) {
            case "SphereParticleEmitter":
              Ut = new Kt;
              break;
            case "SphereDirectedParticleEmitter":
              Ut = new it;
              break;
            case "ConeEmitter":
            case "ConeParticleEmitter":
              Ut = new ot;
              break;
            case "ConeDirectedParticleEmitter":
              Ut = new It;
              break;
            case "CylinderParticleEmitter":
              Ut = new qt.c;
              break;
            case "CylinderDirectedParticleEmitter":
              Ut = new qt.b;
              break;
            case "HemisphericParticleEmitter":
              Ut = new ft;
              break;
            case "PointParticleEmitter":
              Ut = new rt;
              break;
            case "MeshParticleEmitter":
              Ut = new Qt;
              break;
            case "CustomParticleEmitter":
              Ut = new yp;
              break;
            default:
              Ut = new mt.c
          }
          Ut.parse(tt.particleEmitterType, Rt)
        } else Ut = new mt.c, Ut.parse(tt, Rt);
        pt.particleEmitterType = Ut, pt.startSpriteCellID = tt.startSpriteCellID, pt.endSpriteCellID = tt.endSpriteCellID, pt.spriteCellLoop = tt.spriteCellLoop ?? !0, pt.spriteCellWidth = tt.spriteCellWidth, pt.spriteCellHeight = tt.spriteCellHeight, pt.spriteCellChangeSpeed = tt.spriteCellChangeSpeed, pt.spriteRandomStartCell = tt.spriteRandomStartCell, pt.disposeOnStop = tt.disposeOnStop ?? !1, pt.manualEmitCount = tt.manualEmitCount ?? -1
      }
      static Parse(tt, pt, ht) {
        let Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Rt = arguments.length > 4 ? arguments[4] : void 0;
        const bt = tt.name;
        let Ut, Gt, et = null,
          mt = null;
        if (pt instanceof np.b ? Ut = pt : (Gt = pt, Ut = Gt.Vr()), tt.customShader && (0, gt.c)(Ut.createEffectForParticles)) {
          mt = tt.customShader;
          const pt = mt.shaderOptions.defines.length > 0 ? mt.shaderOptions.defines.join("\n") : "";
          et = Ut.createEffectForParticles(mt.shaderPath.fragmentElement, mt.shaderOptions.uniforms, mt.shaderOptions.samplers, pt)
        }
        const Tt = new cp(bt, Rt || tt.capacity, pt, et, tt.isAnimationSheetEnabled);
        if (Tt.customShader = mt, Tt._rootUrl = ht, tt.id && (Tt.id = tt.id), tt.subEmitters) {
          Tt.subEmitters = [];
          for (const Lt of tt.subEmitters) {
            const tt = [];
            for (const Rt of Lt) tt.push(Fp.Parse(Rt, pt, ht));
            Tt.subEmitters.push(tt)
          }
        }
        if (tt.attractors)
          for (const kt of tt.attractors) {
            const tt = new Hp;
            tt.position = At.s.FromArray(kt.position), tt.strength = kt.strength, Tt.addAttractor(tt)
          }
        return cp._Parse(tt, Tt, pt, ht), tt.textureMask && (Tt.textureMask = kt.e.FromArray(tt.textureMask)), tt.worldOffset && (Tt.worldOffset = At.s.FromArray(tt.worldOffset)), tt.preventAutoStart && (Tt.preventAutoStart = tt.preventAutoStart), tt.metadata && (Tt.metadata = tt.metadata), Lt || Tt.preventAutoStart || Tt.start(), Tt
      }
      serialize() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const pt = {};
        if (cp._Serialize(pt, this, tt), pt.textureMask = this.textureMask.bUt(), pt.customShader = this.customShader, pt.preventAutoStart = this.preventAutoStart, pt.worldOffset = this.worldOffset.bUt(), this.metadata && (pt.metadata = this.metadata), this.subEmitters) {
          pt.subEmitters = [], this._subEmitters || this._prepareSubEmitterInternalArray();
          for (const ht of this._subEmitters) {
            const Lt = [];
            for (const pt of ht) pt.particleSystem.doNotSerialize || Lt.push(pt.serialize(tt));
            pt.subEmitters.push(Lt)
          }
        }
        if (this._attractors && this._attractors.length) {
          pt.attractors = [];
          for (const tt of this._attractors) pt.attractors.push(tt.serialize())
        }
        return pt
      }
      static _Serialize(tt, pt, ht) {
        if (tt.name = pt.name, tt.id = pt.id, tt.capacity = pt.getCapacity(), tt.disposeOnStop = pt.disposeOnStop, tt.manualEmitCount = pt.manualEmitCount, pt.emitter.position) {
          const ht = pt.emitter;
          tt.emitterId = ht.id
        } else {
          const ht = pt.emitter;
          tt.emitter = ht.bUt()
        }
        if (pt.particleEmitterType && (tt.particleEmitterType = pt.particleEmitterType.serialize()), pt.particleTexture)
          if (ht) tt.texture = pt.particleTexture.serialize();
          else {
            const ht = pt.particleTexture;
            tt.textureName = pt.particleTexture.name, tt.invertY = !!ht._invertY;
            const Lt = {};
            for (const tt of Vp) Lt[tt] = ht[tt];
            Lt.samplingMode = ht.samplingMode, tt.textureSettings = Lt
          } tt.isLocal = pt.isLocal, vp.d.AppendSerializedAnimations(pt, tt), tt.beginAnimationOnStart = pt.beginAnimationOnStart, tt.beginAnimationFrom = pt.beginAnimationFrom, tt.beginAnimationTo = pt.beginAnimationTo, tt.beginAnimationLoop = pt.beginAnimationLoop, tt.startDelay = pt.startDelay, tt.renderingGroupId = pt.renderingGroupId, tt.isBillboardBased = pt.isBillboardBased, tt.billboardMode = pt.billboardMode, tt.minAngularSpeed = pt.minAngularSpeed, tt.maxAngularSpeed = pt.maxAngularSpeed, tt.minSize = pt.minSize, tt.maxSize = pt.maxSize, tt.minScaleX = pt.minScaleX, tt.maxScaleX = pt.maxScaleX, tt.minScaleY = pt.minScaleY, tt.maxScaleY = pt.maxScaleY, tt.minEmitPower = pt.minEmitPower, tt.maxEmitPower = pt.maxEmitPower, tt.minLifeTime = pt.minLifeTime, tt.maxLifeTime = pt.maxLifeTime, tt.emitRate = pt.emitRate, tt.gravity = pt.gravity.bUt(), tt.noiseStrength = pt.noiseStrength.bUt(), tt.color1 = pt.color1.bUt(), tt.color2 = pt.color2.bUt(), tt.colorDead = pt.colorDead.bUt(), tt.updateSpeed = pt.updateSpeed, tt.targetStopDuration = pt.targetStopDuration, tt.blendMode = pt.blendMode, tt.preWarmCycles = pt.preWarmCycles, tt.preWarmStepOffset = pt.preWarmStepOffset, tt.minInitialRotation = pt.minInitialRotation, tt.maxInitialRotation = pt.maxInitialRotation, tt.startSpriteCellID = pt.startSpriteCellID, tt.spriteCellLoop = pt.spriteCellLoop, tt.endSpriteCellID = pt.endSpriteCellID, tt.spriteCellChangeSpeed = pt.spriteCellChangeSpeed, tt.spriteCellWidth = pt.spriteCellWidth, tt.spriteCellHeight = pt.spriteCellHeight, tt.spriteRandomStartCell = pt.spriteRandomStartCell, tt.isAnimationSheetEnabled = pt.isAnimationSheetEnabled, tt.useLogarithmicDepth = pt.useLogarithmicDepth;
        const Lt = pt.getColorGradients();
        if (Lt) {
          tt.colorGradients = [];
          for (const pt of Lt) {
            const ht = {
              gradient: pt.gradient,
              color1: pt.color1.bUt()
            };
            pt.color2 ? ht.color2 = pt.color2.bUt() : ht.color2 = pt.color1.bUt(), tt.colorGradients.push(ht)
          }
        }
        const Rt = pt.getRampGradients();
        if (Rt) {
          tt.rampGradients = [];
          for (const pt of Rt) {
            const ht = {
              gradient: pt.gradient,
              color: pt.color.bUt()
            };
            tt.rampGradients.push(ht)
          }
          tt.useRampGradients = pt.useRampGradients
        }
        const At = pt.getColorRemapGradients();
        if (At) {
          tt.colorRemapGradients = [];
          for (const pt of At) {
            const ht = {
              gradient: pt.gradient,
              factor1: pt.factor1
            };
            void 0 !== pt.factor2 ? ht.factor2 = pt.factor2 : ht.factor2 = pt.factor1, tt.colorRemapGradients.push(ht)
          }
        }
        const bt = pt.getAlphaRemapGradients();
        if (bt) {
          tt.alphaRemapGradients = [];
          for (const pt of bt) {
            const ht = {
              gradient: pt.gradient,
              factor1: pt.factor1
            };
            void 0 !== pt.factor2 ? ht.factor2 = pt.factor2 : ht.factor2 = pt.factor1, tt.alphaRemapGradients.push(ht)
          }
        }
        const Ut = pt.getSizeGradients();
        if (Ut) {
          tt.sizeGradients = [];
          for (const pt of Ut) {
            const ht = {
              gradient: pt.gradient,
              factor1: pt.factor1
            };
            void 0 !== pt.factor2 ? ht.factor2 = pt.factor2 : ht.factor2 = pt.factor1, tt.sizeGradients.push(ht)
          }
        }
        const Gt = pt.getAngularSpeedGradients();
        if (Gt) {
          tt.angularSpeedGradients = [];
          for (const pt of Gt) {
            const ht = {
              gradient: pt.gradient,
              factor1: pt.factor1
            };
            void 0 !== pt.factor2 ? ht.factor2 = pt.factor2 : ht.factor2 = pt.factor1, tt.angularSpeedGradients.push(ht)
          }
        }
        const et = pt.getVelocityGradients();
        if (et) {
          tt.velocityGradients = [];
          for (const pt of et) {
            const ht = {
              gradient: pt.gradient,
              factor1: pt.factor1
            };
            void 0 !== pt.factor2 ? ht.factor2 = pt.factor2 : ht.factor2 = pt.factor1, tt.velocityGradients.push(ht)
          }
        }
        const kt = pt.getDragGradients();
        if (kt) {
          tt.dragGradients = [];
          for (const pt of kt) {
            const ht = {
              gradient: pt.gradient,
              factor1: pt.factor1
            };
            void 0 !== pt.factor2 ? ht.factor2 = pt.factor2 : ht.factor2 = pt.factor1, tt.dragGradients.push(ht)
          }
        }
        const mt = pt.getEmitRateGradients();
        if (mt) {
          tt.emitRateGradients = [];
          for (const pt of mt) {
            const ht = {
              gradient: pt.gradient,
              factor1: pt.factor1
            };
            void 0 !== pt.factor2 ? ht.factor2 = pt.factor2 : ht.factor2 = pt.factor1, tt.emitRateGradients.push(ht)
          }
        }
        const Tt = pt.getStartSizeGradients();
        if (Tt) {
          tt.startSizeGradients = [];
          for (const pt of Tt) {
            const ht = {
              gradient: pt.gradient,
              factor1: pt.factor1
            };
            void 0 !== pt.factor2 ? ht.factor2 = pt.factor2 : ht.factor2 = pt.factor1, tt.startSizeGradients.push(ht)
          }
        }
        const Ot = pt.getLifeTimeGradients();
        if (Ot) {
          tt.lifeTimeGradients = [];
          for (const pt of Ot) {
            const ht = {
              gradient: pt.gradient,
              factor1: pt.factor1
            };
            void 0 !== pt.factor2 ? ht.factor2 = pt.factor2 : ht.factor2 = pt.factor1, tt.lifeTimeGradients.push(ht)
          }
        }
        const rt = pt.getLimitVelocityGradients();
        if (rt) {
          tt.limitVelocityGradients = [];
          for (const pt of rt) {
            const ht = {
              gradient: pt.gradient,
              factor1: pt.factor1
            };
            void 0 !== pt.factor2 ? ht.factor2 = pt.factor2 : ht.factor2 = pt.factor1, tt.limitVelocityGradients.push(ht)
          }
          tt.limitVelocityDamping = pt.limitVelocityDamping
        }
        pt.noiseTexture && (tt.noiseTexture = pt.noiseTexture.serialize())
      }
      clone(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Lt = {
          ...this._customWrappers
        };
        let Rt = null;
        const At = this._engine;
        if ((0, gt.c)(At.createEffectForParticles) && null != this.customShader) {
          Rt = this.customShader;
          const tt = Rt.shaderOptions.defines.length > 0 ? Rt.shaderOptions.defines.join("\n") : "",
            pt = At.createEffectForParticles(Rt.shaderPath.fragmentElement, Rt.shaderOptions.uniforms, Rt.shaderOptions.samplers, tt);
          Lt[0] ? Lt[0].effect = pt : this.setCustomEffect(pt, 0)
        }
        const bt = this.serialize(ht),
          Ut = !1 === ht && this.particleTexture ? this.particleTexture.clone() : null;
        Ut && (bt.textureName = void 0);
        const Gt = cp.Parse(bt, this._scene || this._engine, this._rootUrl);
        return Gt.name = tt, Gt.customShader = Rt, Gt._customWrappers = Lt, Ut && (Gt.particleTexture = Ut), void 0 === pt && (pt = this.emitter), this.noiseTexture && (Gt.noiseTexture = this.noiseTexture.clone()), Gt.emitter = pt, this.preventAutoStart || Gt.start(), Gt
      }
    }
    cp.BILLBOARDMODE_Y = 2, cp.BILLBOARDMODE_ALL = 7, cp.BILLBOARDMODE_STRETCHED = 8, cp.BILLBOARDMODE_STRETCHED_LOCAL = 9;
    let zp = !1;
    zp || (zp = !0, Fp._ParseParticleSystem = cp.Parse)
  },
  57821: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      SkyMaterial: () => ot,
      _MaxColorValueForRenderTarget: () => qt
    });
    var Lt = ht(44827),
      Rt = ht(44835),
      At = ht(44854),
      bt = ht(41223),
      Ut = ht(45111),
      Gt = ht(45179),
      et = ht(57762),
      kt = ht(45968),
      mt = ht(44918),
      Tt = ht(41278),
      Ot = ht(45211),
      rt = ht(45188),
      ft = ht(45170),
      Kt = ht(45164);
    class it extends Ut.d {
      constructor() {
        super(), this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.VERTEXCOLOR = !1, this.VERTEXALPHA = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.SKIPFINALCOLORCLAMP = !1, this.DITHER = !1, this.LOGARITHMICDEPTH = !1, this.SKY_RAW_HDR_OUTPUT = !1, this.rebuild()
      }
    }

    function qt(tt) {
      switch (tt) {
        case et.d.TEXTURETYPE_HALF_FLOAT:
          return 65504;
        case et.d.TEXTURETYPE_FLOAT:
          return 3e38;
        default:
          return 1
      }
    }
    let ot = (() => {
      var tt;
      let pt, Ut, et, Tt, ot, It, Qt, Yt, Bt, Dt, Mt, Ct, jt, lt, Xt, st = Gt.e,
        dt = [],
        Wt = [],
        ut = [],
        Pt = [],
        gt = [],
        Ft = [],
        nt = [],
        vt = [],
        Zt = [],
        yt = [],
        Nt = [],
        wt = [],
        xt = [],
        Ht = [],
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
        ep = [];
      return tt = class extends st {
        constructor(tt, pt) {
          super(tt, pt, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.luminance = (0, Lt.l)(this, dt, 1), this.turbidity = ((0, Lt.l)(this, Wt), (0, Lt.l)(this, ut, 10)), this.rayleigh = ((0, Lt.l)(this, Pt), (0, Lt.l)(this, gt, 2)), this.mieCoefficient = ((0, Lt.l)(this, Ft), (0, Lt.l)(this, nt, .005)), this.mieDirectionalG = ((0, Lt.l)(this, vt), (0, Lt.l)(this, Zt, .8)), this.LO = ((0, Lt.l)(this, yt), (0, Lt.l)(this, Nt, 500)), this.inclination = ((0, Lt.l)(this, wt), (0, Lt.l)(this, xt, .49)), this.azimuth = ((0, Lt.l)(this, Ht), (0, Lt.l)(this, Vt, .25)), this.sunPosition = ((0, Lt.l)(this, ct), (0, Lt.l)(this, zt, new bt.ar(0, 100, 0))), this.useSunPosition = ((0, Lt.l)(this, Et), (0, Lt.l)(this, St, !1)), this.cameraOffset = ((0, Lt.l)(this, Jt), (0, Lt.l)(this, tp, bt.ar.Zero())), this.up = ((0, Lt.l)(this, pp), (0, Lt.l)(this, hp, bt.ar.Up())), this.dithering = ((0, Lt.l)(this, Lp), (0, Lt.l)(this, Rp, !1)), this.rawHdrOutput = ((0, Lt.l)(this, Ap), (0, Lt.l)(this, bp, !1)), this.cloudiness = ((0, Lt.l)(this, Up), (0, Lt.l)(this, Gp, 0)), this._cameraPosition = ((0, Lt.l)(this, ep), bt.ar.Zero()), this._skyOrientation = new bt.Quaternion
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
        isReadyForSubMesh(pt, ht) {
          const Lt = ht._drawWrapper;
          if (this.isFrozen && Lt.effect && Lt._wasPreviouslyReady) return !0;
          ht.materialDefines || (ht.materialDefines = new it);
          const Rt = ht.materialDefines,
            At = this.bJ();
          if (this._isReadyForSubMesh(ht)) return !0;
          if ((0, Kt.gb)(pt, At, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, !1, Rt, void 0, void 0, void 0, this._isVertexOutputInvariant), (0, Kt.S)(pt, Rt, !0, !1), Rt.IMAGEPROCESSINGPOSTPROCESS !== At.imageProcessingConfiguration.applyByPostProcess && Rt.markAsMiscDirty(), Rt.DITHER !== this.dithering && Rt.markAsMiscDirty(), Rt.SKY_RAW_HDR_OUTPUT !== this.rawHdrOutput && Rt.markAsMiscDirty(), Rt.isDirty) {
            Rt.markAsProcessed(), At.resetCachedMaterial();
            const pt = new rt.e;
            Rt.FOG && pt.addFallback(1, "FOG"), Rt.IMAGEPROCESSINGPOSTPROCESS = At.imageProcessingConfiguration.applyByPostProcess, Rt.DITHER = this.dithering, Rt.SKY_RAW_HDR_OUTPUT = this.rawHdrOutput;
            const Lt = [kt.g.PositionKind];
            Rt.VERTEXCOLOR && Lt.push(kt.g.ColorKind);
            const bt = "sky",
              Ut = ["world", "viewProjection", "view", "vFogInfos", "vFogColor", "logarithmicDepthConstant", "pointSize", "luminance", "turbidity", "rayleigh", "mieCoefficient", "mieDirectionalG", "sunPosition", "cameraPosition", "cameraOffset", "up", "cloudiness", "maxColorValue"];
            (0, ft.e)(Ut);
            const Gt = Rt.toString();
            ht.setEffect(At.Vr().createEffect(bt, {
              attributes: Lt,
              uniformsNames: Ut,
              uniformBuffersNames: [],
              samplers: [],
              defines: Gt,
              fallbacks: pt,
              onCompiled: this.onCompiled,
              onError: this.onError,
              shaderLanguage: this._shaderLanguage,
              extraInitializationsAsync: tt._ShaderLoader.getLoadCallback(this._shaderLanguage)
            }, At.Vr()), Rt, this._materialContext)
          }
          return !(!ht.effect || !ht.effect.isReady()) && (Rt._renderId = At.getRenderId(), Lt._wasPreviouslyReady = !0, !0)
        }
        bindForSubMesh(tt, pt, ht) {
          const Lt = this.bJ(),
            Rt = ht.materialDefines;
          if (!Rt) return;
          const At = ht.effect;
          if (!At) return;
          this._activeEffect = At, this.bindOnlyWorldMatrix(tt), this._activeEffect.setMatrix("viewProjection", Lt.getTransformMatrix()), this._mustRebind(Lt, At, ht) && ((0, ft.i)(At, this, Lt), this.pointsCloud && this._activeEffect.setFloat("pointSize", this.pointSize), this._useLogarithmicDepth && (0, Kt.q)(Rt, At, Lt)), Lt.fogEnabled && pt.applyFog && Lt.fogMode !== mt.c.FOGMODE_NONE && this._activeEffect.setMatrix("view", Lt.getViewMatrix()), (0, Kt.d)(Lt, pt, this._activeEffect, this.rawHdrOutput);
          const Ut = Lt.activeCamera;
          if (Ut) {
            const tt = Ut.getWorldMatrix();
            this._cameraPosition.x = tt.m[12], this._cameraPosition.y = tt.m[13], this._cameraPosition.z = tt.m[14], this._activeEffect.setVector3("cameraPosition", bt.TmpVectors.ar[0].Jw(this._cameraPosition).Ikt(Lt.floatingOriginOffset))
          }
          if (this._activeEffect.setVector3("cameraOffset", this.cameraOffset), this._activeEffect.setVector3("up", this.up), (this.rawHdrOutput || this.luminance > 0) && this._activeEffect.setFloat("luminance", this.luminance), this._activeEffect.setFloat("turbidity", this.turbidity), this._activeEffect.setFloat("rayleigh", this.rayleigh), this._activeEffect.setFloat("mieCoefficient", this.mieCoefficient), this._activeEffect.setFloat("mieDirectionalG", this.mieDirectionalG), this._activeEffect.setFloat("cloudiness", this.cloudiness), this.rawHdrOutput) {
            const tt = Lt.Vr()._currentRenderTarget;
            this._activeEffect.setFloat("maxColorValue", qt(tt?.texture?.type))
          }
          if (!this.useSunPosition) {
            const tt = Math.PI * (this.inclination - .5),
              pt = 2 * Math.PI * (this.azimuth - .5);
            this.sunPosition.x = this.LO * Math.cos(pt) * Math.cos(tt), this.sunPosition.y = this.LO * Math.sin(-tt), this.sunPosition.z = this.LO * Math.sin(pt) * Math.cos(tt), bt.Quaternion.FromUnitVectorsToRef(bt.ar.UpReadOnly, this.up, this._skyOrientation), this.sunPosition.rotateByQuaternionToRef(this._skyOrientation, this.sunPosition)
          }
          this._activeEffect.setVector3("sunPosition", this.sunPosition), this._afterBind(pt, this._activeEffect, ht)
        }
        getAnimatables() {
          return []
        }
        dispose(tt) {
          super.dispose(tt)
        }
        clone(pt) {
          return At.d.Clone((() => new tt(pt, this.bJ())), this)
        }
        serialize() {
          const tt = super.serialize();
          return tt.customType = "BABYLON.SkyMaterial", tt
        }
        getClassName() {
          return "SkyMaterial"
        }
        static Parse(pt, ht, Lt) {
          return At.d.Parse((() => new tt(pt.name, ht)), pt, ht, Lt)
        }
      }, (() => {
        const ht = "function" === typeof Symbol && Symbol.metadata ? Object.create(st[Symbol.metadata] ?? null) : void 0;
        pt = [(0, Rt.I)()], Ut = [(0, Rt.I)()], et = [(0, Rt.I)()], Tt = [(0, Rt.I)()], ot = [(0, Rt.I)()], It = [(0, Rt.I)()], Qt = [(0, Rt.I)()], Yt = [(0, Rt.I)()], Bt = [(0, Rt.H)()], Dt = [(0, Rt.I)()], Mt = [(0, Rt.H)()], Ct = [(0, Rt.H)()], jt = [(0, Rt.I)()], lt = [(0, Rt.I)()], Xt = [(0, Rt.I)()], (0, Lt.h)(null, null, pt, {
          kind: "field",
          name: "luminance",
          static: !1,
          private: !1,
          access: {
            has: tt => "luminance" in tt,
            get: tt => tt.luminance,
            set: (tt, pt) => {
              tt.luminance = pt
            }
          },
          metadata: ht
        }, dt, Wt), (0, Lt.h)(null, null, Ut, {
          kind: "field",
          name: "turbidity",
          static: !1,
          private: !1,
          access: {
            has: tt => "turbidity" in tt,
            get: tt => tt.turbidity,
            set: (tt, pt) => {
              tt.turbidity = pt
            }
          },
          metadata: ht
        }, ut, Pt), (0, Lt.h)(null, null, et, {
          kind: "field",
          name: "rayleigh",
          static: !1,
          private: !1,
          access: {
            has: tt => "rayleigh" in tt,
            get: tt => tt.rayleigh,
            set: (tt, pt) => {
              tt.rayleigh = pt
            }
          },
          metadata: ht
        }, gt, Ft), (0, Lt.h)(null, null, Tt, {
          kind: "field",
          name: "mieCoefficient",
          static: !1,
          private: !1,
          access: {
            has: tt => "mieCoefficient" in tt,
            get: tt => tt.mieCoefficient,
            set: (tt, pt) => {
              tt.mieCoefficient = pt
            }
          },
          metadata: ht
        }, nt, vt), (0, Lt.h)(null, null, ot, {
          kind: "field",
          name: "mieDirectionalG",
          static: !1,
          private: !1,
          access: {
            has: tt => "mieDirectionalG" in tt,
            get: tt => tt.mieDirectionalG,
            set: (tt, pt) => {
              tt.mieDirectionalG = pt
            }
          },
          metadata: ht
        }, Zt, yt), (0, Lt.h)(null, null, It, {
          kind: "field",
          name: "LO",
          static: !1,
          private: !1,
          access: {
            has: tt => "LO" in tt,
            get: tt => tt.LO,
            set: (tt, pt) => {
              tt.LO = pt
            }
          },
          metadata: ht
        }, Nt, wt), (0, Lt.h)(null, null, Qt, {
          kind: "field",
          name: "inclination",
          static: !1,
          private: !1,
          access: {
            has: tt => "inclination" in tt,
            get: tt => tt.inclination,
            set: (tt, pt) => {
              tt.inclination = pt
            }
          },
          metadata: ht
        }, xt, Ht), (0, Lt.h)(null, null, Yt, {
          kind: "field",
          name: "azimuth",
          static: !1,
          private: !1,
          access: {
            has: tt => "azimuth" in tt,
            get: tt => tt.azimuth,
            set: (tt, pt) => {
              tt.azimuth = pt
            }
          },
          metadata: ht
        }, Vt, ct), (0, Lt.h)(null, null, Bt, {
          kind: "field",
          name: "sunPosition",
          static: !1,
          private: !1,
          access: {
            has: tt => "sunPosition" in tt,
            get: tt => tt.sunPosition,
            set: (tt, pt) => {
              tt.sunPosition = pt
            }
          },
          metadata: ht
        }, zt, Et), (0, Lt.h)(null, null, Dt, {
          kind: "field",
          name: "useSunPosition",
          static: !1,
          private: !1,
          access: {
            has: tt => "useSunPosition" in tt,
            get: tt => tt.useSunPosition,
            set: (tt, pt) => {
              tt.useSunPosition = pt
            }
          },
          metadata: ht
        }, St, Jt), (0, Lt.h)(null, null, Mt, {
          kind: "field",
          name: "cameraOffset",
          static: !1,
          private: !1,
          access: {
            has: tt => "cameraOffset" in tt,
            get: tt => tt.cameraOffset,
            set: (tt, pt) => {
              tt.cameraOffset = pt
            }
          },
          metadata: ht
        }, tp, pp), (0, Lt.h)(null, null, Ct, {
          kind: "field",
          name: "up",
          static: !1,
          private: !1,
          access: {
            has: tt => "up" in tt,
            get: tt => tt.up,
            set: (tt, pt) => {
              tt.up = pt
            }
          },
          metadata: ht
        }, hp, Lp), (0, Lt.h)(null, null, jt, {
          kind: "field",
          name: "dithering",
          static: !1,
          private: !1,
          access: {
            has: tt => "dithering" in tt,
            get: tt => tt.dithering,
            set: (tt, pt) => {
              tt.dithering = pt
            }
          },
          metadata: ht
        }, Rp, Ap), (0, Lt.h)(null, null, lt, {
          kind: "field",
          name: "rawHdrOutput",
          static: !1,
          private: !1,
          access: {
            has: tt => "rawHdrOutput" in tt,
            get: tt => tt.rawHdrOutput,
            set: (tt, pt) => {
              tt.rawHdrOutput = pt
            }
          },
          metadata: ht
        }, bp, Up), (0, Lt.h)(null, null, Xt, {
          kind: "field",
          name: "cloudiness",
          static: !1,
          private: !1,
          access: {
            has: tt => "cloudiness" in tt,
            get: tt => tt.cloudiness,
            set: (tt, pt) => {
              tt.cloudiness = pt
            }
          },
          metadata: ht
        }, Gp, ep), ht && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ht
        })
      })(), tt._ShaderLoader = new Ot.e((() => [ht.e(696).then((() => ht(68499))), ht.e(689).then((() => ht(68507)))]), (() => [ht.e(713).then((() => ht(68510))), ht.e(707).then((() => ht(68513)))])), tt
    })();
    (0, Tt.e)("BABYLON.SkyMaterial", ot)
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);