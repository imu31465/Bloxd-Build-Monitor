export const id = 376;
export const ids = [376];
export const modules = {
  64044: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => rT
    });
    var dT = NT(41430),
      yT = NT(64051);
    class rT {
      constructor(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.maxDepth = NT, this.qdT = [], this._maxBlockCapacity = wT || 64, this._selectionContent = new dT.e(1024), this._creationFunc = TT
      }
      update(TT, wT, NT) {
        yT.c._CreateBlocks(TT, wT, NT, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
      }
      AdT(TT) {
        for (let wT = 0; wT < this.blocks.length; wT++) {
          this.blocks[wT].addEntry(TT)
        }
      }
      JdT(TT) {
        for (let wT = 0; wT < this.blocks.length; wT++) {
          this.blocks[wT].removeEntry(TT)
        }
      }
      select(TT, wT) {
        this._selectionContent.reset();
        for (let NT = 0; NT < this.blocks.length; NT++) {
          this.blocks[NT].select(TT, this._selectionContent, wT)
        }
        return wT ? this._selectionContent.concat(this.qdT) : this._selectionContent.concatWithNoDuplicate(this.qdT), this._selectionContent
      }
      intersects(TT, wT, NT) {
        this._selectionContent.reset();
        for (let dT = 0; dT < this.blocks.length; dT++) {
          this.blocks[dT].intersects(TT, wT, this._selectionContent, NT)
        }
        return NT ? this._selectionContent.concat(this.qdT) : this._selectionContent.concatWithNoDuplicate(this.qdT), this._selectionContent
      }
      intersectsRay(TT) {
        this._selectionContent.reset();
        for (let wT = 0; wT < this.blocks.length; wT++) {
          this.blocks[wT].intersectsRay(TT, this._selectionContent)
        }
        return this._selectionContent.concatWithNoDuplicate(this.qdT), this._selectionContent
      }
    }
    rT.CreationFuncForMeshes = (TT, wT) => {
      const NT = TT.yTT();
      !TT.isBlocked && NT.boundingBox.intersectsMinMax(wT.GdT, wT.YdT) && wT.entries.push(TT)
    }, rT.CreationFuncForSubMeshes = (TT, wT) => {
      TT.yTT().boundingBox.intersectsMinMax(wT.GdT, wT.YdT) && wT.entries.push(TT)
    }
  },
  64051: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => rT
    });
    var dT = NT(41278),
      yT = NT(41619);
    class rT {
      constructor(TT, wT, NT, dT, yT, rT) {
        this.entries = [], this.zdT = new Array, this._capacity = NT, this._depth = dT, this._maxDepth = yT, this._creationFunc = rT, this._minPoint = TT, this._maxPoint = wT, this.zdT.push(TT.clone()), this.zdT.push(wT.clone()), this.zdT.push(TT.clone()), this.zdT[2].x = wT.x, this.zdT.push(TT.clone()), this.zdT[3].y = wT.y, this.zdT.push(TT.clone()), this.zdT[4].z = wT.z, this.zdT.push(wT.clone()), this.zdT[5].z = TT.z, this.zdT.push(wT.clone()), this.zdT[6].x = TT.x, this.zdT.push(wT.clone()), this.zdT[7].y = TT.y
      }
      get capacity() {
        return this._capacity
      }
      get GdT() {
        return this._minPoint
      }
      get YdT() {
        return this._maxPoint
      }
      addEntry(TT) {
        if (this.blocks)
          for (let wT = 0; wT < this.blocks.length; wT++) {
            this.blocks[wT].addEntry(TT)
          } else this._creationFunc(TT, this), this.entries.length > this.capacity && this._depth < this._maxDepth && this.createInnerBlocks()
      }
      removeEntry(TT) {
        if (this.blocks) {
          for (let wT = 0; wT < this.blocks.length; wT++) {
            this.blocks[wT].removeEntry(TT)
          }
          return
        }
        const wT = this.entries.indexOf(TT);
        wT > -1 && this.entries.splice(wT, 1)
      }
      addEntries(TT) {
        for (let wT = 0; wT < TT.length; wT++) {
          const NT = TT[wT];
          this.addEntry(NT)
        }
      }
      select(TT, wT, NT) {
        if (yT.b.IsInFrustum(this.zdT, TT)) {
          if (this.blocks) {
            for (let dT = 0; dT < this.blocks.length; dT++) {
              this.blocks[dT].select(TT, wT, NT)
            }
            return
          }
          NT ? wT.concat(this.entries) : wT.concatWithNoDuplicate(this.entries)
        }
      }
      intersects(TT, wT, NT, dT) {
        if (yT.b.IntersectsSphere(this._minPoint, this._maxPoint, TT, wT)) {
          if (this.blocks) {
            for (let yT = 0; yT < this.blocks.length; yT++) {
              this.blocks[yT].intersects(TT, wT, NT, dT)
            }
            return
          }
          dT ? NT.concat(this.entries) : NT.concatWithNoDuplicate(this.entries)
        }
      }
      intersectsRay(TT, wT) {
        if (TT.intersectsBoxMinMax(this._minPoint, this._maxPoint)) {
          if (this.blocks) {
            for (let NT = 0; NT < this.blocks.length; NT++) {
              this.blocks[NT].intersectsRay(TT, wT)
            }
            return
          }
          wT.concatWithNoDuplicate(this.entries)
        }
      }
      createInnerBlocks() {
        rT._CreateBlocks(this._minPoint, this._maxPoint, this.entries, this._capacity, this._depth, this._maxDepth, this, this._creationFunc), this.entries.splice(0)
      }
      static _CreateBlocks(TT, wT, NT, yT, xT, YT, GT, oT) {
        GT.blocks = new Array;
        const VT = new dT.p((wT.x - TT.x) / 2, (wT.y - TT.y) / 2, (wT.z - TT.z) / 2);
        for (let dT = 0; dT < 2; dT++)
          for (let wT = 0; wT < 2; wT++)
            for (let hT = 0; hT < 2; hT++) {
              const mT = TT.add(VT.multiplyByFloats(dT, wT, hT)),
                WT = TT.add(VT.multiplyByFloats(dT + 1, wT + 1, hT + 1)),
                BT = new rT(mT, WT, yT, xT + 1, YT, oT);
              BT.addEntries(NT), GT.blocks.push(BT)
            }
      }
    }
  },
  64059: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => VT
    });
    var dT = NT(41400),
      yT = NT(41278),
      rT = NT(41738),
      xT = NT(64002),
      YT = NT(41494),
      GT = NT(41149),
      oT = NT(64044);
    class VT {
      constructor(TT) {
        this.name = YT.b.NAME_OCTREE, this.checksIsEnabled = !0, this._tempRay = new xT.y(yT.p.Zero(), new yT.p(1, 1, 1)), (TT = TT || GT.e.LastCreatedScene) && (this.AN = TT, this.AN.getActiveMeshCandidates = () => this.getActiveMeshCandidates(), this.AN.getActiveSubMeshCandidates = TT => this.getActiveSubMeshCandidates(TT), this.AN.getCollidingSubMeshCandidates = (TT, wT) => this.getCollidingSubMeshCandidates(TT, wT), this.AN.getIntersectingSubMeshCandidates = (TT, wT) => this.getIntersectingSubMeshCandidates(TT, wT))
      }
      register() {
        this.AN.onMeshRemovedObservable.add((TT => {
          const wT = this.AN.selectionOctree;
          if (void 0 !== wT && null !== wT) {
            const NT = wT.qdT.indexOf(TT); - 1 !== NT && wT.qdT.splice(NT, 1)
          }
        })), this.AN.onMeshImportedObservable.add((TT => {
          const wT = this.AN.selectionOctree;
          void 0 !== wT && null !== wT && wT.AdT(TT)
        }))
      }
      getActiveMeshCandidates() {
        return this.AN.tdT?.select(this.AN.frustumPlanes) || this.AN._getDefaultMeshCandidates()
      }
      getActiveSubMeshCandidates(TT) {
        if (TT._submeshesOctree && TT.useOctreeForRenderingSelection) {
          return TT._submeshesOctree.select(this.AN.frustumPlanes)
        }
        return this.AN._getDefaultSubMeshCandidates(TT)
      }
      getIntersectingSubMeshCandidates(TT, wT) {
        if (TT._submeshesOctree && TT.useOctreeForPicking) {
          xT.y.TransformToRef(wT, TT.getWorldMatrix(), this._tempRay);
          return TT._submeshesOctree.intersectsRay(this._tempRay)
        }
        return this.AN._getDefaultSubMeshCandidates(TT)
      }
      getCollidingSubMeshCandidates(TT, wT) {
        if (TT._submeshesOctree && TT.useOctreeForCollisions) {
          const NT = wT._velocityWorldLength + Math.max(wT._radius.x, wT._radius.y, wT._radius.z);
          return TT._submeshesOctree.intersects(wT._basePointWorld, NT)
        }
        return this.AN._getDefaultSubMeshCandidates(TT)
      }
      rebuild() {}
      dispose() {}
    }
    let hT = !1;
    hT || (hT = !0, dT.d.prototype.createOrUpdateSelectionOctree = function() {
      let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2,
        NT = this._getComponent(YT.b.NAME_OCTREE);
      NT || (NT = new VT(this), this.o5(NT)), this.tdT || (this.tdT = new oT.e(oT.e.CreationFuncForMeshes, TT, wT));
      const dT = this.getWorldExtends();
      return this.tdT.update(dT.min, dT.max, this.meshes), this.tdT
    }, Object.defineProperty(dT.d.prototype, "selectionOctree", {
      get: function() {
        return this.tdT
      },
      enumerable: !0,
      configurable: !0
    }), rT.c.prototype.createOrUpdateSubmeshesOctree = function() {
      let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
      const NT = this.dTT();
      let dT = NT._getComponent(YT.b.NAME_OCTREE);
      dT || (dT = new VT(NT), NT.o5(dT)), this._submeshesOctree || (this._submeshesOctree = new oT.e(oT.e.CreationFuncForSubMeshes, TT, wT)), this.computeWorldMatrix(!0);
      const yT = this.yTT().boundingBox;
      return this._submeshesOctree.update(yT.minimumWorld, yT.maximumWorld, this.rK), this._submeshesOctree
    })
  },
  64002: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => eT,
      f: () => FT,
      j: () => BT,
      n: () => WT,
      r: () => bT,
      t: () => lT,
      u: () => kT,
      v: () => UT,
      w: () => XT,
      y: () => hT
    });
    var dT = NT(41284),
      yT = NT(41278),
      rT = NT(41291),
      xT = NT(41609),
      YT = NT(41452),
      GT = NT(41149),
      oT = NT(41511);
    const VT = {
      internalPickerForMesh: void 0
    };
    class hT {
      constructor(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Number.MAX_VALUE,
          yT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : dT.b;
        this.origin = TT, this.direction = wT, this.length = NT, this.epsilon = yT
      }
      clone() {
        return new hT(this.origin.clone(), this.direction.clone(), this.length)
      }
      intersectsBoxMinMax(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const dT = hT._TmpVector3[0].VdT(TT.x - NT, TT.y - NT, TT.z - NT),
          yT = hT._TmpVector3[1].VdT(wT.x + NT, wT.y + NT, wT.z + NT);
        let rT, xT, YT, GT, oT = 0,
          VT = Number.MAX_VALUE;
        if (Math.abs(this.direction.x) < 1e-7) {
          if (this.origin.x < dT.x || this.origin.x > yT.x) return !1
        } else if (rT = 1 / this.direction.x, xT = (dT.x - this.origin.x) * rT, YT = (yT.x - this.origin.x) * rT, YT === -1 / 0 && (YT = 1 / 0), xT > YT && (GT = xT, xT = YT, YT = GT), oT = Math.max(xT, oT), VT = Math.min(YT, VT), oT > VT) return !1;
        if (Math.abs(this.direction.y) < 1e-7) {
          if (this.origin.y < dT.y || this.origin.y > yT.y) return !1
        } else if (rT = 1 / this.direction.y, xT = (dT.y - this.origin.y) * rT, YT = (yT.y - this.origin.y) * rT, YT === -1 / 0 && (YT = 1 / 0), xT > YT && (GT = xT, xT = YT, YT = GT), oT = Math.max(xT, oT), VT = Math.min(YT, VT), oT > VT) return !1;
        if (Math.abs(this.direction.z) < 1e-7) {
          if (this.origin.z < dT.z || this.origin.z > yT.z) return !1
        } else if (rT = 1 / this.direction.z, xT = (dT.z - this.origin.z) * rT, YT = (yT.z - this.origin.z) * rT, YT === -1 / 0 && (YT = 1 / 0), xT > YT && (GT = xT, xT = YT, YT = GT), oT = Math.max(xT, oT), VT = Math.min(YT, VT), oT > VT) return !1;
        return !0
      }
      intersectsBox(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.intersectsBoxMinMax(TT.minimum, TT.maximum, wT)
      }
      intersectsSphere(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const NT = TT.center.x - this.origin.x,
          dT = TT.center.y - this.origin.y,
          yT = TT.center.z - this.origin.z,
          rT = NT * NT + dT * dT + yT * yT,
          xT = TT.radius + wT,
          YT = xT * xT;
        if (rT <= YT) return !0;
        const GT = NT * this.direction.x + dT * this.direction.y + yT * this.direction.z;
        if (GT < 0) return !1;
        return rT - GT * GT <= YT
      }
      intersectsTriangle(TT, wT, NT) {
        const dT = hT._TmpVector3[0],
          rT = hT._TmpVector3[1],
          YT = hT._TmpVector3[2],
          GT = hT._TmpVector3[3],
          oT = hT._TmpVector3[4];
        wT.subtractToRef(TT, dT), NT.subtractToRef(TT, rT), yT.p.CrossToRef(this.direction, rT, YT);
        const VT = yT.p.Dot(dT, YT);
        if (0 === VT) return null;
        const mT = 1 / VT;
        this.origin.subtractToRef(TT, GT);
        const WT = yT.p.Dot(GT, YT) * mT;
        if (WT < -this.epsilon || WT > 1 + this.epsilon) return null;
        yT.p.CrossToRef(GT, dT, oT);
        const BT = yT.p.Dot(this.direction, oT) * mT;
        if (BT < -this.epsilon || WT + BT > 1 + this.epsilon) return null;
        const FT = yT.p.Dot(rT, oT) * mT;
        return FT > this.length || FT < 0 ? null : new xT.c(1 - WT - BT, WT, FT)
      }
      intersectsPlane(TT) {
        let wT;
        const NT = yT.p.Dot(TT.normal, this.direction);
        if (Math.abs(NT) < 9.99999997475243e-7) return null;
        {
          const dT = yT.p.Dot(TT.normal, this.origin);
          return wT = (-TT.d - dT) / NT, wT < 0 ? wT < -9.99999997475243e-7 ? null : 0 : wT
        }
      }
      intersectsAxis(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        switch (TT) {
          case "y": {
            const TT = (this.origin.y - wT) / this.direction.y;
            return TT > 0 ? null : new yT.p(this.origin.x + this.direction.x * -TT, wT, this.origin.z + this.direction.z * -TT)
          }
          case "x": {
            const TT = (this.origin.x - wT) / this.direction.x;
            return TT > 0 ? null : new yT.p(wT, this.origin.y + this.direction.y * -TT, this.origin.z + this.direction.z * -TT)
          }
          case "z": {
            const TT = (this.origin.z - wT) / this.direction.z;
            return TT > 0 ? null : new yT.p(this.origin.x + this.direction.x * -TT, this.origin.y + this.direction.y * -TT, wT)
          }
          default:
            return null
        }
      }
      FyT(TT, wT, NT) {
        let dT = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          rT = arguments.length > 4 ? arguments[4] : void 0,
          xT = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const YT = yT.j.Matrix[0];
        return TT.getWorldMatrix().invertToRef(YT), this._tmpRay ? hT.TransformToRef(this, YT, this._tmpRay) : this._tmpRay = hT.Transform(this, YT), TT.intersects(this._tmpRay, wT, NT, dT, rT, xT)
      }
      intersectsMeshes(TT, wT, NT) {
        NT ? NT.length = 0 : NT = [];
        for (let dT = 0; dT < TT.length; dT++) {
          const yT = this.FyT(TT[dT], wT);
          yT.hit && NT.push(yT)
        }
        return NT.sort(this._comparePickingInfo), NT
      }
      _comparePickingInfo(TT, wT) {
        return TT.distance < wT.distance ? -1 : TT.distance > wT.distance ? 1 : 0
      }
      intersectionSegment(TT, wT, NT) {
        const dT = this.origin,
          rT = yT.j.sE[0],
          xT = yT.j.sE[1],
          YT = yT.j.sE[2],
          GT = yT.j.sE[3];
        wT.subtractToRef(TT, rT), this.direction.scaleToRef(hT._Rayl, YT), dT.addToRef(YT, xT), TT.subtractToRef(dT, GT);
        const oT = yT.p.Dot(rT, rT),
          VT = yT.p.Dot(rT, YT),
          mT = yT.p.Dot(YT, YT),
          WT = yT.p.Dot(rT, GT),
          BT = yT.p.Dot(YT, GT),
          FT = oT * mT - VT * VT;
        let RT, ST, AT = FT,
          DT = FT;
        FT < hT._Smallnum ? (RT = 0, AT = 1, ST = BT, DT = mT) : (RT = VT * BT - mT * WT, ST = oT * BT - VT * WT, RT < 0 ? (RT = 0, ST = BT, DT = mT) : RT > AT && (RT = AT, ST = BT + VT, DT = mT)), ST < 0 ? (ST = 0, -WT < 0 ? RT = 0 : -WT > oT ? RT = AT : (RT = -WT, AT = oT)) : ST > DT && (ST = DT, -WT + VT < 0 ? RT = 0 : -WT + VT > oT ? RT = AT : (RT = -WT + VT, AT = oT));
        const MT = Math.abs(RT) < hT._Smallnum ? 0 : RT / AT,
          uT = Math.abs(ST) < hT._Smallnum ? 0 : ST / DT,
          fT = yT.j.sE[4];
        YT.scaleToRef(uT, fT);
        const kT = yT.j.sE[5];
        rT.scaleToRef(MT, kT), kT.addInPlace(GT);
        const XT = yT.j.sE[6];
        kT.subtractToRef(fT, XT);
        return uT > 0 && uT <= this.length && XT.lengthSquared() < NT * NT ? kT.length() : -1
      }
      update(TT, wT, NT, dT, rT, xT, YT) {
        if (arguments.length > 7 && void 0 !== arguments[7] && arguments[7]) {
          hT._RayDistant || (hT._RayDistant = hT.Zero()), hT._RayDistant.unprojectRayToRef(TT, wT, NT, dT, yT.c.IdentityReadOnly, xT, YT);
          const GT = yT.j.Matrix[0];
          rT.invertToRef(GT), hT.TransformToRef(hT._RayDistant, GT, this)
        } else this.unprojectRayToRef(TT, wT, NT, dT, rT, xT, YT);
        return this
      }
      static Zero() {
        return new hT(yT.p.Zero(), yT.p.Zero())
      }
      static CreateNew(TT, wT, NT, dT, yT, rT, xT) {
        return hT.Zero().update(TT, wT, NT, dT, yT, rT, xT)
      }
      static CreateNewFromTo(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : yT.c.IdentityReadOnly;
        const dT = new hT(new yT.p(0, 0, 0), new yT.p(0, 0, 0));
        return hT.CreateFromToToRef(TT, wT, dT, NT)
      }
      static CreateFromToToRef(TT, wT, NT) {
        let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : yT.c.IdentityReadOnly;
        NT.origin.I9(TT);
        const rT = wT.subtractToRef(TT, NT.direction),
          xT = Math.sqrt(rT.x * rT.x + rT.y * rT.y + rT.z * rT.z);
        return NT.length = xT, NT.direction.normalize(), hT.TransformToRef(NT, dT, NT)
      }
      static Transform(TT, wT) {
        const NT = new hT(new yT.p(0, 0, 0), new yT.p(0, 0, 0));
        return hT.TransformToRef(TT, wT, NT), NT
      }
      static TransformToRef(TT, wT, NT) {
        yT.p.TransformCoordinatesToRef(TT.origin, wT, NT.origin), yT.p.TransformNormalToRef(TT.direction, wT, NT.direction), NT.length = TT.length, NT.epsilon = TT.epsilon;
        const dT = NT.direction,
          rT = dT.length();
        if (0 !== rT && 1 !== rT) {
          const TT = 1 / rT;
          dT.x *= TT, dT.y *= TT, dT.z *= TT, NT.length *= rT
        }
        return NT
      }
      unprojectRayToRef(TT, wT, NT, dT, rT, xT, YT) {
        const oT = yT.j.Matrix[0];
        rT.multiplyToRef(xT, oT), oT.multiplyToRef(YT, oT), oT.invert();
        const VT = GT.e.LastCreatedEngine,
          hT = yT.j.sE[0];
        hT.x = TT / NT * 2 - 1, hT.y = -(wT / dT * 2 - 1), hT.z = VT?.J9 ? 1 : VT?.isNDCHalfZRange ? 0 : -1;
        const mT = yT.j.sE[1].VdT(hT.x, hT.y, 1 - 1e-8),
          WT = yT.j.sE[2],
          BT = yT.j.sE[3];
        yT.p.TransformCoordinatesToRef(hT, oT, WT), yT.p.TransformCoordinatesToRef(mT, oT, BT), this.origin.I9(WT), BT.subtractToRef(WT, this.direction), this.direction.normalize()
      }
    }

    function mT(TT, wT, NT, dT, yT) {
      let rT = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const xT = hT.Zero();
      return WT(TT, wT, NT, dT, xT, yT, rT), xT
    }

    function WT(TT, wT, NT, dT, rT, xT) {
      let YT = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        GT = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      const oT = TT.bS();
      if (!xT && !(xT = TT.activeCamera) && !(xT = TT.cameraToUseForPointers)) return TT;
      const VT = xT.viewport,
        hT = oT.getRenderHeight(),
        {
          x: mT,
          y: WT,
          width: BT,
          height: FT
        } = VT.toGlobal(oT.getRenderWidth(), hT),
        RT = 1 / oT.getHardwareScalingLevel();
      return wT = wT * RT - mT, NT = NT * RT - (hT - WT - FT), rT.update(wT, NT, BT, FT, dT || yT.c.IdentityReadOnly, YT ? yT.c.IdentityReadOnly : xT.getViewMatrix(), xT.getProjectionMatrix(), GT), TT
    }

    function BT(TT, wT, NT, dT) {
      const yT = hT.Zero();
      return FT(TT, wT, NT, yT, dT), yT
    }

    function FT(TT, wT, NT, dT, rT) {
      if (!YT.b) return TT;
      const xT = TT.bS();
      if (!rT && !(rT = TT.activeCamera) && !(rT = TT.cameraToUseForPointers)) throw new Error("Active camera not set");
      const GT = rT.viewport,
        oT = xT.getRenderHeight(),
        {
          x: VT,
          y: hT,
          width: mT,
          height: WT
        } = GT.toGlobal(xT.getRenderWidth(), oT),
        BT = yT.c.Identity(),
        FT = 1 / xT.getHardwareScalingLevel();
      return wT = wT * FT - VT, NT = NT * FT - (oT - hT - WT), dT.update(wT, NT, mT, WT, BT, BT, rT.getProjectionMatrix()), TT
    }

    function RT(TT, wT, NT, dT, yT, rT, xT, YT) {
      return ST(TT, NT, dT, wT(dT, NT.enableDistantPicking), yT, rT, xT, YT)
    }

    function ST(TT, wT, NT, dT, yT, rT, xT, YT) {
      const GT = wT.intersects(dT, yT, xT, rT, NT, YT);
      return GT && GT.hit ? !yT && null != TT && GT.distance >= TT.distance ? null : GT : null
    }

    function AT(TT, wT) {
      return "InstancedLinesMesh" === TT || "LinesMesh" === TT ? wT.intersectionThreshold : 0
    }

    function DT(TT) {
      const wT = TT.getClassName();
      if ("GreasedLineMesh" === wT) return {
        rawBoundingInfo: null,
        intersectionThreshold: 0
      };
      const NT = TT.rawBoundingInfo;
      return {
        rawBoundingInfo: NT,
        intersectionThreshold: NT ? AT(wT, TT) : 0
      }
    }

    function MT(TT, wT, NT, dT, yT) {
      const rT = TT(NT, wT.enableDistantPicking);
      return rT.intersectsSphere(dT.TyT, yT) && rT.intersectsBox(dT.boundingBox, yT) ? rT : null
    }

    function uT(TT, wT, NT, dT, rT, xT) {
      let GT = null;
      const oT = !!(TT.activeCameras && TT.activeCameras.length > 1 && TT.cameraToUseForPointers !== TT.activeCamera),
        hT = TT.cameraToUseForPointers || TT.activeCamera,
        mT = VT.internalPickerForMesh || RT,
        WT = mT === RT;
      for (let YT = 0; YT < TT.meshes.length; YT++) {
        const VT = TT.meshes[YT];
        if (NT) {
          if (!NT(VT, -1)) continue
        } else if (!VT.isEnabled() || !VT.isVisible || !VT.WH) continue;
        const BT = oT && VT.isWorldMatrixCameraDependent(),
          FT = VT.computeWorldMatrix(BT, hT);
        if (VT.hasThinInstances && VT.QyT) {
          const TT = mT(GT, wT, VT, FT, !0, !0, xT);
          if (TT) {
            if (rT) return TT;
            const {
              rawBoundingInfo: YT,
              intersectionThreshold: oT
            } = DT(VT), hT = VT._thinInstanceDataStorage.matrixData;
            if (hT) {
              const TT = yT.j.Matrix[0],
                BT = yT.j.Matrix[1],
                RT = Math.min(VT.wrT, hT.length >> 4);
              for (let AT = 0; AT < RT; AT++) {
                if (NT && !NT(VT, AT)) continue;
                yT.c.FromArrayToRef(hT, AT << 4, TT), TT.multiplyToRef(FT, BT);
                const RT = WT && YT ? MT(wT, VT, BT, YT, oT) : null;
                if (WT && YT && !RT) continue;
                const DT = WT && RT ? ST(GT, VT, BT, RT, dT, rT, xT, !0) : mT(GT, wT, VT, BT, dT, rT, xT, !0);
                if (DT && (GT = DT, GT.thinInstanceIndex = AT, dT)) return GT
              }
            }
          }
        } else {
          const TT = mT(GT, wT, VT, FT, dT, rT, xT);
          if (TT && (GT = TT, dT)) return GT
        }
      }
      return GT || new YT.b
    }

    function fT(TT, wT, NT, dT) {
      if (!YT.b) return null;
      const rT = [],
        xT = !!(TT.activeCameras && TT.activeCameras.length > 1 && TT.cameraToUseForPointers !== TT.activeCamera),
        GT = TT.cameraToUseForPointers || TT.activeCamera,
        oT = VT.internalPickerForMesh || RT,
        hT = oT === RT;
      for (let YT = 0; YT < TT.meshes.length; YT++) {
        const VT = TT.meshes[YT];
        if (NT) {
          if (!NT(VT, -1)) continue
        } else if (!VT.isEnabled() || !VT.isVisible || !VT.WH) continue;
        const mT = xT && VT.isWorldMatrixCameraDependent(),
          WT = VT.computeWorldMatrix(mT, GT);
        if (VT.hasThinInstances && VT.QyT) {
          if (oT(null, wT, VT, WT, !0, !0, dT)) {
            const {
              rawBoundingInfo: TT,
              intersectionThreshold: xT
            } = DT(VT), YT = VT._thinInstanceDataStorage.matrixData;
            if (YT) {
              const GT = yT.j.Matrix[0],
                mT = yT.j.Matrix[1],
                BT = Math.min(VT.wrT, YT.length >> 4);
              for (let FT = 0; FT < BT; FT++) {
                if (NT && !NT(VT, FT)) continue;
                yT.c.FromArrayToRef(YT, FT << 4, GT), GT.multiplyToRef(WT, mT);
                const BT = hT && TT ? MT(wT, VT, mT, TT, xT) : null;
                if (hT && TT && !BT) continue;
                const RT = hT && BT ? ST(null, VT, mT, BT, !1, !1, dT, !0) : oT(null, wT, VT, mT, !1, !1, dT, !0);
                RT && (RT.thinInstanceIndex = FT, rT.push(RT))
              }
            }
          }
        } else {
          const TT = oT(null, wT, VT, WT, !1, !1, dT);
          TT && rT.push(TT)
        }
      }
      return rT
    }

    function kT(TT, wT, NT, dT, rT, xT) {
      if (!YT.b) return null;
      const GT = uT(TT, (dT => (TT._tempPickingRay || (TT._tempPickingRay = hT.Zero()), WT(TT, wT, NT, dT, TT._tempPickingRay, xT || null), TT._tempPickingRay)), dT, rT, !0);
      return GT && (GT.ray = mT(TT, wT, NT, yT.c.Identity(), xT || null)), GT
    }

    function XT(TT, wT, NT, dT, rT, xT, YT) {
      const GT = uT(TT, ((dT, yT) => (TT._tempPickingRay || (TT._tempPickingRay = hT.Zero()), WT(TT, wT, NT, dT, TT._tempPickingRay, xT || null, !1, yT), TT._tempPickingRay)), dT, rT, !1, YT);
      return GT && (GT.ray = mT(TT, wT, NT, yT.c.Identity(), xT || null)), GT
    }

    function UT(TT, wT, NT, dT, rT) {
      const xT = uT(TT, (NT => (TT._pickWithRayInverseMatrix || (TT._pickWithRayInverseMatrix = yT.c.Identity()), NT.invertToRef(TT._pickWithRayInverseMatrix), TT._cachedRayForTransform || (TT._cachedRayForTransform = hT.Zero()), hT.TransformToRef(wT, TT._pickWithRayInverseMatrix, TT._cachedRayForTransform), TT._cachedRayForTransform)), NT, dT, !1, rT);
      return xT && (xT.ray = wT), xT
    }

    function lT(TT, wT, NT, dT, yT, rT) {
      return fT(TT, (dT => mT(TT, wT, NT, dT, yT || null)), dT, rT)
    }

    function bT(TT, wT, NT, dT) {
      return fT(TT, (NT => (TT._pickWithRayInverseMatrix || (TT._pickWithRayInverseMatrix = yT.c.Identity()), NT.invertToRef(TT._pickWithRayInverseMatrix), TT._cachedRayForTransform || (TT._cachedRayForTransform = hT.Zero()), hT.TransformToRef(wT, TT._pickWithRayInverseMatrix, TT._cachedRayForTransform), TT._cachedRayForTransform)), NT, dT)
    }

    function gT(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        dT = arguments.length > 3 ? arguments[3] : void 0,
        rT = arguments.length > 4 ? arguments[4] : void 0;
      dT || (dT = TT.getWorldMatrix()), wT.length = NT, rT ? wT.origin.I9(rT) : wT.origin.I9(TT.position);
      const xT = yT.j.sE[2];
      xT.set(0, 0, TT._scene.useRightHandedSystem ? -1 : 1);
      const YT = yT.j.sE[3];
      return yT.p.TransformNormalToRef(xT, dT, YT), yT.p.NormalizeToRef(YT, wT.direction), wT
    }

    function eT(TT, wT) {
      wT && (wT.prototype.getForwardRay = function() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 100,
          wT = arguments.length > 1 ? arguments[1] : void 0,
          NT = arguments.length > 2 ? arguments[2] : void 0;
        return gT(this, new hT(yT.p.Zero(), yT.p.Zero(), TT), TT, wT, NT)
      }, wT.prototype.getForwardRayToRef = function(TT) {
        return gT(this, TT, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100, arguments.length > 2 ? arguments[2] : void 0, arguments.length > 3 ? arguments[3] : void 0)
      }), TT && (oT.c._IsPickingAvailable = !0, TT.prototype.createPickingRay = function(TT, wT, NT, dT) {
        return mT(this, TT, wT, NT, dT, arguments.length > 4 && void 0 !== arguments[4] && arguments[4])
      })
    }
    hT._TmpVector3 = (0, rT.e)(6, yT.p.Zero), hT._RayDistant = hT.Zero(), hT._Smallnum = 1e-8, hT._Rayl = 1e9
  },
  64e3: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => rT.y
    });
    var dT = NT(41400),
      yT = NT(41540),
      rT = NT(64002);
    let xT = !1;
    xT || (xT = !0, (0, rT.b)(dT.d, yT.b), dT.d.prototype.createPickingRayToRef = function(TT, wT, NT, dT, yT) {
      let xT = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        YT = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, rT.n)(this, TT, wT, NT, dT, yT, xT, YT)
    }, dT.d.prototype.createPickingRayInCameraSpace = function(TT, wT, NT) {
      return (0, rT.j)(this, TT, wT, NT)
    }, dT.d.prototype.createPickingRayInCameraSpaceToRef = function(TT, wT, NT, dT) {
      return (0, rT.f)(this, TT, wT, NT, dT)
    }, dT.d.prototype.pickWithBoundingInfo = function(TT, wT, NT, dT, yT) {
      return (0, rT.u)(this, TT, wT, NT, dT, yT)
    }, dT.d.prototype.XW = function(TT, wT, NT, dT, yT, xT) {
      let YT = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, rT.w)(this, TT, wT, NT, dT, yT, xT, YT)
    }, dT.d.prototype.pickWithRay = function(TT, wT, NT, dT) {
      return (0, rT.v)(this, TT, wT, NT, dT)
    }, dT.d.prototype.multiPick = function(TT, wT, NT, dT, yT) {
      return (0, rT.t)(this, TT, wT, NT, dT, yT)
    }, dT.d.prototype.multiPickWithRay = function(TT, wT, NT) {
      return (0, rT.r)(this, TT, wT, NT)
    })
  },
  64038: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => dT
    });
    class dT {}
    dT.AUTOSAMPLERSUFFIX = "Sampler", dT.DISABLEUA = "#define DISABLE_UNIFORMITY_ANALYSIS", dT.ALPHA_DISABLE = 0, dT.ALPHA_ADD = 1, dT.ALPHA_COMBINE = 2, dT.ALPHA_SUBTRACT = 3, dT.ALPHA_MULTIPLY = 4, dT.ALPHA_MAXIMIZED = 5, dT.ALPHA_ONEONE = 6, dT.ALPHA_PREMULTIPLIED = 7, dT.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, dT.ALPHA_INTERPOLATE = 9, dT.ALPHA_SCREENMODE = 10, dT.ALPHA_ONEONE_ONEONE = 11, dT.ALPHA_ALPHATOCOLOR = 12, dT.ALPHA_REVERSEONEMINUS = 13, dT.ALPHA_SRC_DSTONEMINUSSRCALPHA = 14, dT.ALPHA_ONEONE_ONEZERO = 15, dT.ALPHA_EXCLUSION = 16, dT.ALPHA_LAYER_ACCUMULATE = 17, dT.ALPHA_MIN = 18, dT.ALPHA_MAX = 19, dT.ALPHA_DUAL_SRC0_ADD_SRC1xDST = 20, dT.ALPHA_REPLACE_COLOR = 21, dT.ALPHA_EQUATION_ADD = 0, dT.ALPHA_EQUATION_SUBSTRACT = 1, dT.ALPHA_EQUATION_REVERSE_SUBTRACT = 2, dT.ALPHA_EQUATION_MAX = 3, dT.ALPHA_EQUATION_MIN = 4, dT.ALPHA_EQUATION_DARKEN = 5, dT.DELAYLOADSTATE_NONE = 0, dT.DELAYLOADSTATE_LOADED = 1, dT.DELAYLOADSTATE_LOADING = 2, dT.DELAYLOADSTATE_NOTLOADED = 4, dT.NEVER = 512, dT.ALWAYS = 519, dT.LESS = 513, dT.EQUAL = 514, dT.LEQUAL = 515, dT.GREATER = 516, dT.GEQUAL = 518, dT.NOTEQUAL = 517, dT.KEEP = 7680, dT.ZERO = 0, dT.REPLACE = 7681, dT.INCR = 7682, dT.DECR = 7683, dT.INVERT = 5386, dT.INCR_WRAP = 34055, dT.DECR_WRAP = 34056, dT.TEXTURE_CLAMP_ADDRESSMODE = 0, dT.TEXTURE_WRAP_ADDRESSMODE = 1, dT.TEXTURE_MIRROR_ADDRESSMODE = 2, dT.TEXTURE_REPETITION_NONE = 0, dT.TEXTURE_REPETITION_NOISE_BLEND = 1, dT.TEXTURE_REPETITION_HEX_TILING = 2, dT.TEXTURE_REPETITION_TILE_RANDOMIZATION = 3, dT.TEXTURE_REPETITION_VORONOI_BOMBING = 4, dT.TEXTURE_CREATIONFLAG_STORAGE = 1, dT.TEXTUREFORMAT_ALPHA = 0, dT.TEXTUREFORMAT_LUMINANCE = 1, dT.TEXTUREFORMAT_LUMINANCE_ALPHA = 2, dT.TEXTUREFORMAT_RGB = 4, dT.TEXTUREFORMAT_RGBA = 5, dT.TEXTUREFORMAT_RED = 6, dT.TEXTUREFORMAT_R = 6, dT.TEXTUREFORMAT_R16_UNORM = 33322, dT.TEXTUREFORMAT_RG16_UNORM = 33324, dT.TEXTUREFORMAT_RGB16_UNORM = 32852, dT.TEXTUREFORMAT_RGBA16_UNORM = 32859, dT.TEXTUREFORMAT_R16_SNORM = 36760, dT.TEXTUREFORMAT_RG16_SNORM = 36761, dT.TEXTUREFORMAT_RGB16_SNORM = 36762, dT.TEXTUREFORMAT_RGBA16_SNORM = 36763, dT.TEXTUREFORMAT_RG = 7, dT.TEXTUREFORMAT_RED_INTEGER = 8, dT.TEXTUREFORMAT_R_INTEGER = 8, dT.TEXTUREFORMAT_RG_INTEGER = 9, dT.TEXTUREFORMAT_RGB_INTEGER = 10, dT.TEXTUREFORMAT_RGBA_INTEGER = 11, dT.TEXTUREFORMAT_BGRA = 12, dT.TEXTUREFORMAT_DEPTH24_STENCIL8 = 13, dT.TEXTUREFORMAT_DEPTH32_FLOAT = 14, dT.TEXTUREFORMAT_DEPTH16 = 15, dT.TEXTUREFORMAT_DEPTH24 = 16, dT.TEXTUREFORMAT_DEPTH24UNORM_STENCIL8 = 17, dT.TEXTUREFORMAT_DEPTH32FLOAT_STENCIL8 = 18, dT.TEXTUREFORMAT_STENCIL8 = 19, dT.TEXTUREFORMAT_UNDEFINED = 4294967295, dT.TEXTUREFORMAT_COMPRESSED_RGBA_BPTC_UNORM = 36492, dT.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_BPTC_UNORM = 36493, dT.TEXTUREFORMAT_COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT = 36495, dT.TEXTUREFORMAT_COMPRESSED_RGB_BPTC_SIGNED_FLOAT = 36494, dT.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT5 = 33779, dT.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT = 35919, dT.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT3 = 33778, dT.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT = 35918, dT.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT1 = 33777, dT.TEXTUREFORMAT_COMPRESSED_RGB_S3TC_DXT1 = 33776, dT.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT = 35917, dT.TEXTUREFORMAT_COMPRESSED_SRGB_S3TC_DXT1_EXT = 35916, dT.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_4x4 = 37808, dT.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_5x4 = 37809, dT.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_5x5 = 37810, dT.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_6x5 = 37811, dT.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_6x6 = 37812, dT.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x5 = 37813, dT.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x6 = 37814, dT.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x8 = 37815, dT.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x5 = 37816, dT.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x6 = 37817, dT.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x8 = 37818, dT.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x10 = 37819, dT.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_12x10 = 37820, dT.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_12x12 = 37821, dT.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR = 37840, dT.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR = 37841, dT.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR = 37842, dT.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR = 37843, dT.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR = 37844, dT.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR = 37845, dT.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR = 37846, dT.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR = 37847, dT.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR = 37848, dT.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR = 37849, dT.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR = 37850, dT.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR = 37851, dT.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR = 37852, dT.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR = 37853, dT.TEXTUREFORMAT_COMPRESSED_RGB_ETC1_WEBGL = 36196, dT.TEXTUREFORMAT_COMPRESSED_RGB8_ETC2 = 37492, dT.TEXTUREFORMAT_COMPRESSED_SRGB8_ETC2 = 37493, dT.TEXTUREFORMAT_COMPRESSED_RGB8_PUNCHTHROUGH_ALPHA1_ETC2 = 37494, dT.TEXTUREFORMAT_COMPRESSED_SRGB8_PUNCHTHROUGH_ALPHA1_ETC2 = 37495, dT.TEXTUREFORMAT_COMPRESSED_RGBA8_ETC2_EAC = 37496, dT.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ETC2_EAC = 37497, dT.TEXTURETYPE_UNSIGNED_BYTE = 0, dT.TEXTURETYPE_UNSIGNED_INT = 0, dT.TEXTURETYPE_FLOAT = 1, dT.TEXTURETYPE_HALF_FLOAT = 2, dT.TEXTURETYPE_BYTE = 3, dT.TEXTURETYPE_SHORT = 4, dT.TEXTURETYPE_UNSIGNED_SHORT = 5, dT.TEXTURETYPE_INT = 6, dT.TEXTURETYPE_UNSIGNED_INTEGER = 7, dT.TEXTURETYPE_UNSIGNED_SHORT_4_4_4_4 = 8, dT.TEXTURETYPE_UNSIGNED_SHORT_5_5_5_1 = 9, dT.TEXTURETYPE_UNSIGNED_SHORT_5_6_5 = 10, dT.TEXTURETYPE_UNSIGNED_INT_2_10_10_10_REV = 11, dT.TEXTURETYPE_UNSIGNED_INT_24_8 = 12, dT.TEXTURETYPE_UNSIGNED_INT_10F_11F_11F_REV = 13, dT.TEXTURETYPE_UNSIGNED_INT_5_9_9_9_REV = 14, dT.TEXTURETYPE_FLOAT_32_UNSIGNED_INT_24_8_REV = 15, dT.TEXTURETYPE_UNDEFINED = 16, dT.TEXTURE_2D = 3553, dT.TEXTURE_2D_ARRAY = 35866, dT.TEXTURE_CUBE_MAP = 34067, dT.TEXTURE_CUBE_MAP_ARRAY = 3735928559, dT.TEXTURE_3D = 32879, dT.TEXTURE_NEAREST_SAMPLINGMODE = 1, dT.TEXTURE_NEAREST_NEAREST = 1, dT.TEXTURE_BILINEAR_SAMPLINGMODE = 2, dT.TEXTURE_LINEAR_LINEAR = 2, dT.TEXTURE_TRILINEAR_SAMPLINGMODE = 3, dT.TEXTURE_LINEAR_LINEAR_MIPLINEAR = 3, dT.TEXTURE_NEAREST_NEAREST_MIPNEAREST = 4, dT.TEXTURE_NEAREST_LINEAR_MIPNEAREST = 5, dT.TEXTURE_NEAREST_LINEAR_MIPLINEAR = 6, dT.TEXTURE_NEAREST_LINEAR = 7, dT.TEXTURE_NEAREST_NEAREST_MIPLINEAR = 8, dT.TEXTURE_LINEAR_NEAREST_MIPNEAREST = 9, dT.TEXTURE_LINEAR_NEAREST_MIPLINEAR = 10, dT.TEXTURE_LINEAR_LINEAR_MIPNEAREST = 11, dT.TEXTURE_LINEAR_NEAREST = 12, dT.TEXTURE_EXPLICIT_MODE = 0, dT.TEXTURE_SPHERICAL_MODE = 1, dT.TEXTURE_PLANAR_MODE = 2, dT.TEXTURE_CUBIC_MODE = 3, dT.TEXTURE_PROJECTION_MODE = 4, dT.TEXTURE_SKYBOX_MODE = 5, dT.TEXTURE_INVCUBIC_MODE = 6, dT.TEXTURE_EQUIRECTANGULAR_MODE = 7, dT.TEXTURE_FIXED_EQUIRECTANGULAR_MODE = 8, dT.TEXTURE_FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, dT.TEXTURE_FILTERING_QUALITY_OFFLINE = 4096, dT.TEXTURE_FILTERING_QUALITY_HIGH = 64, dT.TEXTURE_FILTERING_QUALITY_MEDIUM = 16, dT.TEXTURE_FILTERING_QUALITY_LOW = 8, dT.SCALEMODE_FLOOR = 1, dT.SCALEMODE_NEAREST = 2, dT.SCALEMODE_CEILING = 3, dT.MATERIAL_TextureDirtyFlag = 1, dT.MATERIAL_LightDirtyFlag = 2, dT.MATERIAL_FresnelDirtyFlag = 4, dT.MATERIAL_AttributesDirtyFlag = 8, dT.MATERIAL_MiscDirtyFlag = 16, dT.MATERIAL_PrePassDirtyFlag = 32, dT.MATERIAL_ImageProcessingDirtyFlag = 64, dT.MATERIAL_AllDirtyFlag = 127, dT.MATERIAL_TriangleFillMode = 0, dT.MATERIAL_WireFrameFillMode = 1, dT.MATERIAL_PointFillMode = 2, dT.MATERIAL_PointListDrawMode = 3, dT.MATERIAL_LineListDrawMode = 4, dT.MATERIAL_LineLoopDrawMode = 5, dT.MATERIAL_LineStripDrawMode = 6, dT.MATERIAL_TriangleStripDrawMode = 7, dT.MATERIAL_TriangleFanDrawMode = 8, dT.MATERIAL_ClockWiseSideOrientation = 0, dT.MATERIAL_CounterClockWiseSideOrientation = 1, dT.MATERIAL_DIFFUSE_MODEL_E_OREN_NAYAR = 0, dT.MATERIAL_DIFFUSE_MODEL_BURLEY = 1, dT.MATERIAL_DIFFUSE_MODEL_LAMBERT = 2, dT.MATERIAL_DIFFUSE_MODEL_LEGACY = 3, dT.MATERIAL_DIELECTRIC_SPECULAR_MODEL_GLTF = 0, dT.MATERIAL_DIELECTRIC_SPECULAR_MODEL_OPENPBR = 1, dT.MATERIAL_CONDUCTOR_SPECULAR_MODEL_GLTF = 0, dT.MATERIAL_CONDUCTOR_SPECULAR_MODEL_OPENPBR = 1, dT.ACTION_NothingTrigger = 0, dT.ACTION_OnPickTrigger = 1, dT.ACTION_OnLeftPickTrigger = 2, dT.ACTION_OnRightPickTrigger = 3, dT.ACTION_OnCenterPickTrigger = 4, dT.ACTION_OnPickDownTrigger = 5, dT.ACTION_OnDoublePickTrigger = 6, dT.ACTION_OnPickUpTrigger = 7, dT.ACTION_OnPickOutTrigger = 16, dT.ACTION_OnLongPressTrigger = 8, dT.ACTION_OnPointerOverTrigger = 9, dT.ACTION_OnPointerOutTrigger = 10, dT.ACTION_OnEveryFrameTrigger = 11, dT.ACTION_OnIntersectionEnterTrigger = 12, dT.ACTION_OnIntersectionExitTrigger = 13, dT.ACTION_OnKeyDownTrigger = 14, dT.ACTION_OnKeyUpTrigger = 15, dT.PARTICLES_BILLBOARDMODE_Y = 2, dT.PARTICLES_BILLBOARDMODE_ALL = 7, dT.PARTICLES_BILLBOARDMODE_STRETCHED = 8, dT.PARTICLES_BILLBOARDMODE_STRETCHED_LOCAL = 9, dT.MESHES_CULLINGSTRATEGY_STANDARD = 0, dT.MESHES_CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY = 1, dT.MESHES_CULLINGSTRATEGY_OPTIMISTIC_INCLUSION = 2, dT.MESHES_CULLINGSTRATEGY_OPTIMISTIC_INCLUSION_THEN_BSPHERE_ONLY = 3, dT.SCENELOADER_NO_LOGGING = 0, dT.SCENELOADER_MINIMAL_LOGGING = 1, dT.SCENELOADER_SUMMARY_LOGGING = 2, dT.SCENELOADER_DETAILED_LOGGING = 3, dT.PREPASS_IRRADIANCE_LEGACY_TEXTURE_TYPE = 0, dT.PREPASS_POSITION_TEXTURE_TYPE = 1, dT.PREPASS_VELOCITY_TEXTURE_TYPE = 2, dT.PREPASS_REFLECTIVITY_TEXTURE_TYPE = 3, dT.PREPASS_COLOR_TEXTURE_TYPE = 4, dT.PREPASS_DEPTH_TEXTURE_TYPE = 5, dT.PREPASS_NORMAL_TEXTURE_TYPE = 6, dT.PREPASS_ALBEDO_SQRT_TEXTURE_TYPE = 7, dT.PREPASS_WORLD_NORMAL_TEXTURE_TYPE = 8, dT.PREPASS_LOCAL_POSITION_TEXTURE_TYPE = 9, dT.PREPASS_SCREENSPACE_DEPTH_TEXTURE_TYPE = 10, dT.PREPASS_VELOCITY_LINEAR_TEXTURE_TYPE = 11, dT.PREPASS_ALBEDO_TEXTURE_TYPE = 12, dT.PREPASS_NORMALIZED_VIEW_DEPTH_TEXTURE_TYPE = 13, dT.PREPASS_IRRADIANCE_TEXTURE_TYPE = 14, dT.PREPASS_OBJECT_ID_TEXTURE_TYPE = 15, dT.PREPASS_MESH_BLEND_TAG_TEXTURE_TYPE = 16, dT.BUFFER_CREATIONFLAG_READ = 1, dT.BUFFER_CREATIONFLAG_WRITE = 2, dT.BUFFER_CREATIONFLAG_READWRITE = 3, dT.BUFFER_CREATIONFLAG_UNIFORM = 4, dT.BUFFER_CREATIONFLAG_VERTEX = 8, dT.BUFFER_CREATIONFLAG_INDEX = 16, dT.BUFFER_CREATIONFLAG_STORAGE = 32, dT.BUFFER_CREATIONFLAG_INDIRECT = 64, dT.RENDERPASS_MAIN = 0, dT.INPUT_ALT_KEY = 18, dT.INPUT_CTRL_KEY = 17, dT.INPUT_META_KEY1 = 91, dT.INPUT_META_KEY2 = 92, dT.INPUT_META_KEY3 = 93, dT.INPUT_SHIFT_KEY = 16, dT.SNAPSHOTRENDERING_STANDARD = 0, dT.SNAPSHOTRENDERING_FAST = 1, dT.PERSPECTIVE_CAMERA = 0, dT.ORTHOGRAPHIC_CAMERA = 1, dT.FOVMODE_VERTICAL_FIXED = 0, dT.FOVMODE_HORIZONTAL_FIXED = 1, dT.RIG_MODE_NONE = 0, dT.RIG_MODE_STEREOSCOPIC_ANAGLYPH = 10, dT.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL = 11, dT.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED = 12, dT.RIG_MODE_STEREOSCOPIC_OVERUNDER = 13, dT.RIG_MODE_STEREOSCOPIC_INTERLACED = 14, dT.RIG_MODE_VR = 20, dT.RIG_MODE_CUSTOM = 22, dT.MAX_SUPPORTED_UV_SETS = 6, dT.GL_ALPHA_EQUATION_ADD = 32774, dT.GL_ALPHA_EQUATION_MIN = 32775, dT.GL_ALPHA_EQUATION_MAX = 32776, dT.GL_ALPHA_EQUATION_SUBTRACT = 32778, dT.GL_ALPHA_EQUATION_REVERSE_SUBTRACT = 32779, dT.GL_ALPHA_FUNCTION_SRC = 768, dT.GL_ALPHA_FUNCTION_ONE_MINUS_SRC_COLOR = 769, dT.GL_ALPHA_FUNCTION_SRC_ALPHA = 770, dT.GL_ALPHA_FUNCTION_ONE_MINUS_SRC_ALPHA = 771, dT.GL_ALPHA_FUNCTION_DST_ALPHA = 772, dT.GL_ALPHA_FUNCTION_ONE_MINUS_DST_ALPHA = 773, dT.GL_ALPHA_FUNCTION_DST_COLOR = 774, dT.GL_ALPHA_FUNCTION_ONE_MINUS_DST_COLOR = 775, dT.GL_ALPHA_FUNCTION_SRC_ALPHA_SATURATED = 776, dT.GL_ALPHA_FUNCTION_CONSTANT_COLOR = 32769, dT.GL_ALPHA_FUNCTION_ONE_MINUS_CONSTANT_COLOR = 32770, dT.GL_ALPHA_FUNCTION_CONSTANT_ALPHA = 32771, dT.GL_ALPHA_FUNCTION_ONE_MINUS_CONSTANT_ALPHA = 32772, dT.GL_ALPHA_FUNCTION_SRC1_COLOR = 35065, dT.GL_ALPHA_FUNCTION_ONE_MINUS_SRC1_COLOR = 35066, dT.GL_ALPHA_FUNCTION_SRC1_ALPHA = 34185, dT.GL_ALPHA_FUNCTION_ONE_MINUS_SRC1_ALPHA = 35067, dT.SnippetUrl = "https://snippet.babylonjs.com", dT.FOGMODE_NONE = 0, dT.FOGMODE_EXP = 1, dT.FOGMODE_EXP2 = 2, dT.FOGMODE_LINEAR = 3, dT.BYTE = 5120, dT.UNSIGNED_BYTE = 5121, dT.SHORT = 5122, dT.UNSIGNED_SHORT = 5123, dT.INT = 5124, dT.UNSIGNED_INT = 5125, dT.FLOAT = 5126, dT.HALF_FLOAT = 5131, dT.PositionKind = "position", dT.NormalKind = "normal", dT.TangentKind = "tangent", dT.UVKind = "uv", dT.UV2Kind = "uv2", dT.UV3Kind = "uv3", dT.UV4Kind = "uv4", dT.UV5Kind = "uv5", dT.UV6Kind = "uv6", dT.ColorKind = "color", dT.ColorInstanceKind = "instanceColor", dT.MatricesIndicesKind = "matricesIndices", dT.MatricesWeightsKind = "matricesWeights", dT.MatricesIndicesExtraKind = "matricesIndicesExtra", dT.MatricesWeightsExtraKind = "matricesWeightsExtra", dT.ANIMATIONTYPE_FLOAT = 0, dT.ANIMATIONTYPE_VECTOR3 = 1, dT.ANIMATIONTYPE_QUATERNION = 2, dT.ANIMATIONTYPE_MATRIX = 3, dT.ANIMATIONTYPE_COLOR3 = 4, dT.ANIMATIONTYPE_COLOR4 = 7, dT.ANIMATIONTYPE_VECTOR2 = 5, dT.ANIMATIONTYPE_SIZE = 6, dT.ShadowMinZ = 0, dT.ShadowMaxZ = 1e4, dT.OUTLINELAYER_SAMPLING_TRIDIRECTIONAL = 0, dT.OUTLINELAYER_SAMPLING_OCTADIRECTIONAL = 1
  },
  64008: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => hT
    });
    var dT = NT(41319),
      yT = NT(41323),
      rT = NT(41278),
      xT = NT(41579),
      YT = NT(41553);
    let GT = (() => {
      var TT;
      let wT, NT, GT, oT, VT = xT.e,
        hT = [];
      return TT = class extends VT {
        constructor() {
          super(...arguments), this._position = (0, dT.k)(this, hT), this._needProjectionMatrixCompute = !0, this._viewMatrix = rT.c.Identity(), this._projectionMatrix = rT.c.Identity()
        }
        _setPosition(TT) {
          this._position = TT
        }
        get position() {
          return this._position
        }
        set position(TT) {
          this._setPosition(TT)
        }
        _setDirection(TT) {
          this._direction = TT
        }
        get direction() {
          return this._direction
        }
        set direction(TT) {
          this._setDirection(TT)
        }
        get shadowMinZ() {
          return this._shadowMinZ
        }
        set shadowMinZ(TT) {
          this._shadowMinZ = TT, this.forceProjectionMatrixCompute()
        }
        get shadowMaxZ() {
          return this._shadowMaxZ
        }
        set shadowMaxZ(TT) {
          this._shadowMaxZ = TT, this.forceProjectionMatrixCompute()
        }
        computeTransformedInformation() {
          return !(!this.parent || !this.parent.getWorldMatrix) && (this.transformedPosition || (this.transformedPosition = rT.p.Zero()), rT.p.TransformCoordinatesToRef(this.position, this.parent.getWorldMatrix(), this.transformedPosition), this.direction && (this.transformedDirection || (this.transformedDirection = rT.p.Zero()), rT.p.TransformNormalToRef(this.direction, this.parent.getWorldMatrix(), this.transformedDirection)), !0)
        }
        getDepthScale() {
          return 50
        }
        getShadowDirection(TT) {
          return this.transformedDirection ? this.transformedDirection : this.direction
        }
        getAbsolutePosition() {
          return this.transformedPosition ? this.transformedPosition : this.position
        }
        setDirectionToTarget(TT) {
          return this.direction = rT.p.Normalize(TT.subtract(this.position)), this.direction
        }
        getRotation() {
          this.direction.normalize();
          const TT = rT.p.Cross(this.direction, YT.b.Y),
            wT = rT.p.Cross(TT, this.direction);
          return rT.p.RotationFromAxis(TT, wT, this.direction)
        }
        needCube() {
          return !1
        }
        needProjectionMatrixCompute() {
          return this._needProjectionMatrixCompute
        }
        forceProjectionMatrixCompute() {
          this._needProjectionMatrixCompute = !0
        }
        _initCache() {
          super._initCache(), this._cache.position = rT.p.Zero()
        }
        _isSynchronized() {
          return !!this._cache.position.equals(this.position)
        }
        computeWorldMatrix(TT) {
          return !TT && this.isSynchronized() ? (this._currentRenderId = this.dTT().getRenderId(), this._worldMatrix) : (this._updateCache(), this._cache.position.I9(this.position), this._worldMatrix || (this._worldMatrix = rT.c.Identity()), rT.c.TranslationToRef(this.position.x, this.position.y, this.position.z, this._worldMatrix), this.parent && this.parent.getWorldMatrix && (this._worldMatrix.multiplyToRef(this.parent.getWorldMatrix(), this._worldMatrix), this._markSyncedWithParent()), this._worldMatrixDeterminantIsDirty = !0, this._worldMatrix)
        }
        getDepthMinZ(TT) {
          return void 0 !== this.shadowMinZ ? this.shadowMinZ : TT?.minZ || 0
        }
        getDepthMaxZ(TT) {
          return void 0 !== this.shadowMaxZ ? this.shadowMaxZ : TT?.maxZ || 1e4
        }
        setShadowProjectionMatrix(TT, wT, NT) {
          return this.customProjectionMatrixBuilder ? this.customProjectionMatrixBuilder(wT, NT, TT) : this._setDefaultShadowProjectionMatrix(TT, wT, NT), this
        }
        _syncParentEnabledState() {
          super._syncParentEnabledState(), this.parent && this.parent.getWorldMatrix || (this.transformedPosition = null, this.transformedDirection = null)
        }
        getViewMatrix(TT) {
          const wT = rT.j.sE[0];
          let NT = this.position;
          this.computeTransformedInformation() && (NT = this.transformedPosition), rT.p.NormalizeToRef(this.getShadowDirection(TT), wT), 1 === Math.abs(rT.p.Dot(wT, rT.p.Up())) && (wT.z = 1e-13);
          const dT = rT.j.sE[1];
          return NT.addToRef(wT, dT), rT.c.LookAtLHToRef(NT, dT, rT.p.Up(), this._viewMatrix), this._viewMatrix
        }
        getProjectionMatrix(TT, wT) {
          return this.setShadowProjectionMatrix(this._projectionMatrix, TT ?? this._viewMatrix, wT ?? []), this._projectionMatrix
        }
      }, (() => {
        const rT = "function" === typeof Symbol && Symbol.metadata ? Object.create(VT[Symbol.metadata] ?? null) : void 0;
        wT = [(0, yT.G)()], NT = [(0, yT.G)()], GT = [(0, yT.J)()], oT = [(0, yT.J)()], (0, dT.h)(TT, null, wT, {
          kind: "getter",
          name: "position",
          static: !1,
          private: !1,
          access: {
            has: TT => "position" in TT,
            get: TT => TT.position
          },
          metadata: rT
        }, null, hT), (0, dT.h)(TT, null, NT, {
          kind: "getter",
          name: "direction",
          static: !1,
          private: !1,
          access: {
            has: TT => "direction" in TT,
            get: TT => TT.direction
          },
          metadata: rT
        }, null, hT), (0, dT.h)(TT, null, GT, {
          kind: "getter",
          name: "shadowMinZ",
          static: !1,
          private: !1,
          access: {
            has: TT => "shadowMinZ" in TT,
            get: TT => TT.shadowMinZ
          },
          metadata: rT
        }, null, hT), (0, dT.h)(TT, null, oT, {
          kind: "getter",
          name: "shadowMaxZ",
          static: !1,
          private: !1,
          access: {
            has: TT => "shadowMaxZ" in TT,
            get: TT => TT.shadowMaxZ
          },
          metadata: rT
        }, null, hT), rT && Object.defineProperty(TT, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: rT
        })
      })(), TT
    })();
    var oT = NT(41544),
      VT = NT(41311);
    let hT = (() => {
        var TT;
        let wT, NT, YT, oT, VT, hT, mT, WT, BT = GT,
          FT = [],
          RT = [],
          ST = [],
          AT = [],
          DT = [],
          MT = [],
          uT = [],
          fT = [],
          kT = [],
          XT = [],
          UT = [],
          lT = [],
          bT = [];
        return TT = class extends BT {
          get shadowFrustumSize() {
            return this._shadowFrustumSize
          }
          set shadowFrustumSize(TT) {
            this._shadowFrustumSize = TT, this.forceProjectionMatrixCompute()
          }
          get shadowOrthoScale() {
            return this._shadowOrthoScale
          }
          set shadowOrthoScale(TT) {
            this._shadowOrthoScale = TT, this.forceProjectionMatrixCompute()
          }
          get orthoLeft() {
            return this._orthoLeft
          }
          set orthoLeft(TT) {
            this._orthoLeft = TT
          }
          get orthoRight() {
            return this._orthoRight
          }
          set orthoRight(TT) {
            this._orthoRight = TT
          }
          get orthoTop() {
            return this._orthoTop
          }
          set orthoTop(TT) {
            this._orthoTop = TT
          }
          get orthoBottom() {
            return this._orthoBottom
          }
          set orthoBottom(TT) {
            this._orthoBottom = TT
          }
          constructor(TT, wT, NT, yT) {
            super(TT, NT, yT), this._shadowFrustumSize = ((0, dT.k)(this, FT), 0), this._shadowOrthoScale = .1, this.autoUpdateExtends = (0, dT.k)(this, RT, !0), this.autoCalcShadowZBounds = ((0, dT.k)(this, ST), (0, dT.k)(this, AT, !1)), this._orthoLeft = ((0, dT.k)(this, DT), (0, dT.k)(this, MT, Number.MAX_VALUE)), this._orthoRight = ((0, dT.k)(this, uT), (0, dT.k)(this, fT, Number.MIN_VALUE)), this._orthoTop = ((0, dT.k)(this, kT), (0, dT.k)(this, XT, Number.MIN_VALUE)), this._orthoBottom = ((0, dT.k)(this, UT), (0, dT.k)(this, lT, Number.MAX_VALUE)), (0, dT.k)(this, bT), this.position = wT.scale(-1), this.direction = wT
          }
          getClassName() {
            return "DirectionalLight"
          }
          getTypeID() {
            return xT.e.LIGHTTYPEID_DIRECTIONALLIGHT
          }
          _setDefaultShadowProjectionMatrix(TT, wT, NT) {
            this.shadowFrustumSize > 0 ? this._setDefaultFixedFrustumShadowProjectionMatrix(TT) : this._setDefaultAutoExtendShadowProjectionMatrix(TT, wT, NT)
          }
          _setDefaultFixedFrustumShadowProjectionMatrix(TT) {
            const wT = this.dTT().activeCamera;
            rT.c.OrthoLHToRef(this.shadowFrustumSize, this.shadowFrustumSize, void 0 !== this.shadowMinZ ? this.shadowMinZ : wT ? wT.minZ : 0, void 0 !== this.shadowMaxZ ? this.shadowMaxZ : wT ? wT.maxZ : 1e4, TT, this.dTT().bS().isNDCHalfZRange)
          }
          _setDefaultAutoExtendShadowProjectionMatrix(TT, wT, NT) {
            const dT = this.dTT().activeCamera;
            if (this.autoUpdateExtends || this._orthoLeft === Number.MAX_VALUE) {
              const TT = rT.p.Zero();
              this._orthoLeft = Number.MAX_VALUE, this._orthoRight = -Number.MAX_VALUE, this._orthoTop = -Number.MAX_VALUE, this._orthoBottom = Number.MAX_VALUE;
              let dT = Number.MAX_VALUE,
                yT = -Number.MAX_VALUE;
              for (let xT = 0; xT < NT.length; xT++) {
                const YT = NT[xT];
                if (!YT) continue;
                const GT = YT.yTT().boundingBox;
                for (let NT = 0; NT < GT.vectorsWorld.length; NT++) rT.p.TransformCoordinatesToRef(GT.vectorsWorld[NT], wT, TT), TT.x < this._orthoLeft && (this._orthoLeft = TT.x), TT.y < this._orthoBottom && (this._orthoBottom = TT.y), TT.x > this._orthoRight && (this._orthoRight = TT.x), TT.y > this._orthoTop && (this._orthoTop = TT.y), this.autoCalcShadowZBounds && (TT.z < dT && (dT = TT.z), TT.z > yT && (yT = TT.z))
              }
              this.autoCalcShadowZBounds && (this._shadowMinZ = dT, this._shadowMaxZ = yT)
            }
            const yT = this._orthoRight - this._orthoLeft,
              xT = this._orthoTop - this._orthoBottom,
              YT = void 0 !== this.shadowMinZ ? this.shadowMinZ : dT?.minZ || 0,
              GT = void 0 !== this.shadowMaxZ ? this.shadowMaxZ : dT?.maxZ || 1e4,
              oT = this.dTT().bS().J9;
            rT.c.OrthoOffCenterLHToRef(this._orthoLeft - yT * this.shadowOrthoScale, this._orthoRight + yT * this.shadowOrthoScale, this._orthoBottom - xT * this.shadowOrthoScale, this._orthoTop + xT * this.shadowOrthoScale, oT ? GT : YT, oT ? YT : GT, TT, this.dTT().bS().isNDCHalfZRange)
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          transferToEffect(TT, wT) {
            return this.computeTransformedInformation() ? (this._uniformBuffer.updateFloat4("vLightData", this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z, 1, wT), this) : (this._uniformBuffer.updateFloat4("vLightData", this.direction.x, this.direction.y, this.direction.z, 1, wT), this)
          }
          transferToNodeMaterialEffect(TT, wT) {
            return this.computeTransformedInformation() ? (TT.setFloat3(wT, this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z), this) : (TT.setFloat3(wT, this.direction.x, this.direction.y, this.direction.z), this)
          }
          getDepthMinZ(TT) {
            const wT = this._scene.bS();
            return !wT.J9 && wT.isNDCHalfZRange ? 0 : 1
          }
          getDepthMaxZ(TT) {
            const wT = this._scene.bS();
            return wT.J9 && wT.isNDCHalfZRange ? 0 : 1
          }
          prepareLightSpecificDefines(TT, wT) {
            TT["DIRLIGHT" + wT] = !0
          }
        }, (() => {
          const rT = "function" === typeof Symbol && Symbol.metadata ? Object.create(BT[Symbol.metadata] ?? null) : void 0;
          wT = [(0, yT.J)()], NT = [(0, yT.J)()], YT = [(0, yT.J)()], oT = [(0, yT.J)()], VT = [(0, yT.J)("orthoLeft")], hT = [(0, yT.J)("orthoRight")], mT = [(0, yT.J)("orthoTop")], WT = [(0, yT.J)("orthoBottom")], (0, dT.h)(TT, null, wT, {
            kind: "getter",
            name: "shadowFrustumSize",
            static: !1,
            private: !1,
            access: {
              has: TT => "shadowFrustumSize" in TT,
              get: TT => TT.shadowFrustumSize
            },
            metadata: rT
          }, null, FT), (0, dT.h)(TT, null, NT, {
            kind: "getter",
            name: "shadowOrthoScale",
            static: !1,
            private: !1,
            access: {
              has: TT => "shadowOrthoScale" in TT,
              get: TT => TT.shadowOrthoScale
            },
            metadata: rT
          }, null, FT), (0, dT.h)(null, null, YT, {
            kind: "field",
            name: "autoUpdateExtends",
            static: !1,
            private: !1,
            access: {
              has: TT => "autoUpdateExtends" in TT,
              get: TT => TT.autoUpdateExtends,
              set: (TT, wT) => {
                TT.autoUpdateExtends = wT
              }
            },
            metadata: rT
          }, RT, ST), (0, dT.h)(null, null, oT, {
            kind: "field",
            name: "autoCalcShadowZBounds",
            static: !1,
            private: !1,
            access: {
              has: TT => "autoCalcShadowZBounds" in TT,
              get: TT => TT.autoCalcShadowZBounds,
              set: (TT, wT) => {
                TT.autoCalcShadowZBounds = wT
              }
            },
            metadata: rT
          }, AT, DT), (0, dT.h)(null, null, VT, {
            kind: "field",
            name: "_orthoLeft",
            static: !1,
            private: !1,
            access: {
              has: TT => "_orthoLeft" in TT,
              get: TT => TT._orthoLeft,
              set: (TT, wT) => {
                TT._orthoLeft = wT
              }
            },
            metadata: rT
          }, MT, uT), (0, dT.h)(null, null, hT, {
            kind: "field",
            name: "_orthoRight",
            static: !1,
            private: !1,
            access: {
              has: TT => "_orthoRight" in TT,
              get: TT => TT._orthoRight,
              set: (TT, wT) => {
                TT._orthoRight = wT
              }
            },
            metadata: rT
          }, fT, kT), (0, dT.h)(null, null, mT, {
            kind: "field",
            name: "_orthoTop",
            static: !1,
            private: !1,
            access: {
              has: TT => "_orthoTop" in TT,
              get: TT => TT._orthoTop,
              set: (TT, wT) => {
                TT._orthoTop = wT
              }
            },
            metadata: rT
          }, XT, UT), (0, dT.h)(null, null, WT, {
            kind: "field",
            name: "_orthoBottom",
            static: !1,
            private: !1,
            access: {
              has: TT => "_orthoBottom" in TT,
              get: TT => TT._orthoBottom,
              set: (TT, wT) => {
                TT._orthoBottom = wT
              }
            },
            metadata: rT
          }, lT, bT), rT && Object.defineProperty(TT, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: rT
          })
        })(), TT
      })(),
      mT = !1;
    mT || (mT = !0, oT.e.AddNodeConstructor("Light_Type_1", ((TT, wT) => () => new hT(TT, rT.p.Zero(), wT))), (0, VT.g)("BABYLON.DirectionalLight", hT))
  },
  64033: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => yT
    });
    var dT = NT(43285);
    class yT extends dT.f {
      constructor(TT, wT, NT, yT, rT) {
        let xT = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          YT = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          GT = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3,
          oT = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          VT = arguments.length > 9 ? arguments[9] : void 0,
          hT = arguments.length > 10 ? arguments[10] : void 0,
          mT = arguments.length > 11 ? arguments[11] : void 0,
          WT = arguments.length > 12 ? arguments[12] : void 0;
        super(null, rT, !xT, YT, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, VT), this.format = yT, this._engine && (this._engine._caps.textureFloatLinearFiltering || 1 !== oT || (GT = 1), this._engine._caps.textureHalfFloatLinearFiltering || 2 !== oT || (GT = 1), this._texture = this._engine.createRawTexture(TT, wT, NT, yT, xT, YT, GT, null, oT, VT ?? 0, hT ?? !1, WT), this.wrapU = dT.f.CLAMP_ADDRESSMODE, this.wrapV = dT.f.CLAMP_ADDRESSMODE, this._waitingForData = !!mT && !TT)
      }
      update(TT) {
        this.updateMipLevel(TT, 0)
      }
      updateMipLevel(TT, wT) {
        this._getEngine().updateRawTexture(this._texture, TT, this._texture.format, this._texture.invertY, null, this._texture.type, this._texture._useSRGBBuffer, wT), this._waitingForData = !1
      }
      clone() {
        if (!this._texture) return super.clone();
        const TT = new yT(null, this.getSize().width, this.getSize().height, this.format, this.dTT(), this._texture.generateMipMaps, this._invertY, this.samplingMode, this._texture.type, this._texture._creationFlags, this._useSRGBBuffer);
        return TT._texture = this._texture, this._texture.incrementReferences(), TT
      }
      isReady() {
        return super.isReady() && !this._waitingForData
      }
      static CreateLuminanceTexture(TT, wT, NT, dT) {
        return new yT(TT, wT, NT, 1, dT, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateLuminanceAlphaTexture(TT, wT, NT, dT) {
        return new yT(TT, wT, NT, 2, dT, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateAlphaTexture(TT, wT, NT, dT) {
        return new yT(TT, wT, NT, 0, dT, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateRGBTexture(TT, wT, NT, dT) {
        return new yT(TT, wT, NT, 4, dT, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0, arguments.length > 9 && void 0 !== arguments[9] && arguments[9])
      }
      static CreateRGBATexture(TT, wT, NT, dT) {
        return new yT(TT, wT, NT, 5, dT, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0, arguments.length > 9 && void 0 !== arguments[9] && arguments[9], arguments.length > 10 && void 0 !== arguments[10] && arguments[10])
      }
      static CreateRGBAStorageTexture(TT, wT, NT, dT) {
        return new yT(TT, wT, NT, 5, dT, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, 1, arguments.length > 8 && void 0 !== arguments[8] && arguments[8])
      }
      static CreateRTexture(TT, wT, NT, rT) {
        let xT = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          YT = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          GT = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : dT.f.TRILINEAR_SAMPLINGMODE;
        return new yT(TT, wT, NT, 6, rT, xT, YT, GT, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1)
      }
      static CreateRStorageTexture(TT, wT, NT, rT) {
        let xT = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          YT = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          GT = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : dT.f.TRILINEAR_SAMPLINGMODE;
        return new yT(TT, wT, NT, 6, rT, xT, YT, GT, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1, 1)
      }
    }
  },
  64062: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => dT.c
    });
    var dT = NT(41738);
    (0, dT.d)()
  },
  64016: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => dT.e
    });
    var dT = NT(41745);
    (0, dT.g)()
  },
  64028: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => yT,
      d: () => rT,
      e: () => xT,
      i: () => YT
    });
    var dT = NT(41349);
    class yT {
      constructor(TT, wT, NT) {
        this.gradient = TT, this.color1 = wT, this.color2 = NT
      }
      getColorToRef(TT) {
        this.color2 ? dT.f.LerpToRef(this.color1, this.color2, Math.random(), TT) : TT.I9(this.color1)
      }
    }
    class rT {
      constructor(TT, wT) {
        this.gradient = TT, this.color = wT
      }
    }
    class xT {
      constructor(TT, wT, NT) {
        this.gradient = TT, this.factor1 = wT, this.factor2 = NT
      }
      getFactor() {
        return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
      }
    }
    class YT {
      static GetCurrentGradient(TT, wT, NT) {
        if (wT[0].gradient > TT) return void NT(wT[0], wT[0], 1);
        for (let yT = 0; yT < wT.length - 1; yT++) {
          const dT = wT[yT],
            rT = wT[yT + 1];
          if (TT >= dT.gradient && TT <= rT.gradient) {
            return void NT(dT, rT, (TT - dT.gradient) / (rT.gradient - dT.gradient))
          }
        }
        const dT = wT.length - 1;
        NT(wT[dT], wT[dT], 1)
      }
    }
  },
  64036: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => xT
    });
    var dT = NT(41278),
      yT = NT(41297),
      rT = NT(41417);
    class xT {
      constructor() {
        this.direction1 = new dT.p(0, 1, 0), this.direction2 = new dT.p(0, 1, 0), this.minEmitBox = new dT.p(-.5, -.5, -.5), this.maxEmitBox = new dT.p(.5, .5, .5)
      }
      startDirectionFunction(TT, wT, NT, rT) {
        const xT = (0, yT.n)(this.direction1.x, this.direction2.x),
          YT = (0, yT.n)(this.direction1.y, this.direction2.y),
          GT = (0, yT.n)(this.direction1.z, this.direction2.z);
        if (rT) return wT.x = xT, wT.y = YT, void(wT.z = GT);
        dT.p.TransformNormalFromFloatsToRef(xT, YT, GT, TT, wT)
      }
      startPositionFunction(TT, wT, NT, rT) {
        const xT = (0, yT.n)(this.minEmitBox.x, this.maxEmitBox.x),
          YT = (0, yT.n)(this.minEmitBox.y, this.maxEmitBox.y),
          GT = (0, yT.n)(this.minEmitBox.z, this.maxEmitBox.z);
        if (rT) return wT.x = xT, wT.y = YT, void(wT.z = GT);
        dT.p.TransformCoordinatesFromFloatsToRef(xT, YT, GT, TT, wT)
      }
      clone() {
        const TT = new xT;
        return rT.e.DeepCopy(this, TT), TT
      }
      applyToShader(TT) {
        TT.setVector3("direction1", this.direction1), TT.setVector3("direction2", this.direction2), TT.setVector3("minEmitBox", this.minEmitBox), TT.setVector3("maxEmitBox", this.maxEmitBox)
      }
      buildUniformLayout(TT) {
        TT.addUniform("direction1", 3), TT.addUniform("direction2", 3), TT.addUniform("minEmitBox", 3), TT.addUniform("maxEmitBox", 3)
      }
      getEffectDefines() {
        return "#define BOXEMITTER"
      }
      getClassName() {
        return "BoxParticleEmitter"
      }
      serialize() {
        const TT = {};
        return TT.type = this.getClassName(), TT.direction1 = this.direction1.xdT(), TT.direction2 = this.direction2.xdT(), TT.minEmitBox = this.minEmitBox.xdT(), TT.maxEmitBox = this.maxEmitBox.xdT(), TT
      }
      parse(TT) {
        dT.p.FromArrayToRef(TT.direction1, 0, this.direction1), dT.p.FromArrayToRef(TT.direction2, 0, this.direction2), dT.p.FromArrayToRef(TT.minEmitBox, 0, this.minEmitBox), dT.p.FromArrayToRef(TT.maxEmitBox, 0, this.maxEmitBox)
      }
    }
  },
  64024: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => Cw
    });
    var dT = NT(64028),
      yT = NT(41143),
      rT = NT(41278),
      xT = NT(41460),
      YT = NT(64033),
      GT = NT(41149),
      oT = NT(41590),
      VT = NT(41349),
      hT = NT(64036),
      mT = NT(41417),
      WT = NT(41297);
    class BT {
      constructor() {
        this.direction1 = new rT.p(0, 1, 0), this.direction2 = new rT.p(0, 1, 0)
      }
      startDirectionFunction(TT, wT, NT, dT) {
        const yT = (0, WT.n)(this.direction1.x, this.direction2.x),
          xT = (0, WT.n)(this.direction1.y, this.direction2.y),
          YT = (0, WT.n)(this.direction1.z, this.direction2.z);
        dT ? wT.VdT(yT, xT, YT) : rT.p.TransformNormalFromFloatsToRef(yT, xT, YT, TT, wT)
      }
      startPositionFunction(TT, wT, NT, dT) {
        dT ? wT.VdT(0, 0, 0) : rT.p.TransformCoordinatesFromFloatsToRef(0, 0, 0, TT, wT)
      }
      clone() {
        const TT = new BT;
        return mT.e.DeepCopy(this, TT), TT
      }
      applyToShader(TT) {
        TT.setVector3("direction1", this.direction1), TT.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(TT) {
        TT.addUniform("direction1", 3), TT.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define POINTEMITTER"
      }
      getClassName() {
        return "PointParticleEmitter"
      }
      serialize() {
        const TT = {};
        return TT.type = this.getClassName(), TT.direction1 = this.direction1.xdT(), TT.direction2 = this.direction2.xdT(), TT
      }
      parse(TT) {
        rT.p.FromArrayToRef(TT.direction1, 0, this.direction1), rT.p.FromArrayToRef(TT.direction2, 0, this.direction2)
      }
    }
    class FT {
      constructor() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = TT, this.radiusRange = wT, this.directionRandomizer = NT
      }
      startDirectionFunction(TT, wT, NT, dT) {
        const yT = NT.position.subtract(TT.getTranslation()).normalize(),
          xT = (0, WT.n)(0, this.directionRandomizer),
          YT = (0, WT.n)(0, this.directionRandomizer),
          GT = (0, WT.n)(0, this.directionRandomizer);
        yT.x += xT, yT.y += YT, yT.z += GT, yT.normalize(), dT ? wT.I9(yT) : rT.p.TransformNormalFromFloatsToRef(yT.x, yT.y, yT.z, TT, wT)
      }
      startPositionFunction(TT, wT, NT, dT) {
        const yT = this.radius - (0, WT.n)(0, this.radius * this.radiusRange),
          xT = (0, WT.n)(0, 1),
          YT = (0, WT.n)(0, 2 * Math.PI),
          GT = Math.acos(2 * xT - 1),
          oT = yT * Math.cos(YT) * Math.sin(GT),
          VT = yT * Math.cos(GT),
          hT = yT * Math.sin(YT) * Math.sin(GT);
        dT ? wT.VdT(oT, Math.abs(VT), hT) : rT.p.TransformCoordinatesFromFloatsToRef(oT, Math.abs(VT), hT, TT, wT)
      }
      clone() {
        const TT = new FT(this.radius, this.directionRandomizer);
        return mT.e.DeepCopy(this, TT), TT
      }
      applyToShader(TT) {
        TT.setFloat("radius", this.radius), TT.setFloat("radiusRange", this.radiusRange), TT.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(TT) {
        TT.addUniform("radius", 1), TT.addUniform("radiusRange", 1), TT.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define HEMISPHERICEMITTER"
      }
      getClassName() {
        return "HemisphericParticleEmitter"
      }
      serialize() {
        const TT = {};
        return TT.type = this.getClassName(), TT.radius = this.radius, TT.radiusRange = this.radiusRange, TT.directionRandomizer = this.directionRandomizer, TT
      }
      parse(TT) {
        this.radius = TT.radius, this.radiusRange = TT.radiusRange, this.directionRandomizer = TT.directionRandomizer
      }
    }
    class RT {
      constructor() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = TT, this.radiusRange = wT, this.directionRandomizer = NT
      }
      startDirectionFunction(TT, wT, NT, dT) {
        const yT = NT.position.subtract(TT.getTranslation()).normalize(),
          xT = (0, WT.n)(0, this.directionRandomizer),
          YT = (0, WT.n)(0, this.directionRandomizer),
          GT = (0, WT.n)(0, this.directionRandomizer);
        yT.x += xT, yT.y += YT, yT.z += GT, yT.normalize(), dT ? wT.I9(yT) : rT.p.TransformNormalFromFloatsToRef(yT.x, yT.y, yT.z, TT, wT)
      }
      startPositionFunction(TT, wT, NT, dT) {
        const yT = this.radius - (0, WT.n)(0, this.radius * this.radiusRange),
          xT = (0, WT.n)(0, 1),
          YT = (0, WT.n)(0, 2 * Math.PI),
          GT = Math.acos(2 * xT - 1),
          oT = yT * Math.cos(YT) * Math.sin(GT),
          VT = yT * Math.cos(GT),
          hT = yT * Math.sin(YT) * Math.sin(GT);
        dT ? wT.VdT(oT, VT, hT) : rT.p.TransformCoordinatesFromFloatsToRef(oT, VT, hT, TT, wT)
      }
      clone() {
        const TT = new RT(this.radius, this.directionRandomizer);
        return mT.e.DeepCopy(this, TT), TT
      }
      applyToShader(TT) {
        TT.setFloat("radius", this.radius), TT.setFloat("radiusRange", this.radiusRange), TT.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(TT) {
        TT.addUniform("radius", 1), TT.addUniform("radiusRange", 1), TT.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define SPHEREEMITTER"
      }
      getClassName() {
        return "SphereParticleEmitter"
      }
      serialize() {
        const TT = {};
        return TT.type = this.getClassName(), TT.radius = this.radius, TT.radiusRange = this.radiusRange, TT.directionRandomizer = this.directionRandomizer, TT
      }
      parse(TT) {
        this.radius = TT.radius, this.radiusRange = TT.radiusRange, this.directionRandomizer = TT.directionRandomizer
      }
    }
    class ST extends RT {
      constructor() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new rT.p(0, 1, 0),
          NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new rT.p(0, 1, 0);
        super(TT), this.direction1 = wT, this.direction2 = NT
      }
      startDirectionFunction(TT, wT, NT, dT) {
        const yT = (0, WT.n)(this.direction1.x, this.direction2.x),
          xT = (0, WT.n)(this.direction1.y, this.direction2.y),
          YT = (0, WT.n)(this.direction1.z, this.direction2.z);
        dT ? wT.VdT(yT, xT, YT) : rT.p.TransformNormalFromFloatsToRef(yT, xT, YT, TT, wT)
      }
      clone() {
        const TT = new ST(this.radius, this.direction1, this.direction2);
        return mT.e.DeepCopy(this, TT), TT
      }
      applyToShader(TT) {
        TT.setFloat("radius", this.radius), TT.setFloat("radiusRange", this.radiusRange), TT.setVector3("direction1", this.direction1), TT.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(TT) {
        TT.addUniform("radius", 1), TT.addUniform("radiusRange", 1), TT.addUniform("direction1", 3), TT.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define SPHEREEMITTER\n#define DIRECTEDSPHEREEMITTER"
      }
      getClassName() {
        return "SphereDirectedParticleEmitter"
      }
      serialize() {
        const TT = super.serialize();
        return TT.direction1 = this.direction1.xdT(), TT.direction2 = this.direction2.xdT(), TT
      }
      parse(TT) {
        super.parse(TT), rT.p.FromArrayToRef(TT.direction1, 0, this.direction1), rT.p.FromArrayToRef(TT.direction2, 0, this.direction2)
      }
    }
    class AT {
      constructor() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.radius = TT, this.height = wT, this.radiusRange = NT, this.directionRandomizer = dT, this._tempVector = rT.p.Zero()
      }
      startDirectionFunction(TT, wT, NT, dT, yT) {
        NT.position.subtractToRef(TT.getTranslation(), this._tempVector), this._tempVector.normalize(), rT.p.TransformNormalToRef(this._tempVector, yT, this._tempVector);
        const xT = (0, WT.n)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
        let YT = Math.atan2(this._tempVector.x, this._tempVector.z);
        YT += (0, WT.n)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = xT, this._tempVector.x = Math.sin(YT), this._tempVector.z = Math.cos(YT), this._tempVector.normalize(), dT ? wT.I9(this._tempVector) : rT.p.TransformNormalFromFloatsToRef(this._tempVector.x, this._tempVector.y, this._tempVector.z, TT, wT)
      }
      startPositionFunction(TT, wT, NT, dT) {
        const yT = (0, WT.n)(-this.height / 2, this.height / 2),
          xT = (0, WT.n)(0, 2 * Math.PI),
          YT = (0, WT.n)((1 - this.radiusRange) * (1 - this.radiusRange), 1),
          GT = Math.sqrt(YT) * this.radius,
          oT = GT * Math.cos(xT),
          VT = GT * Math.sin(xT);
        dT ? wT.VdT(oT, yT, VT) : rT.p.TransformCoordinatesFromFloatsToRef(oT, yT, VT, TT, wT)
      }
      clone() {
        const TT = new AT(this.radius, this.directionRandomizer);
        return mT.e.DeepCopy(this, TT), TT
      }
      applyToShader(TT) {
        TT.setFloat("radius", this.radius), TT.setFloat("height", this.height), TT.setFloat("radiusRange", this.radiusRange), TT.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(TT) {
        TT.addUniform("radius", 1), TT.addUniform("height", 1), TT.addUniform("radiusRange", 1), TT.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderParticleEmitter"
      }
      serialize() {
        const TT = {};
        return TT.type = this.getClassName(), TT.radius = this.radius, TT.height = this.height, TT.radiusRange = this.radiusRange, TT.directionRandomizer = this.directionRandomizer, TT
      }
      parse(TT) {
        this.radius = TT.radius, this.height = TT.height, this.radiusRange = TT.radiusRange, this.directionRandomizer = TT.directionRandomizer
      }
    }
    class DT extends AT {
      constructor() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new rT.p(0, 1, 0),
          yT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new rT.p(0, 1, 0);
        super(TT, wT, NT), this.direction1 = dT, this.direction2 = yT
      }
      startDirectionFunction(TT, wT, NT, dT) {
        const yT = (0, WT.n)(this.direction1.x, this.direction2.x),
          xT = (0, WT.n)(this.direction1.y, this.direction2.y),
          YT = (0, WT.n)(this.direction1.z, this.direction2.z);
        dT ? wT.VdT(yT, xT, YT) : rT.p.TransformNormalFromFloatsToRef(yT, xT, YT, TT, wT)
      }
      clone() {
        const TT = new DT(this.radius, this.height, this.radiusRange, this.direction1, this.direction2);
        return mT.e.DeepCopy(this, TT), TT
      }
      applyToShader(TT) {
        TT.setFloat("radius", this.radius), TT.setFloat("height", this.height), TT.setFloat("radiusRange", this.radiusRange), TT.setVector3("direction1", this.direction1), TT.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(TT) {
        TT.addUniform("radius", 1), TT.addUniform("height", 1), TT.addUniform("radiusRange", 1), TT.addUniform("direction1", 3), TT.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER\n#define DIRECTEDCYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderDirectedParticleEmitter"
      }
      serialize() {
        const TT = super.serialize();
        return TT.direction1 = this.direction1.xdT(), TT.direction2 = this.direction2.xdT(), TT
      }
      parse(TT) {
        super.parse(TT), rT.p.FromArrayToRef(TT.direction1, 0, this.direction1), rT.p.FromArrayToRef(TT.direction2, 0, this.direction2)
      }
    }
    class MT {
      get radius() {
        return this._radius
      }
      set radius(TT) {
        this._radius = TT, this._buildHeight()
      }
      get angle() {
        return this._angle
      }
      set angle(TT) {
        this._angle = TT, this._buildHeight()
      }
      _buildHeight() {
        0 !== this._angle ? this._height = this._radius / Math.tan(this._angle / 2) : this._height = 1
      }
      constructor() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.directionRandomizer = NT, this.radiusRange = 1, this.heightRange = 1, this.emitFromSpawnPointOnly = !1, this.angle = wT, this.radius = TT
      }
      startDirectionFunction(TT, wT, NT, dT) {
        const yT = NT.position.subtract(TT.getTranslation()).normalize(),
          xT = (0, WT.n)(0, this.directionRandomizer),
          YT = (0, WT.n)(0, this.directionRandomizer),
          GT = (0, WT.n)(0, this.directionRandomizer);
        yT.x += xT, yT.y += YT, yT.z += GT, yT.normalize(), dT ? wT.I9(yT) : rT.p.TransformNormalFromFloatsToRef(yT.x, yT.y, yT.z, TT, wT)
      }
      startPositionFunction(TT, wT, NT, dT) {
        const yT = (0, WT.n)(0, 2 * Math.PI);
        let xT;
        this.emitFromSpawnPointOnly ? xT = 1e-4 : (xT = (0, WT.n)(0, this.heightRange), xT = 1 - xT * xT);
        let YT = this._radius - (0, WT.n)(0, this._radius * this.radiusRange);
        YT *= xT;
        const GT = YT * Math.sin(yT),
          oT = YT * Math.cos(yT),
          VT = xT * this._height;
        if (dT) return wT.x = GT, wT.y = VT, void(wT.z = oT);
        rT.p.TransformCoordinatesFromFloatsToRef(GT, VT, oT, TT, wT)
      }
      clone() {
        const TT = new MT(this._radius, this._angle, this.directionRandomizer);
        return mT.e.DeepCopy(this, TT), TT
      }
      applyToShader(TT) {
        TT.setFloat2("radius", this._radius, this.radiusRange), TT.setFloat("coneAngle", this._angle), TT.setFloat2("height", this._height, this.heightRange), TT.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(TT) {
        TT.addUniform("radius", 2), TT.addUniform("coneAngle", 1), TT.addUniform("height", 2), TT.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        let TT = "#define CONEEMITTER";
        return this.emitFromSpawnPointOnly && (TT += "\n#define CONEEMITTERSPAWNPOINT"), TT
      }
      getClassName() {
        return "ConeParticleEmitter"
      }
      serialize() {
        const TT = {};
        return TT.type = this.getClassName(), TT.radius = this._radius, TT.angle = this._angle, TT.directionRandomizer = this.directionRandomizer, TT.radiusRange = this.radiusRange, TT.heightRange = this.heightRange, TT.emitFromSpawnPointOnly = this.emitFromSpawnPointOnly, TT
      }
      parse(TT) {
        this.radius = TT.radius, this.angle = TT.angle, this.directionRandomizer = TT.directionRandomizer, this.radiusRange = void 0 !== TT.radiusRange ? TT.radiusRange : 1, this.heightRange = void 0 !== TT.heightRange ? TT.heightRange : 1, this.emitFromSpawnPointOnly = void 0 !== TT.emitFromSpawnPointOnly && TT.emitFromSpawnPointOnly
      }
    }
    class uT extends MT {
      constructor() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new rT.p(0, 1, 0),
          dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new rT.p(0, 1, 0);
        super(TT, wT), this.direction1 = NT, this.direction2 = dT
      }
      startDirectionFunction(TT, wT, NT, dT) {
        const yT = (0, WT.n)(this.direction1.x, this.direction2.x),
          xT = (0, WT.n)(this.direction1.y, this.direction2.y),
          YT = (0, WT.n)(this.direction1.z, this.direction2.z);
        dT ? wT.VdT(yT, xT, YT) : rT.p.TransformNormalFromFloatsToRef(yT, xT, YT, TT, wT)
      }
      clone() {
        const TT = new uT(this.radius, this.angle, this.direction1, this.direction2);
        return mT.e.DeepCopy(this, TT), TT
      }
      applyToShader(TT) {
        super.applyToShader(TT), TT.setVector3("direction1", this.direction1), TT.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(TT) {
        super.buildUniformLayout(TT), TT.addUniform("direction1", 3), TT.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CONEEMITTER\n#define DIRECTEDCONEEMITTER"
      }
      getClassName() {
        return "ConeDirectedParticleEmitter"
      }
      serialize() {
        const TT = super.serialize();
        return TT.direction1 = this.direction1.xdT(), TT.direction2 = this.direction2.xdT(), TT
      }
      parse(TT) {
        super.parse(TT), rT.p.FromArrayToRef(TT.direction1, 0, this.direction1), rT.p.FromArrayToRef(TT.direction2, 0, this.direction2)
      }
    }
    class fT {
      get mesh() {
        return this._mesh
      }
      set mesh(TT) {
        this._mesh !== TT && (this._mesh = TT, TT ? (this._indices = TT.jyT(), this._positions = TT.getVerticesData(xT.j.PositionKind), this._normals = TT.getVerticesData(xT.j.NormalKind)) : (this._indices = null, this._positions = null, this._normals = null))
      }
      constructor() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this._indices = null, this._positions = null, this._normals = null, this._storedNormal = rT.p.Zero(), this._mesh = null, this.direction1 = new rT.p(0, 1, 0), this.direction2 = new rT.p(0, 1, 0), this.useMeshNormalsForDirection = !0, this.mesh = TT
      }
      startDirectionFunction(TT, wT, NT, dT) {
        if (this.useMeshNormalsForDirection && this._normals) return void rT.p.TransformNormalToRef(this._storedNormal, TT, wT);
        const yT = (0, WT.n)(this.direction1.x, this.direction2.x),
          xT = (0, WT.n)(this.direction1.y, this.direction2.y),
          YT = (0, WT.n)(this.direction1.z, this.direction2.z);
        dT ? wT.VdT(yT, xT, YT) : rT.p.TransformNormalFromFloatsToRef(yT, xT, YT, TT, wT)
      }
      startPositionFunction(TT, wT, NT, dT) {
        if (!this._indices || !this._positions) return;
        const yT = 3 * (Math.random() * (this._indices.length / 3) | 0),
          xT = Math.random(),
          YT = Math.random() * (1 - xT),
          GT = 1 - xT - YT,
          oT = this._indices[yT],
          VT = this._indices[yT + 1],
          hT = this._indices[yT + 2],
          mT = rT.j.sE[0],
          WT = rT.j.sE[1],
          BT = rT.j.sE[2],
          FT = rT.j.sE[3];
        rT.p.FromArrayToRef(this._positions, 3 * oT, mT), rT.p.FromArrayToRef(this._positions, 3 * VT, WT), rT.p.FromArrayToRef(this._positions, 3 * hT, BT), FT.x = xT * mT.x + YT * WT.x + GT * BT.x, FT.y = xT * mT.y + YT * WT.y + GT * BT.y, FT.z = xT * mT.z + YT * WT.z + GT * BT.z, dT ? wT.VdT(FT.x, FT.y, FT.z) : rT.p.TransformCoordinatesFromFloatsToRef(FT.x, FT.y, FT.z, TT, wT), this.useMeshNormalsForDirection && this._normals && (rT.p.FromArrayToRef(this._normals, 3 * oT, mT), rT.p.FromArrayToRef(this._normals, 3 * VT, WT), rT.p.FromArrayToRef(this._normals, 3 * hT, BT), this._storedNormal.x = xT * mT.x + YT * WT.x + GT * BT.x, this._storedNormal.y = xT * mT.y + YT * WT.y + GT * BT.y, this._storedNormal.z = xT * mT.z + YT * WT.z + GT * BT.z)
      }
      clone() {
        const TT = new fT(this.mesh);
        return mT.e.DeepCopy(this, TT), TT
      }
      applyToShader(TT) {
        TT.setVector3("direction1", this.direction1), TT.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(TT) {
        TT.addUniform("direction1", 3), TT.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return ""
      }
      getClassName() {
        return "MeshParticleEmitter"
      }
      serialize() {
        const TT = {};
        return TT.type = this.getClassName(), TT.direction1 = this.direction1.xdT(), TT.direction2 = this.direction2.xdT(), TT.meshId = this.mesh?.id, TT.useMeshNormalsForDirection = this.useMeshNormalsForDirection, TT
      }
      parse(TT, wT) {
        rT.p.FromArrayToRef(TT.direction1, 0, this.direction1), rT.p.FromArrayToRef(TT.direction2, 0, this.direction2), TT.meshId && wT && (this.mesh = wT.getLastMeshById(TT.meshId)), this.useMeshNormalsForDirection = TT.useMeshNormalsForDirection
      }
    }
    class kT {
      get targetStopDuration() {
        return this._targetStopDuration
      }
      set targetStopDuration(TT) {
        this._targetStopDuration !== TT && (this._targetStopDuration = TT)
      }
      get isNodeGenerated() {
        return !1
      }
      get noiseTexture() {
        return this._noiseTexture
      }
      set noiseTexture(TT) {
        this._noiseTexture !== TT && (this._noiseTexture = TT, this._reset())
      }
      get attractors() {
        return this._attractors.slice(0)
      }
      addAttractor(TT) {
        this._attractors.push(TT)
      }
      removeAttractor(TT) {
        const wT = this._attractors.indexOf(TT); - 1 !== wT && this._attractors.splice(wT, 1)
      }
      get _isAnimationSheetEnabled() {
        return this._animationSheetEnabled
      }
      set _isAnimationSheetEnabled(TT) {
        this._animationSheetEnabled !== TT && (this._animationSheetEnabled = TT)
      }
      get isAnimationSheetEnabled() {
        return this._isAnimationSheetEnabled
      }
      set isAnimationSheetEnabled(TT) {
        this._isAnimationSheetEnabled != TT && (this._isAnimationSheetEnabled = TT, this._reset())
      }
      get useLogarithmicDepth() {
        return this._useLogarithmicDepth
      }
      set useLogarithmicDepth(TT) {
        this._useLogarithmicDepth = TT && this.dTT().bS().getCaps().fragmentDepthSupported
      }
      dTT() {
        return this._scene
      }
      _hasTargetStopDurationDependantGradient() {
        return this._startSizeGradients && this._startSizeGradients.length > 0 || this._emitRateGradients && this._emitRateGradients.length > 0 || this._lifeTimeGradients && this._lifeTimeGradients.length > 0
      }
      _setEngineBasedOnBlendMode(TT) {
        switch (TT) {
          case kT.BLENDMODE_MULTIPLYADD:
            return;
          case kT.BLENDMODE_ADD:
            TT = 1;
            break;
          case kT.BLENDMODE_ONEONE:
            TT = 6;
            break;
          case kT.BLENDMODE_STANDARD:
            TT = 2;
            break;
          case kT.BLENDMODE_MULTIPLY:
            TT = 4;
            break;
          case kT.BLENDMODE_SUBTRACT:
            TT = 3
        }
        this._engine.setAlphaMode(TT)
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
      addEmitRateGradient(TT, wT, NT) {
        return this._emitRateGradients || (this._emitRateGradients = []), this._addFactorGradient(this._emitRateGradients, TT, wT, NT), this
      }
      removeEmitRateGradient(TT) {
        return this._removeFactorGradient(this._emitRateGradients, TT), this
      }
      get direction1() {
        return this.particleEmitterType.direction1 ? this.particleEmitterType.direction1 : rT.p.Zero()
      }
      set direction1(TT) {
        this.particleEmitterType.direction1 && (this.particleEmitterType.direction1 = TT)
      }
      get direction2() {
        return this.particleEmitterType.direction2 ? this.particleEmitterType.direction2 : rT.p.Zero()
      }
      set direction2(TT) {
        this.particleEmitterType.direction2 && (this.particleEmitterType.direction2 = TT)
      }
      get minEmitBox() {
        return this.particleEmitterType.minEmitBox ? this.particleEmitterType.minEmitBox : rT.p.Zero()
      }
      set minEmitBox(TT) {
        this.particleEmitterType.minEmitBox && (this.particleEmitterType.minEmitBox = TT)
      }
      get maxEmitBox() {
        return this.particleEmitterType.maxEmitBox ? this.particleEmitterType.maxEmitBox : rT.p.Zero()
      }
      set maxEmitBox(TT) {
        this.particleEmitterType.maxEmitBox && (this.particleEmitterType.maxEmitBox = TT)
      }
      get billboardMode() {
        return this._billboardMode
      }
      set billboardMode(TT) {
        this._billboardMode !== TT && (this._billboardMode = TT, this._reset())
      }
      get isBillboardBased() {
        return this._isBillboardBased
      }
      set isBillboardBased(TT) {
        this._isBillboardBased !== TT && (this._isBillboardBased = TT, this._reset())
      }
      get imageProcessingConfiguration() {
        return this._imageProcessingConfiguration
      }
      set imageProcessingConfiguration(TT) {
        this._attachImageProcessingConfiguration(TT)
      }
      _attachImageProcessingConfiguration(TT) {
        TT !== this._imageProcessingConfiguration && (!TT && this._scene ? this._imageProcessingConfiguration = this._scene.imageProcessingConfiguration : this._imageProcessingConfiguration = TT)
      }
      _reset() {}
      _addFactorGradient(TT, wT, NT, yT) {
        const rT = new dT.e(wT, NT, yT);
        TT.push(rT), TT.sort(((TT, wT) => TT.gradient < wT.gradient ? -1 : TT.gradient > wT.gradient ? 1 : 0))
      }
      _removeFactorGradient(TT, wT) {
        if (!TT) return;
        let NT = 0;
        for (const dT of TT) {
          if (dT.gradient === wT) {
            TT.splice(NT, 1);
            break
          }
          NT++
        }
      }
      _removeGradientAndTexture(TT, wT, NT) {
        if (!wT) return this;
        let dT = 0;
        for (const yT of wT) {
          if (yT.gradient === TT) {
            wT.splice(dT, 1);
            break
          }
          dT++
        }
        return NT && NT.dispose(), this
      }
      constructor(TT) {
        this.animations = [], this.renderingGroupId = 0, this.emitter = rT.p.Zero(), this.emitRate = 10, this.manualEmitCount = -1, this.updateSpeed = .01, this._targetStopDuration = 0, this.disposeOnStop = !1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minSize = 1, this.maxSize = 1, this.minScaleX = 1, this.maxScaleX = 1, this.minScaleY = 1, this.maxScaleY = 1, this.minInitialRotation = 0, this.maxInitialRotation = 0, this.minAngularSpeed = 0, this.maxAngularSpeed = 0, this.layerMask = 268435455, this.customShader = null, this.preventAutoStart = !1, this.applyFog = !1, this._wasDispatched = !1, this._rootUrl = "", this.noiseStrength = new rT.p(10, 10, 10), this._attractors = [], this.onAnimationEnd = null, this.blendMode = kT.BLENDMODE_ONEONE, this.forceDepthWrite = !1, this.preWarmCycles = 0, this.preWarmStepOffset = 1, this.spriteCellChangeSpeed = 1, this.startSpriteCellID = 0, this.endSpriteCellID = 0, this.spriteCellWidth = 0, this.spriteCellHeight = 0, this.spriteCellLoop = !0, this.spriteRandomStartCell = !1, this.translationPivot = new rT.l(0, 0), this._animationSheetEnabled = !1, this.beginAnimationOnStart = !1, this.beginAnimationFrom = 0, this.beginAnimationTo = 60, this.beginAnimationLoop = !1, this.worldOffset = new rT.p(0, 0, 0), this._useLogarithmicDepth = !1, this.gravity = rT.p.Zero(), this._colorGradients = null, this._sizeGradients = null, this._lifeTimeGradients = null, this._angularSpeedGradients = null, this._velocityGradients = null, this._limitVelocityGradients = null, this._dragGradients = null, this._emitRateGradients = null, this._startSizeGradients = null, this._rampGradients = null, this._colorRemapGradients = null, this._alphaRemapGradients = null, this.startDelay = 0, this.limitVelocityDamping = .4, this.color1 = new VT.f(1, 1, 1, 1), this.color2 = new VT.f(1, 1, 1, 1), this.colorDead = new VT.f(0, 0, 0, 1), this.textureMask = new VT.f(1, 1, 1, 1), this._isSubEmitter = !1, this._billboardMode = 7, this._isBillboardBased = !0, this._imageProcessingConfigurationDefines = new oT.d, this.id = TT, this.name = TT
      }
      createPointEmitter(TT, wT) {
        const NT = function(TT, wT) {
          const NT = new BT;
          return NT.direction1 = TT, NT.direction2 = wT, NT
        }(TT, wT);
        return this.particleEmitterType = NT, NT
      }
      createHemisphericEmitter() {
        const TT = function() {
          return new FT(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = TT, TT
      }
      createSphereEmitter() {
        const TT = function() {
          return new RT(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = TT, TT
      }
      createDirectedSphereEmitter() {
        const TT = function() {
          let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new rT.p(0, 1, 0),
            NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new rT.p(0, 1, 0);
          return new ST(TT, wT, NT)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new rT.p(0, 1, 0), arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new rT.p(0, 1, 0));
        return this.particleEmitterType = TT, TT
      }
      createCylinderEmitter() {
        const TT = function() {
          return new AT(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
        return this.particleEmitterType = TT, TT
      }
      createDirectedCylinderEmitter() {
        const TT = function() {
          let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
            NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new rT.p(0, 1, 0),
            yT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new rT.p(0, 1, 0);
          return new DT(TT, wT, NT, dT, yT)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new rT.p(0, 1, 0), arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new rT.p(0, 1, 0));
        return this.particleEmitterType = TT, TT
      }
      createConeEmitter() {
        const TT = function() {
          let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4;
          return new MT(TT, wT)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4);
        return this.particleEmitterType = TT, TT
      }
      createDirectedConeEmitter() {
        const TT = function() {
          let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4,
            NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new rT.p(0, 1, 0),
            dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new rT.p(0, 1, 0);
          return new uT(TT, wT, NT, dT)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new rT.p(0, 1, 0), arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new rT.p(0, 1, 0));
        return this.particleEmitterType = TT, TT
      }
      createBoxEmitter(TT, wT, NT, dT) {
        const yT = new hT.e;
        return this.particleEmitterType = yT, this.direction1 = TT, this.direction2 = wT, this.minEmitBox = NT, this.maxEmitBox = dT, yT
      }
      createMeshEmitter() {
        const TT = function() {
          return new fT(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null);
        return this.particleEmitterType = TT, TT
      }
    }
    kT.BLENDMODE_ONEONE = 0, kT.BLENDMODE_STANDARD = 1, kT.BLENDMODE_ADD = 2, kT.BLENDMODE_MULTIPLY = 3, kT.BLENDMODE_MULTIPLYADD = 4, kT.BLENDMODE_SUBTRACT = -1;
    class XT {
      constructor() {
        this.attachedSubEmitters = null, this.currentColor1 = new VT.f(0, 0, 0, 0), this.currentColor2 = new VT.f(0, 0, 0, 0), this.currentSize1 = 0, this.currentSize2 = 0, this.currentAngularSpeed1 = 0, this.currentAngularSpeed2 = 0, this.currentVelocity1 = 0, this.currentVelocity2 = 0, this.scaledDirection = rT.p.Zero(), this.currentLimitVelocity1 = 0, this.currentLimitVelocity2 = 0, this.currentDrag1 = 0, this.currentDrag2 = 0
      }
      reset() {
        this.currentColorGradient = null, this.currentSizeGradient = null, this.currentAngularSpeedGradient = null, this.currentVelocityGradient = null, this.currentLimitVelocityGradient = null, this.currentDragGradient = null, this.randomCellOffset = void 0, this.randomNoiseCoordinates1 = null, this.randomNoiseCoordinates2 = null
      }
    }
    class UT {
      constructor(TT) {
        this.particleSystem = TT, this.position = rT.p.Zero(), this.direction = rT.p.Zero(), this.color = new VT.f(0, 0, 0, 0), this.colorStep = new VT.f(0, 0, 0, 0), this.initialColor = new VT.f(0, 0, 0, 0), this.colorDead = new VT.f(0, 0, 0, 0), this.lifeTime = 1, this.age = 0, this.size = 0, this.scale = new rT.l(1, 1), this.angle = 0, this.angularSpeed = 0, this.cellIndex = 0, this.metadata = null, this._properties = new XT, this.id = UT._Count++, this.particleSystem.isAnimationSheetEnabled && this._updateCellInfoFromSystem()
      }
      _updateCellInfoFromSystem() {
        this.cellIndex = this.particleSystem.startSpriteCellID
      }
      updateCellIndex() {
        let TT = this.age,
          wT = this.particleSystem.spriteCellChangeSpeed;
        this.particleSystem.spriteRandomStartCell && (void 0 === this._properties.randomCellOffset && (this._properties.randomCellOffset = Math.random() * this.lifeTime), 0 === wT ? (wT = 1, TT = this._properties.randomCellOffset) : TT += this._properties.randomCellOffset);
        const NT = this._properties.initialEndSpriteCellId - this._properties.initialStartSpriteCellId + 1;
        let dT;
        dT = this._properties.initialSpriteCellLoop ? (0, WT.d)(TT * wT % this.lifeTime / this.lifeTime) : (0, WT.d)(TT * wT / this.lifeTime), this.cellIndex = this._properties.initialStartSpriteCellId + dT * NT | 0
      }
      _inheritParticleInfoToSubEmitter(TT) {
        if (TT.particleSystem.emitter.position) {
          const wT = TT.particleSystem.emitter;
          if (wT.position.I9(this.position), TT.inheritDirection) {
            const TT = rT.j.sE[0];
            this.direction.normalizeToRef(TT), wT.setDirection(TT, 0, Math.PI / 2)
          }
        } else {
          TT.particleSystem.emitter.I9(this.position)
        }
        this.direction.scaleToRef(TT.inheritedVelocityAmount / 2, rT.j.sE[0]), TT.particleSystem._inheritedVelocityOffset.I9(rT.j.sE[0])
      }
      _inheritParticleInfoToSubEmitters() {
        if (this._properties.attachedSubEmitters && this._properties.attachedSubEmitters.length > 0)
          for (const TT of this._properties.attachedSubEmitters) this._inheritParticleInfoToSubEmitter(TT)
      }
      _reset() {
        this._properties.onReset && this._properties.onReset(), this.age = 0, this.id = UT._Count++, this._properties.reset(), this.metadata = null, this.cellIndex = this.particleSystem.startSpriteCellID
      }
      copyTo(TT) {
        TT.position.I9(this.position), this._properties.initialDirection ? TT._properties.initialDirection ? TT._properties.initialDirection.I9(this._properties.initialDirection) : TT._properties.initialDirection = this._properties.initialDirection.clone() : TT._properties.initialDirection = null, TT.direction.I9(this.direction), this._properties.localPosition && (TT._properties.localPosition ? TT._properties.localPosition.I9(this._properties.localPosition) : TT._properties.localPosition = this._properties.localPosition.clone()), TT.color.I9(this.color), TT.colorStep.I9(this.colorStep), TT.initialColor.I9(this.initialColor), TT.colorDead.I9(this.colorDead), TT.lifeTime = this.lifeTime, TT.age = this.age, TT._properties.randomCellOffset = this._properties.randomCellOffset, TT.size = this.size, TT.scale.I9(this.scale), TT.angle = this.angle, TT.angularSpeed = this.angularSpeed, TT.particleSystem = this.particleSystem, TT.cellIndex = this.cellIndex, TT.id = this.id, TT._properties.attachedSubEmitters = this._properties.attachedSubEmitters, this._properties.currentColorGradient && (TT._properties.currentColorGradient = this._properties.currentColorGradient, TT._properties.currentColor1.I9(this._properties.currentColor1), TT._properties.currentColor2.I9(this._properties.currentColor2)), this._properties.currentSizeGradient && (TT._properties.currentSizeGradient = this._properties.currentSizeGradient, TT._properties.currentSize1 = this._properties.currentSize1, TT._properties.currentSize2 = this._properties.currentSize2), this._properties.currentAngularSpeedGradient && (TT._properties.currentAngularSpeedGradient = this._properties.currentAngularSpeedGradient, TT._properties.currentAngularSpeed1 = this._properties.currentAngularSpeed1, TT._properties.currentAngularSpeed2 = this._properties.currentAngularSpeed2), this._properties.currentVelocityGradient && (TT._properties.currentVelocityGradient = this._properties.currentVelocityGradient, TT._properties.currentVelocity1 = this._properties.currentVelocity1, TT._properties.currentVelocity2 = this._properties.currentVelocity2), this._properties.currentLimitVelocityGradient && (TT._properties.currentLimitVelocityGradient = this._properties.currentLimitVelocityGradient, TT._properties.currentLimitVelocity1 = this._properties.currentLimitVelocity1, TT._properties.currentLimitVelocity2 = this._properties.currentLimitVelocity2), this._properties.currentDragGradient && (TT._properties.currentDragGradient = this._properties.currentDragGradient, TT._properties.currentDrag1 = this._properties.currentDrag1, TT._properties.currentDrag2 = this._properties.currentDrag2), this.particleSystem.isAnimationSheetEnabled && (TT._properties.initialStartSpriteCellId = this._properties.initialStartSpriteCellId, TT._properties.initialEndSpriteCellId = this._properties.initialEndSpriteCellId, TT._properties.initialSpriteCellLoop = this._properties.initialSpriteCellLoop), this.particleSystem.useRampGradients && (TT.remapData && this.remapData ? TT.remapData.I9(this.remapData) : TT.remapData = new rT.r(0, 0, 0, 0)), this._properties.randomNoiseCoordinates1 && this._properties.randomNoiseCoordinates2 && (TT._properties.randomNoiseCoordinates1 && TT._properties.randomNoiseCoordinates2 ? (TT._properties.randomNoiseCoordinates1.I9(this._properties.randomNoiseCoordinates1), TT._properties.randomNoiseCoordinates2.I9(this._properties.randomNoiseCoordinates2)) : (TT._properties.randomNoiseCoordinates1 = this._properties.randomNoiseCoordinates1.clone(), TT._properties.randomNoiseCoordinates2 = this._properties.randomNoiseCoordinates2.clone())), TT.metadata = this.metadata
      }
    }
    UT._Count = 0;
    var lT = NT(42406);
    class bT {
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
      constructor(TT, wT, NT, dT) {
        if (this._events = new Array, this._currentFrame = 0, this._originalValue = new Array, this._originalBlendValue = null, this._offsetsCache = {}, this._highLimitsCache = {}, this._stopped = !1, this._blendingFactor = 0, this._currentValue = null, this._currentActiveTarget = null, this._directTarget = null, this._targetPath = "", this._weight = 1, this._absoluteFrameOffset = 0, this._previousElapsedTime = 0, this._yoyoDirection = 1, this._previousAbsoluteFrame = 0, this._playbackFrom = 0, this._playbackTo = 0, this._playbackFrames = 0, this._playbackProgress = 0, this._playbackSyncRoot = null, this._playbackJumped = !1, this._playbackSyncMasterPlayed = 0, this._playbackSyncMasterFrame = 0, this._targetIsArray = !1, this._coreRuntimeAnimation = null, this._animation = wT, this.Nm = TT, this._scene = NT, this._host = dT, this._activeTargets = [], wT._runtimeAnimations.push(this), this._animationState = {
            key: 0,
            repeatCount: 0,
            Ky: this._getCorrectLoopMode()
          }, this._animation.dataType === lT.e.ANIMATIONTYPE_MATRIX && (this._animationState.workValue = rT.c.Zero()), this._keys = this._animation.getKeys(), this._minFrame = this._keys[0].frame, this._maxFrame = this._keys[this._keys.length - 1].frame, 0 !== this._minFrame) {
          const TT = {
            frame: 0,
            value: this._keys[0].value
          };
          this._keys.splice(0, 0, TT)
        }
        if (this.Nm instanceof Array) {
          let TT = 0;
          for (const wT of this.Nm) this._preparePath(wT, TT), this._getOriginalValues(TT), TT++;
          this._targetIsArray = !0
        } else this._preparePath(this.Nm), this._getOriginalValues(), this._targetIsArray = !1, this._directTarget = this._activeTargets[0];
        const yT = wT.getEvents();
        if (yT && yT.length > 0)
          for (const rT of yT) this._events.push(rT._clone());
        this._enableBlending = TT && TT.animationPropertiesOverride ? TT.animationPropertiesOverride.enableBlending : this._animation.enableBlending
      }
      _preparePath(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const NT = this._animation.targetPropertyPath;
        if (NT.length > 1) {
          let dT = TT;
          for (let TT = 0; TT < NT.length - 1; TT++) {
            const wT = NT[TT];
            if (dT = dT[wT], void 0 === dT) throw new Error(`Invalid property (${wT}) in property path (${NT.join(".")})`)
          }
          this._targetPath = NT[NT.length - 1], this._activeTargets[wT] = dT
        } else this._targetPath = NT[0], this._activeTargets[wT] = TT;
        if (void 0 === this._activeTargets[wT][this._targetPath]) throw new Error(`Invalid property (${this._targetPath}) in property path (${NT.join(".")})`)
      }
      get animation() {
        return this._animation
      }
      reset() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
          if (this.Nm instanceof Array) {
            let TT = 0;
            for (const wT of this.Nm) void 0 !== this._originalValue[TT] && this._setValue(wT, this._activeTargets[TT], this._originalValue[TT], -1, TT), TT++
          } else void 0 !== this._originalValue[0] && this._setValue(this.Nm, this._directTarget, this._originalValue[0], -1, 0);
        this._offsetsCache = {}, this._highLimitsCache = {}, this._currentFrame = 0, this._blendingFactor = 0;
        for (let TT = 0; TT < this._events.length; TT++) this._events[TT].isDone = !1
      }
      isStopped() {
        return this._stopped
      }
      dispose() {
        const TT = this._animation.runtimeAnimations.indexOf(this);
        TT > -1 && this._animation.runtimeAnimations.splice(TT, 1)
      }
      setValue(TT, wT) {
        if (this._targetIsArray)
          for (let NT = 0; NT < this.Nm.length; NT++) {
            const dT = this.Nm[NT];
            this._setValue(dT, this._activeTargets[NT], TT, wT, NT)
          } else this._setValue(this.Nm, this._directTarget, TT, wT, 0)
      }
      _getOriginalValues() {
        let TT, wT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        const NT = this._activeTargets[wT];
        if (lT.e.InheritOriginalValueFromActiveAnimations) {
          const TT = this._scene._activeAnimatables;
          for (let dT = 0; dT < TT.length; dT++) {
            const yT = TT[dT]._runtimeAnimations;
            for (let TT = 0; TT < yT.length; TT++) {
              const dT = yT[TT];
              if (dT !== this && dT._targetPath === this._targetPath)
                for (let TT = 0; TT < dT._activeTargets.length; TT++)
                  if (dT._activeTargets[TT] === NT && void 0 !== dT._originalValue[TT]) return void(dT._originalValue[TT] && dT._originalValue[TT].clone ? this._originalValue[wT] = dT._originalValue[TT].clone() : this._originalValue[wT] = dT._originalValue[TT])
            }
          }
        }
        TT = NT.getLocalMatrix && "_matrix" === this._targetPath ? NT.getLocalMatrix() : NT[this._targetPath], TT && TT.clone ? this._originalValue[wT] = TT.clone() : this._originalValue[wT] = TT
      }
      _registerTargetForLateAnimationBinding(TT, wT) {
        const NT = TT.target;
        this._scene._registeredForLateAnimationBindings.pushNoDuplicate(NT), NT._lateAnimationHolders || (NT._lateAnimationHolders = {}), NT._lateAnimationHolders[TT.targetPath] || (NT._lateAnimationHolders[TT.targetPath] = {
          totalWeight: 0,
          totalAdditiveWeight: 0,
          animations: [],
          additiveAnimations: [],
          originalValue: wT
        }), TT.isAdditive ? (NT._lateAnimationHolders[TT.targetPath].additiveAnimations.push(TT), NT._lateAnimationHolders[TT.targetPath].totalAdditiveWeight += TT.weight) : (NT._lateAnimationHolders[TT.targetPath].animations.push(TT), NT._lateAnimationHolders[TT.targetPath].totalWeight += TT.weight)
      }
      _setValue(TT, wT, NT, dT, yT) {
        const xT = this._scene._animationWrites,
          YT = this._scene._animationWriteCount++;
        let GT = xT[YT];
        if (GT || (GT = xT[YT] = {
            runtimeAnimation: this,
            target: TT,
            weight: dT,
            additive: !1,
            blendingFactor: 1,
            mW: !1
          }), GT.runtimeAnimation = this, GT.target = TT, GT.weight = dT, GT.additive = this.isAdditive, GT.mW = !1, this._currentActiveTarget = wT, this._weight = dT, this._enableBlending && this._blendingFactor <= 1) {
          if (!this._originalBlendValue) {
            const TT = wT[this._targetPath];
            TT.clone ? this._originalBlendValue = TT.clone() : this._originalBlendValue = TT
          }
          this._originalBlendValue.m ? lT.e.AllowMatrixDecomposeForInterpolation ? this._currentValue ? rT.c.DecomposeLerpToRef(this._originalBlendValue, NT, this._blendingFactor, this._currentValue) : this._currentValue = rT.c.DecomposeLerp(this._originalBlendValue, NT, this._blendingFactor) : this._currentValue ? rT.c.LerpToRef(this._originalBlendValue, NT, this._blendingFactor, this._currentValue) : this._currentValue = rT.c.Lerp(this._originalBlendValue, NT, this._blendingFactor) : this._currentValue = lT.e._UniversalLerp(this._originalBlendValue, NT, this._blendingFactor);
          const dT = TT && TT.animationPropertiesOverride ? TT.animationPropertiesOverride.blendingSpeed : this._animation.blendingSpeed;
          GT.blendingFactor = this._blendingFactor, this._blendingFactor += dT
        } else GT.blendingFactor = 1, this._currentValue ? this._currentValue.I9 ? this._currentValue.I9(NT) : this._currentValue = NT : this._currentValue = NT?.clone ? NT.clone() : NT; - 1 !== dT ? this._registerTargetForLateAnimationBinding(this, this._originalValue[yT]) : this._animationState.Ky === lT.e.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT ? this._currentValue.addToRef ? this._currentValue.addToRef(this._originalValue[yT], wT[this._targetPath]) : wT[this._targetPath] = this._originalValue[yT] + this._currentValue : wT[this._targetPath] = this._currentValue, TT.gyT && TT.gyT(this._animation.targetProperty)
      }
      _getCorrectLoopMode() {
        if (this.Nm && this.Nm.animationPropertiesOverride) {
          return "MorphTarget" === this.Nm.getClassName?.() && null == this.Nm._animationPropertiesOverride ? this._animation.Ky : this.Nm.animationPropertiesOverride.Ky
        }
        return this._animation.Ky
      }
      goToFrame(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        const NT = this._animation.getKeys();
        TT < NT[0].frame ? TT = NT[0].frame : TT > NT[NT.length - 1].frame && (TT = NT[NT.length - 1].frame);
        const dT = this._events;
        if (dT.length)
          for (let rT = 0; rT < dT.length; rT++) dT[rT].onlyOnce || (dT[rT].isDone = dT[rT].frame < TT);
        this._currentFrame = TT;
        const yT = this._animation._interpolate(TT, this._animationState);
        this.setValue(yT, wT)
      }
      _prepareForSpeedRatioChange(TT) {
        const wT = this._previousElapsedTime * (this._animation.framePerSecond * TT) / 1e3;
        this._absoluteFrameOffset = this._previousAbsoluteFrame - wT
      }
      animate(TT, wT, NT, dT, yT) {
        let rT = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : -1;
        const xT = this._animation,
          YT = xT.targetPropertyPath;
        if (!YT || YT.length < 1) return this._stopped = !0, !1;
        let GT, oT = !0;
        const VT = this._events;
        let hT;
        if (this._coreRuntimeAnimation) hT = NT - wT, GT = this._coreRuntimeAnimation.currentFrame, this._currentFrame = GT, this._animationState.repeatCount = this._coreRuntimeAnimation._animationState.repeatCount, this._animationState.highLimitValue = this._coreRuntimeAnimation._animationState.highLimitValue, this._animationState.offsetValue = this._coreRuntimeAnimation._animationState.offsetValue, this._playbackFrom = this._coreRuntimeAnimation._playbackFrom, this._playbackTo = this._coreRuntimeAnimation._playbackTo, this._playbackFrames = this._coreRuntimeAnimation._playbackFrames, this._playbackProgress = this._coreRuntimeAnimation._playbackProgress, this._playbackJumped = this._coreRuntimeAnimation._playbackJumped, this._playbackSyncRoot = this._coreRuntimeAnimation._playbackSyncRoot;
        else {
          let rT;
          (wT < this._minFrame || wT > this._maxFrame) && (wT = this._minFrame), (NT < this._minFrame || NT > this._maxFrame) && (NT = this._maxFrame), hT = NT - wT;
          let YT = TT * (xT.framePerSecond * yT) / 1e3 + this._absoluteFrameOffset,
            mT = 0,
            WT = !1;
          const BT = dT && this._animationState.Ky === lT.e.ANIMATIONLOOPMODE_YOYO;
          if (BT) {
            const TT = (YT - wT) / hT,
              NT = Math.sin(TT * Math.PI);
            YT = Math.abs(NT) * hT + wT;
            const dT = NT >= 0 ? 1 : -1;
            this._yoyoDirection !== dT && (WT = !0), this._yoyoDirection = dT
          }
          if (this._previousElapsedTime = TT, this._previousAbsoluteFrame = YT, !dT && NT >= wT && (YT >= hT && yT > 0 || YT <= 0 && yT < 0)) oT = !1, mT = xT.evaluate(NT);
          else if (!dT && wT >= NT && (YT <= hT && yT < 0 || YT >= 0 && yT > 0)) oT = !1, mT = xT.evaluate(wT);
          else if (this._animationState.Ky !== lT.e.ANIMATIONLOOPMODE_CYCLE) {
            const TT = NT.toString() + wT.toString();
            if (!this._offsetsCache[TT]) {
              this._animationState.repeatCount = 0, this._animationState.Ky = lT.e.ANIMATIONLOOPMODE_CYCLE;
              const dT = xT._interpolate(wT, this._animationState),
                yT = xT._interpolate(NT, this._animationState);
              switch (this._animationState.Ky = this._getCorrectLoopMode(), xT.dataType) {
                case lT.e.ANIMATIONTYPE_FLOAT:
                  this._offsetsCache[TT] = yT - dT;
                  break;
                case lT.e.ANIMATIONTYPE_QUATERNION:
                case lT.e.ANIMATIONTYPE_VECTOR3:
                case lT.e.ANIMATIONTYPE_VECTOR2:
                case lT.e.ANIMATIONTYPE_SIZE:
                case lT.e.ANIMATIONTYPE_COLOR3:
                case lT.e.ANIMATIONTYPE_COLOR4:
                  this._offsetsCache[TT] = yT.subtract(dT)
              }
              this._highLimitsCache[TT] = yT
            }
            mT = this._highLimitsCache[TT], rT = this._offsetsCache[TT]
          }
          if (void 0 === rT) switch (xT.dataType) {
            case lT.e.ANIMATIONTYPE_FLOAT:
              rT = 0;
              break;
            case lT.e.ANIMATIONTYPE_QUATERNION:
              rT = lT.m;
              break;
            case lT.e.ANIMATIONTYPE_VECTOR3:
              rT = lT.u;
              break;
            case lT.e.ANIMATIONTYPE_VECTOR2:
              rT = lT.s;
              break;
            case lT.e.ANIMATIONTYPE_SIZE:
              rT = lT.p;
              break;
            case lT.e.ANIMATIONTYPE_COLOR3:
              rT = lT.f;
              break;
            case lT.e.ANIMATIONTYPE_COLOR4:
              rT = lT.i
          }
          const FT = this._host ? this._host.syncRoot : null;
          let RT, ST = this._playbackFrames,
            AT = !1;
          if (FT) {
            const TT = FT.toFrame - FT.fromFrame,
              NT = FT.masterFrame,
              dT = (NT - FT.fromFrame) / TT;
            GT = wT + hT * dT;
            const yT = FT.getAnimations()[0];
            if (yT && 0 !== TT) {
              const TT = hT * dT,
                wT = yT._playbackTo - yT._playbackFrom;
              if (0 !== wT && yT._playbackFrom <= FT.fromFrame && yT._playbackTo >= FT.toFrame) {
                ST = hT * Math.round((yT._playbackFrames - (yT._currentFrame - yT._playbackFrom)) / wT) + TT
              } else AT = (NT - this._playbackSyncMasterFrame) * (yT._playbackFrames - this._playbackSyncMasterPlayed) < 0, ST = TT;
              AT = AT || yT._playbackJumped, this._playbackSyncMasterPlayed = yT._playbackFrames, this._playbackSyncMasterFrame = NT
            }
          } else GT = YT > 0 && wT > NT || YT < 0 && wT < NT ? oT && 0 !== hT ? NT + YT % hT : wT : oT && 0 !== hT ? wT + YT % hT : NT;
          if (!BT && (yT > 0 && this.currentFrame > GT || yT < 0 && this.currentFrame < GT) || BT && WT) {
            this._onLoop();
            for (let TT = 0; TT < VT.length; TT++) VT[TT].onlyOnce || (VT[TT].isDone = !1);
            this._animationState.key = yT > 0 ? 0 : xT.getKeys().length - 1
          }
          if (this._currentFrame = GT, this._animationState.repeatCount = 0 === hT ? 0 : YT / hT | 0, this._animationState.highLimitValue = mT, this._animationState.offsetValue = rT, this._playbackFrom = wT, this._playbackTo = NT, this._playbackJumped = AT, this._playbackSyncRoot = FT, FT) RT = ST;
          else if (oT) RT = BT ? GT === wT && YT === NT ? hT : GT - wT : YT;
          else {
            const TT = 0 !== hT ? Math.floor(this._playbackFrames / hT) : 0;
            RT = (GT === NT ? TT + 1 : TT) * hT
          }
          this._playbackFrames = RT, this._playbackProgress = this._animationState.Ky === lT.e.ANIMATIONLOOPMODE_CONSTANT && this._animationState.repeatCount > 0 ? hT : RT
        }
        const mT = xT._interpolate(GT, this._animationState);
        if (this.setValue(mT, rT), VT.length)
          for (let WT = 0; WT < VT.length; WT++)
            if (hT >= 0 && GT >= VT[WT].frame && VT[WT].frame >= wT || hT < 0 && GT <= VT[WT].frame && VT[WT].frame <= wT) {
              const TT = VT[WT];
              TT.isDone || (TT.onlyOnce && (VT.splice(WT, 1), WT--), TT.isDone = !0, TT.action(GT))
            } return oT || (this._stopped = !0), oT
      }
    }
    var gT = NT(41210);
    class eT {
      get syncRoot() {
        return this._syncRoot
      }
      get masterFrame() {
        return 0 === this._runtimeAnimations.length ? 0 : this._runtimeAnimations[0].currentFrame
      }
      get weight() {
        return this._weight
      }
      set weight(TT) {
        this._weight = -1 !== TT ? Math.min(Math.max(TT, 0), 1) : -1
      }
      get speedRatio() {
        return this._speedRatio
      }
      set speedRatio(TT) {
        for (let wT = 0; wT < this._runtimeAnimations.length; wT++) {
          this._runtimeAnimations[wT]._prepareForSpeedRatioChange(TT)
        }
        this._speedRatio = TT, null !== this._goToFrame && this.goToFrame(this._goToFrame)
      }
      get elapsedTime() {
        return null === this._localDelayOffset ? 0 : this._scene._animationTime - this._localDelayOffset
      }
      constructor(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 100,
          rT = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          xT = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          YT = arguments.length > 6 ? arguments[6] : void 0,
          GT = arguments.length > 7 ? arguments[7] : void 0,
          oT = arguments.length > 8 ? arguments[8] : void 0,
          VT = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          hT = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0;
        this.target = wT, this.fromFrame = NT, this.toFrame = dT, this.loopAnimation = rT, this.onAnimationEnd = YT, this.onAnimationLoop = oT, this.isAdditive = VT, this.playOrder = hT, this._localDelayOffset = null, this._pausedDelay = null, this._manualJumpDelay = null, this._runtimeAnimations = new Array, this.Tm = !1, this._speedRatio = 1, this._weight = -1, this._previousWeight = -1, this._syncRoot = null, this._frameToSyncFromJump = null, this._goToFrame = null, this.disposeOnEnd = !0, this.animationStarted = !1, this.onAnimationEndObservable = new yT.e, this.onAnimationLoopObservable = new yT.e, this._scene = TT, GT && this.appendAnimations(wT, GT), this._speedRatio = xT, TT._activeAnimatables.push(this)
      }
      syncWith(TT) {
        if (this._syncRoot = TT, TT) {
          const TT = this._scene._activeAnimatables.indexOf(this);
          TT > -1 && (this._scene._activeAnimatables.splice(TT, 1), this._scene._activeAnimatables.push(this))
        }
        return this
      }
      getAnimations() {
        return this._runtimeAnimations
      }
      appendAnimations(TT, wT) {
        for (let NT = 0; NT < wT.length; NT++) {
          const dT = wT[NT],
            yT = new bT(TT, dT, this._scene, this);
          yT._onLoop = () => {
            this.onAnimationLoopObservable.notifyObservers(this), this.onAnimationLoop && this.onAnimationLoop()
          }, this._runtimeAnimations.push(yT)
        }
      }
      getAnimationByTargetProperty(TT) {
        const wT = this._runtimeAnimations;
        for (let NT = 0; NT < wT.length; NT++)
          if (wT[NT].animation.targetProperty === TT) return wT[NT].animation;
        return null
      }
      getRuntimeAnimationByTargetProperty(TT) {
        const wT = this._runtimeAnimations;
        for (let NT = 0; NT < wT.length; NT++)
          if (wT[NT].animation.targetProperty === TT) return wT[NT];
        return null
      }
      reset() {
        const TT = this._runtimeAnimations;
        for (let wT = 0; wT < TT.length; wT++) TT[wT].reset(!0);
        this._localDelayOffset = null, this._pausedDelay = null
      }
      enableBlending(TT) {
        const wT = this._runtimeAnimations;
        for (let NT = 0; NT < wT.length; NT++) wT[NT].animation.enableBlending = !0, wT[NT].animation.blendingSpeed = TT
      }
      disableBlending() {
        const TT = this._runtimeAnimations;
        for (let wT = 0; wT < TT.length; wT++) TT[wT].animation.enableBlending = !1
      }
      goToFrame(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const NT = this._runtimeAnimations;
        if (NT[0]) {
          const wT = NT[0].animation.framePerSecond;
          this._frameToSyncFromJump = this._frameToSyncFromJump ?? NT[0].currentFrame;
          const dT = 0 === this.speedRatio ? 0 : (TT - this._frameToSyncFromJump) / wT * 1e3 / this.speedRatio;
          this._manualJumpDelay = -dT
        }
        for (let dT = 0; dT < NT.length; dT++) NT[dT].goToFrame(TT, wT ? this._weight : -1);
        this._goToFrame = TT
      }
      get paused() {
        return this.Tm
      }
      pause() {
        this.Tm || (this.Tm = !0)
      }
      restart() {
        this.Tm = !1
      }
      _raiseOnAnimationEnd() {
        this.onAnimationEnd && this.onAnimationEnd(), this.onAnimationEndObservable.notifyObservers(this)
      }
      stop(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          dT = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (TT || wT) {
          const yT = this._scene._activeAnimatables.indexOf(this);
          if (yT > -1) {
            const rT = this._runtimeAnimations;
            for (let NT = rT.length - 1; NT >= 0; NT--) {
              const dT = rT[NT];
              TT && dT.animation.name != TT || (wT && !wT(dT.target) || (dT.dispose(), rT.splice(NT, 1)))
            }
            0 == rT.length && (NT || this._scene._activeAnimatables.splice(yT, 1), dT || this._raiseOnAnimationEnd())
          }
        } else {
          const TT = this._scene._activeAnimatables.indexOf(this);
          if (TT > -1) {
            NT || this._scene._activeAnimatables.splice(TT, 1);
            const wT = this._runtimeAnimations;
            for (let TT = 0; TT < wT.length; TT++) wT[TT].dispose();
            this._runtimeAnimations.length = 0, dT || this._raiseOnAnimationEnd()
          }
        }
      }
      async waitAsync() {
        return await new Promise((TT => {
          this.onAnimationEndObservable.add((() => {
            TT(this)
          }), void 0, void 0, this, !0)
        }))
      }
      _animate(TT) {
        if (this.Tm) return this.animationStarted = !1, null === this._pausedDelay && (this._pausedDelay = TT), !0;
        if (null === this._localDelayOffset ? (this._localDelayOffset = TT, this._pausedDelay = null) : null !== this._pausedDelay && (this._localDelayOffset += TT - this._pausedDelay, this._pausedDelay = null), null !== this._manualJumpDelay && (this._localDelayOffset += this.speedRatio < 0 ? -this._manualJumpDelay : this._manualJumpDelay, this._manualJumpDelay = null, this._frameToSyncFromJump = null), this._goToFrame = null, !eT.ProcessPausedAnimatables && 0 === this._weight && 0 === this._previousWeight) return !0;
        this._previousWeight = this._weight;
        let wT = !1;
        const NT = this._runtimeAnimations;
        let dT;
        for (dT = 0; dT < NT.length; dT++) {
          const yT = NT[dT].animate(TT - this._localDelayOffset, this.fromFrame, this.toFrame, this.loopAnimation, this._speedRatio, this._weight);
          wT = wT || yT
        }
        if (this.animationStarted = wT, !wT) {
          if (this.disposeOnEnd)
            for (dT = this._scene._activeAnimatables.indexOf(this), this._scene._activeAnimatables.splice(dT, 1), dT = 0; dT < NT.length; dT++) NT[dT].dispose();
          this._raiseOnAnimationEnd(), this.disposeOnEnd && (this.onAnimationEnd = null, this.onAnimationLoop = null, this.onAnimationLoopObservable.clear(), this.onAnimationEndObservable.clear())
        }
        return wT
      }
    }

    function LT(TT) {
      if (0 === TT.totalWeight && 0 === TT.totalAdditiveWeight) return TT.originalValue;
      let wT = 1;
      const NT = rT.j.sE[0],
        dT = rT.j.sE[1],
        yT = rT.j.Quaternion[0];
      let xT = 0;
      const YT = TT.animations[0],
        GT = TT.originalValue;
      let oT, VT = !1;
      if (TT.totalWeight < 1) oT = 1 - TT.totalWeight, GT.decompose(dT, yT, NT);
      else {
        if (xT = 1, wT = TT.totalWeight, oT = YT.weight / wT, 1 == oT) {
          if (!TT.totalAdditiveWeight) return YT.currentValue;
          VT = !0
        }
        YT.currentValue.decompose(dT, yT, NT)
      }
      if (!VT) {
        dT.scaleInPlace(oT), NT.scaleInPlace(oT), yT.scaleInPlace(oT);
        for (let YT = xT; YT < TT.animations.length; YT++) {
          const xT = TT.animations[YT];
          if (0 === xT.weight) continue;
          oT = xT.weight / wT;
          const GT = rT.j.sE[2],
            VT = rT.j.sE[3],
            hT = rT.j.Quaternion[1];
          xT.currentValue.decompose(VT, hT, GT), VT.scaleAndAddToRef(oT, dT), hT.scaleAndAddToRef(rT.d.Dot(yT, hT) > 0 ? oT : -oT, yT), GT.scaleAndAddToRef(oT, NT)
        }
        yT.normalize()
      }
      for (let mT = 0; mT < TT.additiveAnimations.length; mT++) {
        const wT = TT.additiveAnimations[mT];
        if (0 === wT.weight) continue;
        const xT = rT.j.sE[2],
          YT = rT.j.sE[3],
          GT = rT.j.Quaternion[1];
        wT.currentValue.decompose(YT, GT, xT), YT.multiplyToRef(dT, YT), rT.p.LerpToRef(dT, YT, wT.weight, dT), yT.multiplyToRef(GT, GT), rT.d.SlerpToRef(yT, GT, wT.weight, yT), xT.scaleAndAddToRef(wT.weight, NT)
      }
      const hT = YT ? YT._animationState.workValue : rT.j.Matrix[0].clone();
      return rT.c.ComposeToRef(dT, yT, NT, hT), hT
    }

    function ET(TT, wT) {
      if (0 === TT.totalWeight && 0 === TT.totalAdditiveWeight) return wT;
      const NT = TT.animations[0],
        dT = TT.originalValue;
      let yT = wT;
      if (0 === TT.totalWeight && TT.totalAdditiveWeight > 0) yT.I9(dT);
      else if (1 === TT.animations.length) {
        if (rT.d.SlerpToRef(dT, NT.currentValue, Math.min(1, TT.totalWeight), yT), 0 === TT.totalAdditiveWeight) return yT
      } else if (TT.animations.length > 1) {
        let NT, xT, YT = 1;
        if (TT.totalWeight < 1) {
          const wT = 1 - TT.totalWeight;
          NT = [], xT = [], NT.push(dT), xT.push(wT)
        } else {
          if (2 === TT.animations.length && (rT.d.SlerpToRef(TT.animations[0].currentValue, TT.animations[1].currentValue, TT.animations[1].weight / TT.totalWeight, wT), 0 === TT.totalAdditiveWeight)) return wT;
          NT = [], xT = [], YT = TT.totalWeight
        }
        for (let wT = 0; wT < TT.animations.length; wT++) {
          const dT = TT.animations[wT];
          NT.push(dT.currentValue), xT.push(dT.weight / YT)
        }
        let GT = 0;
        for (let TT = 0; TT < NT.length;) TT ? (GT += xT[TT], rT.d.SlerpToRef(yT, NT[TT], xT[TT] / GT, yT), TT++) : (rT.d.SlerpToRef(NT[TT], NT[TT + 1], xT[TT + 1] / (xT[TT] + xT[TT + 1]), wT), yT = wT, GT = xT[TT] + xT[TT + 1], TT += 2)
      }
      for (let xT = 0; xT < TT.additiveAnimations.length; xT++) {
        const wT = TT.additiveAnimations[xT];
        0 !== wT.weight && (yT.multiplyToRef(wT.currentValue, rT.j.Quaternion[0]), rT.d.SlerpToRef(yT, rT.j.Quaternion[0], wT.weight, yT))
      }
      return yT
    }

    function iT(TT, wT) {
      wT && (wT.prototype.copyAnimationRange = function(TT, wT, NT) {
        let dT = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          yT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        0 === this.animations.length && (this.animations.push(new lT.e(this.name, "_matrix", TT.animations[0].framePerSecond, lT.e.ANIMATIONTYPE_MATRIX, 0)), this.animations[0].setKeys([]));
        const rT = TT.animations[0].getRange(wT);
        if (!rT) return !1;
        const xT = rT.from,
          YT = rT.to,
          GT = TT.animations[0].getKeys(),
          oT = TT.length,
          VT = TT.getParent(),
          hT = this.getParent(),
          mT = dT && VT && oT && this.length && oT !== this.length,
          WT = mT && hT && VT ? hT.length / VT.length : 1,
          BT = dT && !hT && yT && (1 !== yT.x || 1 !== yT.y || 1 !== yT.z),
          FT = this.animations[0].getKeys();
        let RT, ST, AT;
        for (let DT = 0, MT = GT.length; DT < MT; DT++) RT = GT[DT], RT.frame >= xT && RT.frame <= YT && (dT ? (AT = RT.value.clone(), mT ? (ST = AT.getTranslation(), AT.setTranslation(ST.scaleInPlace(WT))) : BT && yT ? (ST = AT.getTranslation(), AT.setTranslation(ST.multiplyInPlace(yT))) : AT = RT.value) : AT = RT.value, FT.push({
          frame: RT.frame + NT,
          value: AT
        }));
        return this.animations[0].createRange(wT, xT + NT, YT + NT), !0
      }), TT && (TT.prototype._animate = function(TT) {
        const wT = this._animationWrites,
          NT = this._animationWriteCount;
        let dT = 0;
        for (let rT = this._animationStepWriteCount; rT < NT; rT++) {
          const TT = wT[rT];
          TT.mW && -1 === TT.weight || (TT.mW = !0, wT[rT] = wT[dT], wT[dT] = TT, dT++)
        }
        for (let rT = dT; rT < NT; rT++) {
          const TT = wT[rT];
          TT.runtimeAnimation = null, TT.target = null
        }
        if (this._animationWriteCount = dT, this._animationStepWriteCount = 0, this._animationStepEvaluated = !1, !this.animationsEnabled) return;
        const yT = gT.c.Now;
        if (!this._animationTimeLast) {
          if (this._pendingData.length > 0) return;
          this._animationTimeLast = yT
        }
        this.deltaTime = void 0 !== TT ? TT : this.useConstantAnimationDeltaTime ? 16 : (yT - this._animationTimeLast) * this.animationTimeScale, this._animationTimeLast = yT;
        const xT = this._activeAnimatables;
        if (0 === xT.length) return;
        this._animationTime += this.deltaTime;
        const YT = this._animationTime;
        this._animationStepEvaluated = !0;
        for (let rT = 0; rT < xT.length; rT++) {
          const TT = xT[rT];
          !TT._animate(YT) && TT.disposeOnEnd && rT--
        }! function(TT) {
          if (TT._registeredForLateAnimationBindings.length) {
            for (let wT = 0; wT < TT._registeredForLateAnimationBindings.length; wT++) {
              const NT = TT._registeredForLateAnimationBindings.data[wT];
              for (const TT in NT._lateAnimationHolders) {
                const wT = NT._lateAnimationHolders[TT],
                  dT = wT.animations[0],
                  yT = wT.originalValue;
                if (void 0 === yT || null === yT) continue;
                const xT = lT.e.AllowMatrixDecomposeForInterpolation && yT.m;
                let YT = NT[TT];
                if (xT) YT = LT(wT);
                else if (void 0 !== yT.w) YT = ET(wT, YT || rT.d.Identity());
                else {
                  let TT = 0,
                    NT = 1;
                  const rT = dT && dT._animationState.Ky === lT.e.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT;
                  if (wT.totalWeight < 1) YT = rT ? yT.clone ? yT.clone() : yT : dT && yT.scale ? yT.scale(1 - wT.totalWeight) : dT ? yT * (1 - wT.totalWeight) : yT.clone ? yT.clone() : yT;
                  else if (dT) {
                    NT = wT.totalWeight;
                    const xT = dT.weight / NT;
                    YT = 1 !== xT ? dT.currentValue.scale ? dT.currentValue.scale(xT) : dT.currentValue * xT : (wT.animations.length > 1 || wT.additiveAnimations.length > 0) && dT.currentValue.clone ? dT.currentValue.clone() : dT.currentValue, rT && (YT.addToRef ? YT.addToRef(yT, YT) : YT += yT), TT = 1
                  }
                  for (let dT = TT; dT < wT.animations.length; dT++) {
                    const TT = wT.animations[dT],
                      yT = TT.weight / NT;
                    yT && (TT.currentValue.scaleAndAddToRef ? TT.currentValue.scaleAndAddToRef(yT, YT) : YT += TT.currentValue * yT)
                  }
                  for (let dT = 0; dT < wT.additiveAnimations.length; dT++) {
                    const TT = wT.additiveAnimations[dT],
                      NT = TT.weight;
                    NT && (TT.currentValue.scaleAndAddToRef ? TT.currentValue.scaleAndAddToRef(NT, YT) : YT += TT.currentValue * NT)
                  }
                }
                NT[TT] = YT
              }
              NT._lateAnimationHolders = {}
            }
            TT._registeredForLateAnimationBindings.reset()
          }
        }(this), this._animationStepWriteCount = this._animationWriteCount
      }, TT.prototype.sortActiveAnimatables = function() {
        this._activeAnimatables.sort(((TT, wT) => TT.playOrder - wT.playOrder))
      }, TT.prototype.beginWeightedAnimation = function(TT, wT, NT) {
        let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          yT = arguments.length > 4 ? arguments[4] : void 0,
          rT = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          xT = arguments.length > 6 ? arguments[6] : void 0,
          YT = arguments.length > 7 ? arguments[7] : void 0,
          GT = arguments.length > 8 ? arguments[8] : void 0,
          oT = arguments.length > 9 ? arguments[9] : void 0,
          VT = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const hT = this.beginAnimation(TT, wT, NT, yT, rT, xT, YT, !1, GT, oT, VT);
        return hT.weight = dT, hT
      }, TT.prototype.beginAnimation = function(TT, wT, NT, dT) {
        let yT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
          rT = arguments.length > 5 ? arguments[5] : void 0,
          xT = arguments.length > 6 ? arguments[6] : void 0,
          YT = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          GT = arguments.length > 8 ? arguments[8] : void 0,
          oT = arguments.length > 9 ? arguments[9] : void 0,
          VT = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        if (yT < 0) {
          const TT = wT;
          wT = NT, NT = TT, yT = -yT
        }
        wT > NT && (yT = -yT), YT && this.stopAnimation(TT, void 0, GT), xT || (xT = new eT(this, TT, wT, NT, dT, yT, rT, void 0, oT, VT));
        const hT = !GT || GT(TT);
        if (TT.animations && hT && xT.appendAnimations(TT, TT.animations), TT.getAnimatables) {
          const VT = TT.getAnimatables();
          for (let TT = 0; TT < VT.length; TT++) this.beginAnimation(VT[TT], wT, NT, dT, yT, rT, xT, YT, GT, oT)
        }
        return xT.reset(), xT
      }, TT.prototype.beginHierarchyAnimation = function(TT, wT, NT, dT, yT) {
        let rT = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          xT = arguments.length > 6 ? arguments[6] : void 0,
          YT = arguments.length > 7 ? arguments[7] : void 0,
          GT = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          oT = arguments.length > 9 ? arguments[9] : void 0,
          VT = arguments.length > 11 && void 0 !== arguments[11] && arguments[11];
        const hT = TT.getDescendants(wT),
          mT = [];
        mT.push(this.beginAnimation(TT, NT, dT, yT, rT, xT, YT, GT, oT, void 0, VT));
        for (const WT of hT) mT.push(this.beginAnimation(WT, NT, dT, yT, rT, xT, YT, GT, oT, void 0, VT));
        return mT
      }, TT.prototype.beginDirectAnimation = function(TT, wT, NT, dT, yT) {
        let rT = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1;
        if (rT < 0) {
          const TT = NT;
          NT = dT, dT = TT, rT = -rT
        }
        NT > dT && (rT = -rT);
        return new eT(this, TT, NT, dT, yT, rT, arguments.length > 6 ? arguments[6] : void 0, wT, arguments.length > 7 ? arguments[7] : void 0, arguments.length > 8 && void 0 !== arguments[8] && arguments[8])
      }, TT.prototype.beginDirectHierarchyAnimation = function(TT, wT, NT, dT, yT, rT, xT, YT, GT) {
        let oT = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
        const VT = TT.getDescendants(wT),
          hT = [];
        hT.push(this.beginDirectAnimation(TT, NT, dT, yT, rT, xT, YT, GT, oT));
        for (const mT of VT) hT.push(this.beginDirectAnimation(mT, NT, dT, yT, rT, xT, YT, GT, oT));
        return hT
      }, TT.prototype.getAnimatableByTarget = function(TT) {
        for (let wT = 0; wT < this._activeAnimatables.length; wT++)
          if (this._activeAnimatables[wT].target === TT) return this._activeAnimatables[wT];
        return null
      }, TT.prototype.getAllAnimatablesByTarget = function(TT) {
        const wT = [];
        for (let NT = 0; NT < this._activeAnimatables.length; NT++) this._activeAnimatables[NT].target === TT && wT.push(this._activeAnimatables[NT]);
        return wT
      }, TT.prototype.stopAnimation = function(TT, wT, NT) {
        const dT = this.getAllAnimatablesByTarget(TT);
        for (const yT of dT) yT.stop(wT, NT)
      }, TT.prototype.stopAllAnimations = function() {
        if (this._activeAnimatables) {
          for (let TT = 0; TT < this._activeAnimatables.length; TT++) this._activeAnimatables[TT].stop(void 0, void 0, !0);
          this._activeAnimatables.length = 0
        }
        for (const TT of this.animationGroups) TT.stop()
      })
    }
    eT.ProcessPausedAnimatables = !1;
    var cT, KT = NT(41291),
      jT = NT(41544),
      PT = NT(41188);
    class qT extends jT.e {
      get _matrix() {
        return this._compose(), this._localMatrix
      }
      set _matrix(TT) {
        (TT.updateFlag !== this._localMatrix.updateFlag || this._needToCompose) && (this._needToCompose = !1, this._localMatrix.I9(TT), this._markAsDirtyAndDecompose())
      }
      constructor(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          yT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          xT = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          YT = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        super(TT, wT.dTT(), !1), this.name = TT, this.children = [], this.animations = [], this._index = null, this._scalingDeterminant = 1, this._needToDecompose = !0, this._needToCompose = !1, this._linkedTransformNode = null, this._waitingTransformNodeId = null, this._waitingTransformNodeUniqueId = null, this._skeleton = wT, this._localMatrix = dT?.clone() ?? rT.c.Identity(), this._restMatrix = yT ?? this._localMatrix.clone(), this._bindMatrix = xT ?? this._localMatrix.clone(), this._index = YT, this._absoluteMatrix = new rT.c, this._absoluteBindMatrix = new rT.c, this._absoluteInverseBindMatrix = new rT.c, this._finalMatrix = new rT.c, wT.bones.push(this), this.setParent(NT, !1), this._updateAbsoluteBindMatrices()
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
      set parent(TT) {
        this.setParent(TT)
      }
      setParent(TT) {
        let wT = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (this.parent !== TT) {
          if (this.parent) {
            const TT = this.parent.children.indexOf(this); - 1 !== TT && this.parent.children.splice(TT, 1)
          }
          this._parentNode = TT, this.parent && this.parent.children.push(this), wT && this._updateAbsoluteBindMatrices(), this.gyT()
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
      setRestMatrix(TT) {
        this._restMatrix.I9(TT)
      }
      setRestPose(TT) {
        this.setRestMatrix(TT)
      }
      getBindPose() {
        return this.getBindMatrix()
      }
      setBindMatrix(TT) {
        this.syT(TT)
      }
      setBindPose(TT) {
        this.setBindMatrix(TT)
      }
      getFinalMatrix() {
        return this._finalMatrix
      }
      getWorldMatrix() {
        return this.getFinalMatrix()
      }
      returnToRest() {
        if (this._linkedTransformNode) {
          const TT = rT.j.sE[0],
            wT = rT.j.Quaternion[0],
            NT = rT.j.sE[1];
          this.getRestMatrix().decompose(TT, wT, NT), this._linkedTransformNode.position.I9(NT), this._linkedTransformNode.rotationQuaternion = this._linkedTransformNode.rotationQuaternion ?? rT.d.Identity(), this._linkedTransformNode.rotationQuaternion.I9(wT), this._linkedTransformNode.Ih.I9(TT)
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
      linkTransformNode(TT) {
        this._linkedTransformNode && this._skeleton._numBonesWithLinkedTransformNode--, this._linkedTransformNode = TT, this._linkedTransformNode && this._skeleton._numBonesWithLinkedTransformNode++
      }
      getTransformNode() {
        return this._linkedTransformNode
      }
      get position() {
        return this._decompose(), this.WrT
      }
      set position(TT) {
        this._decompose(), this.WrT.I9(TT), this._markAsDirtyAndCompose()
      }
      get rotation() {
        return this.getRotation()
      }
      set rotation(TT) {
        this.setRotation(TT)
      }
      get rotationQuaternion() {
        return this._decompose(), this._localRotation
      }
      set rotationQuaternion(TT) {
        this.setRotationQuaternion(TT)
      }
      get Ih() {
        return this.getScale()
      }
      set Ih(TT) {
        this.setScale(TT)
      }
      get animationPropertiesOverride() {
        return this._skeleton.animationPropertiesOverride
      }
      _decompose() {
        this._needToDecompose && (this._needToDecompose = !1, this._localScaling || (this._localScaling = rT.p.Zero(), this._localRotation = rT.d.Zero(), this.WrT = rT.p.Zero()), this._localMatrix.decompose(this._localScaling, this._localRotation, this.WrT))
      }
      _compose() {
        this._needToCompose && (this._localScaling ? (this._needToCompose = !1, rT.c.ComposeToRef(this._localScaling, this._localRotation, this.WrT, this._localMatrix)) : this._needToCompose = !1)
      }
      syT(TT) {
        let wT = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          NT = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._bindMatrix.I9(TT), wT && this._updateAbsoluteBindMatrices(), NT ? this._matrix = TT : this.gyT()
      }
      _updateAbsoluteBindMatrices(TT) {
        let wT = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (TT || (TT = this._bindMatrix), this.parent ? TT.multiplyToRef(this.parent._absoluteBindMatrix, this._absoluteBindMatrix) : this._absoluteBindMatrix.I9(TT), this._absoluteBindMatrix.invertToRef(this._absoluteInverseBindMatrix), wT)
          for (let NT = 0; NT < this.children.length; NT++) this.children[NT]._updateAbsoluteBindMatrices();
        this._scalingDeterminant = this._absoluteBindMatrix.determinant() < 0 ? -1 : 1
      }
      gyT() {
        return this._currentRenderId++, this._childUpdateId++, this._skeleton._markAsDirty(), this
      }
      _markAsDirtyAndCompose() {
        this.gyT(), this._needToCompose = !0
      }
      _markAsDirtyAndDecompose() {
        this.gyT(), this._needToDecompose = !0
      }
      _updatePosition(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          NT = arguments.length > 2 ? arguments[2] : void 0,
          dT = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const yT = this.getLocalMatrix();
        if (0 == wT) dT ? (yT.addAtIndex(12, TT.x), yT.addAtIndex(13, TT.y), yT.addAtIndex(14, TT.z)) : yT.setTranslationFromFloats(TT.x, TT.y, TT.z);
        else {
          const wT = qT._TmpMats[0],
            xT = qT._TmpVecs[0];
          this.parent ? (wT.I9(this.parent.getAbsoluteMatrix()), NT && wT.multiplyToRef(NT.getWorldMatrix(), wT)) : rT.c.IdentityToRef(wT), dT && wT.setTranslationFromFloats(0, 0, 0), wT.invert(), rT.p.TransformCoordinatesToRef(TT, wT, xT), dT ? (yT.addAtIndex(12, xT.x), yT.addAtIndex(13, xT.y), yT.addAtIndex(14, xT.z)) : yT.setTranslationFromFloats(xT.x, xT.y, xT.z)
        }
        this._markAsDirtyAndDecompose()
      }
      translate(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          NT = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(TT, wT, NT, !0)
      }
      setPosition(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          NT = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(TT, wT, NT, !1)
      }
      setAbsolutePosition(TT, wT) {
        this.setPosition(TT, 1, wT)
      }
      scale(TT, wT, NT) {
        let dT = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const yT = this.getLocalMatrix(),
          xT = qT._TmpMats[0];
        rT.c.ScalingToRef(TT, wT, NT, xT), xT.multiplyToRef(yT, yT), xT.invert();
        for (const rT of this.children) {
          const dT = rT.getLocalMatrix();
          dT.multiplyToRef(xT, dT), dT.multiplyAtIndex(12, TT), dT.multiplyAtIndex(13, wT), dT.multiplyAtIndex(14, NT), rT._markAsDirtyAndDecompose()
        }
        if (this._markAsDirtyAndDecompose(), dT)
          for (const rT of this.children) rT.scale(TT, wT, NT, dT)
      }
      setScale(TT) {
        this._decompose(), this._localScaling.I9(TT), this._markAsDirtyAndCompose()
      }
      getScale() {
        return this._decompose(), this._localScaling
      }
      getScaleToRef(TT) {
        this._decompose(), TT.I9(this._localScaling)
      }
      setYawPitchRoll(TT, wT, NT) {
        let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          yT = arguments.length > 4 ? arguments[4] : void 0;
        if (0 === dT) {
          const xT = qT._TmpQuat;
          return rT.d.RotationYawPitchRollToRef(TT, wT, NT, xT), void this.setRotationQuaternion(xT, dT, yT)
        }
        const xT = qT._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(xT, yT)) return;
        const YT = qT._TmpMats[1];
        rT.c.RotationYawPitchRollToRef(TT, wT, NT, YT), xT.multiplyToRef(YT, YT), this._rotateWithMatrix(YT, dT, yT)
      }
      rotate(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          dT = arguments.length > 3 ? arguments[3] : void 0;
        const yT = qT._TmpMats[0];
        yT.setTranslationFromFloats(0, 0, 0), rT.c.RotationAxisToRef(TT, wT, yT), this._rotateWithMatrix(yT, NT, dT)
      }
      setAxisAngle(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          dT = arguments.length > 3 ? arguments[3] : void 0;
        if (0 === NT) {
          const yT = qT._TmpQuat;
          return rT.d.RotationAxisToRef(TT, wT, yT), void this.setRotationQuaternion(yT, NT, dT)
        }
        const yT = qT._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(yT, dT)) return;
        const xT = qT._TmpMats[1];
        rT.c.RotationAxisToRef(TT, wT, xT), yT.multiplyToRef(xT, xT), this._rotateWithMatrix(xT, NT, dT)
      }
      setRotation(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          NT = arguments.length > 2 ? arguments[2] : void 0;
        this.setYawPitchRoll(TT.y, TT.x, TT.z, wT, NT)
      }
      setRotationQuaternion(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          NT = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === wT) return this._decompose(), this._localRotation.I9(TT), void this._markAsDirtyAndCompose();
        const dT = qT._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(dT, NT)) return;
        const yT = qT._TmpMats[1];
        rT.c.FromQuaternionToRef(TT, yT), dT.multiplyToRef(yT, yT), this._rotateWithMatrix(yT, wT, NT)
      }
      setRotationMatrix(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          NT = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === wT) {
          const dT = qT._TmpQuat;
          return rT.d.FromRotationMatrixToRef(TT, dT), void this.setRotationQuaternion(dT, wT, NT)
        }
        const dT = qT._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(dT, NT)) return;
        const yT = qT._TmpMats[1];
        yT.I9(TT), dT.multiplyToRef(TT, yT), this._rotateWithMatrix(yT, wT, NT)
      }
      _rotateWithMatrix(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          NT = arguments.length > 2 ? arguments[2] : void 0;
        const dT = this.getLocalMatrix(),
          yT = dT.m[12],
          rT = dT.m[13],
          xT = dT.m[14],
          YT = this.getParent(),
          GT = qT._TmpMats[3],
          oT = qT._TmpMats[4];
        YT && 1 == wT ? (NT ? (GT.I9(NT.getWorldMatrix()), YT.getAbsoluteMatrix().multiplyToRef(GT, GT)) : GT.I9(YT.getAbsoluteMatrix()), oT.I9(GT), oT.invert(), dT.multiplyToRef(GT, dT), dT.multiplyToRef(TT, dT), dT.multiplyToRef(oT, dT)) : 1 == wT && NT ? (GT.I9(NT.getWorldMatrix()), oT.I9(GT), oT.invert(), dT.multiplyToRef(GT, dT), dT.multiplyToRef(TT, dT), dT.multiplyToRef(oT, dT)) : dT.multiplyToRef(TT, dT), dT.setTranslationFromFloats(yT, rT, xT), this._markAsDirtyAndDecompose()
      }
      _getAbsoluteInverseMatrixUnscaledToRef(TT, wT) {
        const NT = qT._TmpMats[2];
        return TT.I9(this.getAbsoluteMatrix()), wT ? (TT.multiplyToRef(wT.getWorldMatrix(), TT), rT.c.ScalingToRef(wT.Ih.x, wT.Ih.y, wT.Ih.z, NT)) : rT.c.IdentityToRef(NT), TT.invert(), !isNaN(TT.m[0]) && (NT.multiplyAtIndex(0, this._scalingDeterminant), TT.multiplyToRef(NT, TT), !0)
      }
      XM() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const NT = rT.p.Zero();
        return this.getPositionToRef(TT, wT, NT), NT
      }
      getPositionToRef() {
        let TT = arguments.length > 1 ? arguments[1] : void 0,
          wT = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) {
          const TT = this.getLocalMatrix();
          wT.x = TT.m[12], wT.y = TT.m[13], wT.z = TT.m[14]
        } else {
          const NT = qT._TmpMats[0].I9(this.getAbsoluteMatrix());
          TT && NT.multiplyToRef(TT.getWorldMatrix(), NT), wT.x = NT.m[12], wT.y = NT.m[13], wT.z = NT.m[14]
        }
      }
      getAbsolutePosition() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        const wT = rT.p.Zero();
        return this.getPositionToRef(1, TT, wT), wT
      }
      getAbsolutePositionToRef(TT, wT) {
        this.getPositionToRef(1, TT, wT)
      }
      computeAbsoluteMatrices() {
        if (this._compose(), this.parent) this._localMatrix.multiplyToRef(this.parent._absoluteMatrix, this._absoluteMatrix);
        else {
          this._absoluteMatrix.I9(this._localMatrix);
          const TT = this._skeleton.getPoseMatrix();
          TT && this._absoluteMatrix.multiplyToRef(TT, this._absoluteMatrix)
        }
        const TT = this.children,
          wT = TT.length;
        for (let NT = 0; NT < wT; NT++) TT[NT].computeAbsoluteMatrices()
      }
      computeAbsoluteTransforms() {
        this.computeAbsoluteMatrices()
      }
      EyT(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const NT = rT.p.Zero();
        return this.getDirectionToRef(TT, wT, NT), NT
      }
      getDirectionToRef(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          NT = arguments.length > 2 ? arguments[2] : void 0;
        const dT = qT._TmpMats[0].I9(this.getAbsoluteMatrix());
        wT && dT.multiplyToRef(wT.getWorldMatrix(), dT), rT.p.TransformNormalToRef(TT, dT, NT), NT.normalize()
      }
      getRotation() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const NT = rT.p.Zero();
        return this.getRotationToRef(TT, wT, NT), NT
      }
      getRotationToRef() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          NT = arguments.length > 2 ? arguments[2] : void 0;
        const dT = qT._TmpQuat;
        this.getRotationQuaternionToRef(TT, wT, dT), dT.toEulerAnglesToRef(NT)
      }
      getRotationQuaternion() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const NT = rT.d.Identity();
        return this.getRotationQuaternionToRef(TT, wT, NT), NT
      }
      getRotationQuaternionToRef() {
        let TT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          wT = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this._decompose(), wT.I9(this._localRotation);
        else {
          const NT = qT._TmpMats[0],
            dT = this.getAbsoluteMatrix();
          TT ? dT.multiplyToRef(TT.getWorldMatrix(), NT) : NT.I9(dT), NT.multiplyAtIndex(0, this._scalingDeterminant), NT.multiplyAtIndex(1, this._scalingDeterminant), NT.multiplyAtIndex(2, this._scalingDeterminant), NT.decompose(void 0, wT, void 0)
        }
      }
      getRotationMatrix() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          wT = arguments.length > 1 ? arguments[1] : void 0;
        const NT = rT.c.Identity();
        return this.getRotationMatrixToRef(TT, wT, NT), NT
      }
      getRotationMatrixToRef() {
        let TT = arguments.length > 1 ? arguments[1] : void 0,
          wT = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this.getLocalMatrix().getRotationMatrixToRef(wT);
        else {
          const NT = qT._TmpMats[0],
            dT = this.getAbsoluteMatrix();
          TT ? dT.multiplyToRef(TT.getWorldMatrix(), NT) : NT.I9(dT), NT.multiplyAtIndex(0, this._scalingDeterminant), NT.multiplyAtIndex(1, this._scalingDeterminant), NT.multiplyAtIndex(2, this._scalingDeterminant), NT.getRotationMatrixToRef(wT)
        }
      }
      getAbsolutePositionFromLocal(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const NT = rT.p.Zero();
        return this.getAbsolutePositionFromLocalToRef(TT, wT, NT), NT
      }
      getAbsolutePositionFromLocalToRef(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          NT = arguments.length > 2 ? arguments[2] : void 0;
        const dT = qT._TmpMats[0].I9(this.getAbsoluteMatrix());
        wT && dT.multiplyToRef(wT.getWorldMatrix(), dT), rT.p.TransformCoordinatesToRef(TT, dT, NT)
      }
      getLocalPositionFromAbsolute(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const NT = rT.p.Zero();
        return this.getLocalPositionFromAbsoluteToRef(TT, wT, NT), NT
      }
      getLocalPositionFromAbsoluteToRef(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          NT = arguments.length > 2 ? arguments[2] : void 0;
        const dT = qT._TmpMats[0].I9(this.getAbsoluteMatrix());
        wT && dT.multiplyToRef(wT.getWorldMatrix(), dT), dT.invert(), rT.p.TransformCoordinatesToRef(TT, dT, NT)
      }
      setCurrentPoseAsRest() {
        this.setRestMatrix(this.getLocalMatrix())
      }
      dispose() {
        this._linkedTransformNode = null;
        const TT = this._skeleton.bones.indexOf(this);
        if (-1 !== TT && this._skeleton.bones.splice(TT, 1), this._parentNode && this._parentNode.children) {
          const TT = this._parentNode.children,
            wT = TT.indexOf(this); - 1 !== wT && TT.splice(wT, 1)
        }
        super.dispose()
      }
    }
    qT._TmpVecs = (0, KT.e)(2, rT.p.Zero), qT._TmpQuat = rT.d.Identity(), qT._TmpMats = (0, KT.e)(5, rT.c.Identity), (cT = qT.prototype).copyAnimationRange ?? (cT.copyAnimationRange = (0, PT.k)("Bone", "copyAnimationRange"));
    var zT = NT(41400);
    let sT = !1;
    var aT = NT(41258),
      pT = NT(41627),
      nT = NT(41643),
      vT = NT(41635),
      JT = NT(41443);

    function OT(TT, wT) {
      const NT = (0, WT.n)(0, 1);
      VT.f.LerpToRef(wT.color1, wT.color2, NT, TT.color)
    }

    function CT(TT, wT) {
      wT.colorDead.subtractToRef(TT.color, wT._colorDiff), wT._colorDiff.scaleToRef(1 / TT.lifeTime, TT.colorStep)
    }

    function ZT(TT, wT) {
      TT._properties.currentColorGradient = wT._colorGradients[0], TT._properties.currentColorGradient.getColorToRef(TT.color), TT._properties.currentColor1.I9(TT.color), wT._colorGradients.length > 1 ? wT._colorGradients[1].getColorToRef(TT._properties.currentColor2) : TT._properties.currentColor2.I9(TT.color)
    }

    function IT(TT, wT) {
      const NT = wT._colorGradients;
      dT.i.GetCurrentGradient(wT._ratio, NT, ((wT, NT, dT) => {
        wT !== TT._properties.currentColorGradient && (TT._properties.currentColor1.I9(TT._properties.currentColor2), NT.getColorToRef(TT._properties.currentColor2), TT._properties.currentColorGradient = wT), VT.f.LerpToRef(TT._properties.currentColor1, TT._properties.currentColor2, dT, TT.color), TT.color.a < 0 && (TT.color.a = 0)
      }))
    }

    function tT(TT, wT) {
      TT.colorStep.scaleToRef(wT._scaledUpdateSpeed, wT._scaledColorStep), TT.color.addInPlace(wT._scaledColorStep), TT.color.a < 0 && (TT.color.a = 0)
    }

    function QT(TT, wT) {
      dT.i.GetCurrentGradient(wT._ratio, wT._angularSpeedGradients, ((wT, NT, dT) => {
        wT !== TT._properties.currentAngularSpeedGradient && (TT._properties.currentAngularSpeed1 = TT._properties.currentAngularSpeed2, TT._properties.currentAngularSpeed2 = NT.getFactor(), TT._properties.currentAngularSpeedGradient = wT), TT.angularSpeed = (0, WT.i)(TT._properties.currentAngularSpeed1, TT._properties.currentAngularSpeed2, dT)
      }))
    }

    function HT(TT, wT) {
      TT.angle += TT.angularSpeed * wT._scaledUpdateSpeed
    }

    function Tw(TT, wT) {
      wT.particleEmitterType.startDirectionFunction(wT._emitterWorldMatrix, TT.direction, TT, wT.isLocal, wT._emitterInverseWorldMatrix)
    }

    function ww(TT, wT) {
      wT.startDirectionFunction(wT._emitterWorldMatrix, TT.direction, TT, wT.isLocal)
    }

    function Nw(TT, wT) {
      TT._properties.currentVelocityGradient = wT._velocityGradients[0], TT._properties.currentVelocity1 = TT._properties.currentVelocityGradient.getFactor(), wT._velocityGradients.length > 1 ? TT._properties.currentVelocity2 = wT._velocityGradients[1].getFactor() : TT._properties.currentVelocity2 = TT._properties.currentVelocity1
    }

    function dw(TT, wT) {
      TT._properties.currentLimitVelocityGradient = wT._limitVelocityGradients[0], TT._properties.currentLimitVelocity1 = TT._properties.currentLimitVelocityGradient.getFactor(), wT._limitVelocityGradients.length > 1 ? TT._properties.currentLimitVelocity2 = wT._limitVelocityGradients[1].getFactor() : TT._properties.currentLimitVelocity2 = TT._properties.currentLimitVelocity1
    }

    function yw(TT, wT) {
      dT.i.GetCurrentGradient(wT._ratio, wT._velocityGradients, ((wT, NT, dT) => {
        wT !== TT._properties.currentVelocityGradient && (TT._properties.currentVelocity1 = TT._properties.currentVelocity2, TT._properties.currentVelocity2 = NT.getFactor(), TT._properties.currentVelocityGradient = wT), TT._properties.directionScale *= (0, WT.i)(TT._properties.currentVelocity1, TT._properties.currentVelocity2, dT)
      }))
    }

    function rw(TT, wT) {
      dT.i.GetCurrentGradient(wT._ratio, wT._limitVelocityGradients, ((NT, dT, yT) => {
        NT !== TT._properties.currentLimitVelocityGradient && (TT._properties.currentLimitVelocity1 = TT._properties.currentLimitVelocity2, TT._properties.currentLimitVelocity2 = dT.getFactor(), TT._properties.currentLimitVelocityGradient = NT);
        const rT = (0, WT.i)(TT._properties.currentLimitVelocity1, TT._properties.currentLimitVelocity2, yT);
        TT.direction.length() > rT && TT.direction.scaleInPlace(wT.limitVelocityDamping)
      }))
    }

    function xw(TT) {
      TT.direction.scaleToRef(TT._properties.directionScale, TT._properties.scaledDirection)
    }

    function Yw(TT, wT) {
      wT.particleEmitterType.startPositionFunction(wT._emitterWorldMatrix, TT.position, TT, wT.isLocal)
    }

    function Gw(TT, wT) {
      wT.startPositionFunction(wT._emitterWorldMatrix, TT.position, TT, wT.isLocal)
    }

    function ow(TT, wT) {
      TT._properties.localPosition ? TT._properties.localPosition.I9(TT.position) : TT._properties.localPosition = TT.position.clone(), rT.p.TransformCoordinatesToRef(TT._properties.localPosition, wT._emitterWorldMatrix, TT.position)
    }

    function Vw(TT, wT) {
      wT.isLocal && TT._properties.localPosition ? (TT._properties.localPosition.addInPlace(TT._properties.scaledDirection), rT.p.TransformCoordinatesToRef(TT._properties.localPosition, wT._emitterWorldMatrix, TT.position)) : TT.position.addInPlace(TT._properties.scaledDirection)
    }

    function hw(TT, wT) {
      TT._properties.currentDragGradient = wT._dragGradients[0], TT._properties.currentDrag1 = TT._properties.currentDragGradient.getFactor(), wT._dragGradients.length > 1 ? TT._properties.currentDrag2 = wT._dragGradients[1].getFactor() : TT._properties.currentDrag2 = TT._properties.currentDrag1
    }

    function mw(TT, wT) {
      dT.i.GetCurrentGradient(wT._ratio, wT._dragGradients, ((wT, NT, dT) => {
        wT !== TT._properties.currentDragGradient && (TT._properties.currentDrag1 = TT._properties.currentDrag2, TT._properties.currentDrag2 = NT.getFactor(), TT._properties.currentDragGradient = wT);
        const yT = (0, WT.i)(TT._properties.currentDrag1, TT._properties.currentDrag2, dT);
        TT._properties.scaledDirection.scaleInPlace(1 - yT)
      }))
    }

    function Ww(TT, wT) {
      TT._properties.randomNoiseCoordinates1 && TT._properties.randomNoiseCoordinates2 ? (TT._properties.randomNoiseCoordinates1.VdT(Math.random(), Math.random(), Math.random()), TT._properties.randomNoiseCoordinates2.VdT(Math.random(), Math.random(), Math.random())) : (TT._properties.randomNoiseCoordinates1 = new rT.p(Math.random(), Math.random(), Math.random()), TT._properties.randomNoiseCoordinates2 = new rT.p(Math.random(), Math.random(), Math.random()))
    }

    function Bw(TT, wT) {
      const NT = wT._noiseTextureData,
        dT = wT._noiseTextureSize;
      if (NT && dT && TT._properties.randomNoiseCoordinates1 && TT._properties.randomNoiseCoordinates2) {
        const yT = wT._fetchR(TT._properties.randomNoiseCoordinates1.x, TT._properties.randomNoiseCoordinates1.y, dT.width, dT.height, NT),
          xT = wT._fetchR(TT._properties.randomNoiseCoordinates1.z, TT._properties.randomNoiseCoordinates2.x, dT.width, dT.height, NT),
          YT = wT._fetchR(TT._properties.randomNoiseCoordinates2.y, TT._properties.randomNoiseCoordinates2.z, dT.width, dT.height, NT),
          GT = rT.j.sE[0],
          oT = rT.j.sE[1];
        GT.VdT((2 * yT - 1) * wT.noiseStrength.x, (2 * xT - 1) * wT.noiseStrength.y, (2 * YT - 1) * wT.noiseStrength.z), GT.scaleToRef(wT._tempScaledUpdateSpeed, oT), TT.direction.addInPlace(oT)
      }
    }

    function Fw(TT, wT) {
      wT.gravity.scaleToRef(wT._tempScaledUpdateSpeed, wT._scaledGravity), TT.direction.addInPlace(wT._scaledGravity)
    }

    function Rw(TT, wT) {
      TT.size = (0, WT.n)(wT.minSize, wT.maxSize), TT.scale.VdT((0, WT.n)(wT.minScaleX, wT.maxScaleX), (0, WT.n)(wT.minScaleY, wT.maxScaleY))
    }

    function Sw(TT, wT) {
      TT._properties.currentSizeGradient = wT._sizeGradients[0], TT._properties.currentSize1 = TT._properties.currentSizeGradient.getFactor(), TT.size = TT._properties.currentSize1, wT._sizeGradients.length > 1 ? TT._properties.currentSize2 = wT._sizeGradients[1].getFactor() : TT._properties.currentSize2 = TT._properties.currentSize1, TT.scale.VdT((0, WT.n)(wT.minScaleX, wT.maxScaleX), (0, WT.n)(wT.minScaleY, wT.maxScaleY))
    }

    function Aw(TT, wT) {
      const NT = wT._actualFrame / wT.targetStopDuration;
      dT.i.GetCurrentGradient(NT, wT._startSizeGradients, ((NT, dT, yT) => {
        NT !== wT._currentStartSizeGradient && (wT._currentStartSize1 = wT._currentStartSize2, wT._currentStartSize2 = dT.getFactor(), wT._currentStartSizeGradient = NT);
        const rT = (0, WT.i)(wT._currentStartSize1, wT._currentStartSize2, yT);
        TT.scale.scaleInPlace(rT)
      }))
    }

    function Dw(TT, wT) {
      dT.i.GetCurrentGradient(wT._ratio, wT._sizeGradients, ((wT, NT, dT) => {
        wT !== TT._properties.currentSizeGradient && (TT._properties.currentSize1 = TT._properties.currentSize2, TT._properties.currentSize2 = NT.getFactor(), TT._properties.currentSizeGradient = wT), TT.size = (0, WT.i)(TT._properties.currentSize1, TT._properties.currentSize2, dT)
      }))
    }

    function Mw(TT, wT) {
      TT.remapData = new rT.r(0, 1, 0, 1)
    }

    function uw(TT, wT) {
      wT._colorRemapGradients && wT._colorRemapGradients.length > 0 && dT.i.GetCurrentGradient(wT._ratio, wT._colorRemapGradients, ((wT, NT, dT) => {
        const yT = (0, WT.i)(wT.factor1, NT.factor1, dT),
          rT = (0, WT.i)(wT.factor2, NT.factor2, dT);
        TT.remapData.x = yT, TT.remapData.y = rT - yT
      })), wT._alphaRemapGradients && wT._alphaRemapGradients.length > 0 && dT.i.GetCurrentGradient(wT._ratio, wT._alphaRemapGradients, ((wT, NT, dT) => {
        const yT = (0, WT.i)(wT.factor1, NT.factor1, dT),
          rT = (0, WT.i)(wT.factor2, NT.factor2, dT);
        TT.remapData.z = yT, TT.remapData.w = rT - yT
      }))
    }

    function fw(TT, wT) {
      const NT = (0, WT.d)(wT._actualFrame / wT.targetStopDuration);
      dT.i.GetCurrentGradient(NT, wT._lifeTimeGradients, ((wT, dT) => {
        const yT = wT,
          rT = dT,
          xT = yT.getFactor(),
          YT = rT.getFactor(),
          GT = (NT - yT.gradient) / (rT.gradient - yT.gradient);
        TT.lifeTime = (0, WT.i)(xT, YT, GT)
      })), wT._emitPower = (0, WT.n)(wT.minEmitPower, wT.maxEmitPower)
    }

    function kw(TT, wT) {
      TT.lifeTime = (0, WT.n)(wT.minLifeTime, wT.maxLifeTime), wT._emitPower = (0, WT.n)(wT.minEmitPower, wT.maxEmitPower)
    }

    function Xw(TT, wT) {
      0 === wT._emitPower ? (TT._properties.initialDirection ? TT._properties.initialDirection.I9(TT.direction) : TT._properties.initialDirection = TT.direction.clone(), TT.direction.set(0, 0, 0)) : (TT._properties.initialDirection = null, TT.direction.scaleInPlace(wT._emitPower)), TT.direction.addInPlace(wT._inheritedVelocityOffset)
    }

    function Uw(TT, wT) {
      TT.angularSpeed = (0, WT.n)(wT.minAngularSpeed, wT.maxAngularSpeed), TT.angle = (0, WT.n)(wT.minInitialRotation, wT.maxInitialRotation)
    }

    function lw(TT, wT) {
      TT._properties.currentAngularSpeedGradient = wT._angularSpeedGradients[0], TT.angularSpeed = TT._properties.currentAngularSpeedGradient.getFactor(), TT._properties.currentAngularSpeed1 = TT.angularSpeed, wT._angularSpeedGradients.length > 1 ? TT._properties.currentAngularSpeed2 = wT._angularSpeedGradients[1].getFactor() : TT._properties.currentAngularSpeed2 = TT._properties.currentAngularSpeed1, TT.angle = (0, WT.n)(wT.minInitialRotation, wT.maxInitialRotation)
    }

    function bw(TT, wT) {
      TT._properties.initialStartSpriteCellId = wT.startSpriteCellID, TT._properties.initialEndSpriteCellId = wT.endSpriteCellID, TT._properties.initialSpriteCellLoop = wT.spriteCellLoop
    }

    function gw(TT, wT) {
      TT.previousItem = wT.previousItem, TT.nextItem = wT, wT.previousItem && (wT.previousItem.nextItem = TT), wT.previousItem = TT
    }

    function ew(TT, wT) {
      TT.previousItem = wT, TT.nextItem = wT.nextItem, wT.nextItem && (wT.nextItem.previousItem = TT), wT.nextItem = TT
    }

    function Lw(TT) {
      TT.previousItem && (TT.previousItem.nextItem = TT.nextItem), TT.nextItem && (TT.nextItem.previousItem = TT.previousItem)
    }
    var Ew = NT(41687);
    class iw extends kT {
      get startDirectionFunction() {
        return this._startDirectionFunction
      }
      set startDirectionFunction(TT) {
        this._startDirectionFunction !== TT && (this._startDirectionFunction = TT, this._directionCreation.process = TT ? ww : Tw)
      }
      get startPositionFunction() {
        return this._startPositionFunction
      }
      set startPositionFunction(TT) {
        this._startPositionFunction !== TT && (this._startPositionFunction = TT, this._positionCreation.process = TT ? Gw : Yw)
      }
      set onDispose(TT) {
        this._onDisposeObserver && this.hTT.remove(this._onDisposeObserver), this._onDisposeObserver = this.hTT.add(TT)
      }
      get K3() {
        return this._isDisposed
      }
      get useRampGradients() {
        return this._useRampGradients
      }
      set useRampGradients(TT) {
        this._useRampGradients !== TT && (this._useRampGradients = TT, this._resetEffect(), TT ? (this._rampCreation = {
          process: Mw,
          previousItem: null,
          nextItem: null
        }, ew(this._rampCreation, this._colorDeadCreation), this._gravityProcessing && (this._remapGradientProcessing = {
          process: uw,
          previousItem: null,
          nextItem: null
        }, ew(this._remapGradientProcessing, this._gravityProcessing))) : (Lw(this._rampCreation), Lw(this._remapGradientProcessing)))
      }
      get isLocal() {
        return this._isLocal
      }
      set isLocal(TT) {
        this._isLocal !== TT && (this._isLocal = TT, TT ? (this._isLocalCreation = {
          process: ow,
          previousItem: null,
          nextItem: null
        }, ew(this._isLocalCreation, this._positionCreation)) : Lw(this._isLocalCreation))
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
      set _isAnimationSheetEnabled(TT) {
        this._animationSheetEnabled !== TT && (this._animationSheetEnabled = TT, TT ? (this._sheetCreation = {
          process: bw,
          previousItem: null,
          nextItem: null
        }, ew(this._sheetCreation, this._colorDeadCreation)) : Lw(this._sheetCreation), this._reset())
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
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._customWrappers[TT]?.effect ?? this._customWrappers[0].effect
      }
      _getCustomDrawWrapper() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._customWrappers[TT] ?? this._customWrappers[0]
      }
      setCustomEffect(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this._customWrappers[wT] = new pT.c(this._engine), this._customWrappers[wT].effect = TT, this._customWrappers[wT].drawContext && (this._customWrappers[wT].drawContext.useInstancing = this._useInstancing)
      }
      get onBeforeDrawParticlesObservable() {
        return this._onBeforeDrawParticlesObservable || (this._onBeforeDrawParticlesObservable = new yT.e), this._onBeforeDrawParticlesObservable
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
      set noiseTexture(TT) {
        if (this.noiseTexture !== TT) {
          if (this._noiseTexture = TT, !TT) return Lw(this._noiseCreation), void Lw(this._noiseProcessing);
          this._noiseCreation = {
            process: Ww,
            previousItem: null,
            nextItem: null
          }, ew(this._noiseCreation, this._colorDeadCreation), this._noiseProcessing = {
            process: Bw,
            previousItem: null,
            nextItem: null
          }, ew(this._noiseProcessing, this._positionProcessing)
        }
      }
      constructor(TT, wT, NT) {
        let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          xT = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          YT = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .01,
          oT = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        sT || (sT = !0, iT(zT.d, qT)), (0, aT.c)(), super(TT), this._emitterInverseWorldMatrix = rT.c.Identity(), this._startDirectionFunction = null, this._startPositionFunction = null, this._inheritedVelocityOffset = new rT.p, this.hTT = new yT.e, this.onStoppedObservable = new yT.e, this.onStartedObservable = new yT.e, this._noiseTextureSize = null, this._noiseTextureData = null, this._particles = new Array, this._stockParticles = new Array, this._newPartsExcess = 0, this._vertexBuffers = {}, this._renderPassObserver = null, this._scaledColorStep = new VT.f(0, 0, 0, 0), this._colorDiff = new VT.f(0, 0, 0, 0), this._scaledGravity = rT.p.Zero(), this._currentRenderId = -1, this._useInstancing = !1, this._useFixedCapacityForSnapshot = !1, this._fixedCapacityHighWaterMark = 0, this._isDisposed = !1, this._started = !1, this._stopped = !1, this._actualFrame = 0, this._currentEmitRate1 = 0, this._currentEmitRate2 = 0, this._currentStartSize1 = 0, this._currentStartSize2 = 0, this.updateInAnimate = !0, this._rawTextureWidth = 256, this._useRampGradients = !1, this._updateQueueStart = null, this._startSizeCreation = null, this._createQueueStart = null, this._isLocal = !1, this.isGPU = !1, this._shaderLanguage = 0, this._onBeforeDrawParticlesObservable = null, this._emitFromParticle = TT => {}, this.recycleParticle = TT => {
          const wT = this._particles.pop();
          wT !== TT && wT.copyTo(TT), wT.metadata = null, this._stockParticles.push(wT)
        }, this._createParticle = () => {
          let TT;
          return 0 !== this._stockParticles.length ? (TT = this._stockParticles.pop(), TT._reset()) : TT = new UT(this), this._prepareParticle(TT), TT
        }, this.paused = !1, this._shadersLoaded = !1, this._capacity = wT, this._epsilon = YT, NT && "Scene" !== NT.getClassName() ? (this._engine = NT, this.defaultProjectionMatrix = rT.c.PerspectiveFovLH(.8, 1, .1, 100, this._engine.isNDCHalfZRange)) : (this._scene = NT || GT.e.LastCreatedScene, this._engine = this._scene.bS(), this.uniqueId = this._scene.getUniqueId(), this.layerMask = this._scene.defaultRenderableLayerMask, this._scene.GK.push(this)), this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._initShaderSourceAsync(), this._lifeTimeCreation = {
          process: kw,
          previousItem: null,
          nextItem: null
        }, this._positionCreation = {
          process: Yw,
          previousItem: null,
          nextItem: null
        }, ew(this._positionCreation, this._lifeTimeCreation), this._directionCreation = {
          process: Tw,
          previousItem: null,
          nextItem: null
        }, ew(this._directionCreation, this._positionCreation), this._emitPowerCreation = {
          process: Xw,
          previousItem: null,
          nextItem: null
        }, ew(this._emitPowerCreation, this._directionCreation), this._sizeCreation = {
          process: Rw,
          previousItem: null,
          nextItem: null
        }, ew(this._sizeCreation, this._emitPowerCreation), this._angleCreation = {
          process: Uw,
          previousItem: null,
          nextItem: null
        }, ew(this._angleCreation, this._sizeCreation), this._colorCreation = {
          process: OT,
          previousItem: null,
          nextItem: null
        }, ew(this._colorCreation, this._angleCreation), this._colorDeadCreation = {
          process: CT,
          previousItem: null,
          nextItem: null
        }, ew(this._colorDeadCreation, this._colorCreation), this._createQueueStart = this._lifeTimeCreation, oT || (this._colorProcessing = {
          process: tT,
          previousItem: null,
          nextItem: null
        }, this._angularSpeedProcessing = {
          process: HT,
          previousItem: null,
          nextItem: null
        }, ew(this._angularSpeedProcessing, this._colorProcessing), this._directionProcessing = {
          process: xw,
          previousItem: null,
          nextItem: null
        }, ew(this._directionProcessing, this._angularSpeedProcessing), this._positionProcessing = {
          process: Vw,
          previousItem: null,
          nextItem: null
        }, ew(this._positionProcessing, this._directionProcessing), this._gravityProcessing = {
          process: Fw,
          previousItem: null,
          nextItem: null
        }, ew(this._gravityProcessing, this._positionProcessing), this._updateQueueStart = this._colorProcessing), this._isAnimationSheetEnabled = xT, this._attachImageProcessingConfiguration(null), this._customWrappers = {
          0: new pT.c(this._engine)
        }, this._customWrappers[0].effect = dT, this._drawWrappers = [], this._useInstancing = this._engine.getCaps().instancedArrays, this._createIndexBuffer(), this._createVertexBuffers(), this.particleEmitterType = new hT.e, this.updateFunction = TT => {
          this.noiseTexture && (this._noiseTextureSize = this.noiseTexture.getSize(), this.noiseTexture.getContent()?.then((TT => {
            this._noiseTextureData = TT
          })));
          const wT = TT === this._particles;
          for (let NT = 0; NT < TT.length; NT++) {
            const dT = TT[NT];
            this._tempScaledUpdateSpeed = this._scaledUpdateSpeed;
            const yT = dT.age;
            if (dT.age += this._tempScaledUpdateSpeed, dT.age > dT.lifeTime) {
              const TT = dT.age - yT,
                wT = dT.lifeTime - yT;
              this._tempScaledUpdateSpeed = wT * this._tempScaledUpdateSpeed / TT, dT.age = dT.lifeTime
            }
            this._ratio = dT.age / dT.lifeTime, dT._properties.directionScale = this._tempScaledUpdateSpeed;
            let rT = this._updateQueueStart;
            for (; rT;) rT.process(dT, this), rT = rT.nextItem;
            if (this._isAnimationSheetEnabled && !oT && dT.updateCellIndex(), dT._inheritParticleInfoToSubEmitters(), dT.age >= dT.lifeTime) {
              if (this._emitFromParticle(dT), dT._properties.attachedSubEmitters) {
                for (const TT of dT._properties.attachedSubEmitters) TT.particleSystem.disposeOnStop = !0, TT.particleSystem.stop();
                dT._properties.attachedSubEmitters = null
              }
              this.recycleParticle(dT), wT && NT--
            } else;
          }
        }
      }
      serialize(TT) {
        throw new Error("Method not implemented.")
      }
      clone(TT, wT) {
        throw new Error("Method not implemented.")
      }
      _syncLifeTimeCreation() {
        this.targetStopDuration && this._lifeTimeGradients && this._lifeTimeGradients.length > 0 ? this._lifeTimeCreation.process = fw : this._lifeTimeCreation.process = kw
      }
      _syncStartSizeCreation() {
        this._startSizeGradients && this._startSizeGradients[0] && this.targetStopDuration ? this._startSizeCreation || (this._startSizeCreation = {
          process: Aw,
          previousItem: null,
          nextItem: null
        }, ew(this._startSizeCreation, this._sizeCreation)) : this._startSizeCreation && (Lw(this._startSizeCreation), this._startSizeCreation = null)
      }
      get targetStopDuration() {
        return this._targetStopDuration
      }
      set targetStopDuration(TT) {
        this.targetStopDuration !== TT && (this._targetStopDuration = TT, this._syncLifeTimeCreation(), this._syncStartSizeCreation())
      }
      addLifeTimeGradient(TT, wT, NT) {
        return this._lifeTimeGradients || (this._lifeTimeGradients = []), this._addFactorGradient(this._lifeTimeGradients, TT, wT, NT), this._syncLifeTimeCreation(), this
      }
      removeLifeTimeGradient(TT) {
        return this._removeFactorGradient(this._lifeTimeGradients, TT), this._syncLifeTimeCreation(), this
      }
      addSizeGradient(TT, wT, NT) {
        return this._sizeGradients || (this._sizeGradients = []), 0 === this._sizeGradients.length && (this._sizeCreation.process = Sw, this._sizeGradientProcessing = {
          process: Dw,
          previousItem: null,
          nextItem: null
        }, gw(this._sizeGradientProcessing, this._gravityProcessing)), this._addFactorGradient(this._sizeGradients, TT, wT, NT), this
      }
      removeSizeGradient(TT) {
        return this._removeFactorGradient(this._sizeGradients, TT), 0 === this._sizeGradients?.length && (Lw(this._sizeGradientProcessing), this._sizeCreation.process = Rw), this
      }
      addColorRemapGradient(TT, wT, NT) {
        return this._colorRemapGradients || (this._colorRemapGradients = []), this._addFactorGradient(this._colorRemapGradients, TT, wT, NT), this
      }
      removeColorRemapGradient(TT) {
        return this._removeFactorGradient(this._colorRemapGradients, TT), this
      }
      addAlphaRemapGradient(TT, wT, NT) {
        return this._alphaRemapGradients || (this._alphaRemapGradients = []), this._addFactorGradient(this._alphaRemapGradients, TT, wT, NT), this
      }
      removeAlphaRemapGradient(TT) {
        return this._removeFactorGradient(this._alphaRemapGradients, TT), this
      }
      addAngularSpeedGradient(TT, wT, NT) {
        return this._angularSpeedGradients || (this._angularSpeedGradients = []), 0 === this._angularSpeedGradients.length && (this._angleCreation.process = lw, this._angularSpeedGradientProcessing = {
          process: QT,
          previousItem: null,
          nextItem: null
        }, gw(this._angularSpeedGradientProcessing, this._angularSpeedProcessing)), this._addFactorGradient(this._angularSpeedGradients, TT, wT, NT), this
      }
      removeAngularSpeedGradient(TT) {
        return this._removeFactorGradient(this._angularSpeedGradients, TT), 0 === this._angularSpeedGradients?.length && (this._angleCreation.process = Uw, Lw(this._angularSpeedGradientProcessing)), this
      }
      addVelocityGradient(TT, wT, NT) {
        return this._velocityGradients || (this._velocityGradients = []), 0 === this._velocityGradients.length && (this._velocityCreation = {
          process: Nw,
          previousItem: null,
          nextItem: null
        }, ew(this._velocityCreation, this._angleCreation), this._velocityGradientProcessing = {
          process: yw,
          previousItem: null,
          nextItem: null
        }, gw(this._velocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._velocityGradients, TT, wT, NT), this
      }
      removeVelocityGradient(TT) {
        return this._removeFactorGradient(this._velocityGradients, TT), 0 === this._velocityGradients?.length && (Lw(this._velocityCreation), Lw(this._velocityGradientProcessing)), this
      }
      addLimitVelocityGradient(TT, wT, NT) {
        return this._limitVelocityGradients || (this._limitVelocityGradients = []), 0 === this._limitVelocityGradients.length && (this._limitVelocityCreation = {
          process: dw,
          previousItem: null,
          nextItem: null
        }, ew(this._limitVelocityCreation, this._angleCreation), this._limitVelocityGradientProcessing = {
          process: rw,
          previousItem: null,
          nextItem: null
        }, ew(this._limitVelocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._limitVelocityGradients, TT, wT, NT), this
      }
      removeLimitVelocityGradient(TT) {
        return this._removeFactorGradient(this._limitVelocityGradients, TT), 0 === this._limitVelocityGradients?.length && (Lw(this._limitVelocityCreation), Lw(this._limitVelocityGradientProcessing)), this
      }
      addDragGradient(TT, wT, NT) {
        return this._dragGradients || (this._dragGradients = []), 0 === this._dragGradients.length && (this._dragCreation = {
          process: hw,
          previousItem: null,
          nextItem: null
        }, gw(this._dragCreation, this._colorDeadCreation), this._dragGradientProcessing = {
          process: mw,
          previousItem: null,
          nextItem: null
        }, gw(this._dragGradientProcessing, this._positionProcessing)), this._addFactorGradient(this._dragGradients, TT, wT, NT), this
      }
      removeDragGradient(TT) {
        return this._removeFactorGradient(this._dragGradients, TT), 0 === this._dragGradients?.length && (Lw(this._dragCreation), Lw(this._dragGradientProcessing)), this
      }
      addStartSizeGradient(TT, wT, NT) {
        return this._startSizeGradients || (this._startSizeGradients = []), this._addFactorGradient(this._startSizeGradients, TT, wT, NT), this._syncStartSizeCreation(), this
      }
      removeStartSizeGradient(TT) {
        return this._removeFactorGradient(this._startSizeGradients, TT), this._syncStartSizeCreation(), this
      }
      _createRampGradientTexture() {
        if (!this._rampGradients || !this._rampGradients.length || this._rampGradientsTexture || !this._scene) return;
        const TT = new Uint8Array(4 * this._rawTextureWidth),
          wT = VT.j.Color3[0];
        for (let NT = 0; NT < this._rawTextureWidth; NT++) {
          const yT = NT / this._rawTextureWidth;
          dT.i.GetCurrentGradient(yT, this._rampGradients, ((dT, yT, rT) => {
            VT.d.LerpToRef(dT.color, yT.color, rT, wT), TT[4 * NT] = 255 * wT.r, TT[4 * NT + 1] = 255 * wT.g, TT[4 * NT + 2] = 255 * wT.b, TT[4 * NT + 3] = 255
          }))
        }
        this._rampGradientsTexture = YT.d.CreateRGBATexture(TT, this._rawTextureWidth, 1, this._scene, !1, !1, 1)
      }
      getRampGradients() {
        return this._rampGradients
      }
      forceRefreshGradients() {
        this._syncRampGradientTexture()
      }
      _syncRampGradientTexture() {
        this._rampGradients && (this._rampGradients.sort(((TT, wT) => TT.gradient < wT.gradient ? -1 : TT.gradient > wT.gradient ? 1 : 0)), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._createRampGradientTexture())
      }
      addRampGradient(TT, wT) {
        this._rampGradients || (this._rampGradients = []);
        const NT = new dT.d(TT, wT);
        return this._rampGradients.push(NT), this._syncRampGradientTexture(), this
      }
      removeRampGradient(TT) {
        return this._removeGradientAndTexture(TT, this._rampGradients, this._rampGradientsTexture), this._rampGradientsTexture = null, this._rampGradients && this._rampGradients.length > 0 && this._createRampGradientTexture(), this
      }
      addColorGradient(TT, wT, NT) {
        this._colorGradients || (this._colorGradients = []), 0 === this._colorGradients.length && (this._colorCreation.process = ZT, this._colorProcessing.process = IT);
        const yT = new dT.b(TT, wT, NT);
        return this._colorGradients.push(yT), this._colorGradients.sort(((TT, wT) => TT.gradient < wT.gradient ? -1 : TT.gradient > wT.gradient ? 1 : 0)), this
      }
      removeColorGradient(TT) {
        if (!this._colorGradients) return this;
        let wT = 0;
        for (const NT of this._colorGradients) {
          if (NT.gradient === TT) {
            this._colorGradients.splice(wT, 1);
            break
          }
          wT++
        }
        return 0 === this._colorGradients.length && (this._colorCreation.process = OT, this._colorProcessing.process = tT), this
      }
      resetDrawCache() {
        if (this._drawWrappers) {
          for (const TT of this._drawWrappers)
            if (TT)
              for (const wT of TT) wT?.dispose();
          this._drawWrappers = []
        }
      }
      _fetchR(TT, wT, NT, dT, yT) {
        return yT[4 * (((TT = .5 * Math.abs(TT) + .5) * NT % NT | 0) + ((wT = .5 * Math.abs(wT) + .5) * dT % dT | 0) * NT)] / 255
      }
      _reset() {
        this._resetEffect()
      }
      _resetEffect() {
        this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayObject = null), this._createVertexBuffers()
      }
      _createVertexBuffers() {
        this._vertexBufferSize = this._useInstancing ? 10 : 12, this._isAnimationSheetEnabled && (this._vertexBufferSize += 1), this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexBufferSize += 3), this._useRampGradients && (this._vertexBufferSize += 4);
        const TT = this._engine,
          wT = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
        this._vertexData = new Float32Array(this._capacity * wT), this._vertexBuffer = new xT.d(TT, this._vertexData, !0, wT);
        let NT = 0;
        const dT = this._vertexBuffer.createVertexBuffer(xT.j.PositionKind, NT, 3, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[xT.j.PositionKind] = dT, NT += 3;
        const yT = this._vertexBuffer.createVertexBuffer(xT.j.ColorKind, NT, 4, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[xT.j.ColorKind] = yT, NT += 4;
        const rT = this._vertexBuffer.createVertexBuffer("angle", NT, 1, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.angle = rT, NT += 1;
        const YT = this._vertexBuffer.createVertexBuffer("size", NT, 2, this._vertexBufferSize, this._useInstancing);
        if (this._vertexBuffers.size = YT, NT += 2, this._isAnimationSheetEnabled) {
          const TT = this._vertexBuffer.createVertexBuffer("cellIndex", NT, 1, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.cellIndex = TT, NT += 1
        }
        if (!this._isBillboardBased || 8 === this.billboardMode || 9 === this.billboardMode) {
          const TT = this._vertexBuffer.createVertexBuffer("direction", NT, 3, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.direction = TT, NT += 3
        }
        if (this._useRampGradients) {
          const TT = this._vertexBuffer.createVertexBuffer("remapData", NT, 4, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.remapData = TT, NT += 4
        }
        let GT;
        if (this._useInstancing) {
          const wT = new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]);
          this._spriteBuffer = new xT.d(TT, wT, !1, 2), GT = this._spriteBuffer.createVertexBuffer("offset", 0, 2)
        } else GT = this._vertexBuffer.createVertexBuffer("offset", NT, 2, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.offset = GT, this.resetDrawCache()
      }
      _createIndexBuffer() {
        if (this._useInstancing) return void(this._linesIndexBufferUseInstancing = this._engine.createIndexBuffer(new Uint32Array([0, 1, 1, 3, 3, 2, 2, 0, 0, 3])));
        const TT = [],
          wT = [];
        let NT = 0;
        for (let dT = 0; dT < this._capacity; dT++) TT.push(NT), TT.push(NT + 1), TT.push(NT + 2), TT.push(NT), TT.push(NT + 2), TT.push(NT + 3), wT.push(NT, NT + 1, NT + 1, NT + 2, NT + 2, NT + 3, NT + 3, NT, NT, NT + 3), NT += 4;
        this._indexBuffer = this._engine.createIndexBuffer(TT), this._linesIndexBuffer = this._engine.createIndexBuffer(wT)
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
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
        if (!this.targetStopDuration && this._hasTargetStopDurationDependantGradient()) throw "Particle system started with a targetStopDuration dependant gradient (eg. startSizeGradients) but no targetStopDuration set";
        if (TT) return this.startDelay = TT, void setTimeout((() => {
          this.start(0)
        }), TT);
        if (this._started = !0, this._stopped = !1, this._actualFrame = 0, this._preStart(), this._emitRateGradients && (this._emitRateGradients.length > 0 && (this._currentEmitRateGradient = this._emitRateGradients[0], this._currentEmitRate1 = this._currentEmitRateGradient.getFactor(), this._currentEmitRate2 = this._currentEmitRate1), this._emitRateGradients.length > 1 && (this._currentEmitRate2 = this._emitRateGradients[1].getFactor())), this._startSizeGradients && (this._startSizeGradients.length > 0 && (this._currentStartSizeGradient = this._startSizeGradients[0], this._currentStartSize1 = this._currentStartSizeGradient.getFactor(), this._currentStartSize2 = this._currentStartSize1), this._startSizeGradients.length > 1 && (this._currentStartSize2 = this._startSizeGradients[1].getFactor())), this.preWarmCycles) {
          -1 !== this.emitter?.getClassName().indexOf("Mesh") && this.emitter.computeWorldMatrix(!0), this._scene?.updateTransformMatrix();
          const TT = this.noiseTexture;
          if (TT && TT.onGeneratedObservable) TT.onGeneratedObservable.addOnce((() => {
            setTimeout((() => {
              for (let wT = 0; wT < this.preWarmCycles; wT++) this.animate(!0), TT.render()
            }))
          }));
          else
            for (let wT = 0; wT < this.preWarmCycles; wT++) this.animate(!0)
        }
        this.beginAnimationOnStart && this.animations && this.animations.length > 0 && this._scene && this._scene.beginAnimation(this, this.beginAnimationFrom, this.beginAnimationTo, this.beginAnimationLoop), this.onStartedObservable.notifyObservers(this)
      }
      stop() {
        let TT = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._stopped || (this.onStoppedObservable.notifyObservers(this), this._stopped = !0, this._postStop(TT))
      }
      _postStop(TT) {}
      reset() {
        this._stockParticles.length = 0, this._particles.length = 0
      }
      _appendParticleVertex(TT, wT, NT, dT) {
        let yT = TT * this._vertexBufferSize;
        const xT = rT.j.sE[0].I9(this._scene?.floatingOriginOffset || rT.p.ZeroReadOnly);
        if (this._vertexData[yT++] = wT.position.x + this.worldOffset.x - xT.x, this._vertexData[yT++] = wT.position.y + this.worldOffset.y - xT.y, this._vertexData[yT++] = wT.position.z + this.worldOffset.z - xT.z, this._vertexData[yT++] = wT.color.r, this._vertexData[yT++] = wT.color.g, this._vertexData[yT++] = wT.color.b, this._vertexData[yT++] = wT.color.a, this._vertexData[yT++] = wT.angle, this._vertexData[yT++] = wT.scale.x * wT.size, this._vertexData[yT++] = wT.scale.y * wT.size, this._isAnimationSheetEnabled && (this._vertexData[yT++] = wT.cellIndex), this._isBillboardBased) 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexData[yT++] = wT.direction.x, this._vertexData[yT++] = wT.direction.y, this._vertexData[yT++] = wT.direction.z);
        else if (wT._properties.initialDirection) {
          let TT = wT._properties.initialDirection;
          this.isLocal && (rT.p.TransformNormalToRef(TT, this._emitterWorldMatrix, rT.j.sE[0]), TT = rT.j.sE[0]), 0 === TT.x && 0 === TT.z && (TT.x = .001), this._vertexData[yT++] = TT.x, this._vertexData[yT++] = TT.y, this._vertexData[yT++] = TT.z
        } else {
          let TT = wT.direction;
          this.isLocal && (rT.p.TransformNormalToRef(TT, this._emitterWorldMatrix, rT.j.sE[0]), TT = rT.j.sE[0]), 0 === TT.x && 0 === TT.z && (TT.x = .001), this._vertexData[yT++] = TT.x, this._vertexData[yT++] = TT.y, this._vertexData[yT++] = TT.z
        }
        this._useRampGradients && wT.remapData && (this._vertexData[yT++] = wT.remapData.x, this._vertexData[yT++] = wT.remapData.y, this._vertexData[yT++] = wT.remapData.z, this._vertexData[yT++] = wT.remapData.w), this._useInstancing || (this._isAnimationSheetEnabled && (0 === NT ? NT = this._epsilon : 1 === NT && (NT = 1 - this._epsilon), 0 === dT ? dT = this._epsilon : 1 === dT && (dT = 1 - this._epsilon)), this._vertexData[yT++] = NT, this._vertexData[yT] = dT)
      }
      _prepareParticle(TT) {}
      _createNewOnes(TT) {
        let wT;
        for (let NT = 0; NT < TT && this._particles.length !== this._capacity; NT++) {
          wT = this._createParticle(), this._particles.push(wT);
          let TT = this._createQueueStart;
          for (; TT;) TT.process(wT, this), TT = TT.nextItem;
          wT._inheritParticleInfoToSubEmitters()
        }
      }
      _update(TT) {
        if (this._alive = this._particles.length > 0, this.emitter.position) {
          const TT = this.emitter;
          this._emitterWorldMatrix = TT.getWorldMatrix()
        } else {
          const TT = this.emitter;
          this._emitterWorldMatrix = rT.c.Translation(TT.x, TT.y, TT.z)
        }
        this._emitterWorldMatrix.invertToRef(this._emitterInverseWorldMatrix), this.updateFunction(this._particles), this._createNewOnes(TT)
      }
      static _GetAttributeNamesOrOptions() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          NT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const dT = [xT.j.PositionKind, xT.j.ColorKind, "angle", "offset", "size"];
        return TT && dT.push("cellIndex"), wT || dT.push("direction"), NT && dT.push("remapData"), dT
      }
      static _GetEffectCreationOptions() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          NT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const dT = ["invView", "view", "projection", "textureMask", "translationPivot", "eyePosition"];
        return (0, nT.c)(dT), TT && dT.push("particlesInfos"), wT && dT.push("logarithmicDepthConstant"), NT && (dT.push("vFogInfos"), dT.push("vFogColor")), dT
      }
      fillDefines(TT, wT) {
        let NT = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._scene && ((0, nT.k)(this, this._scene, TT), this.applyFog && this._scene.fogEnabled && 0 !== this._scene.fogMode && TT.push("#define FOG")), this._isAnimationSheetEnabled && TT.push("#define ANIMATESHEET"), this.useLogarithmicDepth && TT.push("#define LOGARITHMICDEPTH"), wT === kT.BLENDMODE_MULTIPLY && TT.push("#define BLENDMULTIPLYMODE"), this.isLocal && TT.push("#define LOCAL"), this._useRampGradients && TT.push("#define RAMPGRADIENT"), this._isBillboardBased) switch (TT.push("#define BILLBOARD"), this.billboardMode) {
          case 2:
            TT.push("#define BILLBOARDY");
            break;
          case 8:
          case 9:
            TT.push("#define BILLBOARDSTRETCHED"), 9 === this.billboardMode && TT.push("#define BILLBOARDSTRETCHED_LOCAL");
            break;
          case 7:
            TT.push("#define BILLBOARDMODE_ALL")
        }
        NT && this._imageProcessingConfiguration && (this._imageProcessingConfiguration.prepareDefines(this._imageProcessingConfigurationDefines), TT.push(this._imageProcessingConfigurationDefines.toString()))
      }
      fillUniformsAttributesAndSamplerNames(TT, wT, NT) {
        wT.push(...iw._GetAttributeNamesOrOptions(this._isAnimationSheetEnabled, this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode, this._useRampGradients)), TT.push(...iw._GetEffectCreationOptions(this._isAnimationSheetEnabled, this.useLogarithmicDepth, this.applyFog)), NT.push("diffuseSampler", "rampSampler"), this._imageProcessingConfiguration && ((0, JT.f)(TT, this._imageProcessingConfigurationDefines), (0, JT.d)(NT, this._imageProcessingConfigurationDefines))
      }
      _getWrapper(TT) {
        var wT;
        const NT = this._getCustomDrawWrapper(TT);
        if (NT?.effect) return NT;
        const dT = [];
        this.fillDefines(dT, TT);
        const rT = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          xT = Ew.b._PrepareStringDefines(rT, dT),
          YT = xT ? Ew.b.GetConfiguration(rT) : void 0;
        let GT = this._drawWrappers[rT];
        GT || (GT = this._drawWrappers[rT] = [], 0 === rT || this._renderPassObserver || (this._renderPassObserver = ((wT = this._engine)._onReleaseRenderPassObservable ?? (wT._onReleaseRenderPassObservable = new yT.e)).add((TT => {
          const wT = this._drawWrappers[TT];
          if (wT) {
            for (const TT of wT) TT?.dispose();
            delete this._drawWrappers[TT]
          }
        }))));
        let oT = GT[TT];
        oT || (oT = new pT.c(this._engine), oT.drawContext && (oT.drawContext.useInstancing = this._useInstancing), GT[TT] = oT);
        const VT = dT.join("\n");
        if (oT.defines !== VT) {
          const TT = [],
            wT = [],
            NT = [];
          this.fillUniformsAttributesAndSamplerNames(wT, TT, NT), xT && (wT.push("cameraInfo", "objectId", "meshBlendTag", "geometryZeroAlphaDiscard"), this.isLocal && void 0 !== YT?.defines.PREPASS_LOCAL_POSITION_INDEX && wT.push("inverseEmitterWM", "geometryWorldOffset")), oT.setEffect(this._engine.createEffect("particles", {
            attributes: TT,
            uniformsNames: wT,
            samplers: NT,
            defines: VT,
            shaderLanguage: this._shaderLanguage,
            multiTarget: xT,
            indexParameters: xT ? {
              buffersCount: YT?._mrtCount ?? 0
            } : void 0
          }, this._engine), VT)
        }
        return oT
      }
      _bindGeometryRendering(TT) {
        const wT = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          NT = Ew.b.GetConfiguration(wT);
        if (!NT?._defines) return;
        TT.setFloat("objectId", 0), TT.setInt("meshBlendTag", 0);
        const dT = this._scene?.activeCamera;
        if (TT.setFloat2("cameraInfo", dT?.minZ ?? 0, dT?.maxZ ?? 1), this.isLocal && void 0 !== NT.defines.PREPASS_LOCAL_POSITION_INDEX) {
          TT.setMatrix("inverseEmitterWM", this._emitterInverseWorldMatrix);
          const wT = this.worldOffset.subtractToRef(this._scene?.floatingOriginOffset || rT.p.ZeroReadOnly, rT.j.sE[0]);
          TT.setVector3("geometryWorldOffset", wT)
        }
      }
      animate() {
        let TT, wT = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._started && !this.paused) {
          if (!wT && this._scene) {
            if (!this.isReady()) return;
            if (this._currentRenderId === this._scene.getFrameId()) return;
            this._currentRenderId = this._scene.getFrameId()
          }
          if (this._scaledUpdateSpeed = this.updateSpeed * (wT ? this.preWarmStepOffset : this._scene?.getAnimationRatio() || 1), this.manualEmitCount > -1) TT = this.manualEmitCount, this._newPartsExcess = 0, this.manualEmitCount = 0;
          else {
            const wT = this._calculateEmitRate();
            TT = wT * this._scaledUpdateSpeed | 0, this._newPartsExcess += wT * this._scaledUpdateSpeed - TT
          }
          if (this._newPartsExcess > 1 && (TT += this._newPartsExcess | 0, this._newPartsExcess -= this._newPartsExcess | 0), this._alive = !1, this._stopped ? TT = 0 : (this._actualFrame += this._scaledUpdateSpeed, this.targetStopDuration && this._actualFrame >= this.targetStopDuration && this.stop()), this._update(TT), this._stopped && (this._alive || (this._started = !1, this.onAnimationEnd && this.onAnimationEnd(), this.disposeOnStop && this._scene && this._scene._toBeDisposed.push(this))), !wT) {
            let TT = 0;
            for (let wT = 0; wT < this._particles.length; wT++) {
              const NT = this._particles[wT];
              this._appendParticleVertices(TT, NT), TT += this._useInstancing ? 1 : 4
            }
            if (this._vertexBuffer)
              if (this._useFixedCapacityForSnapshot) {
                const TT = this._vertexBufferSize * (this._useInstancing ? 1 : 4),
                  wT = this._particles.length;
                wT < this._fixedCapacityHighWaterMark && this._vertexData.fill(0, wT * TT, this._fixedCapacityHighWaterMark * TT), this._fixedCapacityHighWaterMark = wT, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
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
        const TT = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
        this._vertexData.fill(0, 0, this._fixedCapacityHighWaterMark * TT), this._fixedCapacityHighWaterMark = 0, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
      }
      _calculateEmitRate() {
        let TT = this.emitRate;
        if (this._emitRateGradients && this._emitRateGradients.length > 0 && this.targetStopDuration) {
          const wT = this._actualFrame / this.targetStopDuration;
          dT.i.GetCurrentGradient(wT, this._emitRateGradients, ((wT, NT, dT) => {
            wT !== this._currentEmitRateGradient && (this._currentEmitRate1 = this._currentEmitRate2, this._currentEmitRate2 = NT.getFactor(), this._currentEmitRateGradient = wT), TT = (0, WT.i)(this._currentEmitRate1, this._currentEmitRate2, dT)
          }))
        }
        return TT
      }
      _appendParticleVertices(TT, wT) {
        this._appendParticleVertex(TT++, wT, 0, 0), this._useInstancing || (this._appendParticleVertex(TT++, wT, 1, 0), this._appendParticleVertex(TT++, wT, 1, 1), this._appendParticleVertex(TT, wT, 0, 1))
      }
      rebuild() {
        this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._createIndexBuffer(), this._spriteBuffer?._rebuild(), this._createVertexBuffers(), this.resetDrawCache()
      }
      async _initShaderSourceAsync() {
        this._engine.isWebGPU && !iw.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([NT.e(372).then((() => NT(66619))), NT.e(367).then((() => NT(66624)))])) : await Promise.all([NT.e(362).then((() => NT(66626))), Promise.all([NT.e(357), NT.e(694)]).then((() => NT(66634)))]), this._shadersLoaded = !0
      }
      isReady() {
        if (!this._shadersLoaded) return !1;
        if (!this.emitter || this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady() || !this.particleTexture || !this.particleTexture.isReady()) return !1;
        if (this.blendMode !== kT.BLENDMODE_MULTIPLYADD) {
          if (!this._getWrapper(this.blendMode).effect.isReady()) return !1
        } else {
          if (!this._getWrapper(kT.BLENDMODE_MULTIPLY).effect.isReady()) return !1;
          if (!this._getWrapper(kT.BLENDMODE_ADD).effect.isReady()) return !1
        }
        return !0
      }
      _render(TT) {
        const wT = this._getWrapper(TT),
          NT = wT.effect,
          dT = this._engine;
        dT.enableEffect(wT);
        const yT = this.defaultViewMatrix ?? this._scene.getViewMatrix();
        NT.setTexture("diffuseSampler", this.particleTexture), NT.setMatrix("view", yT);
        const xT = this.defaultProjectionMatrix ?? this._scene.getProjectionMatrix();
        if (NT.setMatrix("projection", xT), this._isAnimationSheetEnabled && this.particleTexture) {
          const TT = this.particleTexture.getBaseSize();
          NT.setFloat3("particlesInfos", this.spriteCellWidth / TT.width, this.spriteCellHeight / TT.height, this.spriteCellWidth / TT.width)
        }
        if (NT.setVector2("translationPivot", this.translationPivot), NT.setFloat4("textureMask", this.textureMask.r, this.textureMask.g, this.textureMask.b, this.textureMask.a), this._isBillboardBased && this._scene) {
          const TT = this._scene.activeCamera;
          NT.setVector3("eyePosition", TT.globalPosition)
        }
        this._rampGradientsTexture && (this._rampGradients && this._rampGradients.length || (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), NT.setTexture("rampSampler", this._rampGradientsTexture));
        const YT = NT.defines;
        this._scene && ((0, nT.f)(NT, this, this._scene), this.applyFog && (0, vT.j)(this._scene, void 0, NT)), YT.indexOf("#define BILLBOARDMODE_ALL") >= 0 && (yT.invertToRef(rT.j.Matrix[0]), NT.setMatrix("invView", rT.j.Matrix[0])), NT._multiTarget && this._bindGeometryRendering(NT), void 0 !== this._vertexArrayObject ? this._scene?.forceWireframe ? dT.bindBuffers(this._vertexBuffers, this._linesIndexBufferUseInstancing, NT) : (this._vertexArrayObject || (this._vertexArrayObject = this._engine.recordVertexArrayObject(this._vertexBuffers, this._indexBuffer, NT)), this._engine.bindVertexArrayObject(this._vertexArrayObject, this._indexBuffer)) : this._indexBuffer ? dT.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBuffer : this._indexBuffer, NT) : dT.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBufferUseInstancing : null, NT), this.useLogarithmicDepth && this._scene && (0, vT.t)(YT, NT, this._scene), this._imageProcessingConfiguration && !this._imageProcessingConfiguration.applyByPostProcess && this._imageProcessingConfiguration.bind(NT), this._setEngineBasedOnBlendMode(TT), NT._multiTarget && Ew.b._BindZeroAlphaDiscard(dT, NT);
        let GT = !1;
        try {
          Ew.b._BindAttachmentsForEffect(dT, NT) && (this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.notifyObservers(NT), this._useInstancing ? this._scene?.forceWireframe ? dT.drawElementsType(6, 0, 10, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : dT.drawArraysType(7, 0, 4, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : this._scene?.forceWireframe ? dT.drawElementsType(1, 0, 10 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)) : dT.drawElementsType(0, 0, 6 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)), GT = !0)
        } finally {
          Ew.b._RestoreAttachments(dT)
        }
        return GT ? this._particles.length : 0
      }
      render() {
        if (!this.isReady() || !this._particles.length && !this._useFixedCapacityForSnapshot) return 0;
        const TT = this._engine;
        let wT;
        return TT.setState && (TT.setState(!1), this.forceDepthWrite && TT.setDepthWrite(!0)), wT = this.blendMode === kT.BLENDMODE_MULTIPLYADD ? this._render(kT.BLENDMODE_MULTIPLY) + this._render(kT.BLENDMODE_ADD) : this._render(this.blendMode), this._engine.unbindInstanceAttributes(), this._engine.setAlphaMode(0), wT
      }
      _onDispose() {}
      dispose() {
        let TT = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          NT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this._engine._onReleaseRenderPassObservable?.remove(this._renderPassObserver), this._renderPassObserver = null, this.resetDrawCache(), this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._indexBuffer && (this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null), this._linesIndexBuffer && (this._engine._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null), this._linesIndexBufferUseInstancing && (this._engine._releaseBuffer(this._linesIndexBufferUseInstancing), this._linesIndexBufferUseInstancing = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayObject = null), TT && this.particleTexture && (this.particleTexture.dispose(), this.particleTexture = null), TT && this.noiseTexture && (this.noiseTexture.dispose(), this.noiseTexture = null), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._onDispose(wT, NT), this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.clear(), this._scene) {
          const TT = this._scene.GK.indexOf(this);
          TT > -1 && this._scene.GK.splice(TT, 1), this._scene._activeParticleSystems.dispose()
        }
        this.hTT.notifyObservers(this), this.hTT.clear(), this.onStoppedObservable.clear(), this.onStartedObservable.clear(), this.reset(), this._isDisposed = !0
      }
    }
    iw.ForceGLSL = !1;
    var Kw, jw = NT(41311);
    ! function(TT) {
      TT[TT.ATTACHED = 0] = "ATTACHED", TT[TT.END = 1] = "END"
    }(Kw || (Kw = {}));
    class Pw {
      constructor(TT) {
        if (this.particleSystem = TT, this.type = 1, this.inheritDirection = !1, this.inheritedVelocityAmount = 0, !TT.emitter || !TT.emitter.dispose) {
          const wT = (0, jw.e)("BABYLON.AbstractMesh");
          TT.emitter = new wT("SubemitterSystemEmitter", TT.dTT()), TT._disposeEmitterOnDispose = !0
        }
      }
      clone() {
        let TT = this.particleSystem.emitter;
        if (TT) {
          if (TT instanceof rT.p) TT = TT.clone();
          else if (-1 !== TT.getClassName().indexOf("Mesh")) {
            TT = new((0, jw.e)("BABYLON.Mesh"))("", TT.dTT()), TT.isVisible = !1
          }
        } else TT = new rT.p;
        const wT = new Pw(this.particleSystem.clone(this.particleSystem.name, TT));
        return wT.particleSystem.name += "Clone", wT.type = this.type, wT.inheritDirection = this.inheritDirection, wT.inheritedVelocityAmount = this.inheritedVelocityAmount, wT.particleSystem._disposeEmitterOnDispose = !0, wT.particleSystem.disposeOnStop = !0, wT
      }
      serialize() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const wT = {};
        return wT.type = this.type, wT.inheritDirection = this.inheritDirection, wT.inheritedVelocityAmount = this.inheritedVelocityAmount, wT.particleSystem = this.particleSystem.serialize(TT), wT
      }
      static _ParseParticleSystem(TT, wT, NT) {
        throw (0, PT.l)("ParseParticle")
      }
      static Parse(TT, wT, NT) {
        const dT = TT.particleSystem,
          yT = new Pw(Pw._ParseParticleSystem(dT, wT, NT, !0));
        return yT.type = TT.type, yT.inheritDirection = TT.inheritDirection, yT.inheritedVelocityAmount = TT.inheritedVelocityAmount, yT.particleSystem._isSubEmitter = !0, yT
      }
      dispose() {
        this.particleSystem.dispose()
      }
    }
    var qw = NT(41199),
      zw = NT(41341);
    const sw = () => {};
    class aw {
      constructor() {
        this.particlePositionGenerator = sw, this.particleDestinationGenerator = sw, this.particleDirectionGenerator = sw
      }
      startDirectionFunction(TT, wT, NT, dT) {
        const yT = rT.j.sE[0];
        if (this.particleDirectionGenerator && this.particleDirectionGenerator !== sw) this.particleDirectionGenerator(-1, NT, yT);
        else if (this.particleDestinationGenerator && this.particleDestinationGenerator !== sw) {
          this.particleDestinationGenerator(-1, NT, yT);
          const TT = rT.j.sE[1];
          yT.subtractToRef(NT.position, TT), TT.scaleToRef(1 / NT.lifeTime, yT)
        } else yT.set(0, 0, 0);
        dT ? wT.I9(yT) : rT.p.TransformNormalToRef(yT, TT, wT)
      }
      startPositionFunction(TT, wT, NT, dT) {
        const yT = rT.j.sE[0];
        this.particlePositionGenerator && this.particlePositionGenerator !== sw ? this.particlePositionGenerator(-1, NT, yT) : yT.set(0, 0, 0), dT ? wT.I9(yT) : rT.p.TransformCoordinatesToRef(yT, TT, wT)
      }
      clone() {
        const TT = new aw;
        return mT.e.DeepCopy(this, TT), TT
      }
      applyToShader(TT) {}
      buildUniformLayout(TT) {}
      getEffectDefines() {
        return "#define CUSTOMEMITTER"
      }
      getClassName() {
        return "CustomParticleEmitter"
      }
      serialize() {
        const TT = {};
        return TT.type = this.getClassName(), TT.particlePositionGenerator = this.particlePositionGenerator, TT.particleDestinationGenerator = this.particleDestinationGenerator, TT
      }
      parse(TT) {
        TT.particlePositionGenerator && (this.particlePositionGenerator = TT.particlePositionGenerator), TT.particleDestinationGenerator && (this.particleDestinationGenerator = TT.particleDestinationGenerator)
      }
    }
    const pw = rT.p.Zero(),
      nw = rT.p.Zero(),
      vw = rT.p.Zero();
    class Jw {
      constructor() {
        this.strength = 0, this.position = rT.p.Zero()
      }
      _processParticle(TT, wT) {
        this.position.subtractToRef(TT.position, pw);
        const NT = pw.lengthSquared() + 1;
        pw.normalize().scaleToRef(this.strength / NT, nw), nw.scaleToRef(wT._tempScaledUpdateSpeed, vw), TT.direction.addInPlace(vw)
      }
      serialize() {
        return {
          position: this.position.xdT(),
          strength: this.strength
        }
      }
    }
    const Ow = ["level", "hasAlpha", "getAlphaFromRGB", "gammaSpace", "coordinatesIndex", "coordinatesMode", "wrapU", "wrapV", "wrapR", "anisotropicFilteringLevel", "uOffset", "vOffset", "uScale", "vScale", "uAng", "vAng", "wAng", "uRotationCenter", "vRotationCenter", "wRotationCenter"];
    class Cw extends iw {
      constructor() {
        super(...arguments), this._disposeEmitterOnDispose = !1, this.doNotSerialize = !1, this.canStart = () => !0, this._flowMap = null, this._flowMapUpdate = null, this._source = null, this._blockReference = 0, this.flowMapStrength = 1, this._attractorUpdate = null, this.metadata = null, this._emitFromParticle = TT => {
          if (!this._subEmitters || 0 === this._subEmitters.length) return;
          const wT = Math.floor(Math.random() * this._subEmitters.length);
          for (const NT of this._subEmitters[wT])
            if (1 === NT.type) {
              const wT = NT.clone();
              TT._inheritParticleInfoToSubEmitter(wT), wT.particleSystem._rootParticleSystem = this, this.activeSubSystems.push(wT.particleSystem), wT.particleSystem.start()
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
      set flowMap(TT) {
        this._flowMap !== TT && (this._flowMap = TT, this._flowMapUpdate && (Lw(this._flowMapUpdate), this._flowMapUpdate = null), TT && (this._flowMapUpdate = {
          process: TT => {
            const wT = this.dTT()?.getTransformMatrix();
            this._flowMap._processParticle(TT, this.flowMapStrength * this._tempScaledUpdateSpeed, wT)
          },
          previousItem: null,
          nextItem: null
        }, ew(this._flowMapUpdate, this._directionProcessing)))
      }
      addAttractor(TT) {
        super.addAttractor(TT), 1 === this._attractors.length && (this._attractorUpdate = {
          process: TT => {
            for (const wT of this._attractors) wT._processParticle(TT, this)
          },
          previousItem: null,
          nextItem: null
        }, ew(this._attractorUpdate, this._directionProcessing))
      }
      removeAttractor(TT) {
        super.removeAttractor(TT), 0 === this._attractors.length && this._attractorUpdate && Lw(this._attractorUpdate)
      }
      start() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
        this.canStart() && super.start(TT)
      }
      _prepareSubEmitterInternalArray() {
        if (this._subEmitters = new Array, this.subEmitters)
          for (const TT of this.subEmitters) TT instanceof Cw ? this._subEmitters.push([new Pw(TT)]) : TT instanceof Pw ? this._subEmitters.push([TT]) : TT instanceof Array && this._subEmitters.push(TT)
      }
      _stopSubEmitters() {
        if (this.activeSubSystems) {
          for (const TT of this.activeSubSystems) TT.stop(!0);
          this.activeSubSystems = []
        }
      }
      _removeFromRoot() {
        if (!this._rootParticleSystem) return;
        const TT = this._rootParticleSystem.activeSubSystems.indexOf(this); - 1 !== TT && this._rootParticleSystem.activeSubSystems.splice(TT, 1), this._rootParticleSystem = null
      }
      _preStart() {
        this._prepareSubEmitterInternalArray(), this._subEmitters && 0 != this._subEmitters.length && (this.activeSubSystems = [])
      }
      _postStop(TT) {
        TT && this._stopSubEmitters()
      }
      _prepareParticle(TT) {
        if (this._subEmitters && this._subEmitters.length > 0) {
          const wT = this._subEmitters[Math.floor(Math.random() * this._subEmitters.length)];
          TT._properties.attachedSubEmitters = [];
          for (const NT of wT)
            if (0 === NT.type) {
              const wT = NT.clone();
              TT._properties.attachedSubEmitters.push(wT), wT.particleSystem.start()
            }
        }
      }
      _onDispose() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._removeFromRoot(), this.subEmitters && !this._subEmitters && this._prepareSubEmitterInternalArray(), TT && this.particles)
          for (const NT of this.particles)
            if (NT._properties.attachedSubEmitters)
              for (let TT = NT._properties.attachedSubEmitters.length - 1; TT >= 0; TT -= 1) NT._properties.attachedSubEmitters[TT].dispose();
        if (wT && this.activeSubSystems)
          for (let NT = this.activeSubSystems.length - 1; NT >= 0; NT -= 1) this.activeSubSystems[NT].dispose();
        if (this._subEmitters && this._subEmitters.length) {
          for (let TT = 0; TT < this._subEmitters.length; TT++)
            for (const wT of this._subEmitters[TT]) wT.dispose();
          this._subEmitters = [], this.subEmitters = []
        }
        this._disposeEmitterOnDispose && this.emitter && this.emitter.dispose && this.emitter.dispose(!0)
      }
      static _Parse(TT, wT, NT, dT) {
        let yT;
        yT = NT instanceof qw.c ? null : NT;
        const xT = (0, jw.e)("BABYLON.Texture");
        if (xT && yT)
          if (TT.texture) wT.particleTexture = xT.Parse(TT.texture, yT, dT);
          else if (TT.textureName) {
          const NT = TT.textureSettings;
          if (wT.particleTexture = new xT(dT + TT.textureName, yT, !1, void 0 === TT.invertY || TT.invertY, NT ? NT.samplingMode : void 0), wT.particleTexture.name = TT.textureName, NT) {
            const TT = wT.particleTexture;
            for (const wT of Ow) void 0 !== NT[wT] && (TT[wT] = NT[wT])
          }
        }
        if (TT.emitterId || 0 === TT.emitterId || void 0 !== TT.emitter ? (TT.emitterId || 0 === TT.emitterId) && yT ? (wT.emitter = yT.getLastMeshById(TT.emitterId), wT.emitter || (wT.emitter = rT.p.Zero())) : wT.emitter = rT.p.FromArray(TT.emitter) : wT.emitter = rT.p.Zero(), wT.isLocal = !!TT.isLocal, void 0 !== TT.renderingGroupId && (wT.renderingGroupId = TT.renderingGroupId), void 0 !== TT.isBillboardBased && (wT.isBillboardBased = TT.isBillboardBased), void 0 !== TT.billboardMode && (wT.billboardMode = TT.billboardMode), void 0 !== TT.useLogarithmicDepth && (wT.useLogarithmicDepth = TT.useLogarithmicDepth), TT.animations) {
          for (let NT = 0; NT < TT.animations.length; NT++) {
            const dT = TT.animations[NT],
              yT = (0, jw.e)("BABYLON.Animation");
            yT && wT.animations.push(yT.Parse(dT))
          }
          wT.beginAnimationOnStart = TT.beginAnimationOnStart, wT.beginAnimationFrom = TT.beginAnimationFrom, wT.beginAnimationTo = TT.beginAnimationTo, wT.beginAnimationLoop = TT.beginAnimationLoop
        }
        if (TT.autoAnimate && yT && yT.beginAnimation(wT, TT.autoAnimateFrom, TT.autoAnimateTo, TT.autoAnimateLoop, TT.autoAnimateSpeed || 1), wT.startDelay = 0 | TT.startDelay, wT.minAngularSpeed = TT.minAngularSpeed, wT.maxAngularSpeed = TT.maxAngularSpeed, wT.minSize = TT.minSize, wT.maxSize = TT.maxSize, TT.minScaleX && (wT.minScaleX = TT.minScaleX, wT.maxScaleX = TT.maxScaleX, wT.minScaleY = TT.minScaleY, wT.maxScaleY = TT.maxScaleY), void 0 !== TT.preWarmCycles && (wT.preWarmCycles = TT.preWarmCycles, wT.preWarmStepOffset = TT.preWarmStepOffset), void 0 !== TT.minInitialRotation && (wT.minInitialRotation = TT.minInitialRotation, wT.maxInitialRotation = TT.maxInitialRotation), wT.minLifeTime = TT.minLifeTime, wT.maxLifeTime = TT.maxLifeTime, wT.minEmitPower = TT.minEmitPower, wT.maxEmitPower = TT.maxEmitPower, wT.emitRate = TT.emitRate, wT.gravity = rT.p.FromArray(TT.gravity), TT.noiseStrength && (wT.noiseStrength = rT.p.FromArray(TT.noiseStrength)), wT.color1 = VT.f.FromArray(TT.color1), wT.color2 = VT.f.FromArray(TT.color2), wT.colorDead = VT.f.FromArray(TT.colorDead), wT.updateSpeed = TT.updateSpeed, wT.targetStopDuration = TT.targetStopDuration, wT.blendMode = TT.blendMode, TT.colorGradients)
          for (const rT of TT.colorGradients) wT.addColorGradient(rT.gradient, VT.f.FromArray(rT.color1), rT.color2 ? VT.f.FromArray(rT.color2) : void 0);
        if (TT.rampGradients) {
          for (const NT of TT.rampGradients) wT.addRampGradient(NT.gradient, VT.d.FromArray(NT.color));
          wT.useRampGradients = TT.useRampGradients
        }
        if (TT.colorRemapGradients)
          for (const rT of TT.colorRemapGradients) wT.addColorRemapGradient(rT.gradient, void 0 !== rT.factor1 ? rT.factor1 : rT.factor, rT.factor2);
        if (TT.alphaRemapGradients)
          for (const rT of TT.alphaRemapGradients) wT.addAlphaRemapGradient(rT.gradient, void 0 !== rT.factor1 ? rT.factor1 : rT.factor, rT.factor2);
        if (TT.sizeGradients)
          for (const rT of TT.sizeGradients) wT.addSizeGradient(rT.gradient, void 0 !== rT.factor1 ? rT.factor1 : rT.factor, rT.factor2);
        if (TT.angularSpeedGradients)
          for (const rT of TT.angularSpeedGradients) wT.addAngularSpeedGradient(rT.gradient, void 0 !== rT.factor1 ? rT.factor1 : rT.factor, rT.factor2);
        if (TT.velocityGradients)
          for (const rT of TT.velocityGradients) wT.addVelocityGradient(rT.gradient, void 0 !== rT.factor1 ? rT.factor1 : rT.factor, rT.factor2);
        if (TT.dragGradients)
          for (const rT of TT.dragGradients) wT.addDragGradient(rT.gradient, void 0 !== rT.factor1 ? rT.factor1 : rT.factor, rT.factor2);
        if (TT.emitRateGradients)
          for (const rT of TT.emitRateGradients) wT.addEmitRateGradient(rT.gradient, void 0 !== rT.factor1 ? rT.factor1 : rT.factor, rT.factor2);
        if (TT.startSizeGradients)
          for (const rT of TT.startSizeGradients) wT.addStartSizeGradient(rT.gradient, void 0 !== rT.factor1 ? rT.factor1 : rT.factor, rT.factor2);
        if (TT.lifeTimeGradients)
          for (const rT of TT.lifeTimeGradients) wT.addLifeTimeGradient(rT.gradient, void 0 !== rT.factor1 ? rT.factor1 : rT.factor, rT.factor2);
        if (TT.limitVelocityGradients) {
          for (const NT of TT.limitVelocityGradients) wT.addLimitVelocityGradient(NT.gradient, void 0 !== NT.factor1 ? NT.factor1 : NT.factor, NT.factor2);
          wT.limitVelocityDamping = TT.limitVelocityDamping
        }
        if (TT.noiseTexture && yT) {
          const NT = (0, jw.e)("BABYLON.ProceduralTexture");
          wT.noiseTexture = NT.Parse(TT.noiseTexture, yT, dT)
        }
        let YT;
        if (TT.particleEmitterType) {
          switch (TT.particleEmitterType.type) {
            case "SphereParticleEmitter":
              YT = new RT;
              break;
            case "SphereDirectedParticleEmitter":
              YT = new ST;
              break;
            case "ConeEmitter":
            case "ConeParticleEmitter":
              YT = new MT;
              break;
            case "ConeDirectedParticleEmitter":
              YT = new uT;
              break;
            case "CylinderParticleEmitter":
              YT = new AT;
              break;
            case "CylinderDirectedParticleEmitter":
              YT = new DT;
              break;
            case "HemisphericParticleEmitter":
              YT = new FT;
              break;
            case "PointParticleEmitter":
              YT = new BT;
              break;
            case "MeshParticleEmitter":
              YT = new fT;
              break;
            case "CustomParticleEmitter":
              YT = new aw;
              break;
            default:
              YT = new hT.e
          }
          YT.parse(TT.particleEmitterType, yT)
        } else YT = new hT.e, YT.parse(TT, yT);
        wT.particleEmitterType = YT, wT.startSpriteCellID = TT.startSpriteCellID, wT.endSpriteCellID = TT.endSpriteCellID, wT.spriteCellLoop = TT.spriteCellLoop ?? !0, wT.spriteCellWidth = TT.spriteCellWidth, wT.spriteCellHeight = TT.spriteCellHeight, wT.spriteCellChangeSpeed = TT.spriteCellChangeSpeed, wT.spriteRandomStartCell = TT.spriteRandomStartCell, wT.disposeOnStop = TT.disposeOnStop ?? !1, wT.manualEmitCount = TT.manualEmitCount ?? -1
      }
      static Parse(TT, wT, NT) {
        let dT = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          yT = arguments.length > 4 ? arguments[4] : void 0;
        const xT = TT.name;
        let YT, GT, oT = null,
          hT = null;
        if (wT instanceof qw.c ? YT = wT : (GT = wT, YT = GT.bS()), TT.customShader && (0, PT.d)(YT.createEffectForParticles)) {
          hT = TT.customShader;
          const wT = hT.shaderOptions.defines.length > 0 ? hT.shaderOptions.defines.join("\n") : "";
          oT = YT.createEffectForParticles(hT.shaderPath.fragmentElement, hT.shaderOptions.uniforms, hT.shaderOptions.samplers, wT)
        }
        const mT = new Cw(xT, yT || TT.capacity, wT, oT, TT.isAnimationSheetEnabled);
        if (mT.customShader = hT, mT._rootUrl = NT, TT.id && (mT.id = TT.id), TT.subEmitters) {
          mT.subEmitters = [];
          for (const dT of TT.subEmitters) {
            const TT = [];
            for (const yT of dT) TT.push(Pw.Parse(yT, wT, NT));
            mT.subEmitters.push(TT)
          }
        }
        if (TT.attractors)
          for (const VT of TT.attractors) {
            const TT = new Jw;
            TT.position = rT.p.FromArray(VT.position), TT.strength = VT.strength, mT.addAttractor(TT)
          }
        return Cw._Parse(TT, mT, wT, NT), TT.textureMask && (mT.textureMask = VT.f.FromArray(TT.textureMask)), TT.worldOffset && (mT.worldOffset = rT.p.FromArray(TT.worldOffset)), TT.preventAutoStart && (mT.preventAutoStart = TT.preventAutoStart), TT.metadata && (mT.metadata = TT.metadata), dT || mT.preventAutoStart || mT.start(), mT
      }
      serialize() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const wT = {};
        if (Cw._Serialize(wT, this, TT), wT.textureMask = this.textureMask.xdT(), wT.customShader = this.customShader, wT.preventAutoStart = this.preventAutoStart, wT.worldOffset = this.worldOffset.xdT(), this.metadata && (wT.metadata = this.metadata), this.subEmitters) {
          wT.subEmitters = [], this._subEmitters || this._prepareSubEmitterInternalArray();
          for (const NT of this._subEmitters) {
            const dT = [];
            for (const wT of NT) wT.particleSystem.doNotSerialize || dT.push(wT.serialize(TT));
            wT.subEmitters.push(dT)
          }
        }
        if (this._attractors && this._attractors.length) {
          wT.attractors = [];
          for (const TT of this._attractors) wT.attractors.push(TT.serialize())
        }
        return wT
      }
      static _Serialize(TT, wT, NT) {
        if (TT.name = wT.name, TT.id = wT.id, TT.capacity = wT.getCapacity(), TT.disposeOnStop = wT.disposeOnStop, TT.manualEmitCount = wT.manualEmitCount, wT.emitter.position) {
          const NT = wT.emitter;
          TT.emitterId = NT.id
        } else {
          const NT = wT.emitter;
          TT.emitter = NT.xdT()
        }
        if (wT.particleEmitterType && (TT.particleEmitterType = wT.particleEmitterType.serialize()), wT.particleTexture)
          if (NT) TT.texture = wT.particleTexture.serialize();
          else {
            const NT = wT.particleTexture;
            TT.textureName = wT.particleTexture.name, TT.invertY = !!NT._invertY;
            const dT = {};
            for (const TT of Ow) dT[TT] = NT[TT];
            dT.samplingMode = NT.samplingMode, TT.textureSettings = dT
          } TT.isLocal = wT.isLocal, zw.b.AppendSerializedAnimations(wT, TT), TT.beginAnimationOnStart = wT.beginAnimationOnStart, TT.beginAnimationFrom = wT.beginAnimationFrom, TT.beginAnimationTo = wT.beginAnimationTo, TT.beginAnimationLoop = wT.beginAnimationLoop, TT.startDelay = wT.startDelay, TT.renderingGroupId = wT.renderingGroupId, TT.isBillboardBased = wT.isBillboardBased, TT.billboardMode = wT.billboardMode, TT.minAngularSpeed = wT.minAngularSpeed, TT.maxAngularSpeed = wT.maxAngularSpeed, TT.minSize = wT.minSize, TT.maxSize = wT.maxSize, TT.minScaleX = wT.minScaleX, TT.maxScaleX = wT.maxScaleX, TT.minScaleY = wT.minScaleY, TT.maxScaleY = wT.maxScaleY, TT.minEmitPower = wT.minEmitPower, TT.maxEmitPower = wT.maxEmitPower, TT.minLifeTime = wT.minLifeTime, TT.maxLifeTime = wT.maxLifeTime, TT.emitRate = wT.emitRate, TT.gravity = wT.gravity.xdT(), TT.noiseStrength = wT.noiseStrength.xdT(), TT.color1 = wT.color1.xdT(), TT.color2 = wT.color2.xdT(), TT.colorDead = wT.colorDead.xdT(), TT.updateSpeed = wT.updateSpeed, TT.targetStopDuration = wT.targetStopDuration, TT.blendMode = wT.blendMode, TT.preWarmCycles = wT.preWarmCycles, TT.preWarmStepOffset = wT.preWarmStepOffset, TT.minInitialRotation = wT.minInitialRotation, TT.maxInitialRotation = wT.maxInitialRotation, TT.startSpriteCellID = wT.startSpriteCellID, TT.spriteCellLoop = wT.spriteCellLoop, TT.endSpriteCellID = wT.endSpriteCellID, TT.spriteCellChangeSpeed = wT.spriteCellChangeSpeed, TT.spriteCellWidth = wT.spriteCellWidth, TT.spriteCellHeight = wT.spriteCellHeight, TT.spriteRandomStartCell = wT.spriteRandomStartCell, TT.isAnimationSheetEnabled = wT.isAnimationSheetEnabled, TT.useLogarithmicDepth = wT.useLogarithmicDepth;
        const dT = wT.getColorGradients();
        if (dT) {
          TT.colorGradients = [];
          for (const wT of dT) {
            const NT = {
              gradient: wT.gradient,
              color1: wT.color1.xdT()
            };
            wT.color2 ? NT.color2 = wT.color2.xdT() : NT.color2 = wT.color1.xdT(), TT.colorGradients.push(NT)
          }
        }
        const yT = wT.getRampGradients();
        if (yT) {
          TT.rampGradients = [];
          for (const wT of yT) {
            const NT = {
              gradient: wT.gradient,
              color: wT.color.xdT()
            };
            TT.rampGradients.push(NT)
          }
          TT.useRampGradients = wT.useRampGradients
        }
        const rT = wT.getColorRemapGradients();
        if (rT) {
          TT.colorRemapGradients = [];
          for (const wT of rT) {
            const NT = {
              gradient: wT.gradient,
              factor1: wT.factor1
            };
            void 0 !== wT.factor2 ? NT.factor2 = wT.factor2 : NT.factor2 = wT.factor1, TT.colorRemapGradients.push(NT)
          }
        }
        const xT = wT.getAlphaRemapGradients();
        if (xT) {
          TT.alphaRemapGradients = [];
          for (const wT of xT) {
            const NT = {
              gradient: wT.gradient,
              factor1: wT.factor1
            };
            void 0 !== wT.factor2 ? NT.factor2 = wT.factor2 : NT.factor2 = wT.factor1, TT.alphaRemapGradients.push(NT)
          }
        }
        const YT = wT.getSizeGradients();
        if (YT) {
          TT.sizeGradients = [];
          for (const wT of YT) {
            const NT = {
              gradient: wT.gradient,
              factor1: wT.factor1
            };
            void 0 !== wT.factor2 ? NT.factor2 = wT.factor2 : NT.factor2 = wT.factor1, TT.sizeGradients.push(NT)
          }
        }
        const GT = wT.getAngularSpeedGradients();
        if (GT) {
          TT.angularSpeedGradients = [];
          for (const wT of GT) {
            const NT = {
              gradient: wT.gradient,
              factor1: wT.factor1
            };
            void 0 !== wT.factor2 ? NT.factor2 = wT.factor2 : NT.factor2 = wT.factor1, TT.angularSpeedGradients.push(NT)
          }
        }
        const oT = wT.getVelocityGradients();
        if (oT) {
          TT.velocityGradients = [];
          for (const wT of oT) {
            const NT = {
              gradient: wT.gradient,
              factor1: wT.factor1
            };
            void 0 !== wT.factor2 ? NT.factor2 = wT.factor2 : NT.factor2 = wT.factor1, TT.velocityGradients.push(NT)
          }
        }
        const VT = wT.getDragGradients();
        if (VT) {
          TT.dragGradients = [];
          for (const wT of VT) {
            const NT = {
              gradient: wT.gradient,
              factor1: wT.factor1
            };
            void 0 !== wT.factor2 ? NT.factor2 = wT.factor2 : NT.factor2 = wT.factor1, TT.dragGradients.push(NT)
          }
        }
        const hT = wT.getEmitRateGradients();
        if (hT) {
          TT.emitRateGradients = [];
          for (const wT of hT) {
            const NT = {
              gradient: wT.gradient,
              factor1: wT.factor1
            };
            void 0 !== wT.factor2 ? NT.factor2 = wT.factor2 : NT.factor2 = wT.factor1, TT.emitRateGradients.push(NT)
          }
        }
        const mT = wT.getStartSizeGradients();
        if (mT) {
          TT.startSizeGradients = [];
          for (const wT of mT) {
            const NT = {
              gradient: wT.gradient,
              factor1: wT.factor1
            };
            void 0 !== wT.factor2 ? NT.factor2 = wT.factor2 : NT.factor2 = wT.factor1, TT.startSizeGradients.push(NT)
          }
        }
        const WT = wT.getLifeTimeGradients();
        if (WT) {
          TT.lifeTimeGradients = [];
          for (const wT of WT) {
            const NT = {
              gradient: wT.gradient,
              factor1: wT.factor1
            };
            void 0 !== wT.factor2 ? NT.factor2 = wT.factor2 : NT.factor2 = wT.factor1, TT.lifeTimeGradients.push(NT)
          }
        }
        const BT = wT.getLimitVelocityGradients();
        if (BT) {
          TT.limitVelocityGradients = [];
          for (const wT of BT) {
            const NT = {
              gradient: wT.gradient,
              factor1: wT.factor1
            };
            void 0 !== wT.factor2 ? NT.factor2 = wT.factor2 : NT.factor2 = wT.factor1, TT.limitVelocityGradients.push(NT)
          }
          TT.limitVelocityDamping = wT.limitVelocityDamping
        }
        wT.noiseTexture && (TT.noiseTexture = wT.noiseTexture.serialize())
      }
      clone(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const dT = {
          ...this._customWrappers
        };
        let yT = null;
        const rT = this._engine;
        if ((0, PT.d)(rT.createEffectForParticles) && null != this.customShader) {
          yT = this.customShader;
          const TT = yT.shaderOptions.defines.length > 0 ? yT.shaderOptions.defines.join("\n") : "",
            wT = rT.createEffectForParticles(yT.shaderPath.fragmentElement, yT.shaderOptions.uniforms, yT.shaderOptions.samplers, TT);
          dT[0] ? dT[0].effect = wT : this.setCustomEffect(wT, 0)
        }
        const xT = this.serialize(NT),
          YT = !1 === NT && this.particleTexture ? this.particleTexture.clone() : null;
        YT && (xT.textureName = void 0);
        const GT = Cw.Parse(xT, this._scene || this._engine, this._rootUrl);
        return GT.name = TT, GT.customShader = yT, GT._customWrappers = dT, YT && (GT.particleTexture = YT), void 0 === wT && (wT = this.emitter), this.noiseTexture && (GT.noiseTexture = this.noiseTexture.clone()), GT.emitter = wT, this.preventAutoStart || GT.start(), GT
      }
    }
    Cw.BILLBOARDMODE_Y = 2, Cw.BILLBOARDMODE_ALL = 7, Cw.BILLBOARDMODE_STRETCHED = 8, Cw.BILLBOARDMODE_STRETCHED_LOCAL = 9;
    let Zw = !1;
    Zw || (Zw = !0, Pw._ParseParticleSystem = Cw.Parse)
  },
  64075: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      SkyMaterial: () => DT,
      _MaxColorValueForRenderTarget: () => AT
    });
    var dT = NT(41319),
      yT = NT(41323),
      rT = NT(41341),
      xT = NT(41699),
      YT = NT(41594),
      GT = NT(41657),
      oT = NT(64038),
      VT = NT(43304),
      hT = NT(41395),
      mT = NT(41311),
      WT = NT(41680),
      BT = NT(41663),
      FT = NT(41643),
      RT = NT(41635);
    class ST extends YT.b {
      constructor() {
        super(), this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.VERTEXCOLOR = !1, this.VERTEXALPHA = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.SKIPFINALCOLORCLAMP = !1, this.DITHER = !1, this.LOGARITHMICDEPTH = !1, this.SKY_RAW_HDR_OUTPUT = !1, this.rebuild()
      }
    }

    function AT(TT) {
      switch (TT) {
        case oT.b.TEXTURETYPE_HALF_FLOAT:
          return 65504;
        case oT.b.TEXTURETYPE_FLOAT:
          return 3e38;
        default:
          return 1
      }
    }
    let DT = (() => {
      var TT;
      let wT, YT, oT, mT, DT, MT, uT, fT, kT, XT, UT, lT, bT, gT, eT, LT = GT.c,
        ET = [],
        iT = [],
        cT = [],
        KT = [],
        jT = [],
        PT = [],
        qT = [],
        zT = [],
        sT = [],
        aT = [],
        pT = [],
        nT = [],
        vT = [],
        JT = [],
        OT = [],
        CT = [],
        ZT = [],
        IT = [],
        tT = [],
        QT = [],
        HT = [],
        Tw = [],
        ww = [],
        Nw = [],
        dw = [],
        yw = [],
        rw = [],
        xw = [],
        Yw = [],
        Gw = [];
      return TT = class extends LT {
        constructor(TT, wT) {
          super(TT, wT, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.luminance = (0, dT.k)(this, ET, 1), this.turbidity = ((0, dT.k)(this, iT), (0, dT.k)(this, cT, 10)), this.rayleigh = ((0, dT.k)(this, KT), (0, dT.k)(this, jT, 2)), this.mieCoefficient = ((0, dT.k)(this, PT), (0, dT.k)(this, qT, .005)), this.mieDirectionalG = ((0, dT.k)(this, zT), (0, dT.k)(this, sT, .8)), this.distance = ((0, dT.k)(this, aT), (0, dT.k)(this, pT, 500)), this.inclination = ((0, dT.k)(this, nT), (0, dT.k)(this, vT, .49)), this.azimuth = ((0, dT.k)(this, JT), (0, dT.k)(this, OT, .25)), this.sunPosition = ((0, dT.k)(this, CT), (0, dT.k)(this, ZT, new xT.m(0, 100, 0))), this.useSunPosition = ((0, dT.k)(this, IT), (0, dT.k)(this, tT, !1)), this.cameraOffset = ((0, dT.k)(this, QT), (0, dT.k)(this, HT, xT.m.Zero())), this.up = ((0, dT.k)(this, Tw), (0, dT.k)(this, ww, xT.m.Up())), this.dithering = ((0, dT.k)(this, Nw), (0, dT.k)(this, dw, !1)), this.rawHdrOutput = ((0, dT.k)(this, yw), (0, dT.k)(this, rw, !1)), this.cloudiness = ((0, dT.k)(this, xw), (0, dT.k)(this, Yw, 0)), this._cameraPosition = ((0, dT.k)(this, Gw), xT.m.Zero()), this._skyOrientation = new xT.h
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
        isReadyForSubMesh(wT, NT) {
          const dT = NT._drawWrapper;
          if (this.isFrozen && dT.effect && dT._wasPreviouslyReady) return !0;
          NT.materialDefines || (NT.materialDefines = new ST);
          const yT = NT.materialDefines,
            rT = this.dTT();
          if (this._isReadyForSubMesh(NT)) return !0;
          if ((0, RT.hb)(wT, rT, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, !1, yT, void 0, void 0, void 0, this._isVertexOutputInvariant), (0, RT.W)(wT, yT, !0, !1), yT.IMAGEPROCESSINGPOSTPROCESS !== rT.imageProcessingConfiguration.applyByPostProcess && yT.markAsMiscDirty(), yT.DITHER !== this.dithering && yT.markAsMiscDirty(), yT.SKY_RAW_HDR_OUTPUT !== this.rawHdrOutput && yT.markAsMiscDirty(), yT.isDirty) {
            yT.markAsProcessed(), rT.resetCachedMaterial();
            const wT = new BT.b;
            yT.FOG && wT.addFallback(1, "FOG"), yT.IMAGEPROCESSINGPOSTPROCESS = rT.imageProcessingConfiguration.applyByPostProcess, yT.DITHER = this.dithering, yT.SKY_RAW_HDR_OUTPUT = this.rawHdrOutput;
            const dT = [VT.e.PositionKind];
            yT.VERTEXCOLOR && dT.push(VT.e.ColorKind);
            const xT = "sky",
              YT = ["world", "viewProjection", "view", "vFogInfos", "vFogColor", "logarithmicDepthConstant", "pointSize", "luminance", "turbidity", "rayleigh", "mieCoefficient", "mieDirectionalG", "sunPosition", "cameraPosition", "cameraOffset", "up", "cloudiness", "maxColorValue"];
            (0, FT.c)(YT);
            const GT = yT.toString();
            NT.setEffect(rT.bS().createEffect(xT, {
              attributes: dT,
              uniformsNames: YT,
              uniformBuffersNames: [],
              samplers: [],
              defines: GT,
              fallbacks: wT,
              onCompiled: this.onCompiled,
              onError: this.onError,
              shaderLanguage: this._shaderLanguage,
              extraInitializationsAsync: TT._ShaderLoader.getLoadCallback(this._shaderLanguage)
            }, rT.bS()), yT, this._materialContext)
          }
          return !(!NT.effect || !NT.effect.isReady()) && (yT._renderId = rT.getRenderId(), dT._wasPreviouslyReady = !0, !0)
        }
        bindForSubMesh(TT, wT, NT) {
          const dT = this.dTT(),
            yT = NT.materialDefines;
          if (!yT) return;
          const rT = NT.effect;
          if (!rT) return;
          this._activeEffect = rT, this.bindOnlyWorldMatrix(TT), this._activeEffect.setMatrix("viewProjection", dT.getTransformMatrix()), this._mustRebind(dT, rT, NT) && ((0, FT.f)(rT, this, dT), this.pointsCloud && this._activeEffect.setFloat("pointSize", this.pointSize), this._useLogarithmicDepth && (0, RT.t)(yT, rT, dT)), dT.fogEnabled && wT.applyFog && dT.fogMode !== hT.b.FOGMODE_NONE && this._activeEffect.setMatrix("view", dT.getViewMatrix()), (0, RT.j)(dT, wT, this._activeEffect, this.rawHdrOutput);
          const YT = dT.activeCamera;
          if (YT) {
            const TT = YT.getWorldMatrix();
            this._cameraPosition.x = TT.m[12], this._cameraPosition.y = TT.m[13], this._cameraPosition.z = TT.m[14], this._activeEffect.setVector3("cameraPosition", xT.j.sE[0].I9(this._cameraPosition).CdT(dT.floatingOriginOffset))
          }
          if (this._activeEffect.setVector3("cameraOffset", this.cameraOffset), this._activeEffect.setVector3("up", this.up), (this.rawHdrOutput || this.luminance > 0) && this._activeEffect.setFloat("luminance", this.luminance), this._activeEffect.setFloat("turbidity", this.turbidity), this._activeEffect.setFloat("rayleigh", this.rayleigh), this._activeEffect.setFloat("mieCoefficient", this.mieCoefficient), this._activeEffect.setFloat("mieDirectionalG", this.mieDirectionalG), this._activeEffect.setFloat("cloudiness", this.cloudiness), this.rawHdrOutput) {
            const TT = dT.bS()._currentRenderTarget;
            this._activeEffect.setFloat("maxColorValue", AT(TT?.texture?.type))
          }
          if (!this.useSunPosition) {
            const TT = Math.PI * (this.inclination - .5),
              wT = 2 * Math.PI * (this.azimuth - .5);
            this.sunPosition.x = this.distance * Math.cos(wT) * Math.cos(TT), this.sunPosition.y = this.distance * Math.sin(-TT), this.sunPosition.z = this.distance * Math.sin(wT) * Math.cos(TT), xT.h.FromUnitVectorsToRef(xT.m.UpReadOnly, this.up, this._skyOrientation), this.sunPosition.rotateByQuaternionToRef(this._skyOrientation, this.sunPosition)
          }
          this._activeEffect.setVector3("sunPosition", this.sunPosition), this._afterBind(wT, this._activeEffect, NT)
        }
        getAnimatables() {
          return []
        }
        dispose(TT) {
          super.dispose(TT)
        }
        clone(wT) {
          return rT.b.Clone((() => new TT(wT, this.dTT())), this)
        }
        serialize() {
          const TT = super.serialize();
          return TT.customType = "BABYLON.SkyMaterial", TT
        }
        getClassName() {
          return "SkyMaterial"
        }
        static Parse(wT, NT, dT) {
          return rT.b.Parse((() => new TT(wT.name, NT)), wT, NT, dT)
        }
      }, (() => {
        const NT = "function" === typeof Symbol && Symbol.metadata ? Object.create(LT[Symbol.metadata] ?? null) : void 0;
        wT = [(0, yT.J)()], YT = [(0, yT.J)()], oT = [(0, yT.J)()], mT = [(0, yT.J)()], DT = [(0, yT.J)()], MT = [(0, yT.J)()], uT = [(0, yT.J)()], fT = [(0, yT.J)()], kT = [(0, yT.G)()], XT = [(0, yT.J)()], UT = [(0, yT.G)()], lT = [(0, yT.G)()], bT = [(0, yT.J)()], gT = [(0, yT.J)()], eT = [(0, yT.J)()], (0, dT.h)(null, null, wT, {
          kind: "field",
          name: "luminance",
          static: !1,
          private: !1,
          access: {
            has: TT => "luminance" in TT,
            get: TT => TT.luminance,
            set: (TT, wT) => {
              TT.luminance = wT
            }
          },
          metadata: NT
        }, ET, iT), (0, dT.h)(null, null, YT, {
          kind: "field",
          name: "turbidity",
          static: !1,
          private: !1,
          access: {
            has: TT => "turbidity" in TT,
            get: TT => TT.turbidity,
            set: (TT, wT) => {
              TT.turbidity = wT
            }
          },
          metadata: NT
        }, cT, KT), (0, dT.h)(null, null, oT, {
          kind: "field",
          name: "rayleigh",
          static: !1,
          private: !1,
          access: {
            has: TT => "rayleigh" in TT,
            get: TT => TT.rayleigh,
            set: (TT, wT) => {
              TT.rayleigh = wT
            }
          },
          metadata: NT
        }, jT, PT), (0, dT.h)(null, null, mT, {
          kind: "field",
          name: "mieCoefficient",
          static: !1,
          private: !1,
          access: {
            has: TT => "mieCoefficient" in TT,
            get: TT => TT.mieCoefficient,
            set: (TT, wT) => {
              TT.mieCoefficient = wT
            }
          },
          metadata: NT
        }, qT, zT), (0, dT.h)(null, null, DT, {
          kind: "field",
          name: "mieDirectionalG",
          static: !1,
          private: !1,
          access: {
            has: TT => "mieDirectionalG" in TT,
            get: TT => TT.mieDirectionalG,
            set: (TT, wT) => {
              TT.mieDirectionalG = wT
            }
          },
          metadata: NT
        }, sT, aT), (0, dT.h)(null, null, MT, {
          kind: "field",
          name: "distance",
          static: !1,
          private: !1,
          access: {
            has: TT => "distance" in TT,
            get: TT => TT.distance,
            set: (TT, wT) => {
              TT.distance = wT
            }
          },
          metadata: NT
        }, pT, nT), (0, dT.h)(null, null, uT, {
          kind: "field",
          name: "inclination",
          static: !1,
          private: !1,
          access: {
            has: TT => "inclination" in TT,
            get: TT => TT.inclination,
            set: (TT, wT) => {
              TT.inclination = wT
            }
          },
          metadata: NT
        }, vT, JT), (0, dT.h)(null, null, fT, {
          kind: "field",
          name: "azimuth",
          static: !1,
          private: !1,
          access: {
            has: TT => "azimuth" in TT,
            get: TT => TT.azimuth,
            set: (TT, wT) => {
              TT.azimuth = wT
            }
          },
          metadata: NT
        }, OT, CT), (0, dT.h)(null, null, kT, {
          kind: "field",
          name: "sunPosition",
          static: !1,
          private: !1,
          access: {
            has: TT => "sunPosition" in TT,
            get: TT => TT.sunPosition,
            set: (TT, wT) => {
              TT.sunPosition = wT
            }
          },
          metadata: NT
        }, ZT, IT), (0, dT.h)(null, null, XT, {
          kind: "field",
          name: "useSunPosition",
          static: !1,
          private: !1,
          access: {
            has: TT => "useSunPosition" in TT,
            get: TT => TT.useSunPosition,
            set: (TT, wT) => {
              TT.useSunPosition = wT
            }
          },
          metadata: NT
        }, tT, QT), (0, dT.h)(null, null, UT, {
          kind: "field",
          name: "cameraOffset",
          static: !1,
          private: !1,
          access: {
            has: TT => "cameraOffset" in TT,
            get: TT => TT.cameraOffset,
            set: (TT, wT) => {
              TT.cameraOffset = wT
            }
          },
          metadata: NT
        }, HT, Tw), (0, dT.h)(null, null, lT, {
          kind: "field",
          name: "up",
          static: !1,
          private: !1,
          access: {
            has: TT => "up" in TT,
            get: TT => TT.up,
            set: (TT, wT) => {
              TT.up = wT
            }
          },
          metadata: NT
        }, ww, Nw), (0, dT.h)(null, null, bT, {
          kind: "field",
          name: "dithering",
          static: !1,
          private: !1,
          access: {
            has: TT => "dithering" in TT,
            get: TT => TT.dithering,
            set: (TT, wT) => {
              TT.dithering = wT
            }
          },
          metadata: NT
        }, dw, yw), (0, dT.h)(null, null, gT, {
          kind: "field",
          name: "rawHdrOutput",
          static: !1,
          private: !1,
          access: {
            has: TT => "rawHdrOutput" in TT,
            get: TT => TT.rawHdrOutput,
            set: (TT, wT) => {
              TT.rawHdrOutput = wT
            }
          },
          metadata: NT
        }, rw, xw), (0, dT.h)(null, null, eT, {
          kind: "field",
          name: "cloudiness",
          static: !1,
          private: !1,
          access: {
            has: TT => "cloudiness" in TT,
            get: TT => TT.cloudiness,
            set: (TT, wT) => {
              TT.cloudiness = wT
            }
          },
          metadata: NT
        }, Yw, Gw), NT && Object.defineProperty(TT, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: NT
        })
      })(), TT._ShaderLoader = new WT.e((() => [NT.e(363).then((() => NT(66643))), NT.e(358).then((() => NT(66647)))]), (() => [NT.e(373).then((() => NT(66655))), NT.e(368).then((() => NT(66658)))])), TT
    })();
    (0, mT.g)("BABYLON.SkyMaterial", DT)
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);