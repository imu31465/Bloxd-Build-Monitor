export const id = 315;
export const ids = [315];
export const modules = {
  57847: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => VN
    });
    var tN = eN(44880),
      ON = eN(57850);
    class VN {
      constructor(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.maxDepth = eN, this.CFN = [], this._maxBlockCapacity = nN || 64, this._selectionContent = new tN.d(1024), this._creationFunc = NN
      }
      update(NN, nN, eN) {
        ON.c._CreateBlocks(NN, nN, eN, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
      }
      auN(NN) {
        for (let nN = 0; nN < this.blocks.length; nN++) {
          this.blocks[nN].addEntry(NN)
        }
      }
      Qq(NN) {
        for (let nN = 0; nN < this.blocks.length; nN++) {
          this.blocks[nN].removeEntry(NN)
        }
      }
      select(NN, nN) {
        this._selectionContent.reset();
        for (let eN = 0; eN < this.blocks.length; eN++) {
          this.blocks[eN].select(NN, this._selectionContent, nN)
        }
        return nN ? this._selectionContent.concat(this.CFN) : this._selectionContent.concatWithNoDuplicate(this.CFN), this._selectionContent
      }
      intersects(NN, nN, eN) {
        this._selectionContent.reset();
        for (let tN = 0; tN < this.blocks.length; tN++) {
          this.blocks[tN].intersects(NN, nN, this._selectionContent, eN)
        }
        return eN ? this._selectionContent.concat(this.CFN) : this._selectionContent.concatWithNoDuplicate(this.CFN), this._selectionContent
      }
      intersectsRay(NN) {
        this._selectionContent.reset();
        for (let nN = 0; nN < this.blocks.length; nN++) {
          this.blocks[nN].intersectsRay(NN, this._selectionContent)
        }
        return this._selectionContent.concatWithNoDuplicate(this.CFN), this._selectionContent
      }
    }
    VN.CreationFuncForMeshes = (NN, nN) => {
      const eN = NN.L_();
      !NN.isBlocked && eN.boundingBox.intersectsMinMax(nN.ZFN, nN.wFN) && nN.entries.push(NN)
    }, VN.CreationFuncForSubMeshes = (NN, nN) => {
      NN.L_().boundingBox.intersectsMinMax(nN.ZFN, nN.wFN) && nN.entries.push(NN)
    }
  },
  57850: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => VN
    });
    var tN = eN(41256),
      ON = eN(45091);
    class VN {
      constructor(NN, nN, eN, tN, ON, VN) {
        this.entries = [], this.MFN = new Array, this._capacity = eN, this._depth = tN, this._maxDepth = ON, this._creationFunc = VN, this._minPoint = NN, this._maxPoint = nN, this.MFN.push(NN.clone()), this.MFN.push(nN.clone()), this.MFN.push(NN.clone()), this.MFN[2].x = nN.x, this.MFN.push(NN.clone()), this.MFN[3].y = nN.y, this.MFN.push(NN.clone()), this.MFN[4].z = nN.z, this.MFN.push(nN.clone()), this.MFN[5].z = NN.z, this.MFN.push(nN.clone()), this.MFN[6].x = NN.x, this.MFN.push(nN.clone()), this.MFN[7].y = NN.y
      }
      get capacity() {
        return this._capacity
      }
      get ZFN() {
        return this._minPoint
      }
      get wFN() {
        return this._maxPoint
      }
      addEntry(NN) {
        if (this.blocks)
          for (let nN = 0; nN < this.blocks.length; nN++) {
            this.blocks[nN].addEntry(NN)
          } else this._creationFunc(NN, this), this.entries.length > this.capacity && this._depth < this._maxDepth && this.createInnerBlocks()
      }
      removeEntry(NN) {
        if (this.blocks) {
          for (let nN = 0; nN < this.blocks.length; nN++) {
            this.blocks[nN].removeEntry(NN)
          }
          return
        }
        const nN = this.entries.indexOf(NN);
        nN > -1 && this.entries.splice(nN, 1)
      }
      addEntries(NN) {
        for (let nN = 0; nN < NN.length; nN++) {
          const eN = NN[nN];
          this.addEntry(eN)
        }
      }
      select(NN, nN, eN) {
        if (ON.c.IsInFrustum(this.MFN, NN)) {
          if (this.blocks) {
            for (let tN = 0; tN < this.blocks.length; tN++) {
              this.blocks[tN].select(NN, nN, eN)
            }
            return
          }
          eN ? nN.concat(this.entries) : nN.concatWithNoDuplicate(this.entries)
        }
      }
      intersects(NN, nN, eN, tN) {
        if (ON.c.IntersectsSphere(this._minPoint, this._maxPoint, NN, nN)) {
          if (this.blocks) {
            for (let ON = 0; ON < this.blocks.length; ON++) {
              this.blocks[ON].intersects(NN, nN, eN, tN)
            }
            return
          }
          tN ? eN.concat(this.entries) : eN.concatWithNoDuplicate(this.entries)
        }
      }
      intersectsRay(NN, nN) {
        if (NN.intersectsBoxMinMax(this._minPoint, this._maxPoint)) {
          if (this.blocks) {
            for (let eN = 0; eN < this.blocks.length; eN++) {
              this.blocks[eN].intersectsRay(NN, nN)
            }
            return
          }
          nN.concatWithNoDuplicate(this.entries)
        }
      }
      createInnerBlocks() {
        VN._CreateBlocks(this._minPoint, this._maxPoint, this.entries, this._capacity, this._depth, this._maxDepth, this, this._creationFunc), this.entries.splice(0)
      }
      static _CreateBlocks(NN, nN, eN, ON, uN, KN, HN, FN) {
        HN.blocks = new Array;
        const fN = new tN.q((nN.x - NN.x) / 2, (nN.y - NN.y) / 2, (nN.z - NN.z) / 2);
        for (let tN = 0; tN < 2; tN++)
          for (let nN = 0; nN < 2; nN++)
            for (let rN = 0; rN < 2; rN++) {
              const dN = NN.add(fN.multiplyByFloats(tN, nN, rN)),
                LN = NN.add(fN.multiplyByFloats(tN + 1, nN + 1, rN + 1)),
                BN = new VN(dN, LN, ON, uN + 1, KN, FN);
              BN.addEntries(eN), HN.blocks.push(BN)
            }
      }
    }
  },
  57859: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => fN
    });
    var tN = eN(44867),
      ON = eN(41256),
      VN = eN(45202),
      uN = eN(57801),
      KN = eN(44943),
      HN = eN(41274),
      FN = eN(57847);
    class fN {
      constructor(NN) {
        this.name = KN.c.NAME_OCTREE, this.checksIsEnabled = !0, this._tempRay = new uN.u(ON.q.Zero(), new ON.q(1, 1, 1)), (NN = NN || HN.e.LastCreatedScene) && (this.VT = NN, this.VT.getActiveMeshCandidates = () => this.getActiveMeshCandidates(), this.VT.getActiveSubMeshCandidates = NN => this.getActiveSubMeshCandidates(NN), this.VT.getCollidingSubMeshCandidates = (NN, nN) => this.getCollidingSubMeshCandidates(NN, nN), this.VT.getIntersectingSubMeshCandidates = (NN, nN) => this.getIntersectingSubMeshCandidates(NN, nN))
      }
      register() {
        this.VT.onMeshRemovedObservable.add((NN => {
          const nN = this.VT.selectionOctree;
          if (void 0 !== nN && null !== nN) {
            const eN = nN.CFN.indexOf(NN); - 1 !== eN && nN.CFN.splice(eN, 1)
          }
        })), this.VT.onMeshImportedObservable.add((NN => {
          const nN = this.VT.selectionOctree;
          void 0 !== nN && null !== nN && nN.auN(NN)
        }))
      }
      getActiveMeshCandidates() {
        return this.VT.UFN?.select(this.VT.frustumPlanes) || this.VT._getDefaultMeshCandidates()
      }
      getActiveSubMeshCandidates(NN) {
        if (NN._submeshesOctree && NN.useOctreeForRenderingSelection) {
          return NN._submeshesOctree.select(this.VT.frustumPlanes)
        }
        return this.VT._getDefaultSubMeshCandidates(NN)
      }
      getIntersectingSubMeshCandidates(NN, nN) {
        if (NN._submeshesOctree && NN.useOctreeForPicking) {
          uN.u.TransformToRef(nN, NN.getWorldMatrix(), this._tempRay);
          return NN._submeshesOctree.intersectsRay(this._tempRay)
        }
        return this.VT._getDefaultSubMeshCandidates(NN)
      }
      getCollidingSubMeshCandidates(NN, nN) {
        if (NN._submeshesOctree && NN.useOctreeForCollisions) {
          const eN = nN._velocityWorldLength + Math.max(nN._radius.x, nN._radius.y, nN._radius.z);
          return NN._submeshesOctree.intersects(nN._basePointWorld, eN)
        }
        return this.VT._getDefaultSubMeshCandidates(NN)
      }
      rebuild() {}
      dispose() {}
    }
    let rN = !1;
    rN || (rN = !0, tN.h.prototype.createOrUpdateSelectionOctree = function() {
      let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2,
        eN = this._getComponent(KN.c.NAME_OCTREE);
      eN || (eN = new fN(this), this.YuN(eN)), this.UFN || (this.UFN = new FN.c(FN.c.CreationFuncForMeshes, NN, nN));
      const tN = this.getWorldExtends();
      return this.UFN.update(tN.min, tN.max, this.meshes), this.UFN
    }, Object.defineProperty(tN.h.prototype, "selectionOctree", {
      get: function() {
        return this.UFN
      },
      enumerable: !0,
      configurable: !0
    }), VN.d.prototype.createOrUpdateSubmeshesOctree = function() {
      let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
      const eN = this.UW();
      let tN = eN._getComponent(KN.c.NAME_OCTREE);
      tN || (tN = new fN(eN), eN.YuN(tN)), this._submeshesOctree || (this._submeshesOctree = new FN.c(FN.c.CreationFuncForSubMeshes, NN, nN)), this.computeWorldMatrix(!0);
      const ON = this.L_().boundingBox;
      return this._submeshesOctree.update(ON.minimumWorld, ON.maximumWorld, this.vy), this._submeshesOctree
    })
  },
  57801: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => cN,
      f: () => jN,
      g: () => BN,
      h: () => LN,
      k: () => GN,
      m: () => bN,
      n: () => iN,
      p: () => ZN,
      q: () => wN,
      u: () => rN
    });
    var tN = eN(41263),
      ON = eN(41256),
      VN = eN(41267),
      uN = eN(45078),
      KN = eN(44909),
      HN = eN(41274),
      FN = eN(44965);
    const fN = {
      internalPickerForMesh: void 0
    };
    class rN {
      constructor(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Number.MAX_VALUE,
          ON = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tN.e;
        this.origin = NN, this.direction = nN, this.length = eN, this.epsilon = ON
      }
      clone() {
        return new rN(this.origin.clone(), this.direction.clone(), this.length)
      }
      intersectsBoxMinMax(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const tN = rN._TmpVector3[0].RtN(NN.x - eN, NN.y - eN, NN.z - eN),
          ON = rN._TmpVector3[1].RtN(nN.x + eN, nN.y + eN, nN.z + eN);
        let VN, uN, KN, HN, FN = 0,
          fN = Number.MAX_VALUE;
        if (Math.abs(this.direction.x) < 1e-7) {
          if (this.origin.x < tN.x || this.origin.x > ON.x) return !1
        } else if (VN = 1 / this.direction.x, uN = (tN.x - this.origin.x) * VN, KN = (ON.x - this.origin.x) * VN, KN === -1 / 0 && (KN = 1 / 0), uN > KN && (HN = uN, uN = KN, KN = HN), FN = Math.max(uN, FN), fN = Math.min(KN, fN), FN > fN) return !1;
        if (Math.abs(this.direction.y) < 1e-7) {
          if (this.origin.y < tN.y || this.origin.y > ON.y) return !1
        } else if (VN = 1 / this.direction.y, uN = (tN.y - this.origin.y) * VN, KN = (ON.y - this.origin.y) * VN, KN === -1 / 0 && (KN = 1 / 0), uN > KN && (HN = uN, uN = KN, KN = HN), FN = Math.max(uN, FN), fN = Math.min(KN, fN), FN > fN) return !1;
        if (Math.abs(this.direction.z) < 1e-7) {
          if (this.origin.z < tN.z || this.origin.z > ON.z) return !1
        } else if (VN = 1 / this.direction.z, uN = (tN.z - this.origin.z) * VN, KN = (ON.z - this.origin.z) * VN, KN === -1 / 0 && (KN = 1 / 0), uN > KN && (HN = uN, uN = KN, KN = HN), FN = Math.max(uN, FN), fN = Math.min(KN, fN), FN > fN) return !1;
        return !0
      }
      intersectsBox(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.intersectsBoxMinMax(NN.minimum, NN.maximum, nN)
      }
      intersectsSphere(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const eN = NN.center.x - this.origin.x,
          tN = NN.center.y - this.origin.y,
          ON = NN.center.z - this.origin.z,
          VN = eN * eN + tN * tN + ON * ON,
          uN = NN.radius + nN,
          KN = uN * uN;
        if (VN <= KN) return !0;
        const HN = eN * this.direction.x + tN * this.direction.y + ON * this.direction.z;
        if (HN < 0) return !1;
        return VN - HN * HN <= KN
      }
      intersectsTriangle(NN, nN, eN) {
        const tN = rN._TmpVector3[0],
          VN = rN._TmpVector3[1],
          KN = rN._TmpVector3[2],
          HN = rN._TmpVector3[3],
          FN = rN._TmpVector3[4];
        nN.subtractToRef(NN, tN), eN.subtractToRef(NN, VN), ON.q.CrossToRef(this.direction, VN, KN);
        const fN = ON.q.Dot(tN, KN);
        if (0 === fN) return null;
        const dN = 1 / fN;
        this.origin.subtractToRef(NN, HN);
        const LN = ON.q.Dot(HN, KN) * dN;
        if (LN < -this.epsilon || LN > 1 + this.epsilon) return null;
        ON.q.CrossToRef(HN, tN, FN);
        const BN = ON.q.Dot(this.direction, FN) * dN;
        if (BN < -this.epsilon || LN + BN > 1 + this.epsilon) return null;
        const jN = ON.q.Dot(VN, FN) * dN;
        return jN > this.length || jN < 0 ? null : new uN.c(1 - LN - BN, LN, jN)
      }
      intersectsPlane(NN) {
        let nN;
        const eN = ON.q.Dot(NN.normal, this.direction);
        if (Math.abs(eN) < 9.99999997475243e-7) return null;
        {
          const tN = ON.q.Dot(NN.normal, this.origin);
          return nN = (-NN.d - tN) / eN, nN < 0 ? nN < -9.99999997475243e-7 ? null : 0 : nN
        }
      }
      intersectsAxis(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        switch (NN) {
          case "y": {
            const NN = (this.origin.y - nN) / this.direction.y;
            return NN > 0 ? null : new ON.q(this.origin.x + this.direction.x * -NN, nN, this.origin.z + this.direction.z * -NN)
          }
          case "x": {
            const NN = (this.origin.x - nN) / this.direction.x;
            return NN > 0 ? null : new ON.q(nN, this.origin.y + this.direction.y * -NN, this.origin.z + this.direction.z * -NN)
          }
          case "z": {
            const NN = (this.origin.z - nN) / this.direction.z;
            return NN > 0 ? null : new ON.q(this.origin.x + this.direction.x * -NN, this.origin.y + this.direction.y * -NN, nN)
          }
          default:
            return null
        }
      }
      KfN(NN, nN, eN) {
        let tN = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          VN = arguments.length > 4 ? arguments[4] : void 0,
          uN = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const KN = ON.m.Matrix[0];
        return NN.getWorldMatrix().invertToRef(KN), this._tmpRay ? rN.TransformToRef(this, KN, this._tmpRay) : this._tmpRay = rN.Transform(this, KN), NN.intersects(this._tmpRay, nN, eN, tN, VN, uN)
      }
      intersectsMeshes(NN, nN, eN) {
        eN ? eN.length = 0 : eN = [];
        for (let tN = 0; tN < NN.length; tN++) {
          const ON = this.KfN(NN[tN], nN);
          ON.hit && eN.push(ON)
        }
        return eN.sort(this._comparePickingInfo), eN
      }
      _comparePickingInfo(NN, nN) {
        return NN.fL < nN.fL ? -1 : NN.fL > nN.fL ? 1 : 0
      }
      intersectionSegment(NN, nN, eN) {
        const tN = this.origin,
          VN = ON.m.AB[0],
          uN = ON.m.AB[1],
          KN = ON.m.AB[2],
          HN = ON.m.AB[3];
        nN.subtractToRef(NN, VN), this.direction.scaleToRef(rN._Rayl, KN), tN.addToRef(KN, uN), NN.subtractToRef(tN, HN);
        const FN = ON.q.Dot(VN, VN),
          fN = ON.q.Dot(VN, KN),
          dN = ON.q.Dot(KN, KN),
          LN = ON.q.Dot(VN, HN),
          BN = ON.q.Dot(KN, HN),
          jN = FN * dN - fN * fN;
        let TN, hN, RN = jN,
          XN = jN;
        jN < rN._Smallnum ? (TN = 0, RN = 1, hN = BN, XN = dN) : (TN = fN * BN - dN * LN, hN = FN * BN - fN * LN, TN < 0 ? (TN = 0, hN = BN, XN = dN) : TN > RN && (TN = RN, hN = BN + fN, XN = dN)), hN < 0 ? (hN = 0, -LN < 0 ? TN = 0 : -LN > FN ? TN = RN : (TN = -LN, RN = FN)) : hN > XN && (hN = XN, -LN + fN < 0 ? TN = 0 : -LN + fN > FN ? TN = RN : (TN = -LN + fN, RN = FN));
        const YN = Math.abs(TN) < rN._Smallnum ? 0 : TN / RN,
          gN = Math.abs(hN) < rN._Smallnum ? 0 : hN / XN,
          JN = ON.m.AB[4];
        KN.scaleToRef(gN, JN);
        const iN = ON.m.AB[5];
        VN.scaleToRef(YN, iN), iN.addInPlace(HN);
        const wN = ON.m.AB[6];
        iN.subtractToRef(JN, wN);
        return gN > 0 && gN <= this.length && wN.lengthSquared() < eN * eN ? iN.length() : -1
      }
      update(NN, nN, eN, tN, VN, uN, KN) {
        if (arguments.length > 7 && void 0 !== arguments[7] && arguments[7]) {
          rN._RayDistant || (rN._RayDistant = rN.Zero()), rN._RayDistant.unprojectRayToRef(NN, nN, eN, tN, ON.d.IdentityReadOnly, uN, KN);
          const HN = ON.m.Matrix[0];
          VN.invertToRef(HN), rN.TransformToRef(rN._RayDistant, HN, this)
        } else this.unprojectRayToRef(NN, nN, eN, tN, VN, uN, KN);
        return this
      }
      static Zero() {
        return new rN(ON.q.Zero(), ON.q.Zero())
      }
      static CreateNew(NN, nN, eN, tN, ON, VN, uN) {
        return rN.Zero().update(NN, nN, eN, tN, ON, VN, uN)
      }
      static CreateNewFromTo(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ON.d.IdentityReadOnly;
        const tN = new rN(new ON.q(0, 0, 0), new ON.q(0, 0, 0));
        return rN.CreateFromToToRef(NN, nN, tN, eN)
      }
      static CreateFromToToRef(NN, nN, eN) {
        let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ON.d.IdentityReadOnly;
        eN.origin.bS(NN);
        const VN = nN.subtractToRef(NN, eN.direction),
          uN = Math.sqrt(VN.x * VN.x + VN.y * VN.y + VN.z * VN.z);
        return eN.length = uN, eN.direction.normalize(), rN.TransformToRef(eN, tN, eN)
      }
      static Transform(NN, nN) {
        const eN = new rN(new ON.q(0, 0, 0), new ON.q(0, 0, 0));
        return rN.TransformToRef(NN, nN, eN), eN
      }
      static TransformToRef(NN, nN, eN) {
        ON.q.TransformCoordinatesToRef(NN.origin, nN, eN.origin), ON.q.TransformNormalToRef(NN.direction, nN, eN.direction), eN.length = NN.length, eN.epsilon = NN.epsilon;
        const tN = eN.direction,
          VN = tN.length();
        if (0 !== VN && 1 !== VN) {
          const NN = 1 / VN;
          tN.x *= NN, tN.y *= NN, tN.z *= NN, eN.length *= VN
        }
        return eN
      }
      unprojectRayToRef(NN, nN, eN, tN, VN, uN, KN) {
        const FN = ON.m.Matrix[0];
        VN.multiplyToRef(uN, FN), FN.multiplyToRef(KN, FN), FN.invert();
        const fN = HN.e.LastCreatedEngine,
          rN = ON.m.AB[0];
        rN.x = NN / eN * 2 - 1, rN.y = -(nN / tN * 2 - 1), rN.z = fN?.PuN ? 1 : fN?.isNDCHalfZRange ? 0 : -1;
        const dN = ON.m.AB[1].RtN(rN.x, rN.y, 1 - 1e-8),
          LN = ON.m.AB[2],
          BN = ON.m.AB[3];
        ON.q.TransformCoordinatesToRef(rN, FN, LN), ON.q.TransformCoordinatesToRef(dN, FN, BN), this.origin.bS(LN), BN.subtractToRef(LN, this.direction), this.direction.normalize()
      }
    }

    function dN(NN, nN, eN, tN, ON) {
      let VN = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const uN = rN.Zero();
      return LN(NN, nN, eN, tN, uN, ON, VN), uN
    }

    function LN(NN, nN, eN, tN, VN, uN) {
      let KN = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        HN = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      const FN = NN.zB();
      if (!uN && !(uN = NN.activeCamera) && !(uN = NN.cameraToUseForPointers)) return NN;
      const fN = uN.viewport,
        rN = FN.getRenderHeight(),
        {
          x: dN,
          y: LN,
          width: BN,
          height: jN
        } = fN.toGlobal(FN.getRenderWidth(), rN),
        TN = 1 / FN.getHardwareScalingLevel();
      return nN = nN * TN - dN, eN = eN * TN - (rN - LN - jN), VN.update(nN, eN, BN, jN, tN || ON.d.IdentityReadOnly, KN ? ON.d.IdentityReadOnly : uN.getViewMatrix(), uN.getProjectionMatrix(), HN), NN
    }

    function BN(NN, nN, eN, tN) {
      const ON = rN.Zero();
      return jN(NN, nN, eN, ON, tN), ON
    }

    function jN(NN, nN, eN, tN, VN) {
      if (!KN.d) return NN;
      const uN = NN.zB();
      if (!VN && !(VN = NN.activeCamera) && !(VN = NN.cameraToUseForPointers)) throw new Error("Active camera not set");
      const HN = VN.viewport,
        FN = uN.getRenderHeight(),
        {
          x: fN,
          y: rN,
          width: dN,
          height: LN
        } = HN.toGlobal(uN.getRenderWidth(), FN),
        BN = ON.d.Identity(),
        jN = 1 / uN.getHardwareScalingLevel();
      return nN = nN * jN - fN, eN = eN * jN - (FN - rN - LN), tN.update(nN, eN, dN, LN, BN, BN, VN.getProjectionMatrix()), NN
    }

    function TN(NN, nN, eN, tN, ON, VN, uN, KN) {
      return hN(NN, eN, tN, nN(tN, eN.enableDistantPicking), ON, VN, uN, KN)
    }

    function hN(NN, nN, eN, tN, ON, VN, uN, KN) {
      const HN = nN.intersects(tN, ON, uN, VN, eN, KN);
      return HN && HN.hit ? !ON && null != NN && HN.fL >= NN.fL ? null : HN : null
    }

    function RN(NN, nN) {
      return "InstancedLinesMesh" === NN || "LinesMesh" === NN ? nN.intersectionThreshold : 0
    }

    function XN(NN) {
      const nN = NN.getClassName();
      if ("GreasedLineMesh" === nN) return {
        rawBoundingInfo: null,
        intersectionThreshold: 0
      };
      const eN = NN.rawBoundingInfo;
      return {
        rawBoundingInfo: eN,
        intersectionThreshold: eN ? RN(nN, NN) : 0
      }
    }

    function YN(NN, nN, eN, tN, ON) {
      const VN = NN(eN, nN.enableDistantPicking);
      return VN.intersectsSphere(tN.xFN, ON) && VN.intersectsBox(tN.boundingBox, ON) ? VN : null
    }

    function gN(NN, nN, eN, tN, VN, uN) {
      let HN = null;
      const FN = !!(NN.activeCameras && NN.activeCameras.length > 1 && NN.cameraToUseForPointers !== NN.activeCamera),
        rN = NN.cameraToUseForPointers || NN.activeCamera,
        dN = fN.internalPickerForMesh || TN,
        LN = dN === TN;
      for (let KN = 0; KN < NN.meshes.length; KN++) {
        const fN = NN.meshes[KN];
        if (eN) {
          if (!eN(fN, -1)) continue
        } else if (!fN.isEnabled() || !fN.isVisible || !fN.KT) continue;
        const BN = FN && fN.isWorldMatrixCameraDependent(),
          jN = fN.computeWorldMatrix(BN, rN);
        if (fN.hasThinInstances && fN.NVN) {
          const NN = dN(HN, nN, fN, jN, !0, !0, uN);
          if (NN) {
            if (VN) return NN;
            const {
              rawBoundingInfo: KN,
              intersectionThreshold: FN
            } = XN(fN), rN = fN._thinInstanceDataStorage.matrixData;
            if (rN) {
              const NN = ON.m.Matrix[0],
                BN = ON.m.Matrix[1],
                TN = Math.min(fN.WeN, rN.length >> 4);
              for (let RN = 0; RN < TN; RN++) {
                if (eN && !eN(fN, RN)) continue;
                ON.d.FromArrayToRef(rN, RN << 4, NN), NN.multiplyToRef(jN, BN);
                const TN = LN && KN ? YN(nN, fN, BN, KN, FN) : null;
                if (LN && KN && !TN) continue;
                const XN = LN && TN ? hN(HN, fN, BN, TN, tN, VN, uN, !0) : dN(HN, nN, fN, BN, tN, VN, uN, !0);
                if (XN && (HN = XN, HN.thinInstanceIndex = RN, tN)) return HN
              }
            }
          }
        } else {
          const NN = dN(HN, nN, fN, jN, tN, VN, uN);
          if (NN && (HN = NN, tN)) return HN
        }
      }
      return HN || new KN.d
    }

    function JN(NN, nN, eN, tN) {
      if (!KN.d) return null;
      const VN = [],
        uN = !!(NN.activeCameras && NN.activeCameras.length > 1 && NN.cameraToUseForPointers !== NN.activeCamera),
        HN = NN.cameraToUseForPointers || NN.activeCamera,
        FN = fN.internalPickerForMesh || TN,
        rN = FN === TN;
      for (let KN = 0; KN < NN.meshes.length; KN++) {
        const fN = NN.meshes[KN];
        if (eN) {
          if (!eN(fN, -1)) continue
        } else if (!fN.isEnabled() || !fN.isVisible || !fN.KT) continue;
        const dN = uN && fN.isWorldMatrixCameraDependent(),
          LN = fN.computeWorldMatrix(dN, HN);
        if (fN.hasThinInstances && fN.NVN) {
          if (FN(null, nN, fN, LN, !0, !0, tN)) {
            const {
              rawBoundingInfo: NN,
              intersectionThreshold: uN
            } = XN(fN), KN = fN._thinInstanceDataStorage.matrixData;
            if (KN) {
              const HN = ON.m.Matrix[0],
                dN = ON.m.Matrix[1],
                BN = Math.min(fN.WeN, KN.length >> 4);
              for (let jN = 0; jN < BN; jN++) {
                if (eN && !eN(fN, jN)) continue;
                ON.d.FromArrayToRef(KN, jN << 4, HN), HN.multiplyToRef(LN, dN);
                const BN = rN && NN ? YN(nN, fN, dN, NN, uN) : null;
                if (rN && NN && !BN) continue;
                const TN = rN && BN ? hN(null, fN, dN, BN, !1, !1, tN, !0) : FN(null, nN, fN, dN, !1, !1, tN, !0);
                TN && (TN.thinInstanceIndex = jN, VN.push(TN))
              }
            }
          }
        } else {
          const NN = FN(null, nN, fN, LN, !1, !1, tN);
          NN && VN.push(NN)
        }
      }
      return VN
    }

    function iN(NN, nN, eN, tN, VN, uN) {
      if (!KN.d) return null;
      const HN = gN(NN, (tN => (NN._tempPickingRay || (NN._tempPickingRay = rN.Zero()), LN(NN, nN, eN, tN, NN._tempPickingRay, uN || null), NN._tempPickingRay)), tN, VN, !0);
      return HN && (HN.ray = dN(NN, nN, eN, ON.d.Identity(), uN || null)), HN
    }

    function wN(NN, nN, eN, tN, VN, uN, KN) {
      const HN = gN(NN, ((tN, ON) => (NN._tempPickingRay || (NN._tempPickingRay = rN.Zero()), LN(NN, nN, eN, tN, NN._tempPickingRay, uN || null, !1, ON), NN._tempPickingRay)), tN, VN, !1, KN);
      return HN && (HN.ray = dN(NN, nN, eN, ON.d.Identity(), uN || null)), HN
    }

    function ZN(NN, nN, eN, tN, VN) {
      const uN = gN(NN, (eN => (NN._pickWithRayInverseMatrix || (NN._pickWithRayInverseMatrix = ON.d.Identity()), eN.invertToRef(NN._pickWithRayInverseMatrix), NN._cachedRayForTransform || (NN._cachedRayForTransform = rN.Zero()), rN.TransformToRef(nN, NN._pickWithRayInverseMatrix, NN._cachedRayForTransform), NN._cachedRayForTransform)), eN, tN, !1, VN);
      return uN && (uN.ray = nN), uN
    }

    function bN(NN, nN, eN, tN, ON, VN) {
      return JN(NN, (tN => dN(NN, nN, eN, tN, ON || null)), tN, VN)
    }

    function GN(NN, nN, eN, tN) {
      return JN(NN, (eN => (NN._pickWithRayInverseMatrix || (NN._pickWithRayInverseMatrix = ON.d.Identity()), eN.invertToRef(NN._pickWithRayInverseMatrix), NN._cachedRayForTransform || (NN._cachedRayForTransform = rN.Zero()), rN.TransformToRef(nN, NN._pickWithRayInverseMatrix, NN._cachedRayForTransform), NN._cachedRayForTransform)), eN, tN)
    }

    function sN(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        tN = arguments.length > 3 ? arguments[3] : void 0,
        VN = arguments.length > 4 ? arguments[4] : void 0;
      tN || (tN = NN.getWorldMatrix()), nN.length = eN, VN ? nN.origin.bS(VN) : nN.origin.bS(NN.position);
      const uN = ON.m.AB[2];
      uN.set(0, 0, NN._scene.useRightHandedSystem ? -1 : 1);
      const KN = ON.m.AB[3];
      return ON.q.TransformNormalToRef(uN, tN, KN), ON.q.NormalizeToRef(KN, nN.direction), nN
    }

    function cN(NN, nN) {
      nN && (nN.prototype.getForwardRay = function() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 100,
          nN = arguments.length > 1 ? arguments[1] : void 0,
          eN = arguments.length > 2 ? arguments[2] : void 0;
        return sN(this, new rN(ON.q.Zero(), ON.q.Zero(), NN), NN, nN, eN)
      }, nN.prototype.getForwardRayToRef = function(NN) {
        return sN(this, NN, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100, arguments.length > 2 ? arguments[2] : void 0, arguments.length > 3 ? arguments[3] : void 0)
      }), NN && (FN.b._IsPickingAvailable = !0, NN.prototype.createPickingRay = function(NN, nN, eN, tN) {
        return dN(this, NN, nN, eN, tN, arguments.length > 4 && void 0 !== arguments[4] && arguments[4])
      })
    }
    rN._TmpVector3 = (0, VN.e)(6, ON.q.Zero), rN._RayDistant = rN.Zero(), rN._Smallnum = 1e-8, rN._Rayl = 1e9
  },
  57798: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => VN.u
    });
    var tN = eN(44867),
      ON = eN(44986),
      VN = eN(57801);
    let uN = !1;
    uN || (uN = !0, (0, VN.c)(tN.h, ON.d), tN.h.prototype.createPickingRayToRef = function(NN, nN, eN, tN, ON) {
      let uN = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        KN = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, VN.h)(this, NN, nN, eN, tN, ON, uN, KN)
    }, tN.h.prototype.createPickingRayInCameraSpace = function(NN, nN, eN) {
      return (0, VN.g)(this, NN, nN, eN)
    }, tN.h.prototype.createPickingRayInCameraSpaceToRef = function(NN, nN, eN, tN) {
      return (0, VN.f)(this, NN, nN, eN, tN)
    }, tN.h.prototype.pickWithBoundingInfo = function(NN, nN, eN, tN, ON) {
      return (0, VN.n)(this, NN, nN, eN, tN, ON)
    }, tN.h.prototype.oL = function(NN, nN, eN, tN, ON, uN) {
      let KN = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, VN.q)(this, NN, nN, eN, tN, ON, uN, KN)
    }, tN.h.prototype.pickWithRay = function(NN, nN, eN, tN) {
      return (0, VN.p)(this, NN, nN, eN, tN)
    }, tN.h.prototype.multiPick = function(NN, nN, eN, tN, ON) {
      return (0, VN.m)(this, NN, nN, eN, tN, ON)
    }, tN.h.prototype.multiPickWithRay = function(NN, nN, eN) {
      return (0, VN.k)(this, NN, nN, eN)
    })
  },
  57809: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => fN
    });
    var tN = eN(44781),
      ON = eN(44785),
      VN = eN(41256),
      uN = eN(45031),
      KN = eN(57811),
      HN = eN(44993),
      FN = eN(41304);
    let fN = (() => {
        var NN;
        let nN, eN, HN, FN, fN, rN, dN, LN, BN = KN.e,
          jN = [],
          TN = [],
          hN = [],
          RN = [],
          XN = [],
          YN = [],
          gN = [],
          JN = [],
          iN = [],
          wN = [],
          ZN = [],
          bN = [],
          GN = [];
        return NN = class extends BN {
          get shadowFrustumSize() {
            return this._shadowFrustumSize
          }
          set shadowFrustumSize(NN) {
            this._shadowFrustumSize = NN, this.forceProjectionMatrixCompute()
          }
          get shadowOrthoScale() {
            return this._shadowOrthoScale
          }
          set shadowOrthoScale(NN) {
            this._shadowOrthoScale = NN, this.forceProjectionMatrixCompute()
          }
          get orthoLeft() {
            return this._orthoLeft
          }
          set orthoLeft(NN) {
            this._orthoLeft = NN
          }
          get orthoRight() {
            return this._orthoRight
          }
          set orthoRight(NN) {
            this._orthoRight = NN
          }
          get orthoTop() {
            return this._orthoTop
          }
          set orthoTop(NN) {
            this._orthoTop = NN
          }
          get orthoBottom() {
            return this._orthoBottom
          }
          set orthoBottom(NN) {
            this._orthoBottom = NN
          }
          constructor(NN, nN, eN, ON) {
            super(NN, eN, ON), this._shadowFrustumSize = ((0, tN.m)(this, jN), 0), this._shadowOrthoScale = .1, this.autoUpdateExtends = (0, tN.m)(this, TN, !0), this.autoCalcShadowZBounds = ((0, tN.m)(this, hN), (0, tN.m)(this, RN, !1)), this._orthoLeft = ((0, tN.m)(this, XN), (0, tN.m)(this, YN, Number.MAX_VALUE)), this._orthoRight = ((0, tN.m)(this, gN), (0, tN.m)(this, JN, Number.MIN_VALUE)), this._orthoTop = ((0, tN.m)(this, iN), (0, tN.m)(this, wN, Number.MIN_VALUE)), this._orthoBottom = ((0, tN.m)(this, ZN), (0, tN.m)(this, bN, Number.MAX_VALUE)), (0, tN.m)(this, GN), this.position = nN.scale(-1), this.direction = nN
          }
          getClassName() {
            return "DirectionalLight"
          }
          getTypeID() {
            return uN.e.LIGHTTYPEID_DIRECTIONALLIGHT
          }
          _setDefaultShadowProjectionMatrix(NN, nN, eN) {
            this.shadowFrustumSize > 0 ? this._setDefaultFixedFrustumShadowProjectionMatrix(NN) : this._setDefaultAutoExtendShadowProjectionMatrix(NN, nN, eN)
          }
          _setDefaultFixedFrustumShadowProjectionMatrix(NN) {
            const nN = this.UW().activeCamera;
            VN.d.OrthoLHToRef(this.shadowFrustumSize, this.shadowFrustumSize, void 0 !== this.shadowMinZ ? this.shadowMinZ : nN ? nN.minZ : 0, void 0 !== this.shadowMaxZ ? this.shadowMaxZ : nN ? nN.maxZ : 1e4, NN, this.UW().zB().isNDCHalfZRange)
          }
          _setDefaultAutoExtendShadowProjectionMatrix(NN, nN, eN) {
            const tN = this.UW().activeCamera;
            if (this.autoUpdateExtends || this._orthoLeft === Number.MAX_VALUE) {
              const NN = VN.q.Zero();
              this._orthoLeft = Number.MAX_VALUE, this._orthoRight = -Number.MAX_VALUE, this._orthoTop = -Number.MAX_VALUE, this._orthoBottom = Number.MAX_VALUE;
              let tN = Number.MAX_VALUE,
                ON = -Number.MAX_VALUE;
              for (let uN = 0; uN < eN.length; uN++) {
                const KN = eN[uN];
                if (!KN) continue;
                const HN = KN.L_().boundingBox;
                for (let eN = 0; eN < HN.vectorsWorld.length; eN++) VN.q.TransformCoordinatesToRef(HN.vectorsWorld[eN], nN, NN), NN.x < this._orthoLeft && (this._orthoLeft = NN.x), NN.y < this._orthoBottom && (this._orthoBottom = NN.y), NN.x > this._orthoRight && (this._orthoRight = NN.x), NN.y > this._orthoTop && (this._orthoTop = NN.y), this.autoCalcShadowZBounds && (NN.z < tN && (tN = NN.z), NN.z > ON && (ON = NN.z))
              }
              this.autoCalcShadowZBounds && (this._shadowMinZ = tN, this._shadowMaxZ = ON)
            }
            const ON = this._orthoRight - this._orthoLeft,
              uN = this._orthoTop - this._orthoBottom,
              KN = void 0 !== this.shadowMinZ ? this.shadowMinZ : tN?.minZ || 0,
              HN = void 0 !== this.shadowMaxZ ? this.shadowMaxZ : tN?.maxZ || 1e4,
              FN = this.UW().zB().PuN;
            VN.d.OrthoOffCenterLHToRef(this._orthoLeft - ON * this.shadowOrthoScale, this._orthoRight + ON * this.shadowOrthoScale, this._orthoBottom - uN * this.shadowOrthoScale, this._orthoTop + uN * this.shadowOrthoScale, FN ? HN : KN, FN ? KN : HN, NN, this.UW().zB().isNDCHalfZRange)
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          transferToEffect(NN, nN) {
            return this.computeTransformedInformation() ? (this._uniformBuffer.updateFloat4("vLightData", this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z, 1, nN), this) : (this._uniformBuffer.updateFloat4("vLightData", this.direction.x, this.direction.y, this.direction.z, 1, nN), this)
          }
          transferToNodeMaterialEffect(NN, nN) {
            return this.computeTransformedInformation() ? (NN.setFloat3(nN, this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z), this) : (NN.setFloat3(nN, this.direction.x, this.direction.y, this.direction.z), this)
          }
          getDepthMinZ(NN) {
            const nN = this._scene.zB();
            return !nN.PuN && nN.isNDCHalfZRange ? 0 : 1
          }
          getDepthMaxZ(NN) {
            const nN = this._scene.zB();
            return nN.PuN && nN.isNDCHalfZRange ? 0 : 1
          }
          prepareLightSpecificDefines(NN, nN) {
            NN["DIRLIGHT" + nN] = !0
          }
        }, (() => {
          const VN = "function" === typeof Symbol && Symbol.metadata ? Object.create(BN[Symbol.metadata] ?? null) : void 0;
          nN = [(0, ON.A)()], eN = [(0, ON.A)()], HN = [(0, ON.A)()], FN = [(0, ON.A)()], fN = [(0, ON.A)("orthoLeft")], rN = [(0, ON.A)("orthoRight")], dN = [(0, ON.A)("orthoTop")], LN = [(0, ON.A)("orthoBottom")], (0, tN.i)(NN, null, nN, {
            kind: "getter",
            name: "shadowFrustumSize",
            static: !1,
            private: !1,
            access: {
              has: NN => "shadowFrustumSize" in NN,
              get: NN => NN.shadowFrustumSize
            },
            metadata: VN
          }, null, jN), (0, tN.i)(NN, null, eN, {
            kind: "getter",
            name: "shadowOrthoScale",
            static: !1,
            private: !1,
            access: {
              has: NN => "shadowOrthoScale" in NN,
              get: NN => NN.shadowOrthoScale
            },
            metadata: VN
          }, null, jN), (0, tN.i)(null, null, HN, {
            kind: "field",
            name: "autoUpdateExtends",
            static: !1,
            private: !1,
            access: {
              has: NN => "autoUpdateExtends" in NN,
              get: NN => NN.autoUpdateExtends,
              set: (NN, nN) => {
                NN.autoUpdateExtends = nN
              }
            },
            metadata: VN
          }, TN, hN), (0, tN.i)(null, null, FN, {
            kind: "field",
            name: "autoCalcShadowZBounds",
            static: !1,
            private: !1,
            access: {
              has: NN => "autoCalcShadowZBounds" in NN,
              get: NN => NN.autoCalcShadowZBounds,
              set: (NN, nN) => {
                NN.autoCalcShadowZBounds = nN
              }
            },
            metadata: VN
          }, RN, XN), (0, tN.i)(null, null, fN, {
            kind: "field",
            name: "_orthoLeft",
            static: !1,
            private: !1,
            access: {
              has: NN => "_orthoLeft" in NN,
              get: NN => NN._orthoLeft,
              set: (NN, nN) => {
                NN._orthoLeft = nN
              }
            },
            metadata: VN
          }, YN, gN), (0, tN.i)(null, null, rN, {
            kind: "field",
            name: "_orthoRight",
            static: !1,
            private: !1,
            access: {
              has: NN => "_orthoRight" in NN,
              get: NN => NN._orthoRight,
              set: (NN, nN) => {
                NN._orthoRight = nN
              }
            },
            metadata: VN
          }, JN, iN), (0, tN.i)(null, null, dN, {
            kind: "field",
            name: "_orthoTop",
            static: !1,
            private: !1,
            access: {
              has: NN => "_orthoTop" in NN,
              get: NN => NN._orthoTop,
              set: (NN, nN) => {
                NN._orthoTop = nN
              }
            },
            metadata: VN
          }, wN, ZN), (0, tN.i)(null, null, LN, {
            kind: "field",
            name: "_orthoBottom",
            static: !1,
            private: !1,
            access: {
              has: NN => "_orthoBottom" in NN,
              get: NN => NN._orthoBottom,
              set: (NN, nN) => {
                NN._orthoBottom = nN
              }
            },
            metadata: VN
          }, bN, GN), VN && Object.defineProperty(NN, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: VN
          })
        })(), NN
      })(),
      rN = !1;
    rN || (rN = !0, HN.e.AddNodeConstructor("Light_Type_1", ((NN, nN) => () => new fN(NN, VN.q.Zero(), nN))), (0, FN.e)("BABYLON.DirectionalLight", fN))
  },
  43031: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => ON,
      g: () => VN,
      h: () => uN,
      l: () => KN
    });
    var tN = eN(41365);
    class ON {
      constructor(NN, nN, eN) {
        this.gradient = NN, this.color1 = nN, this.color2 = eN
      }
      getColorToRef(NN) {
        this.color2 ? tN.f.LerpToRef(this.color1, this.color2, Math.random(), NN) : NN.bS(this.color1)
      }
    }
    class VN {
      constructor(NN, nN) {
        this.gradient = NN, this.color = nN
      }
    }
    class uN {
      constructor(NN, nN, eN) {
        this.gradient = NN, this.factor1 = nN, this.factor2 = eN
      }
      getFactor() {
        return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
      }
    }
    class KN {
      static GetCurrentGradient(NN, nN, eN) {
        if (nN[0].gradient > NN) return void eN(nN[0], nN[0], 1);
        for (let ON = 0; ON < nN.length - 1; ON++) {
          const tN = nN[ON],
            VN = nN[ON + 1];
          if (NN >= tN.gradient && NN <= VN.gradient) {
            return void eN(tN, VN, (NN - tN.gradient) / (VN.gradient - tN.gradient))
          }
        }
        const tN = nN.length - 1;
        eN(nN[tN], nN[tN], 1)
      }
    }
  },
  43033: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => uN
    });
    var tN = eN(41256),
      ON = eN(41289),
      VN = eN(42986);
    class uN {
      constructor() {
        this.direction1 = new tN.q(0, 1, 0), this.direction2 = new tN.q(0, 1, 0), this.minEmitBox = new tN.q(-.5, -.5, -.5), this.maxEmitBox = new tN.q(.5, .5, .5)
      }
      startDirectionFunction(NN, nN, eN, VN) {
        const uN = (0, ON.RandomRange)(this.direction1.x, this.direction2.x),
          KN = (0, ON.RandomRange)(this.direction1.y, this.direction2.y),
          HN = (0, ON.RandomRange)(this.direction1.z, this.direction2.z);
        if (VN) return nN.x = uN, nN.y = KN, void(nN.z = HN);
        tN.q.TransformNormalFromFloatsToRef(uN, KN, HN, NN, nN)
      }
      startPositionFunction(NN, nN, eN, VN) {
        const uN = (0, ON.RandomRange)(this.minEmitBox.x, this.maxEmitBox.x),
          KN = (0, ON.RandomRange)(this.minEmitBox.y, this.maxEmitBox.y),
          HN = (0, ON.RandomRange)(this.minEmitBox.z, this.maxEmitBox.z);
        if (VN) return nN.x = uN, nN.y = KN, void(nN.z = HN);
        tN.q.TransformCoordinatesFromFloatsToRef(uN, KN, HN, NN, nN)
      }
      clone() {
        const NN = new uN;
        return VN.d.DeepCopy(this, NN), NN
      }
      applyToShader(NN) {
        NN.setVector3("direction1", this.direction1), NN.setVector3("direction2", this.direction2), NN.setVector3("minEmitBox", this.minEmitBox), NN.setVector3("maxEmitBox", this.maxEmitBox)
      }
      buildUniformLayout(NN) {
        NN.addUniform("direction1", 3), NN.addUniform("direction2", 3), NN.addUniform("minEmitBox", 3), NN.addUniform("maxEmitBox", 3)
      }
      getEffectDefines() {
        return "#define BOXEMITTER"
      }
      getClassName() {
        return "BoxParticleEmitter"
      }
      serialize() {
        const NN = {};
        return NN.type = this.getClassName(), NN.direction1 = this.direction1.muN(), NN.direction2 = this.direction2.muN(), NN.minEmitBox = this.minEmitBox.muN(), NN.maxEmitBox = this.maxEmitBox.muN(), NN
      }
      parse(NN) {
        tN.q.FromArrayToRef(NN.direction1, 0, this.direction1), tN.q.FromArrayToRef(NN.direction2, 0, this.direction2), tN.q.FromArrayToRef(NN.minEmitBox, 0, this.minEmitBox), tN.q.FromArrayToRef(NN.maxEmitBox, 0, this.maxEmitBox)
      }
    }
  },
  42983: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => KN,
      e: () => uN
    });
    var tN = eN(41256),
      ON = eN(41289),
      VN = eN(42986);
    class uN {
      constructor() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          ON = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.radius = NN, this.height = nN, this.radiusRange = eN, this.directionRandomizer = ON, this._tempVector = tN.q.Zero()
      }
      startDirectionFunction(NN, nN, eN, VN, uN) {
        eN.position.subtractToRef(NN.getTranslation(), this._tempVector), this._tempVector.normalize(), tN.q.TransformNormalToRef(this._tempVector, uN, this._tempVector);
        const KN = (0, ON.RandomRange)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
        let HN = Math.atan2(this._tempVector.x, this._tempVector.z);
        HN += (0, ON.RandomRange)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = KN, this._tempVector.x = Math.sin(HN), this._tempVector.z = Math.cos(HN), this._tempVector.normalize(), VN ? nN.bS(this._tempVector) : tN.q.TransformNormalFromFloatsToRef(this._tempVector.x, this._tempVector.y, this._tempVector.z, NN, nN)
      }
      startPositionFunction(NN, nN, eN, VN) {
        const uN = (0, ON.RandomRange)(-this.height / 2, this.height / 2),
          KN = (0, ON.RandomRange)(0, 2 * Math.PI),
          HN = (0, ON.RandomRange)((1 - this.radiusRange) * (1 - this.radiusRange), 1),
          FN = Math.sqrt(HN) * this.radius,
          fN = FN * Math.cos(KN),
          rN = FN * Math.sin(KN);
        VN ? nN.RtN(fN, uN, rN) : tN.q.TransformCoordinatesFromFloatsToRef(fN, uN, rN, NN, nN)
      }
      clone() {
        const NN = new uN(this.radius, this.directionRandomizer);
        return VN.d.DeepCopy(this, NN), NN
      }
      applyToShader(NN) {
        NN.setFloat("radius", this.radius), NN.setFloat("height", this.height), NN.setFloat("radiusRange", this.radiusRange), NN.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(NN) {
        NN.addUniform("radius", 1), NN.addUniform("height", 1), NN.addUniform("radiusRange", 1), NN.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderParticleEmitter"
      }
      serialize() {
        const NN = {};
        return NN.type = this.getClassName(), NN.radius = this.radius, NN.height = this.height, NN.radiusRange = this.radiusRange, NN.directionRandomizer = this.directionRandomizer, NN
      }
      parse(NN) {
        this.radius = NN.radius, this.height = NN.height, this.radiusRange = NN.radiusRange, this.directionRandomizer = NN.directionRandomizer
      }
    }
    class KN extends uN {
      constructor() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          ON = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new tN.q(0, 1, 0),
          VN = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new tN.q(0, 1, 0);
        super(NN, nN, eN), this.direction1 = ON, this.direction2 = VN
      }
      startDirectionFunction(NN, nN, eN, VN) {
        const uN = (0, ON.RandomRange)(this.direction1.x, this.direction2.x),
          KN = (0, ON.RandomRange)(this.direction1.y, this.direction2.y),
          HN = (0, ON.RandomRange)(this.direction1.z, this.direction2.z);
        VN ? nN.RtN(uN, KN, HN) : tN.q.TransformNormalFromFloatsToRef(uN, KN, HN, NN, nN)
      }
      clone() {
        const NN = new KN(this.radius, this.height, this.radiusRange, this.direction1, this.direction2);
        return VN.d.DeepCopy(this, NN), NN
      }
      applyToShader(NN) {
        NN.setFloat("radius", this.radius), NN.setFloat("height", this.height), NN.setFloat("radiusRange", this.radiusRange), NN.setVector3("direction1", this.direction1), NN.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(NN) {
        NN.addUniform("radius", 1), NN.addUniform("height", 1), NN.addUniform("radiusRange", 1), NN.addUniform("direction1", 3), NN.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER\n#define DIRECTEDCYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderDirectedParticleEmitter"
      }
      serialize() {
        const NN = super.serialize();
        return NN.direction1 = this.direction1.muN(), NN.direction2 = this.direction2.muN(), NN
      }
      parse(NN) {
        super.parse(NN), tN.q.FromArrayToRef(NN.direction1, 0, this.direction1), tN.q.FromArrayToRef(NN.direction2, 0, this.direction2)
      }
    }
  },
  57816: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => mn
    });
    var tN = eN(43031),
      ON = eN(41280),
      VN = eN(41256),
      uN = eN(44917),
      KN = eN(57819),
      HN = eN(41274),
      FN = eN(45058),
      fN = eN(41365),
      rN = eN(43033),
      dN = eN(42986),
      LN = eN(41289);
    class BN {
      constructor() {
        this.direction1 = new VN.q(0, 1, 0), this.direction2 = new VN.q(0, 1, 0)
      }
      startDirectionFunction(NN, nN, eN, tN) {
        const ON = (0, LN.RandomRange)(this.direction1.x, this.direction2.x),
          uN = (0, LN.RandomRange)(this.direction1.y, this.direction2.y),
          KN = (0, LN.RandomRange)(this.direction1.z, this.direction2.z);
        tN ? nN.RtN(ON, uN, KN) : VN.q.TransformNormalFromFloatsToRef(ON, uN, KN, NN, nN)
      }
      startPositionFunction(NN, nN, eN, tN) {
        tN ? nN.RtN(0, 0, 0) : VN.q.TransformCoordinatesFromFloatsToRef(0, 0, 0, NN, nN)
      }
      clone() {
        const NN = new BN;
        return dN.d.DeepCopy(this, NN), NN
      }
      applyToShader(NN) {
        NN.setVector3("direction1", this.direction1), NN.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(NN) {
        NN.addUniform("direction1", 3), NN.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define POINTEMITTER"
      }
      getClassName() {
        return "PointParticleEmitter"
      }
      serialize() {
        const NN = {};
        return NN.type = this.getClassName(), NN.direction1 = this.direction1.muN(), NN.direction2 = this.direction2.muN(), NN
      }
      parse(NN) {
        VN.q.FromArrayToRef(NN.direction1, 0, this.direction1), VN.q.FromArrayToRef(NN.direction2, 0, this.direction2)
      }
    }
    class jN {
      constructor() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = NN, this.radiusRange = nN, this.directionRandomizer = eN
      }
      startDirectionFunction(NN, nN, eN, tN) {
        const ON = eN.position.subtract(NN.getTranslation()).normalize(),
          uN = (0, LN.RandomRange)(0, this.directionRandomizer),
          KN = (0, LN.RandomRange)(0, this.directionRandomizer),
          HN = (0, LN.RandomRange)(0, this.directionRandomizer);
        ON.x += uN, ON.y += KN, ON.z += HN, ON.normalize(), tN ? nN.bS(ON) : VN.q.TransformNormalFromFloatsToRef(ON.x, ON.y, ON.z, NN, nN)
      }
      startPositionFunction(NN, nN, eN, tN) {
        const ON = this.radius - (0, LN.RandomRange)(0, this.radius * this.radiusRange),
          uN = (0, LN.RandomRange)(0, 1),
          KN = (0, LN.RandomRange)(0, 2 * Math.PI),
          HN = Math.acos(2 * uN - 1),
          FN = ON * Math.cos(KN) * Math.sin(HN),
          fN = ON * Math.cos(HN),
          rN = ON * Math.sin(KN) * Math.sin(HN);
        tN ? nN.RtN(FN, Math.abs(fN), rN) : VN.q.TransformCoordinatesFromFloatsToRef(FN, Math.abs(fN), rN, NN, nN)
      }
      clone() {
        const NN = new jN(this.radius, this.directionRandomizer);
        return dN.d.DeepCopy(this, NN), NN
      }
      applyToShader(NN) {
        NN.setFloat("radius", this.radius), NN.setFloat("radiusRange", this.radiusRange), NN.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(NN) {
        NN.addUniform("radius", 1), NN.addUniform("radiusRange", 1), NN.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define HEMISPHERICEMITTER"
      }
      getClassName() {
        return "HemisphericParticleEmitter"
      }
      serialize() {
        const NN = {};
        return NN.type = this.getClassName(), NN.radius = this.radius, NN.radiusRange = this.radiusRange, NN.directionRandomizer = this.directionRandomizer, NN
      }
      parse(NN) {
        this.radius = NN.radius, this.radiusRange = NN.radiusRange, this.directionRandomizer = NN.directionRandomizer
      }
    }
    class TN {
      constructor() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = NN, this.radiusRange = nN, this.directionRandomizer = eN
      }
      startDirectionFunction(NN, nN, eN, tN) {
        const ON = eN.position.subtract(NN.getTranslation()).normalize(),
          uN = (0, LN.RandomRange)(0, this.directionRandomizer),
          KN = (0, LN.RandomRange)(0, this.directionRandomizer),
          HN = (0, LN.RandomRange)(0, this.directionRandomizer);
        ON.x += uN, ON.y += KN, ON.z += HN, ON.normalize(), tN ? nN.bS(ON) : VN.q.TransformNormalFromFloatsToRef(ON.x, ON.y, ON.z, NN, nN)
      }
      startPositionFunction(NN, nN, eN, tN) {
        const ON = this.radius - (0, LN.RandomRange)(0, this.radius * this.radiusRange),
          uN = (0, LN.RandomRange)(0, 1),
          KN = (0, LN.RandomRange)(0, 2 * Math.PI),
          HN = Math.acos(2 * uN - 1),
          FN = ON * Math.cos(KN) * Math.sin(HN),
          fN = ON * Math.cos(HN),
          rN = ON * Math.sin(KN) * Math.sin(HN);
        tN ? nN.RtN(FN, fN, rN) : VN.q.TransformCoordinatesFromFloatsToRef(FN, fN, rN, NN, nN)
      }
      clone() {
        const NN = new TN(this.radius, this.directionRandomizer);
        return dN.d.DeepCopy(this, NN), NN
      }
      applyToShader(NN) {
        NN.setFloat("radius", this.radius), NN.setFloat("radiusRange", this.radiusRange), NN.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(NN) {
        NN.addUniform("radius", 1), NN.addUniform("radiusRange", 1), NN.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define SPHEREEMITTER"
      }
      getClassName() {
        return "SphereParticleEmitter"
      }
      serialize() {
        const NN = {};
        return NN.type = this.getClassName(), NN.radius = this.radius, NN.radiusRange = this.radiusRange, NN.directionRandomizer = this.directionRandomizer, NN
      }
      parse(NN) {
        this.radius = NN.radius, this.radiusRange = NN.radiusRange, this.directionRandomizer = NN.directionRandomizer
      }
    }
    class hN extends TN {
      constructor() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new VN.q(0, 1, 0),
          eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new VN.q(0, 1, 0);
        super(NN), this.direction1 = nN, this.direction2 = eN
      }
      startDirectionFunction(NN, nN, eN, tN) {
        const ON = (0, LN.RandomRange)(this.direction1.x, this.direction2.x),
          uN = (0, LN.RandomRange)(this.direction1.y, this.direction2.y),
          KN = (0, LN.RandomRange)(this.direction1.z, this.direction2.z);
        tN ? nN.RtN(ON, uN, KN) : VN.q.TransformNormalFromFloatsToRef(ON, uN, KN, NN, nN)
      }
      clone() {
        const NN = new hN(this.radius, this.direction1, this.direction2);
        return dN.d.DeepCopy(this, NN), NN
      }
      applyToShader(NN) {
        NN.setFloat("radius", this.radius), NN.setFloat("radiusRange", this.radiusRange), NN.setVector3("direction1", this.direction1), NN.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(NN) {
        NN.addUniform("radius", 1), NN.addUniform("radiusRange", 1), NN.addUniform("direction1", 3), NN.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define SPHEREEMITTER\n#define DIRECTEDSPHEREEMITTER"
      }
      getClassName() {
        return "SphereDirectedParticleEmitter"
      }
      serialize() {
        const NN = super.serialize();
        return NN.direction1 = this.direction1.muN(), NN.direction2 = this.direction2.muN(), NN
      }
      parse(NN) {
        super.parse(NN), VN.q.FromArrayToRef(NN.direction1, 0, this.direction1), VN.q.FromArrayToRef(NN.direction2, 0, this.direction2)
      }
    }
    var RN = eN(42983);
    class XN {
      get radius() {
        return this._radius
      }
      set radius(NN) {
        this._radius = NN, this._buildHeight()
      }
      get angle() {
        return this._angle
      }
      set angle(NN) {
        this._angle = NN, this._buildHeight()
      }
      _buildHeight() {
        0 !== this._angle ? this._height = this._radius / Math.tan(this._angle / 2) : this._height = 1
      }
      constructor() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.directionRandomizer = eN, this.radiusRange = 1, this.heightRange = 1, this.emitFromSpawnPointOnly = !1, this.angle = nN, this.radius = NN
      }
      startDirectionFunction(NN, nN, eN, tN) {
        const ON = eN.position.subtract(NN.getTranslation()).normalize(),
          uN = (0, LN.RandomRange)(0, this.directionRandomizer),
          KN = (0, LN.RandomRange)(0, this.directionRandomizer),
          HN = (0, LN.RandomRange)(0, this.directionRandomizer);
        ON.x += uN, ON.y += KN, ON.z += HN, ON.normalize(), tN ? nN.bS(ON) : VN.q.TransformNormalFromFloatsToRef(ON.x, ON.y, ON.z, NN, nN)
      }
      startPositionFunction(NN, nN, eN, tN) {
        const ON = (0, LN.RandomRange)(0, 2 * Math.PI);
        let uN;
        this.emitFromSpawnPointOnly ? uN = 1e-4 : (uN = (0, LN.RandomRange)(0, this.heightRange), uN = 1 - uN * uN);
        let KN = this._radius - (0, LN.RandomRange)(0, this._radius * this.radiusRange);
        KN *= uN;
        const HN = KN * Math.sin(ON),
          FN = KN * Math.cos(ON),
          fN = uN * this._height;
        if (tN) return nN.x = HN, nN.y = fN, void(nN.z = FN);
        VN.q.TransformCoordinatesFromFloatsToRef(HN, fN, FN, NN, nN)
      }
      clone() {
        const NN = new XN(this._radius, this._angle, this.directionRandomizer);
        return dN.d.DeepCopy(this, NN), NN
      }
      applyToShader(NN) {
        NN.setFloat2("radius", this._radius, this.radiusRange), NN.setFloat("coneAngle", this._angle), NN.setFloat2("height", this._height, this.heightRange), NN.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(NN) {
        NN.addUniform("radius", 2), NN.addUniform("coneAngle", 1), NN.addUniform("height", 2), NN.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        let NN = "#define CONEEMITTER";
        return this.emitFromSpawnPointOnly && (NN += "\n#define CONEEMITTERSPAWNPOINT"), NN
      }
      getClassName() {
        return "ConeParticleEmitter"
      }
      serialize() {
        const NN = {};
        return NN.type = this.getClassName(), NN.radius = this._radius, NN.angle = this._angle, NN.directionRandomizer = this.directionRandomizer, NN.radiusRange = this.radiusRange, NN.heightRange = this.heightRange, NN.emitFromSpawnPointOnly = this.emitFromSpawnPointOnly, NN
      }
      parse(NN) {
        this.radius = NN.radius, this.angle = NN.angle, this.directionRandomizer = NN.directionRandomizer, this.radiusRange = void 0 !== NN.radiusRange ? NN.radiusRange : 1, this.heightRange = void 0 !== NN.heightRange ? NN.heightRange : 1, this.emitFromSpawnPointOnly = void 0 !== NN.emitFromSpawnPointOnly && NN.emitFromSpawnPointOnly
      }
    }
    class YN extends XN {
      constructor() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new VN.q(0, 1, 0),
          tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new VN.q(0, 1, 0);
        super(NN, nN), this.direction1 = eN, this.direction2 = tN
      }
      startDirectionFunction(NN, nN, eN, tN) {
        const ON = (0, LN.RandomRange)(this.direction1.x, this.direction2.x),
          uN = (0, LN.RandomRange)(this.direction1.y, this.direction2.y),
          KN = (0, LN.RandomRange)(this.direction1.z, this.direction2.z);
        tN ? nN.RtN(ON, uN, KN) : VN.q.TransformNormalFromFloatsToRef(ON, uN, KN, NN, nN)
      }
      clone() {
        const NN = new YN(this.radius, this.angle, this.direction1, this.direction2);
        return dN.d.DeepCopy(this, NN), NN
      }
      applyToShader(NN) {
        super.applyToShader(NN), NN.setVector3("direction1", this.direction1), NN.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(NN) {
        super.buildUniformLayout(NN), NN.addUniform("direction1", 3), NN.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CONEEMITTER\n#define DIRECTEDCONEEMITTER"
      }
      getClassName() {
        return "ConeDirectedParticleEmitter"
      }
      serialize() {
        const NN = super.serialize();
        return NN.direction1 = this.direction1.muN(), NN.direction2 = this.direction2.muN(), NN
      }
      parse(NN) {
        super.parse(NN), VN.q.FromArrayToRef(NN.direction1, 0, this.direction1), VN.q.FromArrayToRef(NN.direction2, 0, this.direction2)
      }
    }
    class gN {
      get mesh() {
        return this._mesh
      }
      set mesh(NN) {
        this._mesh !== NN && (this._mesh = NN, NN ? (this._indices = NN.WuN(), this._positions = NN.getVerticesData(uN.i.PositionKind), this._normals = NN.getVerticesData(uN.i.NormalKind)) : (this._indices = null, this._positions = null, this._normals = null))
      }
      constructor() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this._indices = null, this._positions = null, this._normals = null, this._storedNormal = VN.q.Zero(), this._mesh = null, this.direction1 = new VN.q(0, 1, 0), this.direction2 = new VN.q(0, 1, 0), this.useMeshNormalsForDirection = !0, this.mesh = NN
      }
      startDirectionFunction(NN, nN, eN, tN) {
        if (this.useMeshNormalsForDirection && this._normals) return void VN.q.TransformNormalToRef(this._storedNormal, NN, nN);
        const ON = (0, LN.RandomRange)(this.direction1.x, this.direction2.x),
          uN = (0, LN.RandomRange)(this.direction1.y, this.direction2.y),
          KN = (0, LN.RandomRange)(this.direction1.z, this.direction2.z);
        tN ? nN.RtN(ON, uN, KN) : VN.q.TransformNormalFromFloatsToRef(ON, uN, KN, NN, nN)
      }
      startPositionFunction(NN, nN, eN, tN) {
        if (!this._indices || !this._positions) return;
        const ON = 3 * (Math.random() * (this._indices.length / 3) | 0),
          uN = Math.random(),
          KN = Math.random() * (1 - uN),
          HN = 1 - uN - KN,
          FN = this._indices[ON],
          fN = this._indices[ON + 1],
          rN = this._indices[ON + 2],
          dN = VN.m.AB[0],
          LN = VN.m.AB[1],
          BN = VN.m.AB[2],
          jN = VN.m.AB[3];
        VN.q.FromArrayToRef(this._positions, 3 * FN, dN), VN.q.FromArrayToRef(this._positions, 3 * fN, LN), VN.q.FromArrayToRef(this._positions, 3 * rN, BN), jN.x = uN * dN.x + KN * LN.x + HN * BN.x, jN.y = uN * dN.y + KN * LN.y + HN * BN.y, jN.z = uN * dN.z + KN * LN.z + HN * BN.z, tN ? nN.RtN(jN.x, jN.y, jN.z) : VN.q.TransformCoordinatesFromFloatsToRef(jN.x, jN.y, jN.z, NN, nN), this.useMeshNormalsForDirection && this._normals && (VN.q.FromArrayToRef(this._normals, 3 * FN, dN), VN.q.FromArrayToRef(this._normals, 3 * fN, LN), VN.q.FromArrayToRef(this._normals, 3 * rN, BN), this._storedNormal.x = uN * dN.x + KN * LN.x + HN * BN.x, this._storedNormal.y = uN * dN.y + KN * LN.y + HN * BN.y, this._storedNormal.z = uN * dN.z + KN * LN.z + HN * BN.z)
      }
      clone() {
        const NN = new gN(this.mesh);
        return dN.d.DeepCopy(this, NN), NN
      }
      applyToShader(NN) {
        NN.setVector3("direction1", this.direction1), NN.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(NN) {
        NN.addUniform("direction1", 3), NN.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return ""
      }
      getClassName() {
        return "MeshParticleEmitter"
      }
      serialize() {
        const NN = {};
        return NN.type = this.getClassName(), NN.direction1 = this.direction1.muN(), NN.direction2 = this.direction2.muN(), NN.meshId = this.mesh?.id, NN.useMeshNormalsForDirection = this.useMeshNormalsForDirection, NN
      }
      parse(NN, nN) {
        VN.q.FromArrayToRef(NN.direction1, 0, this.direction1), VN.q.FromArrayToRef(NN.direction2, 0, this.direction2), NN.meshId && nN && (this.mesh = nN.getLastMeshById(NN.meshId)), this.useMeshNormalsForDirection = NN.useMeshNormalsForDirection
      }
    }
    class JN {
      get targetStopDuration() {
        return this._targetStopDuration
      }
      set targetStopDuration(NN) {
        this._targetStopDuration !== NN && (this._targetStopDuration = NN)
      }
      get isNodeGenerated() {
        return !1
      }
      get noiseTexture() {
        return this._noiseTexture
      }
      set noiseTexture(NN) {
        this._noiseTexture !== NN && (this._noiseTexture = NN, this._reset())
      }
      get attractors() {
        return this._attractors.slice(0)
      }
      addAttractor(NN) {
        this._attractors.push(NN)
      }
      removeAttractor(NN) {
        const nN = this._attractors.indexOf(NN); - 1 !== nN && this._attractors.splice(nN, 1)
      }
      get _isAnimationSheetEnabled() {
        return this._animationSheetEnabled
      }
      set _isAnimationSheetEnabled(NN) {
        this._animationSheetEnabled !== NN && (this._animationSheetEnabled = NN)
      }
      get isAnimationSheetEnabled() {
        return this._isAnimationSheetEnabled
      }
      set isAnimationSheetEnabled(NN) {
        this._isAnimationSheetEnabled != NN && (this._isAnimationSheetEnabled = NN, this._reset())
      }
      get useLogarithmicDepth() {
        return this._useLogarithmicDepth
      }
      set useLogarithmicDepth(NN) {
        this._useLogarithmicDepth = NN && this.UW().zB().getCaps().fragmentDepthSupported
      }
      UW() {
        return this._scene
      }
      _hasTargetStopDurationDependantGradient() {
        return this._startSizeGradients && this._startSizeGradients.length > 0 || this._emitRateGradients && this._emitRateGradients.length > 0 || this._lifeTimeGradients && this._lifeTimeGradients.length > 0
      }
      _setEngineBasedOnBlendMode(NN) {
        switch (NN) {
          case JN.BLENDMODE_MULTIPLYADD:
            return;
          case JN.BLENDMODE_ADD:
            NN = 1;
            break;
          case JN.BLENDMODE_ONEONE:
            NN = 6;
            break;
          case JN.BLENDMODE_STANDARD:
            NN = 2;
            break;
          case JN.BLENDMODE_MULTIPLY:
            NN = 4;
            break;
          case JN.BLENDMODE_SUBTRACT:
            NN = 3
        }
        this._engine.setAlphaMode(NN)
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
      addEmitRateGradient(NN, nN, eN) {
        return this._emitRateGradients || (this._emitRateGradients = []), this._addFactorGradient(this._emitRateGradients, NN, nN, eN), this
      }
      removeEmitRateGradient(NN) {
        return this._removeFactorGradient(this._emitRateGradients, NN), this
      }
      get direction1() {
        return this.particleEmitterType.direction1 ? this.particleEmitterType.direction1 : VN.q.Zero()
      }
      set direction1(NN) {
        this.particleEmitterType.direction1 && (this.particleEmitterType.direction1 = NN)
      }
      get direction2() {
        return this.particleEmitterType.direction2 ? this.particleEmitterType.direction2 : VN.q.Zero()
      }
      set direction2(NN) {
        this.particleEmitterType.direction2 && (this.particleEmitterType.direction2 = NN)
      }
      get minEmitBox() {
        return this.particleEmitterType.minEmitBox ? this.particleEmitterType.minEmitBox : VN.q.Zero()
      }
      set minEmitBox(NN) {
        this.particleEmitterType.minEmitBox && (this.particleEmitterType.minEmitBox = NN)
      }
      get maxEmitBox() {
        return this.particleEmitterType.maxEmitBox ? this.particleEmitterType.maxEmitBox : VN.q.Zero()
      }
      set maxEmitBox(NN) {
        this.particleEmitterType.maxEmitBox && (this.particleEmitterType.maxEmitBox = NN)
      }
      get billboardMode() {
        return this._billboardMode
      }
      set billboardMode(NN) {
        this._billboardMode !== NN && (this._billboardMode = NN, this._reset())
      }
      get isBillboardBased() {
        return this._isBillboardBased
      }
      set isBillboardBased(NN) {
        this._isBillboardBased !== NN && (this._isBillboardBased = NN, this._reset())
      }
      get imageProcessingConfiguration() {
        return this._imageProcessingConfiguration
      }
      set imageProcessingConfiguration(NN) {
        this._attachImageProcessingConfiguration(NN)
      }
      _attachImageProcessingConfiguration(NN) {
        NN !== this._imageProcessingConfiguration && (!NN && this._scene ? this._imageProcessingConfiguration = this._scene.imageProcessingConfiguration : this._imageProcessingConfiguration = NN)
      }
      _reset() {}
      _addFactorGradient(NN, nN, eN, ON) {
        const VN = new tN.h(nN, eN, ON);
        NN.push(VN), NN.sort(((NN, nN) => NN.gradient < nN.gradient ? -1 : NN.gradient > nN.gradient ? 1 : 0))
      }
      _removeFactorGradient(NN, nN) {
        if (!NN) return;
        let eN = 0;
        for (const tN of NN) {
          if (tN.gradient === nN) {
            NN.splice(eN, 1);
            break
          }
          eN++
        }
      }
      _removeGradientAndTexture(NN, nN, eN) {
        if (!nN) return this;
        let tN = 0;
        for (const ON of nN) {
          if (ON.gradient === NN) {
            nN.splice(tN, 1);
            break
          }
          tN++
        }
        return eN && eN.dispose(), this
      }
      constructor(NN) {
        this.animations = [], this.renderingGroupId = 0, this.emitter = VN.q.Zero(), this.emitRate = 10, this.manualEmitCount = -1, this.updateSpeed = .01, this._targetStopDuration = 0, this.disposeOnStop = !1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minSize = 1, this.maxSize = 1, this.minScaleX = 1, this.maxScaleX = 1, this.minScaleY = 1, this.maxScaleY = 1, this.minInitialRotation = 0, this.maxInitialRotation = 0, this.minAngularSpeed = 0, this.maxAngularSpeed = 0, this.layerMask = 268435455, this.customShader = null, this.preventAutoStart = !1, this.applyFog = !1, this._wasDispatched = !1, this._rootUrl = "", this.noiseStrength = new VN.q(10, 10, 10), this._attractors = [], this.onAnimationEnd = null, this.blendMode = JN.BLENDMODE_ONEONE, this.forceDepthWrite = !1, this.preWarmCycles = 0, this.preWarmStepOffset = 1, this.spriteCellChangeSpeed = 1, this.startSpriteCellID = 0, this.endSpriteCellID = 0, this.spriteCellWidth = 0, this.spriteCellHeight = 0, this.spriteCellLoop = !0, this.spriteRandomStartCell = !1, this.translationPivot = new VN.p(0, 0), this._animationSheetEnabled = !1, this.beginAnimationOnStart = !1, this.beginAnimationFrom = 0, this.beginAnimationTo = 60, this.beginAnimationLoop = !1, this.worldOffset = new VN.q(0, 0, 0), this._useLogarithmicDepth = !1, this.gravity = VN.q.Zero(), this._colorGradients = null, this._sizeGradients = null, this._lifeTimeGradients = null, this._angularSpeedGradients = null, this._velocityGradients = null, this._limitVelocityGradients = null, this._dragGradients = null, this._emitRateGradients = null, this._startSizeGradients = null, this._rampGradients = null, this._colorRemapGradients = null, this._alphaRemapGradients = null, this.startDelay = 0, this.limitVelocityDamping = .4, this.color1 = new fN.f(1, 1, 1, 1), this.color2 = new fN.f(1, 1, 1, 1), this.colorDead = new fN.f(0, 0, 0, 1), this.textureMask = new fN.f(1, 1, 1, 1), this._isSubEmitter = !1, this._billboardMode = 7, this._isBillboardBased = !0, this._imageProcessingConfigurationDefines = new FN.e, this.id = NN, this.name = NN
      }
      createPointEmitter(NN, nN) {
        const eN = function(NN, nN) {
          const eN = new BN;
          return eN.direction1 = NN, eN.direction2 = nN, eN
        }(NN, nN);
        return this.particleEmitterType = eN, eN
      }
      createHemisphericEmitter() {
        const NN = function() {
          return new jN(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = NN, NN
      }
      createSphereEmitter() {
        const NN = function() {
          return new TN(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = NN, NN
      }
      createDirectedSphereEmitter() {
        const NN = function() {
          let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new VN.q(0, 1, 0),
            eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new VN.q(0, 1, 0);
          return new hN(NN, nN, eN)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new VN.q(0, 1, 0), arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new VN.q(0, 1, 0));
        return this.particleEmitterType = NN, NN
      }
      createCylinderEmitter() {
        const NN = function() {
          let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
            eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
          return new RN.e(NN, nN, eN, tN)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
        return this.particleEmitterType = NN, NN
      }
      createDirectedCylinderEmitter() {
        const NN = function() {
          let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
            eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new VN.q(0, 1, 0),
            ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new VN.q(0, 1, 0);
          return new RN.b(NN, nN, eN, tN, ON)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new VN.q(0, 1, 0), arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new VN.q(0, 1, 0));
        return this.particleEmitterType = NN, NN
      }
      createConeEmitter() {
        const NN = function() {
          let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4;
          return new XN(NN, nN)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4);
        return this.particleEmitterType = NN, NN
      }
      createDirectedConeEmitter() {
        const NN = function() {
          let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4,
            eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new VN.q(0, 1, 0),
            tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new VN.q(0, 1, 0);
          return new YN(NN, nN, eN, tN)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new VN.q(0, 1, 0), arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new VN.q(0, 1, 0));
        return this.particleEmitterType = NN, NN
      }
      createBoxEmitter(NN, nN, eN, tN) {
        const ON = new rN.c;
        return this.particleEmitterType = ON, this.direction1 = NN, this.direction2 = nN, this.minEmitBox = eN, this.maxEmitBox = tN, ON
      }
      createMeshEmitter() {
        const NN = function() {
          return new gN(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null);
        return this.particleEmitterType = NN, NN
      }
    }
    JN.BLENDMODE_ONEONE = 0, JN.BLENDMODE_STANDARD = 1, JN.BLENDMODE_ADD = 2, JN.BLENDMODE_MULTIPLY = 3, JN.BLENDMODE_MULTIPLYADD = 4, JN.BLENDMODE_SUBTRACT = -1;
    class iN {
      constructor() {
        this.attachedSubEmitters = null, this.currentColor1 = new fN.f(0, 0, 0, 0), this.currentColor2 = new fN.f(0, 0, 0, 0), this.currentSize1 = 0, this.currentSize2 = 0, this.currentAngularSpeed1 = 0, this.currentAngularSpeed2 = 0, this.currentVelocity1 = 0, this.currentVelocity2 = 0, this.scaledDirection = VN.q.Zero(), this.currentLimitVelocity1 = 0, this.currentLimitVelocity2 = 0, this.currentDrag1 = 0, this.currentDrag2 = 0
      }
      reset() {
        this.currentColorGradient = null, this.currentSizeGradient = null, this.currentAngularSpeedGradient = null, this.currentVelocityGradient = null, this.currentLimitVelocityGradient = null, this.currentDragGradient = null, this.randomCellOffset = void 0, this.randomNoiseCoordinates1 = null, this.randomNoiseCoordinates2 = null
      }
    }
    class wN {
      constructor(NN) {
        this.particleSystem = NN, this.position = VN.q.Zero(), this.direction = VN.q.Zero(), this.color = new fN.f(0, 0, 0, 0), this.colorStep = new fN.f(0, 0, 0, 0), this.initialColor = new fN.f(0, 0, 0, 0), this.colorDead = new fN.f(0, 0, 0, 0), this.lifeTime = 1, this.age = 0, this.size = 0, this.scale = new VN.p(1, 1), this.angle = 0, this.angularSpeed = 0, this.cellIndex = 0, this.metadata = null, this._properties = new iN, this.id = wN._Count++, this.particleSystem.isAnimationSheetEnabled && this._updateCellInfoFromSystem()
      }
      _updateCellInfoFromSystem() {
        this.cellIndex = this.particleSystem.startSpriteCellID
      }
      updateCellIndex() {
        let NN = this.age,
          nN = this.particleSystem.spriteCellChangeSpeed;
        this.particleSystem.spriteRandomStartCell && (void 0 === this._properties.randomCellOffset && (this._properties.randomCellOffset = Math.random() * this.lifeTime), 0 === nN ? (nN = 1, NN = this._properties.randomCellOffset) : NN += this._properties.randomCellOffset);
        const eN = this._properties.initialEndSpriteCellId - this._properties.initialStartSpriteCellId + 1;
        let tN;
        tN = this._properties.initialSpriteCellLoop ? (0, LN.Clamp)(NN * nN % this.lifeTime / this.lifeTime) : (0, LN.Clamp)(NN * nN / this.lifeTime), this.cellIndex = this._properties.initialStartSpriteCellId + tN * eN | 0
      }
      _inheritParticleInfoToSubEmitter(NN) {
        if (NN.particleSystem.emitter.position) {
          const nN = NN.particleSystem.emitter;
          if (nN.position.bS(this.position), NN.inheritDirection) {
            const NN = VN.m.AB[0];
            this.direction.normalizeToRef(NN), nN.setDirection(NN, 0, Math.PI / 2)
          }
        } else {
          NN.particleSystem.emitter.bS(this.position)
        }
        this.direction.scaleToRef(NN.inheritedVelocityAmount / 2, VN.m.AB[0]), NN.particleSystem._inheritedVelocityOffset.bS(VN.m.AB[0])
      }
      _inheritParticleInfoToSubEmitters() {
        if (this._properties.attachedSubEmitters && this._properties.attachedSubEmitters.length > 0)
          for (const NN of this._properties.attachedSubEmitters) this._inheritParticleInfoToSubEmitter(NN)
      }
      _reset() {
        this._properties.onReset && this._properties.onReset(), this.age = 0, this.id = wN._Count++, this._properties.reset(), this.metadata = null, this.cellIndex = this.particleSystem.startSpriteCellID
      }
      copyTo(NN) {
        NN.position.bS(this.position), this._properties.initialDirection ? NN._properties.initialDirection ? NN._properties.initialDirection.bS(this._properties.initialDirection) : NN._properties.initialDirection = this._properties.initialDirection.clone() : NN._properties.initialDirection = null, NN.direction.bS(this.direction), this._properties.localPosition && (NN._properties.localPosition ? NN._properties.localPosition.bS(this._properties.localPosition) : NN._properties.localPosition = this._properties.localPosition.clone()), NN.color.bS(this.color), NN.colorStep.bS(this.colorStep), NN.initialColor.bS(this.initialColor), NN.colorDead.bS(this.colorDead), NN.lifeTime = this.lifeTime, NN.age = this.age, NN._properties.randomCellOffset = this._properties.randomCellOffset, NN.size = this.size, NN.scale.bS(this.scale), NN.angle = this.angle, NN.angularSpeed = this.angularSpeed, NN.particleSystem = this.particleSystem, NN.cellIndex = this.cellIndex, NN.id = this.id, NN._properties.attachedSubEmitters = this._properties.attachedSubEmitters, this._properties.currentColorGradient && (NN._properties.currentColorGradient = this._properties.currentColorGradient, NN._properties.currentColor1.bS(this._properties.currentColor1), NN._properties.currentColor2.bS(this._properties.currentColor2)), this._properties.currentSizeGradient && (NN._properties.currentSizeGradient = this._properties.currentSizeGradient, NN._properties.currentSize1 = this._properties.currentSize1, NN._properties.currentSize2 = this._properties.currentSize2), this._properties.currentAngularSpeedGradient && (NN._properties.currentAngularSpeedGradient = this._properties.currentAngularSpeedGradient, NN._properties.currentAngularSpeed1 = this._properties.currentAngularSpeed1, NN._properties.currentAngularSpeed2 = this._properties.currentAngularSpeed2), this._properties.currentVelocityGradient && (NN._properties.currentVelocityGradient = this._properties.currentVelocityGradient, NN._properties.currentVelocity1 = this._properties.currentVelocity1, NN._properties.currentVelocity2 = this._properties.currentVelocity2), this._properties.currentLimitVelocityGradient && (NN._properties.currentLimitVelocityGradient = this._properties.currentLimitVelocityGradient, NN._properties.currentLimitVelocity1 = this._properties.currentLimitVelocity1, NN._properties.currentLimitVelocity2 = this._properties.currentLimitVelocity2), this._properties.currentDragGradient && (NN._properties.currentDragGradient = this._properties.currentDragGradient, NN._properties.currentDrag1 = this._properties.currentDrag1, NN._properties.currentDrag2 = this._properties.currentDrag2), this.particleSystem.isAnimationSheetEnabled && (NN._properties.initialStartSpriteCellId = this._properties.initialStartSpriteCellId, NN._properties.initialEndSpriteCellId = this._properties.initialEndSpriteCellId, NN._properties.initialSpriteCellLoop = this._properties.initialSpriteCellLoop), this.particleSystem.useRampGradients && (NN.remapData && this.remapData ? NN.remapData.bS(this.remapData) : NN.remapData = new VN.s(0, 0, 0, 0)), this._properties.randomNoiseCoordinates1 && this._properties.randomNoiseCoordinates2 && (NN._properties.randomNoiseCoordinates1 && NN._properties.randomNoiseCoordinates2 ? (NN._properties.randomNoiseCoordinates1.bS(this._properties.randomNoiseCoordinates1), NN._properties.randomNoiseCoordinates2.bS(this._properties.randomNoiseCoordinates2)) : (NN._properties.randomNoiseCoordinates1 = this._properties.randomNoiseCoordinates1.clone(), NN._properties.randomNoiseCoordinates2 = this._properties.randomNoiseCoordinates2.clone())), NN.metadata = this.metadata
      }
    }
    wN._Count = 0;
    var ZN = eN(45819);
    class bN {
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
      constructor(NN, nN, eN, tN) {
        if (this._events = new Array, this._currentFrame = 0, this._originalValue = new Array, this._originalBlendValue = null, this._offsetsCache = {}, this._highLimitsCache = {}, this._stopped = !1, this._blendingFactor = 0, this._currentValue = null, this._currentActiveTarget = null, this._directTarget = null, this._targetPath = "", this._weight = 1, this._absoluteFrameOffset = 0, this._previousElapsedTime = 0, this._yoyoDirection = 1, this._previousAbsoluteFrame = 0, this._playbackFrom = 0, this._playbackTo = 0, this._playbackFrames = 0, this._playbackProgress = 0, this._playbackSyncRoot = null, this._playbackJumped = !1, this._playbackSyncMasterPlayed = 0, this._playbackSyncMasterFrame = 0, this._targetIsArray = !1, this._coreRuntimeAnimation = null, this._animation = nN, this.Ur = NN, this._scene = eN, this._host = tN, this._activeTargets = [], nN._runtimeAnimations.push(this), this._animationState = {
            key: 0,
            repeatCount: 0,
            nt: this._getCorrectLoopMode()
          }, this._animation.dataType === ZN.c.ANIMATIONTYPE_MATRIX && (this._animationState.workValue = VN.d.Zero()), this._keys = this._animation.getKeys(), this._minFrame = this._keys[0].frame, this._maxFrame = this._keys[this._keys.length - 1].frame, 0 !== this._minFrame) {
          const NN = {
            frame: 0,
            value: this._keys[0].value
          };
          this._keys.splice(0, 0, NN)
        }
        if (this.Ur instanceof Array) {
          let NN = 0;
          for (const nN of this.Ur) this._preparePath(nN, NN), this._getOriginalValues(NN), NN++;
          this._targetIsArray = !0
        } else this._preparePath(this.Ur), this._getOriginalValues(), this._targetIsArray = !1, this._directTarget = this._activeTargets[0];
        const ON = nN.getEvents();
        if (ON && ON.length > 0)
          for (const VN of ON) this._events.push(VN._clone());
        this._enableBlending = NN && NN.animationPropertiesOverride ? NN.animationPropertiesOverride.enableBlending : this._animation.enableBlending
      }
      _preparePath(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const eN = this._animation.targetPropertyPath;
        if (eN.length > 1) {
          let tN = NN;
          for (let NN = 0; NN < eN.length - 1; NN++) {
            const nN = eN[NN];
            if (tN = tN[nN], void 0 === tN) throw new Error(`Invalid property (${nN}) in property path (${eN.join(".")})`)
          }
          this._targetPath = eN[eN.length - 1], this._activeTargets[nN] = tN
        } else this._targetPath = eN[0], this._activeTargets[nN] = NN;
        if (void 0 === this._activeTargets[nN][this._targetPath]) throw new Error(`Invalid property (${this._targetPath}) in property path (${eN.join(".")})`)
      }
      get animation() {
        return this._animation
      }
      reset() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
          if (this.Ur instanceof Array) {
            let NN = 0;
            for (const nN of this.Ur) void 0 !== this._originalValue[NN] && this._setValue(nN, this._activeTargets[NN], this._originalValue[NN], -1, NN), NN++
          } else void 0 !== this._originalValue[0] && this._setValue(this.Ur, this._directTarget, this._originalValue[0], -1, 0);
        this._offsetsCache = {}, this._highLimitsCache = {}, this._currentFrame = 0, this._blendingFactor = 0;
        for (let NN = 0; NN < this._events.length; NN++) this._events[NN].isDone = !1
      }
      isStopped() {
        return this._stopped
      }
      dispose() {
        const NN = this._animation.runtimeAnimations.indexOf(this);
        NN > -1 && this._animation.runtimeAnimations.splice(NN, 1)
      }
      setValue(NN, nN) {
        if (this._targetIsArray)
          for (let eN = 0; eN < this.Ur.length; eN++) {
            const tN = this.Ur[eN];
            this._setValue(tN, this._activeTargets[eN], NN, nN, eN)
          } else this._setValue(this.Ur, this._directTarget, NN, nN, 0)
      }
      _getOriginalValues() {
        let NN, nN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        const eN = this._activeTargets[nN];
        if (ZN.c.InheritOriginalValueFromActiveAnimations) {
          const NN = this._scene._activeAnimatables;
          for (let tN = 0; tN < NN.length; tN++) {
            const ON = NN[tN]._runtimeAnimations;
            for (let NN = 0; NN < ON.length; NN++) {
              const tN = ON[NN];
              if (tN !== this && tN._targetPath === this._targetPath)
                for (let NN = 0; NN < tN._activeTargets.length; NN++)
                  if (tN._activeTargets[NN] === eN && void 0 !== tN._originalValue[NN]) return void(tN._originalValue[NN] && tN._originalValue[NN].clone ? this._originalValue[nN] = tN._originalValue[NN].clone() : this._originalValue[nN] = tN._originalValue[NN])
            }
          }
        }
        NN = eN.getLocalMatrix && "_matrix" === this._targetPath ? eN.getLocalMatrix() : eN[this._targetPath], NN && NN.clone ? this._originalValue[nN] = NN.clone() : this._originalValue[nN] = NN
      }
      _registerTargetForLateAnimationBinding(NN, nN) {
        const eN = NN.target;
        this._scene._registeredForLateAnimationBindings.pushNoDuplicate(eN), eN._lateAnimationHolders || (eN._lateAnimationHolders = {}), eN._lateAnimationHolders[NN.targetPath] || (eN._lateAnimationHolders[NN.targetPath] = {
          totalWeight: 0,
          totalAdditiveWeight: 0,
          animations: [],
          additiveAnimations: [],
          originalValue: nN
        }), NN.isAdditive ? (eN._lateAnimationHolders[NN.targetPath].additiveAnimations.push(NN), eN._lateAnimationHolders[NN.targetPath].totalAdditiveWeight += NN.weight) : (eN._lateAnimationHolders[NN.targetPath].animations.push(NN), eN._lateAnimationHolders[NN.targetPath].totalWeight += NN.weight)
      }
      _setValue(NN, nN, eN, tN, ON) {
        const uN = this._scene._animationWrites,
          KN = this._scene._animationWriteCount++;
        let HN = uN[KN];
        if (HN || (HN = uN[KN] = {
            runtimeAnimation: this,
            target: NN,
            weight: tN,
            additive: !1,
            blendingFactor: 1,
            yT: !1
          }), HN.runtimeAnimation = this, HN.target = NN, HN.weight = tN, HN.additive = this.isAdditive, HN.yT = !1, this._currentActiveTarget = nN, this._weight = tN, this._enableBlending && this._blendingFactor <= 1) {
          if (!this._originalBlendValue) {
            const NN = nN[this._targetPath];
            NN.clone ? this._originalBlendValue = NN.clone() : this._originalBlendValue = NN
          }
          this._originalBlendValue.m ? ZN.c.AllowMatrixDecomposeForInterpolation ? this._currentValue ? VN.d.DecomposeLerpToRef(this._originalBlendValue, eN, this._blendingFactor, this._currentValue) : this._currentValue = VN.d.DecomposeLerp(this._originalBlendValue, eN, this._blendingFactor) : this._currentValue ? VN.d.LerpToRef(this._originalBlendValue, eN, this._blendingFactor, this._currentValue) : this._currentValue = VN.d.Lerp(this._originalBlendValue, eN, this._blendingFactor) : this._currentValue = ZN.c._UniversalLerp(this._originalBlendValue, eN, this._blendingFactor);
          const tN = NN && NN.animationPropertiesOverride ? NN.animationPropertiesOverride.blendingSpeed : this._animation.blendingSpeed;
          HN.blendingFactor = this._blendingFactor, this._blendingFactor += tN
        } else HN.blendingFactor = 1, this._currentValue ? this._currentValue.bS ? this._currentValue.bS(eN) : this._currentValue = eN : this._currentValue = eN?.clone ? eN.clone() : eN; - 1 !== tN ? this._registerTargetForLateAnimationBinding(this, this._originalValue[ON]) : this._animationState.nt === ZN.c.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT ? this._currentValue.addToRef ? this._currentValue.addToRef(this._originalValue[ON], nN[this._targetPath]) : nN[this._targetPath] = this._originalValue[ON] + this._currentValue : nN[this._targetPath] = this._currentValue, NN.FVN && NN.FVN(this._animation.targetProperty)
      }
      _getCorrectLoopMode() {
        if (this.Ur && this.Ur.animationPropertiesOverride) {
          return "MorphTarget" === this.Ur.getClassName?.() && null == this.Ur._animationPropertiesOverride ? this._animation.nt : this.Ur.animationPropertiesOverride.nt
        }
        return this._animation.nt
      }
      goToFrame(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        const eN = this._animation.getKeys();
        NN < eN[0].frame ? NN = eN[0].frame : NN > eN[eN.length - 1].frame && (NN = eN[eN.length - 1].frame);
        const tN = this._events;
        if (tN.length)
          for (let VN = 0; VN < tN.length; VN++) tN[VN].onlyOnce || (tN[VN].isDone = tN[VN].frame < NN);
        this._currentFrame = NN;
        const ON = this._animation._interpolate(NN, this._animationState);
        this.setValue(ON, nN)
      }
      _prepareForSpeedRatioChange(NN) {
        const nN = this._previousElapsedTime * (this._animation.framePerSecond * NN) / 1e3;
        this._absoluteFrameOffset = this._previousAbsoluteFrame - nN
      }
      animate(NN, nN, eN, tN, ON) {
        let VN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : -1;
        const uN = this._animation,
          KN = uN.targetPropertyPath;
        if (!KN || KN.length < 1) return this._stopped = !0, !1;
        let HN, FN = !0;
        const fN = this._events;
        let rN;
        if (this._coreRuntimeAnimation) rN = eN - nN, HN = this._coreRuntimeAnimation.currentFrame, this._currentFrame = HN, this._animationState.repeatCount = this._coreRuntimeAnimation._animationState.repeatCount, this._animationState.highLimitValue = this._coreRuntimeAnimation._animationState.highLimitValue, this._animationState.offsetValue = this._coreRuntimeAnimation._animationState.offsetValue, this._playbackFrom = this._coreRuntimeAnimation._playbackFrom, this._playbackTo = this._coreRuntimeAnimation._playbackTo, this._playbackFrames = this._coreRuntimeAnimation._playbackFrames, this._playbackProgress = this._coreRuntimeAnimation._playbackProgress, this._playbackJumped = this._coreRuntimeAnimation._playbackJumped, this._playbackSyncRoot = this._coreRuntimeAnimation._playbackSyncRoot;
        else {
          let VN;
          (nN < this._minFrame || nN > this._maxFrame) && (nN = this._minFrame), (eN < this._minFrame || eN > this._maxFrame) && (eN = this._maxFrame), rN = eN - nN;
          let KN = NN * (uN.framePerSecond * ON) / 1e3 + this._absoluteFrameOffset,
            dN = 0,
            LN = !1;
          const BN = tN && this._animationState.nt === ZN.c.ANIMATIONLOOPMODE_YOYO;
          if (BN) {
            const NN = (KN - nN) / rN,
              eN = Math.sin(NN * Math.PI);
            KN = Math.abs(eN) * rN + nN;
            const tN = eN >= 0 ? 1 : -1;
            this._yoyoDirection !== tN && (LN = !0), this._yoyoDirection = tN
          }
          if (this._previousElapsedTime = NN, this._previousAbsoluteFrame = KN, !tN && eN >= nN && (KN >= rN && ON > 0 || KN <= 0 && ON < 0)) FN = !1, dN = uN.evaluate(eN);
          else if (!tN && nN >= eN && (KN <= rN && ON < 0 || KN >= 0 && ON > 0)) FN = !1, dN = uN.evaluate(nN);
          else if (this._animationState.nt !== ZN.c.ANIMATIONLOOPMODE_CYCLE) {
            const NN = eN.toString() + nN.toString();
            if (!this._offsetsCache[NN]) {
              this._animationState.repeatCount = 0, this._animationState.nt = ZN.c.ANIMATIONLOOPMODE_CYCLE;
              const tN = uN._interpolate(nN, this._animationState),
                ON = uN._interpolate(eN, this._animationState);
              switch (this._animationState.nt = this._getCorrectLoopMode(), uN.dataType) {
                case ZN.c.ANIMATIONTYPE_FLOAT:
                  this._offsetsCache[NN] = ON - tN;
                  break;
                case ZN.c.ANIMATIONTYPE_QUATERNION:
                case ZN.c.ANIMATIONTYPE_VECTOR3:
                case ZN.c.ANIMATIONTYPE_VECTOR2:
                case ZN.c.ANIMATIONTYPE_SIZE:
                case ZN.c.ANIMATIONTYPE_COLOR3:
                case ZN.c.ANIMATIONTYPE_COLOR4:
                  this._offsetsCache[NN] = ON.subtract(tN)
              }
              this._highLimitsCache[NN] = ON
            }
            dN = this._highLimitsCache[NN], VN = this._offsetsCache[NN]
          }
          if (void 0 === VN) switch (uN.dataType) {
            case ZN.c.ANIMATIONTYPE_FLOAT:
              VN = 0;
              break;
            case ZN.c.ANIMATIONTYPE_QUATERNION:
              VN = ZN.o;
              break;
            case ZN.c.ANIMATIONTYPE_VECTOR3:
              VN = ZN.w;
              break;
            case ZN.c.ANIMATIONTYPE_VECTOR2:
              VN = ZN.v;
              break;
            case ZN.c.ANIMATIONTYPE_SIZE:
              VN = ZN.s;
              break;
            case ZN.c.ANIMATIONTYPE_COLOR3:
              VN = ZN.k;
              break;
            case ZN.c.ANIMATIONTYPE_COLOR4:
              VN = ZN.n
          }
          const jN = this._host ? this._host.syncRoot : null;
          let TN, hN = this._playbackFrames,
            RN = !1;
          if (jN) {
            const NN = jN.toFrame - jN.fromFrame,
              eN = jN.masterFrame,
              tN = (eN - jN.fromFrame) / NN;
            HN = nN + rN * tN;
            const ON = jN.getAnimations()[0];
            if (ON && 0 !== NN) {
              const NN = rN * tN,
                nN = ON._playbackTo - ON._playbackFrom;
              if (0 !== nN && ON._playbackFrom <= jN.fromFrame && ON._playbackTo >= jN.toFrame) {
                hN = rN * Math.round((ON._playbackFrames - (ON._currentFrame - ON._playbackFrom)) / nN) + NN
              } else RN = (eN - this._playbackSyncMasterFrame) * (ON._playbackFrames - this._playbackSyncMasterPlayed) < 0, hN = NN;
              RN = RN || ON._playbackJumped, this._playbackSyncMasterPlayed = ON._playbackFrames, this._playbackSyncMasterFrame = eN
            }
          } else HN = KN > 0 && nN > eN || KN < 0 && nN < eN ? FN && 0 !== rN ? eN + KN % rN : nN : FN && 0 !== rN ? nN + KN % rN : eN;
          if (!BN && (ON > 0 && this.currentFrame > HN || ON < 0 && this.currentFrame < HN) || BN && LN) {
            this._onLoop();
            for (let NN = 0; NN < fN.length; NN++) fN[NN].onlyOnce || (fN[NN].isDone = !1);
            this._animationState.key = ON > 0 ? 0 : uN.getKeys().length - 1
          }
          if (this._currentFrame = HN, this._animationState.repeatCount = 0 === rN ? 0 : KN / rN | 0, this._animationState.highLimitValue = dN, this._animationState.offsetValue = VN, this._playbackFrom = nN, this._playbackTo = eN, this._playbackJumped = RN, this._playbackSyncRoot = jN, jN) TN = hN;
          else if (FN) TN = BN ? HN === nN && KN === eN ? rN : HN - nN : KN;
          else {
            const NN = 0 !== rN ? Math.floor(this._playbackFrames / rN) : 0;
            TN = (HN === eN ? NN + 1 : NN) * rN
          }
          this._playbackFrames = TN, this._playbackProgress = this._animationState.nt === ZN.c.ANIMATIONLOOPMODE_CONSTANT && this._animationState.repeatCount > 0 ? rN : TN
        }
        const dN = uN._interpolate(HN, this._animationState);
        if (this.setValue(dN, VN), fN.length)
          for (let LN = 0; LN < fN.length; LN++)
            if (rN >= 0 && HN >= fN[LN].frame && fN[LN].frame >= nN || rN < 0 && HN <= fN[LN].frame && fN[LN].frame <= nN) {
              const NN = fN[LN];
              NN.isDone || (NN.onlyOnce && (fN.splice(LN, 1), LN--), NN.isDone = !0, NN.action(HN))
            } return FN || (this._stopped = !0), FN
      }
    }
    var GN = eN(44681);
    class sN {
      get syncRoot() {
        return this._syncRoot
      }
      get masterFrame() {
        return 0 === this._runtimeAnimations.length ? 0 : this._runtimeAnimations[0].currentFrame
      }
      get weight() {
        return this._weight
      }
      set weight(NN) {
        this._weight = -1 !== NN ? Math.min(Math.max(NN, 0), 1) : -1
      }
      get speedRatio() {
        return this._speedRatio
      }
      set speedRatio(NN) {
        for (let nN = 0; nN < this._runtimeAnimations.length; nN++) {
          this._runtimeAnimations[nN]._prepareForSpeedRatioChange(NN)
        }
        this._speedRatio = NN, null !== this._goToFrame && this.goToFrame(this._goToFrame)
      }
      get elapsedTime() {
        return null === this._localDelayOffset ? 0 : this._scene._animationTime - this._localDelayOffset
      }
      constructor(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 100,
          VN = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          uN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          KN = arguments.length > 6 ? arguments[6] : void 0,
          HN = arguments.length > 7 ? arguments[7] : void 0,
          FN = arguments.length > 8 ? arguments[8] : void 0,
          fN = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          rN = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0;
        this.target = nN, this.fromFrame = eN, this.toFrame = tN, this.loopAnimation = VN, this.onAnimationEnd = KN, this.onAnimationLoop = FN, this.isAdditive = fN, this.playOrder = rN, this._localDelayOffset = null, this._pausedDelay = null, this._manualJumpDelay = null, this._runtimeAnimations = new Array, this.Sr = !1, this._speedRatio = 1, this._weight = -1, this._previousWeight = -1, this._syncRoot = null, this._frameToSyncFromJump = null, this._goToFrame = null, this.disposeOnEnd = !0, this.animationStarted = !1, this.onAnimationEndObservable = new ON.c, this.onAnimationLoopObservable = new ON.c, this._scene = NN, HN && this.appendAnimations(nN, HN), this._speedRatio = uN, NN._activeAnimatables.push(this)
      }
      syncWith(NN) {
        if (this._syncRoot = NN, NN) {
          const NN = this._scene._activeAnimatables.indexOf(this);
          NN > -1 && (this._scene._activeAnimatables.splice(NN, 1), this._scene._activeAnimatables.push(this))
        }
        return this
      }
      getAnimations() {
        return this._runtimeAnimations
      }
      appendAnimations(NN, nN) {
        for (let eN = 0; eN < nN.length; eN++) {
          const tN = nN[eN],
            ON = new bN(NN, tN, this._scene, this);
          ON._onLoop = () => {
            this.onAnimationLoopObservable.notifyObservers(this), this.onAnimationLoop && this.onAnimationLoop()
          }, this._runtimeAnimations.push(ON)
        }
      }
      getAnimationByTargetProperty(NN) {
        const nN = this._runtimeAnimations;
        for (let eN = 0; eN < nN.length; eN++)
          if (nN[eN].animation.targetProperty === NN) return nN[eN].animation;
        return null
      }
      getRuntimeAnimationByTargetProperty(NN) {
        const nN = this._runtimeAnimations;
        for (let eN = 0; eN < nN.length; eN++)
          if (nN[eN].animation.targetProperty === NN) return nN[eN];
        return null
      }
      reset() {
        const NN = this._runtimeAnimations;
        for (let nN = 0; nN < NN.length; nN++) NN[nN].reset(!0);
        this._localDelayOffset = null, this._pausedDelay = null
      }
      enableBlending(NN) {
        const nN = this._runtimeAnimations;
        for (let eN = 0; eN < nN.length; eN++) nN[eN].animation.enableBlending = !0, nN[eN].animation.blendingSpeed = NN
      }
      disableBlending() {
        const NN = this._runtimeAnimations;
        for (let nN = 0; nN < NN.length; nN++) NN[nN].animation.enableBlending = !1
      }
      goToFrame(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const eN = this._runtimeAnimations;
        if (eN[0]) {
          const nN = eN[0].animation.framePerSecond;
          this._frameToSyncFromJump = this._frameToSyncFromJump ?? eN[0].currentFrame;
          const tN = 0 === this.speedRatio ? 0 : (NN - this._frameToSyncFromJump) / nN * 1e3 / this.speedRatio;
          this._manualJumpDelay = -tN
        }
        for (let tN = 0; tN < eN.length; tN++) eN[tN].goToFrame(NN, nN ? this._weight : -1);
        this._goToFrame = NN
      }
      get paused() {
        return this.Sr
      }
      pause() {
        this.Sr || (this.Sr = !0)
      }
      restart() {
        this.Sr = !1
      }
      _raiseOnAnimationEnd() {
        this.onAnimationEnd && this.onAnimationEnd(), this.onAnimationEndObservable.notifyObservers(this)
      }
      stop(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          tN = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (NN || nN) {
          const ON = this._scene._activeAnimatables.indexOf(this);
          if (ON > -1) {
            const VN = this._runtimeAnimations;
            for (let eN = VN.length - 1; eN >= 0; eN--) {
              const tN = VN[eN];
              NN && tN.animation.name != NN || (nN && !nN(tN.target) || (tN.dispose(), VN.splice(eN, 1)))
            }
            0 == VN.length && (eN || this._scene._activeAnimatables.splice(ON, 1), tN || this._raiseOnAnimationEnd())
          }
        } else {
          const NN = this._scene._activeAnimatables.indexOf(this);
          if (NN > -1) {
            eN || this._scene._activeAnimatables.splice(NN, 1);
            const nN = this._runtimeAnimations;
            for (let NN = 0; NN < nN.length; NN++) nN[NN].dispose();
            this._runtimeAnimations.length = 0, tN || this._raiseOnAnimationEnd()
          }
        }
      }
      async waitAsync() {
        return await new Promise((NN => {
          this.onAnimationEndObservable.add((() => {
            NN(this)
          }), void 0, void 0, this, !0)
        }))
      }
      _animate(NN) {
        if (this.Sr) return this.animationStarted = !1, null === this._pausedDelay && (this._pausedDelay = NN), !0;
        if (null === this._localDelayOffset ? (this._localDelayOffset = NN, this._pausedDelay = null) : null !== this._pausedDelay && (this._localDelayOffset += NN - this._pausedDelay, this._pausedDelay = null), null !== this._manualJumpDelay && (this._localDelayOffset += this.speedRatio < 0 ? -this._manualJumpDelay : this._manualJumpDelay, this._manualJumpDelay = null, this._frameToSyncFromJump = null), this._goToFrame = null, !sN.ProcessPausedAnimatables && 0 === this._weight && 0 === this._previousWeight) return !0;
        this._previousWeight = this._weight;
        let nN = !1;
        const eN = this._runtimeAnimations;
        let tN;
        for (tN = 0; tN < eN.length; tN++) {
          const ON = eN[tN].animate(NN - this._localDelayOffset, this.fromFrame, this.toFrame, this.loopAnimation, this._speedRatio, this._weight);
          nN = nN || ON
        }
        if (this.animationStarted = nN, !nN) {
          if (this.disposeOnEnd)
            for (tN = this._scene._activeAnimatables.indexOf(this), this._scene._activeAnimatables.splice(tN, 1), tN = 0; tN < eN.length; tN++) eN[tN].dispose();
          this._raiseOnAnimationEnd(), this.disposeOnEnd && (this.onAnimationEnd = null, this.onAnimationLoop = null, this.onAnimationLoopObservable.clear(), this.onAnimationEndObservable.clear())
        }
        return nN
      }
    }

    function cN(NN) {
      if (0 === NN.totalWeight && 0 === NN.totalAdditiveWeight) return NN.originalValue;
      let nN = 1;
      const eN = VN.m.AB[0],
        tN = VN.m.AB[1],
        ON = VN.m.Quaternion[0];
      let uN = 0;
      const KN = NN.animations[0],
        HN = NN.originalValue;
      let FN, fN = !1;
      if (NN.totalWeight < 1) FN = 1 - NN.totalWeight, HN.decompose(tN, ON, eN);
      else {
        if (uN = 1, nN = NN.totalWeight, FN = KN.weight / nN, 1 == FN) {
          if (!NN.totalAdditiveWeight) return KN.currentValue;
          fN = !0
        }
        KN.currentValue.decompose(tN, ON, eN)
      }
      if (!fN) {
        tN.scaleInPlace(FN), eN.scaleInPlace(FN), ON.scaleInPlace(FN);
        for (let KN = uN; KN < NN.animations.length; KN++) {
          const uN = NN.animations[KN];
          if (0 === uN.weight) continue;
          FN = uN.weight / nN;
          const HN = VN.m.AB[2],
            fN = VN.m.AB[3],
            rN = VN.m.Quaternion[1];
          uN.currentValue.decompose(fN, rN, HN), fN.scaleAndAddToRef(FN, tN), rN.scaleAndAddToRef(VN.f.Dot(ON, rN) > 0 ? FN : -FN, ON), HN.scaleAndAddToRef(FN, eN)
        }
        ON.normalize()
      }
      for (let dN = 0; dN < NN.additiveAnimations.length; dN++) {
        const nN = NN.additiveAnimations[dN];
        if (0 === nN.weight) continue;
        const uN = VN.m.AB[2],
          KN = VN.m.AB[3],
          HN = VN.m.Quaternion[1];
        nN.currentValue.decompose(KN, HN, uN), KN.multiplyToRef(tN, KN), VN.q.LerpToRef(tN, KN, nN.weight, tN), ON.multiplyToRef(HN, HN), VN.f.SlerpToRef(ON, HN, nN.weight, ON), uN.scaleAndAddToRef(nN.weight, eN)
      }
      const rN = KN ? KN._animationState.workValue : VN.m.Matrix[0].clone();
      return VN.d.ComposeToRef(tN, ON, eN, rN), rN
    }

    function oN(NN, nN) {
      if (0 === NN.totalWeight && 0 === NN.totalAdditiveWeight) return nN;
      const eN = NN.animations[0],
        tN = NN.originalValue;
      let ON = nN;
      if (0 === NN.totalWeight && NN.totalAdditiveWeight > 0) ON.bS(tN);
      else if (1 === NN.animations.length) {
        if (VN.f.SlerpToRef(tN, eN.currentValue, Math.min(1, NN.totalWeight), ON), 0 === NN.totalAdditiveWeight) return ON
      } else if (NN.animations.length > 1) {
        let eN, uN, KN = 1;
        if (NN.totalWeight < 1) {
          const nN = 1 - NN.totalWeight;
          eN = [], uN = [], eN.push(tN), uN.push(nN)
        } else {
          if (2 === NN.animations.length && (VN.f.SlerpToRef(NN.animations[0].currentValue, NN.animations[1].currentValue, NN.animations[1].weight / NN.totalWeight, nN), 0 === NN.totalAdditiveWeight)) return nN;
          eN = [], uN = [], KN = NN.totalWeight
        }
        for (let nN = 0; nN < NN.animations.length; nN++) {
          const tN = NN.animations[nN];
          eN.push(tN.currentValue), uN.push(tN.weight / KN)
        }
        let HN = 0;
        for (let NN = 0; NN < eN.length;) NN ? (HN += uN[NN], VN.f.SlerpToRef(ON, eN[NN], uN[NN] / HN, ON), NN++) : (VN.f.SlerpToRef(eN[NN], eN[NN + 1], uN[NN + 1] / (uN[NN] + uN[NN + 1]), nN), ON = nN, HN = uN[NN] + uN[NN + 1], NN += 2)
      }
      for (let uN = 0; uN < NN.additiveAnimations.length; uN++) {
        const nN = NN.additiveAnimations[uN];
        0 !== nN.weight && (ON.multiplyToRef(nN.currentValue, VN.m.Quaternion[0]), VN.f.SlerpToRef(ON, VN.m.Quaternion[0], nN.weight, ON))
      }
      return ON
    }

    function yN(NN, nN) {
      nN && (nN.prototype.copyAnimationRange = function(NN, nN, eN) {
        let tN = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        0 === this.animations.length && (this.animations.push(new ZN.c(this.name, "_matrix", NN.animations[0].framePerSecond, ZN.c.ANIMATIONTYPE_MATRIX, 0)), this.animations[0].setKeys([]));
        const VN = NN.animations[0].getRange(nN);
        if (!VN) return !1;
        const uN = VN.from,
          KN = VN.to,
          HN = NN.animations[0].getKeys(),
          FN = NN.length,
          fN = NN.getParent(),
          rN = this.getParent(),
          dN = tN && fN && FN && this.length && FN !== this.length,
          LN = dN && rN && fN ? rN.length / fN.length : 1,
          BN = tN && !rN && ON && (1 !== ON.x || 1 !== ON.y || 1 !== ON.z),
          jN = this.animations[0].getKeys();
        let TN, hN, RN;
        for (let XN = 0, YN = HN.length; XN < YN; XN++) TN = HN[XN], TN.frame >= uN && TN.frame <= KN && (tN ? (RN = TN.value.clone(), dN ? (hN = RN.getTranslation(), RN.setTranslation(hN.scaleInPlace(LN))) : BN && ON ? (hN = RN.getTranslation(), RN.setTranslation(hN.multiplyInPlace(ON))) : RN = TN.value) : RN = TN.value, jN.push({
          frame: TN.frame + eN,
          value: RN
        }));
        return this.animations[0].createRange(nN, uN + eN, KN + eN), !0
      }), NN && (NN.prototype._animate = function(NN) {
        const nN = this._animationWrites,
          eN = this._animationWriteCount;
        let tN = 0;
        for (let VN = this._animationStepWriteCount; VN < eN; VN++) {
          const NN = nN[VN];
          NN.yT && -1 === NN.weight || (NN.yT = !0, nN[VN] = nN[tN], nN[tN] = NN, tN++)
        }
        for (let VN = tN; VN < eN; VN++) {
          const NN = nN[VN];
          NN.runtimeAnimation = null, NN.target = null
        }
        if (this._animationWriteCount = tN, this._animationStepWriteCount = 0, this._animationStepEvaluated = !1, !this.animationsEnabled) return;
        const ON = GN.b.Now;
        if (!this._animationTimeLast) {
          if (this._pendingData.length > 0) return;
          this._animationTimeLast = ON
        }
        this.deltaTime = void 0 !== NN ? NN : this.useConstantAnimationDeltaTime ? 16 : (ON - this._animationTimeLast) * this.animationTimeScale, this._animationTimeLast = ON;
        const uN = this._activeAnimatables;
        if (0 === uN.length) return;
        this._animationTime += this.deltaTime;
        const KN = this._animationTime;
        this._animationStepEvaluated = !0;
        for (let VN = 0; VN < uN.length; VN++) {
          const NN = uN[VN];
          !NN._animate(KN) && NN.disposeOnEnd && VN--
        }! function(NN) {
          if (NN._registeredForLateAnimationBindings.length) {
            for (let nN = 0; nN < NN._registeredForLateAnimationBindings.length; nN++) {
              const eN = NN._registeredForLateAnimationBindings.data[nN];
              for (const NN in eN._lateAnimationHolders) {
                const nN = eN._lateAnimationHolders[NN],
                  tN = nN.animations[0],
                  ON = nN.originalValue;
                if (void 0 === ON || null === ON) continue;
                const uN = ZN.c.AllowMatrixDecomposeForInterpolation && ON.m;
                let KN = eN[NN];
                if (uN) KN = cN(nN);
                else if (void 0 !== ON.w) KN = oN(nN, KN || VN.f.Identity());
                else {
                  let NN = 0,
                    eN = 1;
                  const VN = tN && tN._animationState.nt === ZN.c.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT;
                  if (nN.totalWeight < 1) KN = VN ? ON.clone ? ON.clone() : ON : tN && ON.scale ? ON.scale(1 - nN.totalWeight) : tN ? ON * (1 - nN.totalWeight) : ON.clone ? ON.clone() : ON;
                  else if (tN) {
                    eN = nN.totalWeight;
                    const uN = tN.weight / eN;
                    KN = 1 !== uN ? tN.currentValue.scale ? tN.currentValue.scale(uN) : tN.currentValue * uN : (nN.animations.length > 1 || nN.additiveAnimations.length > 0) && tN.currentValue.clone ? tN.currentValue.clone() : tN.currentValue, VN && (KN.addToRef ? KN.addToRef(ON, KN) : KN += ON), NN = 1
                  }
                  for (let tN = NN; tN < nN.animations.length; tN++) {
                    const NN = nN.animations[tN],
                      ON = NN.weight / eN;
                    ON && (NN.currentValue.scaleAndAddToRef ? NN.currentValue.scaleAndAddToRef(ON, KN) : KN += NN.currentValue * ON)
                  }
                  for (let tN = 0; tN < nN.additiveAnimations.length; tN++) {
                    const NN = nN.additiveAnimations[tN],
                      eN = NN.weight;
                    eN && (NN.currentValue.scaleAndAddToRef ? NN.currentValue.scaleAndAddToRef(eN, KN) : KN += NN.currentValue * eN)
                  }
                }
                eN[NN] = KN
              }
              eN._lateAnimationHolders = {}
            }
            NN._registeredForLateAnimationBindings.reset()
          }
        }(this), this._animationStepWriteCount = this._animationWriteCount
      }, NN.prototype.sortActiveAnimatables = function() {
        this._activeAnimatables.sort(((NN, nN) => NN.playOrder - nN.playOrder))
      }, NN.prototype.beginWeightedAnimation = function(NN, nN, eN) {
        let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          ON = arguments.length > 4 ? arguments[4] : void 0,
          VN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          uN = arguments.length > 6 ? arguments[6] : void 0,
          KN = arguments.length > 7 ? arguments[7] : void 0,
          HN = arguments.length > 8 ? arguments[8] : void 0,
          FN = arguments.length > 9 ? arguments[9] : void 0,
          fN = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const rN = this.beginAnimation(NN, nN, eN, ON, VN, uN, KN, !1, HN, FN, fN);
        return rN.weight = tN, rN
      }, NN.prototype.beginAnimation = function(NN, nN, eN, tN) {
        let ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
          VN = arguments.length > 5 ? arguments[5] : void 0,
          uN = arguments.length > 6 ? arguments[6] : void 0,
          KN = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          HN = arguments.length > 8 ? arguments[8] : void 0,
          FN = arguments.length > 9 ? arguments[9] : void 0,
          fN = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        if (ON < 0) {
          const NN = nN;
          nN = eN, eN = NN, ON = -ON
        }
        nN > eN && (ON = -ON), KN && this.stopAnimation(NN, void 0, HN), uN || (uN = new sN(this, NN, nN, eN, tN, ON, VN, void 0, FN, fN));
        const rN = !HN || HN(NN);
        if (NN.animations && rN && uN.appendAnimations(NN, NN.animations), NN.getAnimatables) {
          const fN = NN.getAnimatables();
          for (let NN = 0; NN < fN.length; NN++) this.beginAnimation(fN[NN], nN, eN, tN, ON, VN, uN, KN, HN, FN)
        }
        return uN.reset(), uN
      }, NN.prototype.beginHierarchyAnimation = function(NN, nN, eN, tN, ON) {
        let VN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          uN = arguments.length > 6 ? arguments[6] : void 0,
          KN = arguments.length > 7 ? arguments[7] : void 0,
          HN = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          FN = arguments.length > 9 ? arguments[9] : void 0,
          fN = arguments.length > 11 && void 0 !== arguments[11] && arguments[11];
        const rN = NN.getDescendants(nN),
          dN = [];
        dN.push(this.beginAnimation(NN, eN, tN, ON, VN, uN, KN, HN, FN, void 0, fN));
        for (const LN of rN) dN.push(this.beginAnimation(LN, eN, tN, ON, VN, uN, KN, HN, FN, void 0, fN));
        return dN
      }, NN.prototype.beginDirectAnimation = function(NN, nN, eN, tN, ON) {
        let VN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1;
        if (VN < 0) {
          const NN = eN;
          eN = tN, tN = NN, VN = -VN
        }
        eN > tN && (VN = -VN);
        return new sN(this, NN, eN, tN, ON, VN, arguments.length > 6 ? arguments[6] : void 0, nN, arguments.length > 7 ? arguments[7] : void 0, arguments.length > 8 && void 0 !== arguments[8] && arguments[8])
      }, NN.prototype.beginDirectHierarchyAnimation = function(NN, nN, eN, tN, ON, VN, uN, KN, HN) {
        let FN = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
        const fN = NN.getDescendants(nN),
          rN = [];
        rN.push(this.beginDirectAnimation(NN, eN, tN, ON, VN, uN, KN, HN, FN));
        for (const dN of fN) rN.push(this.beginDirectAnimation(dN, eN, tN, ON, VN, uN, KN, HN, FN));
        return rN
      }, NN.prototype.getAnimatableByTarget = function(NN) {
        for (let nN = 0; nN < this._activeAnimatables.length; nN++)
          if (this._activeAnimatables[nN].target === NN) return this._activeAnimatables[nN];
        return null
      }, NN.prototype.getAllAnimatablesByTarget = function(NN) {
        const nN = [];
        for (let eN = 0; eN < this._activeAnimatables.length; eN++) this._activeAnimatables[eN].target === NN && nN.push(this._activeAnimatables[eN]);
        return nN
      }, NN.prototype.stopAnimation = function(NN, nN, eN) {
        const tN = this.getAllAnimatablesByTarget(NN);
        for (const ON of tN) ON.stop(nN, eN)
      }, NN.prototype.stopAllAnimations = function() {
        if (this._activeAnimatables) {
          for (let NN = 0; NN < this._activeAnimatables.length; NN++) this._activeAnimatables[NN].stop(void 0, void 0, !0);
          this._activeAnimatables.length = 0
        }
        for (const NN of this.animationGroups) NN.stop()
      })
    }
    sN.ProcessPausedAnimatables = !1;
    var CN, MN = eN(41267),
      DN = eN(44993),
      pN = eN(44658);
    class vN extends DN.e {
      get _matrix() {
        return this._compose(), this._localMatrix
      }
      set _matrix(NN) {
        (NN.updateFlag !== this._localMatrix.updateFlag || this._needToCompose) && (this._needToCompose = !1, this._localMatrix.bS(NN), this._markAsDirtyAndDecompose())
      }
      constructor(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          uN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          KN = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        super(NN, nN.UW(), !1), this.name = NN, this.children = [], this.animations = [], this._index = null, this._scalingDeterminant = 1, this._needToDecompose = !0, this._needToCompose = !1, this._linkedTransformNode = null, this._waitingTransformNodeId = null, this._waitingTransformNodeUniqueId = null, this._skeleton = nN, this._localMatrix = tN?.clone() ?? VN.d.Identity(), this._restMatrix = ON ?? this._localMatrix.clone(), this._bindMatrix = uN ?? this._localMatrix.clone(), this._index = KN, this._absoluteMatrix = new VN.d, this._absoluteBindMatrix = new VN.d, this._absoluteInverseBindMatrix = new VN.d, this._finalMatrix = new VN.d, nN.bones.push(this), this.setParent(eN, !1), this._updateAbsoluteBindMatrices()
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
      set parent(NN) {
        this.setParent(NN)
      }
      setParent(NN) {
        let nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (this.parent !== NN) {
          if (this.parent) {
            const NN = this.parent.children.indexOf(this); - 1 !== NN && this.parent.children.splice(NN, 1)
          }
          this._parentNode = NN, this.parent && this.parent.children.push(this), nN && this._updateAbsoluteBindMatrices(), this.FVN()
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
      setRestMatrix(NN) {
        this._restMatrix.bS(NN)
      }
      setRestPose(NN) {
        this.setRestMatrix(NN)
      }
      getBindPose() {
        return this.getBindMatrix()
      }
      setBindMatrix(NN) {
        this.OtN(NN)
      }
      setBindPose(NN) {
        this.setBindMatrix(NN)
      }
      getFinalMatrix() {
        return this._finalMatrix
      }
      getWorldMatrix() {
        return this.getFinalMatrix()
      }
      returnToRest() {
        if (this._linkedTransformNode) {
          const NN = VN.m.AB[0],
            nN = VN.m.Quaternion[0],
            eN = VN.m.AB[1];
          this.getRestMatrix().decompose(NN, nN, eN), this._linkedTransformNode.position.bS(eN), this._linkedTransformNode.rotationQuaternion = this._linkedTransformNode.rotationQuaternion ?? VN.f.Identity(), this._linkedTransformNode.rotationQuaternion.bS(nN), this._linkedTransformNode.pr.bS(NN)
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
      linkTransformNode(NN) {
        this._linkedTransformNode && this._skeleton._numBonesWithLinkedTransformNode--, this._linkedTransformNode = NN, this._linkedTransformNode && this._skeleton._numBonesWithLinkedTransformNode++
      }
      getTransformNode() {
        return this._linkedTransformNode
      }
      get position() {
        return this._decompose(), this.JON
      }
      set position(NN) {
        this._decompose(), this.JON.bS(NN), this._markAsDirtyAndCompose()
      }
      get rotation() {
        return this.getRotation()
      }
      set rotation(NN) {
        this.setRotation(NN)
      }
      get rotationQuaternion() {
        return this._decompose(), this._localRotation
      }
      set rotationQuaternion(NN) {
        this.setRotationQuaternion(NN)
      }
      get pr() {
        return this.getScale()
      }
      set pr(NN) {
        this.setScale(NN)
      }
      get animationPropertiesOverride() {
        return this._skeleton.animationPropertiesOverride
      }
      _decompose() {
        this._needToDecompose && (this._needToDecompose = !1, this._localScaling || (this._localScaling = VN.q.Zero(), this._localRotation = VN.f.Zero(), this.JON = VN.q.Zero()), this._localMatrix.decompose(this._localScaling, this._localRotation, this.JON))
      }
      _compose() {
        this._needToCompose && (this._localScaling ? (this._needToCompose = !1, VN.d.ComposeToRef(this._localScaling, this._localRotation, this.JON, this._localMatrix)) : this._needToCompose = !1)
      }
      OtN(NN) {
        let nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          eN = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._bindMatrix.bS(NN), nN && this._updateAbsoluteBindMatrices(), eN ? this._matrix = NN : this.FVN()
      }
      _updateAbsoluteBindMatrices(NN) {
        let nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (NN || (NN = this._bindMatrix), this.parent ? NN.multiplyToRef(this.parent._absoluteBindMatrix, this._absoluteBindMatrix) : this._absoluteBindMatrix.bS(NN), this._absoluteBindMatrix.invertToRef(this._absoluteInverseBindMatrix), nN)
          for (let eN = 0; eN < this.children.length; eN++) this.children[eN]._updateAbsoluteBindMatrices();
        this._scalingDeterminant = this._absoluteBindMatrix.determinant() < 0 ? -1 : 1
      }
      FVN() {
        return this._currentRenderId++, this._childUpdateId++, this._skeleton._markAsDirty(), this
      }
      _markAsDirtyAndCompose() {
        this.FVN(), this._needToCompose = !0
      }
      _markAsDirtyAndDecompose() {
        this.FVN(), this._needToDecompose = !0
      }
      _updatePosition(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          eN = arguments.length > 2 ? arguments[2] : void 0,
          tN = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const ON = this.getLocalMatrix();
        if (0 == nN) tN ? (ON.addAtIndex(12, NN.x), ON.addAtIndex(13, NN.y), ON.addAtIndex(14, NN.z)) : ON.setTranslationFromFloats(NN.x, NN.y, NN.z);
        else {
          const nN = vN._TmpMats[0],
            uN = vN._TmpVecs[0];
          this.parent ? (nN.bS(this.parent.getAbsoluteMatrix()), eN && nN.multiplyToRef(eN.getWorldMatrix(), nN)) : VN.d.IdentityToRef(nN), tN && nN.setTranslationFromFloats(0, 0, 0), nN.invert(), VN.q.TransformCoordinatesToRef(NN, nN, uN), tN ? (ON.addAtIndex(12, uN.x), ON.addAtIndex(13, uN.y), ON.addAtIndex(14, uN.z)) : ON.setTranslationFromFloats(uN.x, uN.y, uN.z)
        }
        this._markAsDirtyAndDecompose()
      }
      translate(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          eN = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(NN, nN, eN, !0)
      }
      setPosition(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          eN = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(NN, nN, eN, !1)
      }
      setAbsolutePosition(NN, nN) {
        this.setPosition(NN, 1, nN)
      }
      scale(NN, nN, eN) {
        let tN = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const ON = this.getLocalMatrix(),
          uN = vN._TmpMats[0];
        VN.d.ScalingToRef(NN, nN, eN, uN), uN.multiplyToRef(ON, ON), uN.invert();
        for (const VN of this.children) {
          const tN = VN.getLocalMatrix();
          tN.multiplyToRef(uN, tN), tN.multiplyAtIndex(12, NN), tN.multiplyAtIndex(13, nN), tN.multiplyAtIndex(14, eN), VN._markAsDirtyAndDecompose()
        }
        if (this._markAsDirtyAndDecompose(), tN)
          for (const VN of this.children) VN.scale(NN, nN, eN, tN)
      }
      setScale(NN) {
        this._decompose(), this._localScaling.bS(NN), this._markAsDirtyAndCompose()
      }
      getScale() {
        return this._decompose(), this._localScaling
      }
      getScaleToRef(NN) {
        this._decompose(), NN.bS(this._localScaling)
      }
      setYawPitchRoll(NN, nN, eN) {
        let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          ON = arguments.length > 4 ? arguments[4] : void 0;
        if (0 === tN) {
          const uN = vN._TmpQuat;
          return VN.f.RotationYawPitchRollToRef(NN, nN, eN, uN), void this.setRotationQuaternion(uN, tN, ON)
        }
        const uN = vN._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(uN, ON)) return;
        const KN = vN._TmpMats[1];
        VN.d.RotationYawPitchRollToRef(NN, nN, eN, KN), uN.multiplyToRef(KN, KN), this._rotateWithMatrix(KN, tN, ON)
      }
      rotate(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          tN = arguments.length > 3 ? arguments[3] : void 0;
        const ON = vN._TmpMats[0];
        ON.setTranslationFromFloats(0, 0, 0), VN.d.RotationAxisToRef(NN, nN, ON), this._rotateWithMatrix(ON, eN, tN)
      }
      setAxisAngle(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          tN = arguments.length > 3 ? arguments[3] : void 0;
        if (0 === eN) {
          const ON = vN._TmpQuat;
          return VN.f.RotationAxisToRef(NN, nN, ON), void this.setRotationQuaternion(ON, eN, tN)
        }
        const ON = vN._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(ON, tN)) return;
        const uN = vN._TmpMats[1];
        VN.d.RotationAxisToRef(NN, nN, uN), ON.multiplyToRef(uN, uN), this._rotateWithMatrix(uN, eN, tN)
      }
      setRotation(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          eN = arguments.length > 2 ? arguments[2] : void 0;
        this.setYawPitchRoll(NN.y, NN.x, NN.z, nN, eN)
      }
      setRotationQuaternion(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          eN = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === nN) return this._decompose(), this._localRotation.bS(NN), void this._markAsDirtyAndCompose();
        const tN = vN._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(tN, eN)) return;
        const ON = vN._TmpMats[1];
        VN.d.FromQuaternionToRef(NN, ON), tN.multiplyToRef(ON, ON), this._rotateWithMatrix(ON, nN, eN)
      }
      setRotationMatrix(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          eN = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === nN) {
          const tN = vN._TmpQuat;
          return VN.f.FromRotationMatrixToRef(NN, tN), void this.setRotationQuaternion(tN, nN, eN)
        }
        const tN = vN._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(tN, eN)) return;
        const ON = vN._TmpMats[1];
        ON.bS(NN), tN.multiplyToRef(NN, ON), this._rotateWithMatrix(ON, nN, eN)
      }
      _rotateWithMatrix(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          eN = arguments.length > 2 ? arguments[2] : void 0;
        const tN = this.getLocalMatrix(),
          ON = tN.m[12],
          VN = tN.m[13],
          uN = tN.m[14],
          KN = this.getParent(),
          HN = vN._TmpMats[3],
          FN = vN._TmpMats[4];
        KN && 1 == nN ? (eN ? (HN.bS(eN.getWorldMatrix()), KN.getAbsoluteMatrix().multiplyToRef(HN, HN)) : HN.bS(KN.getAbsoluteMatrix()), FN.bS(HN), FN.invert(), tN.multiplyToRef(HN, tN), tN.multiplyToRef(NN, tN), tN.multiplyToRef(FN, tN)) : 1 == nN && eN ? (HN.bS(eN.getWorldMatrix()), FN.bS(HN), FN.invert(), tN.multiplyToRef(HN, tN), tN.multiplyToRef(NN, tN), tN.multiplyToRef(FN, tN)) : tN.multiplyToRef(NN, tN), tN.setTranslationFromFloats(ON, VN, uN), this._markAsDirtyAndDecompose()
      }
      _getAbsoluteInverseMatrixUnscaledToRef(NN, nN) {
        const eN = vN._TmpMats[2];
        return NN.bS(this.getAbsoluteMatrix()), nN ? (NN.multiplyToRef(nN.getWorldMatrix(), NN), VN.d.ScalingToRef(nN.pr.x, nN.pr.y, nN.pr.z, eN)) : VN.d.IdentityToRef(eN), NN.invert(), !isNaN(NN.m[0]) && (eN.multiplyAtIndex(0, this._scalingDeterminant), NN.multiplyToRef(eN, NN), !0)
      }
      EY() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const eN = VN.q.Zero();
        return this.getPositionToRef(NN, nN, eN), eN
      }
      getPositionToRef() {
        let NN = arguments.length > 1 ? arguments[1] : void 0,
          nN = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) {
          const NN = this.getLocalMatrix();
          nN.x = NN.m[12], nN.y = NN.m[13], nN.z = NN.m[14]
        } else {
          const eN = vN._TmpMats[0].bS(this.getAbsoluteMatrix());
          NN && eN.multiplyToRef(NN.getWorldMatrix(), eN), nN.x = eN.m[12], nN.y = eN.m[13], nN.z = eN.m[14]
        }
      }
      getAbsolutePosition() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        const nN = VN.q.Zero();
        return this.getPositionToRef(1, NN, nN), nN
      }
      getAbsolutePositionToRef(NN, nN) {
        this.getPositionToRef(1, NN, nN)
      }
      computeAbsoluteMatrices() {
        if (this._compose(), this.parent) this._localMatrix.multiplyToRef(this.parent._absoluteMatrix, this._absoluteMatrix);
        else {
          this._absoluteMatrix.bS(this._localMatrix);
          const NN = this._skeleton.getPoseMatrix();
          NN && this._absoluteMatrix.multiplyToRef(NN, this._absoluteMatrix)
        }
        const NN = this.children,
          nN = NN.length;
        for (let eN = 0; eN < nN; eN++) NN[eN].computeAbsoluteMatrices()
      }
      computeAbsoluteTransforms() {
        this.computeAbsoluteMatrices()
      }
      inN(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const eN = VN.q.Zero();
        return this.getDirectionToRef(NN, nN, eN), eN
      }
      getDirectionToRef(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          eN = arguments.length > 2 ? arguments[2] : void 0;
        const tN = vN._TmpMats[0].bS(this.getAbsoluteMatrix());
        nN && tN.multiplyToRef(nN.getWorldMatrix(), tN), VN.q.TransformNormalToRef(NN, tN, eN), eN.normalize()
      }
      getRotation() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const eN = VN.q.Zero();
        return this.getRotationToRef(NN, nN, eN), eN
      }
      getRotationToRef() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          eN = arguments.length > 2 ? arguments[2] : void 0;
        const tN = vN._TmpQuat;
        this.getRotationQuaternionToRef(NN, nN, tN), tN.toEulerAnglesToRef(eN)
      }
      getRotationQuaternion() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const eN = VN.f.Identity();
        return this.getRotationQuaternionToRef(NN, nN, eN), eN
      }
      getRotationQuaternionToRef() {
        let NN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          nN = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this._decompose(), nN.bS(this._localRotation);
        else {
          const eN = vN._TmpMats[0],
            tN = this.getAbsoluteMatrix();
          NN ? tN.multiplyToRef(NN.getWorldMatrix(), eN) : eN.bS(tN), eN.multiplyAtIndex(0, this._scalingDeterminant), eN.multiplyAtIndex(1, this._scalingDeterminant), eN.multiplyAtIndex(2, this._scalingDeterminant), eN.decompose(void 0, nN, void 0)
        }
      }
      getRotationMatrix() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          nN = arguments.length > 1 ? arguments[1] : void 0;
        const eN = VN.d.Identity();
        return this.getRotationMatrixToRef(NN, nN, eN), eN
      }
      getRotationMatrixToRef() {
        let NN = arguments.length > 1 ? arguments[1] : void 0,
          nN = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this.getLocalMatrix().getRotationMatrixToRef(nN);
        else {
          const eN = vN._TmpMats[0],
            tN = this.getAbsoluteMatrix();
          NN ? tN.multiplyToRef(NN.getWorldMatrix(), eN) : eN.bS(tN), eN.multiplyAtIndex(0, this._scalingDeterminant), eN.multiplyAtIndex(1, this._scalingDeterminant), eN.multiplyAtIndex(2, this._scalingDeterminant), eN.getRotationMatrixToRef(nN)
        }
      }
      getAbsolutePositionFromLocal(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const eN = VN.q.Zero();
        return this.getAbsolutePositionFromLocalToRef(NN, nN, eN), eN
      }
      getAbsolutePositionFromLocalToRef(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          eN = arguments.length > 2 ? arguments[2] : void 0;
        const tN = vN._TmpMats[0].bS(this.getAbsoluteMatrix());
        nN && tN.multiplyToRef(nN.getWorldMatrix(), tN), VN.q.TransformCoordinatesToRef(NN, tN, eN)
      }
      getLocalPositionFromAbsolute(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const eN = VN.q.Zero();
        return this.getLocalPositionFromAbsoluteToRef(NN, nN, eN), eN
      }
      getLocalPositionFromAbsoluteToRef(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          eN = arguments.length > 2 ? arguments[2] : void 0;
        const tN = vN._TmpMats[0].bS(this.getAbsoluteMatrix());
        nN && tN.multiplyToRef(nN.getWorldMatrix(), tN), tN.invert(), VN.q.TransformCoordinatesToRef(NN, tN, eN)
      }
      setCurrentPoseAsRest() {
        this.setRestMatrix(this.getLocalMatrix())
      }
      dispose() {
        this._linkedTransformNode = null;
        const NN = this._skeleton.bones.indexOf(this);
        if (-1 !== NN && this._skeleton.bones.splice(NN, 1), this._parentNode && this._parentNode.children) {
          const NN = this._parentNode.children,
            nN = NN.indexOf(this); - 1 !== nN && NN.splice(nN, 1)
        }
        super.dispose()
      }
    }
    vN._TmpVecs = (0, MN.e)(2, VN.q.Zero), vN._TmpQuat = VN.f.Identity(), vN._TmpMats = (0, MN.e)(5, VN.d.Identity), (CN = vN.prototype).copyAnimationRange ?? (CN.copyAnimationRange = (0, pN.i)("Bone", "copyAnimationRange"));
    var IN = eN(44867);
    let SN = !1;
    var kN = eN(44749),
      UN = eN(45098),
      QN = eN(45110),
      lN = eN(45104),
      xN = eN(44894);

    function aN(NN, nN) {
      const eN = (0, LN.RandomRange)(0, 1);
      fN.f.LerpToRef(nN.color1, nN.color2, eN, NN.color)
    }

    function PN(NN, nN) {
      nN.colorDead.subtractToRef(NN.color, nN._colorDiff), nN._colorDiff.scaleToRef(1 / NN.lifeTime, NN.colorStep)
    }

    function EN(NN, nN) {
      NN._properties.currentColorGradient = nN._colorGradients[0], NN._properties.currentColorGradient.getColorToRef(NN.color), NN._properties.currentColor1.bS(NN.color), nN._colorGradients.length > 1 ? nN._colorGradients[1].getColorToRef(NN._properties.currentColor2) : NN._properties.currentColor2.bS(NN.color)
    }

    function mN(NN, nN) {
      const eN = nN._colorGradients;
      tN.l.GetCurrentGradient(nN._ratio, eN, ((nN, eN, tN) => {
        nN !== NN._properties.currentColorGradient && (NN._properties.currentColor1.bS(NN._properties.currentColor2), eN.getColorToRef(NN._properties.currentColor2), NN._properties.currentColorGradient = nN), fN.f.LerpToRef(NN._properties.currentColor1, NN._properties.currentColor2, tN, NN.color), NN.color.a < 0 && (NN.color.a = 0)
      }))
    }

    function WN(NN, nN) {
      NN.colorStep.scaleToRef(nN._scaledUpdateSpeed, nN._scaledColorStep), NN.color.addInPlace(nN._scaledColorStep), NN.color.a < 0 && (NN.color.a = 0)
    }

    function zN(NN, nN) {
      tN.l.GetCurrentGradient(nN._ratio, nN._angularSpeedGradients, ((nN, eN, tN) => {
        nN !== NN._properties.currentAngularSpeedGradient && (NN._properties.currentAngularSpeed1 = NN._properties.currentAngularSpeed2, NN._properties.currentAngularSpeed2 = eN.getFactor(), NN._properties.currentAngularSpeedGradient = nN), NN.angularSpeed = (0, LN.Lerp)(NN._properties.currentAngularSpeed1, NN._properties.currentAngularSpeed2, tN)
      }))
    }

    function qN(NN, nN) {
      NN.angle += NN.angularSpeed * nN._scaledUpdateSpeed
    }

    function AN(NN, nN) {
      nN.particleEmitterType.startDirectionFunction(nN._emitterWorldMatrix, NN.direction, NN, nN.isLocal, nN._emitterInverseWorldMatrix)
    }

    function Nn(NN, nN) {
      nN.startDirectionFunction(nN._emitterWorldMatrix, NN.direction, NN, nN.isLocal)
    }

    function nn(NN, nN) {
      NN._properties.currentVelocityGradient = nN._velocityGradients[0], NN._properties.currentVelocity1 = NN._properties.currentVelocityGradient.getFactor(), nN._velocityGradients.length > 1 ? NN._properties.currentVelocity2 = nN._velocityGradients[1].getFactor() : NN._properties.currentVelocity2 = NN._properties.currentVelocity1
    }

    function en(NN, nN) {
      NN._properties.currentLimitVelocityGradient = nN._limitVelocityGradients[0], NN._properties.currentLimitVelocity1 = NN._properties.currentLimitVelocityGradient.getFactor(), nN._limitVelocityGradients.length > 1 ? NN._properties.currentLimitVelocity2 = nN._limitVelocityGradients[1].getFactor() : NN._properties.currentLimitVelocity2 = NN._properties.currentLimitVelocity1
    }

    function tn(NN, nN) {
      tN.l.GetCurrentGradient(nN._ratio, nN._velocityGradients, ((nN, eN, tN) => {
        nN !== NN._properties.currentVelocityGradient && (NN._properties.currentVelocity1 = NN._properties.currentVelocity2, NN._properties.currentVelocity2 = eN.getFactor(), NN._properties.currentVelocityGradient = nN), NN._properties.directionScale *= (0, LN.Lerp)(NN._properties.currentVelocity1, NN._properties.currentVelocity2, tN)
      }))
    }

    function On(NN, nN) {
      tN.l.GetCurrentGradient(nN._ratio, nN._limitVelocityGradients, ((eN, tN, ON) => {
        eN !== NN._properties.currentLimitVelocityGradient && (NN._properties.currentLimitVelocity1 = NN._properties.currentLimitVelocity2, NN._properties.currentLimitVelocity2 = tN.getFactor(), NN._properties.currentLimitVelocityGradient = eN);
        const VN = (0, LN.Lerp)(NN._properties.currentLimitVelocity1, NN._properties.currentLimitVelocity2, ON);
        NN.direction.length() > VN && NN.direction.scaleInPlace(nN.limitVelocityDamping)
      }))
    }

    function Vn(NN) {
      NN.direction.scaleToRef(NN._properties.directionScale, NN._properties.scaledDirection)
    }

    function un(NN, nN) {
      nN.particleEmitterType.startPositionFunction(nN._emitterWorldMatrix, NN.position, NN, nN.isLocal)
    }

    function Kn(NN, nN) {
      nN.startPositionFunction(nN._emitterWorldMatrix, NN.position, NN, nN.isLocal)
    }

    function Hn(NN, nN) {
      NN._properties.localPosition ? NN._properties.localPosition.bS(NN.position) : NN._properties.localPosition = NN.position.clone(), VN.q.TransformCoordinatesToRef(NN._properties.localPosition, nN._emitterWorldMatrix, NN.position)
    }

    function Fn(NN, nN) {
      nN.isLocal && NN._properties.localPosition ? (NN._properties.localPosition.addInPlace(NN._properties.scaledDirection), VN.q.TransformCoordinatesToRef(NN._properties.localPosition, nN._emitterWorldMatrix, NN.position)) : NN.position.addInPlace(NN._properties.scaledDirection)
    }

    function fn(NN, nN) {
      NN._properties.currentDragGradient = nN._dragGradients[0], NN._properties.currentDrag1 = NN._properties.currentDragGradient.getFactor(), nN._dragGradients.length > 1 ? NN._properties.currentDrag2 = nN._dragGradients[1].getFactor() : NN._properties.currentDrag2 = NN._properties.currentDrag1
    }

    function rn(NN, nN) {
      tN.l.GetCurrentGradient(nN._ratio, nN._dragGradients, ((nN, eN, tN) => {
        nN !== NN._properties.currentDragGradient && (NN._properties.currentDrag1 = NN._properties.currentDrag2, NN._properties.currentDrag2 = eN.getFactor(), NN._properties.currentDragGradient = nN);
        const ON = (0, LN.Lerp)(NN._properties.currentDrag1, NN._properties.currentDrag2, tN);
        NN._properties.scaledDirection.scaleInPlace(1 - ON)
      }))
    }

    function dn(NN, nN) {
      NN._properties.randomNoiseCoordinates1 && NN._properties.randomNoiseCoordinates2 ? (NN._properties.randomNoiseCoordinates1.RtN(Math.random(), Math.random(), Math.random()), NN._properties.randomNoiseCoordinates2.RtN(Math.random(), Math.random(), Math.random())) : (NN._properties.randomNoiseCoordinates1 = new VN.q(Math.random(), Math.random(), Math.random()), NN._properties.randomNoiseCoordinates2 = new VN.q(Math.random(), Math.random(), Math.random()))
    }

    function Ln(NN, nN) {
      const eN = nN._noiseTextureData,
        tN = nN._noiseTextureSize;
      if (eN && tN && NN._properties.randomNoiseCoordinates1 && NN._properties.randomNoiseCoordinates2) {
        const ON = nN._fetchR(NN._properties.randomNoiseCoordinates1.x, NN._properties.randomNoiseCoordinates1.y, tN.width, tN.height, eN),
          uN = nN._fetchR(NN._properties.randomNoiseCoordinates1.z, NN._properties.randomNoiseCoordinates2.x, tN.width, tN.height, eN),
          KN = nN._fetchR(NN._properties.randomNoiseCoordinates2.y, NN._properties.randomNoiseCoordinates2.z, tN.width, tN.height, eN),
          HN = VN.m.AB[0],
          FN = VN.m.AB[1];
        HN.RtN((2 * ON - 1) * nN.noiseStrength.x, (2 * uN - 1) * nN.noiseStrength.y, (2 * KN - 1) * nN.noiseStrength.z), HN.scaleToRef(nN._tempScaledUpdateSpeed, FN), NN.direction.addInPlace(FN)
      }
    }

    function Bn(NN, nN) {
      nN.gravity.scaleToRef(nN._tempScaledUpdateSpeed, nN._scaledGravity), NN.direction.addInPlace(nN._scaledGravity)
    }

    function jn(NN, nN) {
      NN.size = (0, LN.RandomRange)(nN.minSize, nN.maxSize), NN.scale.RtN((0, LN.RandomRange)(nN.minScaleX, nN.maxScaleX), (0, LN.RandomRange)(nN.minScaleY, nN.maxScaleY))
    }

    function Tn(NN, nN) {
      NN._properties.currentSizeGradient = nN._sizeGradients[0], NN._properties.currentSize1 = NN._properties.currentSizeGradient.getFactor(), NN.size = NN._properties.currentSize1, nN._sizeGradients.length > 1 ? NN._properties.currentSize2 = nN._sizeGradients[1].getFactor() : NN._properties.currentSize2 = NN._properties.currentSize1, NN.scale.RtN((0, LN.RandomRange)(nN.minScaleX, nN.maxScaleX), (0, LN.RandomRange)(nN.minScaleY, nN.maxScaleY))
    }

    function hn(NN, nN) {
      const eN = nN._actualFrame / nN.targetStopDuration;
      tN.l.GetCurrentGradient(eN, nN._startSizeGradients, ((eN, tN, ON) => {
        eN !== nN._currentStartSizeGradient && (nN._currentStartSize1 = nN._currentStartSize2, nN._currentStartSize2 = tN.getFactor(), nN._currentStartSizeGradient = eN);
        const VN = (0, LN.Lerp)(nN._currentStartSize1, nN._currentStartSize2, ON);
        NN.scale.scaleInPlace(VN)
      }))
    }

    function Rn(NN, nN) {
      tN.l.GetCurrentGradient(nN._ratio, nN._sizeGradients, ((nN, eN, tN) => {
        nN !== NN._properties.currentSizeGradient && (NN._properties.currentSize1 = NN._properties.currentSize2, NN._properties.currentSize2 = eN.getFactor(), NN._properties.currentSizeGradient = nN), NN.size = (0, LN.Lerp)(NN._properties.currentSize1, NN._properties.currentSize2, tN)
      }))
    }

    function Xn(NN, nN) {
      NN.remapData = new VN.s(0, 1, 0, 1)
    }

    function Yn(NN, nN) {
      nN._colorRemapGradients && nN._colorRemapGradients.length > 0 && tN.l.GetCurrentGradient(nN._ratio, nN._colorRemapGradients, ((nN, eN, tN) => {
        const ON = (0, LN.Lerp)(nN.factor1, eN.factor1, tN),
          VN = (0, LN.Lerp)(nN.factor2, eN.factor2, tN);
        NN.remapData.x = ON, NN.remapData.y = VN - ON
      })), nN._alphaRemapGradients && nN._alphaRemapGradients.length > 0 && tN.l.GetCurrentGradient(nN._ratio, nN._alphaRemapGradients, ((nN, eN, tN) => {
        const ON = (0, LN.Lerp)(nN.factor1, eN.factor1, tN),
          VN = (0, LN.Lerp)(nN.factor2, eN.factor2, tN);
        NN.remapData.z = ON, NN.remapData.w = VN - ON
      }))
    }

    function gn(NN, nN) {
      const eN = (0, LN.Clamp)(nN._actualFrame / nN.targetStopDuration);
      tN.l.GetCurrentGradient(eN, nN._lifeTimeGradients, ((nN, tN) => {
        const ON = nN,
          VN = tN,
          uN = ON.getFactor(),
          KN = VN.getFactor(),
          HN = (eN - ON.gradient) / (VN.gradient - ON.gradient);
        NN.lifeTime = (0, LN.Lerp)(uN, KN, HN)
      })), nN._emitPower = (0, LN.RandomRange)(nN.minEmitPower, nN.maxEmitPower)
    }

    function Jn(NN, nN) {
      NN.lifeTime = (0, LN.RandomRange)(nN.minLifeTime, nN.maxLifeTime), nN._emitPower = (0, LN.RandomRange)(nN.minEmitPower, nN.maxEmitPower)
    }

    function wn(NN, nN) {
      0 === nN._emitPower ? (NN._properties.initialDirection ? NN._properties.initialDirection.bS(NN.direction) : NN._properties.initialDirection = NN.direction.clone(), NN.direction.set(0, 0, 0)) : (NN._properties.initialDirection = null, NN.direction.scaleInPlace(nN._emitPower)), NN.direction.addInPlace(nN._inheritedVelocityOffset)
    }

    function Zn(NN, nN) {
      NN.angularSpeed = (0, LN.RandomRange)(nN.minAngularSpeed, nN.maxAngularSpeed), NN.angle = (0, LN.RandomRange)(nN.minInitialRotation, nN.maxInitialRotation)
    }

    function bn(NN, nN) {
      NN._properties.currentAngularSpeedGradient = nN._angularSpeedGradients[0], NN.angularSpeed = NN._properties.currentAngularSpeedGradient.getFactor(), NN._properties.currentAngularSpeed1 = NN.angularSpeed, nN._angularSpeedGradients.length > 1 ? NN._properties.currentAngularSpeed2 = nN._angularSpeedGradients[1].getFactor() : NN._properties.currentAngularSpeed2 = NN._properties.currentAngularSpeed1, NN.angle = (0, LN.RandomRange)(nN.minInitialRotation, nN.maxInitialRotation)
    }

    function Gn(NN, nN) {
      NN._properties.initialStartSpriteCellId = nN.startSpriteCellID, NN._properties.initialEndSpriteCellId = nN.endSpriteCellID, NN._properties.initialSpriteCellLoop = nN.spriteCellLoop
    }

    function sn(NN, nN) {
      NN.previousItem = nN.previousItem, NN.nextItem = nN, nN.previousItem && (nN.previousItem.nextItem = NN), nN.previousItem = NN
    }

    function cn(NN, nN) {
      NN.previousItem = nN, NN.nextItem = nN.nextItem, nN.nextItem && (nN.nextItem.previousItem = NN), nN.nextItem = NN
    }

    function yn(NN) {
      NN.previousItem && (NN.previousItem.nextItem = NN.nextItem), NN.nextItem && (NN.nextItem.previousItem = NN.previousItem)
    }
    var Cn = eN(45142);
    class Mn extends JN {
      get startDirectionFunction() {
        return this._startDirectionFunction
      }
      set startDirectionFunction(NN) {
        this._startDirectionFunction !== NN && (this._startDirectionFunction = NN, this._directionCreation.process = NN ? Nn : AN)
      }
      get startPositionFunction() {
        return this._startPositionFunction
      }
      set startPositionFunction(NN) {
        this._startPositionFunction !== NN && (this._startPositionFunction = NN, this._positionCreation.process = NN ? Kn : un)
      }
      set onDispose(NN) {
        this._onDisposeObserver && this.xW.remove(this._onDisposeObserver), this._onDisposeObserver = this.xW.add(NN)
      }
      get pC() {
        return this._isDisposed
      }
      get useRampGradients() {
        return this._useRampGradients
      }
      set useRampGradients(NN) {
        this._useRampGradients !== NN && (this._useRampGradients = NN, this._resetEffect(), NN ? (this._rampCreation = {
          process: Xn,
          previousItem: null,
          nextItem: null
        }, cn(this._rampCreation, this._colorDeadCreation), this._gravityProcessing && (this._remapGradientProcessing = {
          process: Yn,
          previousItem: null,
          nextItem: null
        }, cn(this._remapGradientProcessing, this._gravityProcessing))) : (yn(this._rampCreation), yn(this._remapGradientProcessing)))
      }
      get isLocal() {
        return this._isLocal
      }
      set isLocal(NN) {
        this._isLocal !== NN && (this._isLocal = NN, NN ? (this._isLocalCreation = {
          process: Hn,
          previousItem: null,
          nextItem: null
        }, cn(this._isLocalCreation, this._positionCreation)) : yn(this._isLocalCreation))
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
      set _isAnimationSheetEnabled(NN) {
        this._animationSheetEnabled !== NN && (this._animationSheetEnabled = NN, NN ? (this._sheetCreation = {
          process: Gn,
          previousItem: null,
          nextItem: null
        }, cn(this._sheetCreation, this._colorDeadCreation)) : yn(this._sheetCreation), this._reset())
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
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._customWrappers[NN]?.effect ?? this._customWrappers[0].effect
      }
      _getCustomDrawWrapper() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._customWrappers[NN] ?? this._customWrappers[0]
      }
      setCustomEffect(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this._customWrappers[nN] = new UN.c(this._engine), this._customWrappers[nN].effect = NN, this._customWrappers[nN].drawContext && (this._customWrappers[nN].drawContext.useInstancing = this._useInstancing)
      }
      get onBeforeDrawParticlesObservable() {
        return this._onBeforeDrawParticlesObservable || (this._onBeforeDrawParticlesObservable = new ON.c), this._onBeforeDrawParticlesObservable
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
      set noiseTexture(NN) {
        if (this.noiseTexture !== NN) {
          if (this._noiseTexture = NN, !NN) return yn(this._noiseCreation), void yn(this._noiseProcessing);
          this._noiseCreation = {
            process: dn,
            previousItem: null,
            nextItem: null
          }, cn(this._noiseCreation, this._colorDeadCreation), this._noiseProcessing = {
            process: Ln,
            previousItem: null,
            nextItem: null
          }, cn(this._noiseProcessing, this._positionProcessing)
        }
      }
      constructor(NN, nN, eN) {
        let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          uN = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          KN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .01,
          FN = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        SN || (SN = !0, yN(IN.h, vN)), (0, kN.d)(), super(NN), this._emitterInverseWorldMatrix = VN.d.Identity(), this._startDirectionFunction = null, this._startPositionFunction = null, this._inheritedVelocityOffset = new VN.q, this.xW = new ON.c, this.onStoppedObservable = new ON.c, this.onStartedObservable = new ON.c, this._noiseTextureSize = null, this._noiseTextureData = null, this._particles = new Array, this._stockParticles = new Array, this._newPartsExcess = 0, this._vertexBuffers = {}, this._renderPassObserver = null, this._scaledColorStep = new fN.f(0, 0, 0, 0), this._colorDiff = new fN.f(0, 0, 0, 0), this._scaledGravity = VN.q.Zero(), this._currentRenderId = -1, this._useInstancing = !1, this._useFixedCapacityForSnapshot = !1, this._fixedCapacityHighWaterMark = 0, this._isDisposed = !1, this._started = !1, this._stopped = !1, this._actualFrame = 0, this._currentEmitRate1 = 0, this._currentEmitRate2 = 0, this._currentStartSize1 = 0, this._currentStartSize2 = 0, this.updateInAnimate = !0, this._rawTextureWidth = 256, this._useRampGradients = !1, this._updateQueueStart = null, this._startSizeCreation = null, this._createQueueStart = null, this._isLocal = !1, this.isGPU = !1, this._shaderLanguage = 0, this._onBeforeDrawParticlesObservable = null, this._emitFromParticle = NN => {}, this.recycleParticle = NN => {
          const nN = this._particles.pop();
          nN !== NN && nN.copyTo(NN), nN.metadata = null, this._stockParticles.push(nN)
        }, this._createParticle = () => {
          let NN;
          return 0 !== this._stockParticles.length ? (NN = this._stockParticles.pop(), NN._reset()) : NN = new wN(this), this._prepareParticle(NN), NN
        }, this.paused = !1, this._shadersLoaded = !1, this._capacity = nN, this._epsilon = KN, eN && "Scene" !== eN.getClassName() ? (this._engine = eN, this.defaultProjectionMatrix = VN.d.PerspectiveFovLH(.8, 1, .1, 100, this._engine.isNDCHalfZRange)) : (this._scene = eN || HN.e.LastCreatedScene, this._engine = this._scene.zB(), this.uniqueId = this._scene.getUniqueId(), this.layerMask = this._scene.defaultRenderableLayerMask, this._scene.Sy.push(this)), this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._initShaderSourceAsync(), this._lifeTimeCreation = {
          process: Jn,
          previousItem: null,
          nextItem: null
        }, this._positionCreation = {
          process: un,
          previousItem: null,
          nextItem: null
        }, cn(this._positionCreation, this._lifeTimeCreation), this._directionCreation = {
          process: AN,
          previousItem: null,
          nextItem: null
        }, cn(this._directionCreation, this._positionCreation), this._emitPowerCreation = {
          process: wn,
          previousItem: null,
          nextItem: null
        }, cn(this._emitPowerCreation, this._directionCreation), this._sizeCreation = {
          process: jn,
          previousItem: null,
          nextItem: null
        }, cn(this._sizeCreation, this._emitPowerCreation), this._angleCreation = {
          process: Zn,
          previousItem: null,
          nextItem: null
        }, cn(this._angleCreation, this._sizeCreation), this._colorCreation = {
          process: aN,
          previousItem: null,
          nextItem: null
        }, cn(this._colorCreation, this._angleCreation), this._colorDeadCreation = {
          process: PN,
          previousItem: null,
          nextItem: null
        }, cn(this._colorDeadCreation, this._colorCreation), this._createQueueStart = this._lifeTimeCreation, FN || (this._colorProcessing = {
          process: WN,
          previousItem: null,
          nextItem: null
        }, this._angularSpeedProcessing = {
          process: qN,
          previousItem: null,
          nextItem: null
        }, cn(this._angularSpeedProcessing, this._colorProcessing), this._directionProcessing = {
          process: Vn,
          previousItem: null,
          nextItem: null
        }, cn(this._directionProcessing, this._angularSpeedProcessing), this._positionProcessing = {
          process: Fn,
          previousItem: null,
          nextItem: null
        }, cn(this._positionProcessing, this._directionProcessing), this._gravityProcessing = {
          process: Bn,
          previousItem: null,
          nextItem: null
        }, cn(this._gravityProcessing, this._positionProcessing), this._updateQueueStart = this._colorProcessing), this._isAnimationSheetEnabled = uN, this._attachImageProcessingConfiguration(null), this._customWrappers = {
          0: new UN.c(this._engine)
        }, this._customWrappers[0].effect = tN, this._drawWrappers = [], this._useInstancing = this._engine.getCaps().instancedArrays, this._createIndexBuffer(), this._createVertexBuffers(), this.particleEmitterType = new rN.c, this.updateFunction = NN => {
          this.noiseTexture && (this._noiseTextureSize = this.noiseTexture.getSize(), this.noiseTexture.getContent()?.then((NN => {
            this._noiseTextureData = NN
          })));
          const nN = NN === this._particles;
          for (let eN = 0; eN < NN.length; eN++) {
            const tN = NN[eN];
            this._tempScaledUpdateSpeed = this._scaledUpdateSpeed;
            const ON = tN.age;
            if (tN.age += this._tempScaledUpdateSpeed, tN.age > tN.lifeTime) {
              const NN = tN.age - ON,
                nN = tN.lifeTime - ON;
              this._tempScaledUpdateSpeed = nN * this._tempScaledUpdateSpeed / NN, tN.age = tN.lifeTime
            }
            this._ratio = tN.age / tN.lifeTime, tN._properties.directionScale = this._tempScaledUpdateSpeed;
            let VN = this._updateQueueStart;
            for (; VN;) VN.process(tN, this), VN = VN.nextItem;
            if (this._isAnimationSheetEnabled && !FN && tN.updateCellIndex(), tN._inheritParticleInfoToSubEmitters(), tN.age >= tN.lifeTime) {
              if (this._emitFromParticle(tN), tN._properties.attachedSubEmitters) {
                for (const NN of tN._properties.attachedSubEmitters) NN.particleSystem.disposeOnStop = !0, NN.particleSystem.stop();
                tN._properties.attachedSubEmitters = null
              }
              this.recycleParticle(tN), nN && eN--
            } else;
          }
        }
      }
      serialize(NN) {
        throw new Error("Method not implemented.")
      }
      clone(NN, nN) {
        throw new Error("Method not implemented.")
      }
      _syncLifeTimeCreation() {
        this.targetStopDuration && this._lifeTimeGradients && this._lifeTimeGradients.length > 0 ? this._lifeTimeCreation.process = gn : this._lifeTimeCreation.process = Jn
      }
      _syncStartSizeCreation() {
        this._startSizeGradients && this._startSizeGradients[0] && this.targetStopDuration ? this._startSizeCreation || (this._startSizeCreation = {
          process: hn,
          previousItem: null,
          nextItem: null
        }, cn(this._startSizeCreation, this._sizeCreation)) : this._startSizeCreation && (yn(this._startSizeCreation), this._startSizeCreation = null)
      }
      get targetStopDuration() {
        return this._targetStopDuration
      }
      set targetStopDuration(NN) {
        this.targetStopDuration !== NN && (this._targetStopDuration = NN, this._syncLifeTimeCreation(), this._syncStartSizeCreation())
      }
      addLifeTimeGradient(NN, nN, eN) {
        return this._lifeTimeGradients || (this._lifeTimeGradients = []), this._addFactorGradient(this._lifeTimeGradients, NN, nN, eN), this._syncLifeTimeCreation(), this
      }
      removeLifeTimeGradient(NN) {
        return this._removeFactorGradient(this._lifeTimeGradients, NN), this._syncLifeTimeCreation(), this
      }
      addSizeGradient(NN, nN, eN) {
        return this._sizeGradients || (this._sizeGradients = []), 0 === this._sizeGradients.length && (this._sizeCreation.process = Tn, this._sizeGradientProcessing = {
          process: Rn,
          previousItem: null,
          nextItem: null
        }, sn(this._sizeGradientProcessing, this._gravityProcessing)), this._addFactorGradient(this._sizeGradients, NN, nN, eN), this
      }
      removeSizeGradient(NN) {
        return this._removeFactorGradient(this._sizeGradients, NN), 0 === this._sizeGradients?.length && (yn(this._sizeGradientProcessing), this._sizeCreation.process = jn), this
      }
      addColorRemapGradient(NN, nN, eN) {
        return this._colorRemapGradients || (this._colorRemapGradients = []), this._addFactorGradient(this._colorRemapGradients, NN, nN, eN), this
      }
      removeColorRemapGradient(NN) {
        return this._removeFactorGradient(this._colorRemapGradients, NN), this
      }
      addAlphaRemapGradient(NN, nN, eN) {
        return this._alphaRemapGradients || (this._alphaRemapGradients = []), this._addFactorGradient(this._alphaRemapGradients, NN, nN, eN), this
      }
      removeAlphaRemapGradient(NN) {
        return this._removeFactorGradient(this._alphaRemapGradients, NN), this
      }
      addAngularSpeedGradient(NN, nN, eN) {
        return this._angularSpeedGradients || (this._angularSpeedGradients = []), 0 === this._angularSpeedGradients.length && (this._angleCreation.process = bn, this._angularSpeedGradientProcessing = {
          process: zN,
          previousItem: null,
          nextItem: null
        }, sn(this._angularSpeedGradientProcessing, this._angularSpeedProcessing)), this._addFactorGradient(this._angularSpeedGradients, NN, nN, eN), this
      }
      removeAngularSpeedGradient(NN) {
        return this._removeFactorGradient(this._angularSpeedGradients, NN), 0 === this._angularSpeedGradients?.length && (this._angleCreation.process = Zn, yn(this._angularSpeedGradientProcessing)), this
      }
      addVelocityGradient(NN, nN, eN) {
        return this._velocityGradients || (this._velocityGradients = []), 0 === this._velocityGradients.length && (this._velocityCreation = {
          process: nn,
          previousItem: null,
          nextItem: null
        }, cn(this._velocityCreation, this._angleCreation), this._velocityGradientProcessing = {
          process: tn,
          previousItem: null,
          nextItem: null
        }, sn(this._velocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._velocityGradients, NN, nN, eN), this
      }
      removeVelocityGradient(NN) {
        return this._removeFactorGradient(this._velocityGradients, NN), 0 === this._velocityGradients?.length && (yn(this._velocityCreation), yn(this._velocityGradientProcessing)), this
      }
      addLimitVelocityGradient(NN, nN, eN) {
        return this._limitVelocityGradients || (this._limitVelocityGradients = []), 0 === this._limitVelocityGradients.length && (this._limitVelocityCreation = {
          process: en,
          previousItem: null,
          nextItem: null
        }, cn(this._limitVelocityCreation, this._angleCreation), this._limitVelocityGradientProcessing = {
          process: On,
          previousItem: null,
          nextItem: null
        }, cn(this._limitVelocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._limitVelocityGradients, NN, nN, eN), this
      }
      removeLimitVelocityGradient(NN) {
        return this._removeFactorGradient(this._limitVelocityGradients, NN), 0 === this._limitVelocityGradients?.length && (yn(this._limitVelocityCreation), yn(this._limitVelocityGradientProcessing)), this
      }
      addDragGradient(NN, nN, eN) {
        return this._dragGradients || (this._dragGradients = []), 0 === this._dragGradients.length && (this._dragCreation = {
          process: fn,
          previousItem: null,
          nextItem: null
        }, sn(this._dragCreation, this._colorDeadCreation), this._dragGradientProcessing = {
          process: rn,
          previousItem: null,
          nextItem: null
        }, sn(this._dragGradientProcessing, this._positionProcessing)), this._addFactorGradient(this._dragGradients, NN, nN, eN), this
      }
      removeDragGradient(NN) {
        return this._removeFactorGradient(this._dragGradients, NN), 0 === this._dragGradients?.length && (yn(this._dragCreation), yn(this._dragGradientProcessing)), this
      }
      addStartSizeGradient(NN, nN, eN) {
        return this._startSizeGradients || (this._startSizeGradients = []), this._addFactorGradient(this._startSizeGradients, NN, nN, eN), this._syncStartSizeCreation(), this
      }
      removeStartSizeGradient(NN) {
        return this._removeFactorGradient(this._startSizeGradients, NN), this._syncStartSizeCreation(), this
      }
      _createRampGradientTexture() {
        if (!this._rampGradients || !this._rampGradients.length || this._rampGradientsTexture || !this._scene) return;
        const NN = new Uint8Array(4 * this._rawTextureWidth),
          nN = fN.l.Color3[0];
        for (let eN = 0; eN < this._rawTextureWidth; eN++) {
          const ON = eN / this._rawTextureWidth;
          tN.l.GetCurrentGradient(ON, this._rampGradients, ((tN, ON, VN) => {
            fN.d.LerpToRef(tN.color, ON.color, VN, nN), NN[4 * eN] = 255 * nN.r, NN[4 * eN + 1] = 255 * nN.g, NN[4 * eN + 2] = 255 * nN.b, NN[4 * eN + 3] = 255
          }))
        }
        this._rampGradientsTexture = KN.b.CreateRGBATexture(NN, this._rawTextureWidth, 1, this._scene, !1, !1, 1)
      }
      getRampGradients() {
        return this._rampGradients
      }
      forceRefreshGradients() {
        this._syncRampGradientTexture()
      }
      _syncRampGradientTexture() {
        this._rampGradients && (this._rampGradients.sort(((NN, nN) => NN.gradient < nN.gradient ? -1 : NN.gradient > nN.gradient ? 1 : 0)), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._createRampGradientTexture())
      }
      addRampGradient(NN, nN) {
        this._rampGradients || (this._rampGradients = []);
        const eN = new tN.g(NN, nN);
        return this._rampGradients.push(eN), this._syncRampGradientTexture(), this
      }
      removeRampGradient(NN) {
        return this._removeGradientAndTexture(NN, this._rampGradients, this._rampGradientsTexture), this._rampGradientsTexture = null, this._rampGradients && this._rampGradients.length > 0 && this._createRampGradientTexture(), this
      }
      addColorGradient(NN, nN, eN) {
        this._colorGradients || (this._colorGradients = []), 0 === this._colorGradients.length && (this._colorCreation.process = EN, this._colorProcessing.process = mN);
        const ON = new tN.c(NN, nN, eN);
        return this._colorGradients.push(ON), this._colorGradients.sort(((NN, nN) => NN.gradient < nN.gradient ? -1 : NN.gradient > nN.gradient ? 1 : 0)), this
      }
      removeColorGradient(NN) {
        if (!this._colorGradients) return this;
        let nN = 0;
        for (const eN of this._colorGradients) {
          if (eN.gradient === NN) {
            this._colorGradients.splice(nN, 1);
            break
          }
          nN++
        }
        return 0 === this._colorGradients.length && (this._colorCreation.process = aN, this._colorProcessing.process = WN), this
      }
      resetDrawCache() {
        if (this._drawWrappers) {
          for (const NN of this._drawWrappers)
            if (NN)
              for (const nN of NN) nN?.dispose();
          this._drawWrappers = []
        }
      }
      _fetchR(NN, nN, eN, tN, ON) {
        return ON[4 * (((NN = .5 * Math.abs(NN) + .5) * eN % eN | 0) + ((nN = .5 * Math.abs(nN) + .5) * tN % tN | 0) * eN)] / 255
      }
      _reset() {
        this._resetEffect()
      }
      _resetEffect() {
        this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayObject = null), this._createVertexBuffers()
      }
      _createVertexBuffers() {
        this._vertexBufferSize = this._useInstancing ? 10 : 12, this._isAnimationSheetEnabled && (this._vertexBufferSize += 1), this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexBufferSize += 3), this._useRampGradients && (this._vertexBufferSize += 4);
        const NN = this._engine,
          nN = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
        this._vertexData = new Float32Array(this._capacity * nN), this._vertexBuffer = new uN.c(NN, this._vertexData, !0, nN);
        let eN = 0;
        const tN = this._vertexBuffer.createVertexBuffer(uN.i.PositionKind, eN, 3, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[uN.i.PositionKind] = tN, eN += 3;
        const ON = this._vertexBuffer.createVertexBuffer(uN.i.ColorKind, eN, 4, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[uN.i.ColorKind] = ON, eN += 4;
        const VN = this._vertexBuffer.createVertexBuffer("angle", eN, 1, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.angle = VN, eN += 1;
        const KN = this._vertexBuffer.createVertexBuffer("size", eN, 2, this._vertexBufferSize, this._useInstancing);
        if (this._vertexBuffers.size = KN, eN += 2, this._isAnimationSheetEnabled) {
          const NN = this._vertexBuffer.createVertexBuffer("cellIndex", eN, 1, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.cellIndex = NN, eN += 1
        }
        if (!this._isBillboardBased || 8 === this.billboardMode || 9 === this.billboardMode) {
          const NN = this._vertexBuffer.createVertexBuffer("direction", eN, 3, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.direction = NN, eN += 3
        }
        if (this._useRampGradients) {
          const NN = this._vertexBuffer.createVertexBuffer("remapData", eN, 4, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.remapData = NN, eN += 4
        }
        let HN;
        if (this._useInstancing) {
          const nN = new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]);
          this._spriteBuffer = new uN.c(NN, nN, !1, 2), HN = this._spriteBuffer.createVertexBuffer("offset", 0, 2)
        } else HN = this._vertexBuffer.createVertexBuffer("offset", eN, 2, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.offset = HN, this.resetDrawCache()
      }
      _createIndexBuffer() {
        if (this._useInstancing) return void(this._linesIndexBufferUseInstancing = this._engine.createIndexBuffer(new Uint32Array([0, 1, 1, 3, 3, 2, 2, 0, 0, 3])));
        const NN = [],
          nN = [];
        let eN = 0;
        for (let tN = 0; tN < this._capacity; tN++) NN.push(eN), NN.push(eN + 1), NN.push(eN + 2), NN.push(eN), NN.push(eN + 2), NN.push(eN + 3), nN.push(eN, eN + 1, eN + 1, eN + 2, eN + 2, eN + 3, eN + 3, eN, eN, eN + 3), eN += 4;
        this._indexBuffer = this._engine.createIndexBuffer(NN), this._linesIndexBuffer = this._engine.createIndexBuffer(nN)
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
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
        if (!this.targetStopDuration && this._hasTargetStopDurationDependantGradient()) throw "Particle system started with a targetStopDuration dependant gradient (eg. startSizeGradients) but no targetStopDuration set";
        if (NN) return this.startDelay = NN, void setTimeout((() => {
          this.start(0)
        }), NN);
        if (this._started = !0, this._stopped = !1, this._actualFrame = 0, this._preStart(), this._emitRateGradients && (this._emitRateGradients.length > 0 && (this._currentEmitRateGradient = this._emitRateGradients[0], this._currentEmitRate1 = this._currentEmitRateGradient.getFactor(), this._currentEmitRate2 = this._currentEmitRate1), this._emitRateGradients.length > 1 && (this._currentEmitRate2 = this._emitRateGradients[1].getFactor())), this._startSizeGradients && (this._startSizeGradients.length > 0 && (this._currentStartSizeGradient = this._startSizeGradients[0], this._currentStartSize1 = this._currentStartSizeGradient.getFactor(), this._currentStartSize2 = this._currentStartSize1), this._startSizeGradients.length > 1 && (this._currentStartSize2 = this._startSizeGradients[1].getFactor())), this.preWarmCycles) {
          -1 !== this.emitter?.getClassName().indexOf("Mesh") && this.emitter.computeWorldMatrix(!0), this._scene?.updateTransformMatrix();
          const NN = this.noiseTexture;
          if (NN && NN.onGeneratedObservable) NN.onGeneratedObservable.addOnce((() => {
            setTimeout((() => {
              for (let nN = 0; nN < this.preWarmCycles; nN++) this.animate(!0), NN.render()
            }))
          }));
          else
            for (let nN = 0; nN < this.preWarmCycles; nN++) this.animate(!0)
        }
        this.beginAnimationOnStart && this.animations && this.animations.length > 0 && this._scene && this._scene.beginAnimation(this, this.beginAnimationFrom, this.beginAnimationTo, this.beginAnimationLoop), this.onStartedObservable.notifyObservers(this)
      }
      stop() {
        let NN = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._stopped || (this.onStoppedObservable.notifyObservers(this), this._stopped = !0, this._postStop(NN))
      }
      _postStop(NN) {}
      reset() {
        this._stockParticles.length = 0, this._particles.length = 0
      }
      _appendParticleVertex(NN, nN, eN, tN) {
        let ON = NN * this._vertexBufferSize;
        const uN = VN.m.AB[0].bS(this._scene?.floatingOriginOffset || VN.q.ZeroReadOnly);
        if (this._vertexData[ON++] = nN.position.x + this.worldOffset.x - uN.x, this._vertexData[ON++] = nN.position.y + this.worldOffset.y - uN.y, this._vertexData[ON++] = nN.position.z + this.worldOffset.z - uN.z, this._vertexData[ON++] = nN.color.r, this._vertexData[ON++] = nN.color.g, this._vertexData[ON++] = nN.color.b, this._vertexData[ON++] = nN.color.a, this._vertexData[ON++] = nN.angle, this._vertexData[ON++] = nN.scale.x * nN.size, this._vertexData[ON++] = nN.scale.y * nN.size, this._isAnimationSheetEnabled && (this._vertexData[ON++] = nN.cellIndex), this._isBillboardBased) 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexData[ON++] = nN.direction.x, this._vertexData[ON++] = nN.direction.y, this._vertexData[ON++] = nN.direction.z);
        else if (nN._properties.initialDirection) {
          let NN = nN._properties.initialDirection;
          this.isLocal && (VN.q.TransformNormalToRef(NN, this._emitterWorldMatrix, VN.m.AB[0]), NN = VN.m.AB[0]), 0 === NN.x && 0 === NN.z && (NN.x = .001), this._vertexData[ON++] = NN.x, this._vertexData[ON++] = NN.y, this._vertexData[ON++] = NN.z
        } else {
          let NN = nN.direction;
          this.isLocal && (VN.q.TransformNormalToRef(NN, this._emitterWorldMatrix, VN.m.AB[0]), NN = VN.m.AB[0]), 0 === NN.x && 0 === NN.z && (NN.x = .001), this._vertexData[ON++] = NN.x, this._vertexData[ON++] = NN.y, this._vertexData[ON++] = NN.z
        }
        this._useRampGradients && nN.remapData && (this._vertexData[ON++] = nN.remapData.x, this._vertexData[ON++] = nN.remapData.y, this._vertexData[ON++] = nN.remapData.z, this._vertexData[ON++] = nN.remapData.w), this._useInstancing || (this._isAnimationSheetEnabled && (0 === eN ? eN = this._epsilon : 1 === eN && (eN = 1 - this._epsilon), 0 === tN ? tN = this._epsilon : 1 === tN && (tN = 1 - this._epsilon)), this._vertexData[ON++] = eN, this._vertexData[ON] = tN)
      }
      _prepareParticle(NN) {}
      _createNewOnes(NN) {
        let nN;
        for (let eN = 0; eN < NN && this._particles.length !== this._capacity; eN++) {
          nN = this._createParticle(), this._particles.push(nN);
          let NN = this._createQueueStart;
          for (; NN;) NN.process(nN, this), NN = NN.nextItem;
          nN._inheritParticleInfoToSubEmitters()
        }
      }
      _update(NN) {
        if (this._alive = this._particles.length > 0, this.emitter.position) {
          const NN = this.emitter;
          this._emitterWorldMatrix = NN.getWorldMatrix()
        } else {
          const NN = this.emitter;
          this._emitterWorldMatrix = VN.d.Translation(NN.x, NN.y, NN.z)
        }
        this._emitterWorldMatrix.invertToRef(this._emitterInverseWorldMatrix), this.updateFunction(this._particles), this._createNewOnes(NN)
      }
      static _GetAttributeNamesOrOptions() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const tN = [uN.i.PositionKind, uN.i.ColorKind, "angle", "offset", "size"];
        return NN && tN.push("cellIndex"), nN || tN.push("direction"), eN && tN.push("remapData"), tN
      }
      static _GetEffectCreationOptions() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const tN = ["invView", "view", "projection", "textureMask", "translationPivot", "eyePosition"];
        return (0, QN.b)(tN), NN && tN.push("particlesInfos"), nN && tN.push("logarithmicDepthConstant"), eN && (tN.push("vFogInfos"), tN.push("vFogColor")), tN
      }
      fillDefines(NN, nN) {
        let eN = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._scene && ((0, QN.f)(this, this._scene, NN), this.applyFog && this._scene.fogEnabled && 0 !== this._scene.fogMode && NN.push("#define FOG")), this._isAnimationSheetEnabled && NN.push("#define ANIMATESHEET"), this.useLogarithmicDepth && NN.push("#define LOGARITHMICDEPTH"), nN === JN.BLENDMODE_MULTIPLY && NN.push("#define BLENDMULTIPLYMODE"), this.isLocal && NN.push("#define LOCAL"), this._useRampGradients && NN.push("#define RAMPGRADIENT"), this._isBillboardBased) switch (NN.push("#define BILLBOARD"), this.billboardMode) {
          case 2:
            NN.push("#define BILLBOARDY");
            break;
          case 8:
          case 9:
            NN.push("#define BILLBOARDSTRETCHED"), 9 === this.billboardMode && NN.push("#define BILLBOARDSTRETCHED_LOCAL");
            break;
          case 7:
            NN.push("#define BILLBOARDMODE_ALL")
        }
        eN && this._imageProcessingConfiguration && (this._imageProcessingConfiguration.prepareDefines(this._imageProcessingConfigurationDefines), NN.push(this._imageProcessingConfigurationDefines.toString()))
      }
      fillUniformsAttributesAndSamplerNames(NN, nN, eN) {
        nN.push(...Mn._GetAttributeNamesOrOptions(this._isAnimationSheetEnabled, this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode, this._useRampGradients)), NN.push(...Mn._GetEffectCreationOptions(this._isAnimationSheetEnabled, this.useLogarithmicDepth, this.applyFog)), eN.push("diffuseSampler", "rampSampler"), this._imageProcessingConfiguration && ((0, xN.f)(NN, this._imageProcessingConfigurationDefines), (0, xN.d)(eN, this._imageProcessingConfigurationDefines))
      }
      _getWrapper(NN) {
        var nN;
        const eN = this._getCustomDrawWrapper(NN);
        if (eN?.effect) return eN;
        const tN = [];
        this.fillDefines(tN, NN);
        const VN = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          uN = Cn.c._PrepareStringDefines(VN, tN),
          KN = uN ? Cn.c.GetConfiguration(VN) : void 0;
        let HN = this._drawWrappers[VN];
        HN || (HN = this._drawWrappers[VN] = [], 0 === VN || this._renderPassObserver || (this._renderPassObserver = ((nN = this._engine)._onReleaseRenderPassObservable ?? (nN._onReleaseRenderPassObservable = new ON.c)).add((NN => {
          const nN = this._drawWrappers[NN];
          if (nN) {
            for (const NN of nN) NN?.dispose();
            delete this._drawWrappers[NN]
          }
        }))));
        let FN = HN[NN];
        FN || (FN = new UN.c(this._engine), FN.drawContext && (FN.drawContext.useInstancing = this._useInstancing), HN[NN] = FN);
        const fN = tN.join("\n");
        if (FN.defines !== fN) {
          const NN = [],
            nN = [],
            eN = [];
          this.fillUniformsAttributesAndSamplerNames(nN, NN, eN), uN && (nN.push("cameraInfo", "objectId", "meshBlendTag", "geometryZeroAlphaDiscard"), this.isLocal && void 0 !== KN?.defines.PREPASS_LOCAL_POSITION_INDEX && nN.push("inverseEmitterWM", "geometryWorldOffset")), FN.setEffect(this._engine.createEffect("particles", {
            attributes: NN,
            uniformsNames: nN,
            samplers: eN,
            defines: fN,
            shaderLanguage: this._shaderLanguage,
            multiTarget: uN,
            indexParameters: uN ? {
              buffersCount: KN?._mrtCount ?? 0
            } : void 0
          }, this._engine), fN)
        }
        return FN
      }
      _bindGeometryRendering(NN) {
        const nN = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          eN = Cn.c.GetConfiguration(nN);
        if (!eN?._defines) return;
        NN.setFloat("objectId", 0), NN.setInt("meshBlendTag", 0);
        const tN = this._scene?.activeCamera;
        if (NN.setFloat2("cameraInfo", tN?.minZ ?? 0, tN?.maxZ ?? 1), this.isLocal && void 0 !== eN.defines.PREPASS_LOCAL_POSITION_INDEX) {
          NN.setMatrix("inverseEmitterWM", this._emitterInverseWorldMatrix);
          const nN = this.worldOffset.subtractToRef(this._scene?.floatingOriginOffset || VN.q.ZeroReadOnly, VN.m.AB[0]);
          NN.setVector3("geometryWorldOffset", nN)
        }
      }
      animate() {
        let NN, nN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._started && !this.paused) {
          if (!nN && this._scene) {
            if (!this.isReady()) return;
            if (this._currentRenderId === this._scene.getFrameId()) return;
            this._currentRenderId = this._scene.getFrameId()
          }
          if (this._scaledUpdateSpeed = this.updateSpeed * (nN ? this.preWarmStepOffset : this._scene?.getAnimationRatio() || 1), this.manualEmitCount > -1) NN = this.manualEmitCount, this._newPartsExcess = 0, this.manualEmitCount = 0;
          else {
            const nN = this._calculateEmitRate();
            NN = nN * this._scaledUpdateSpeed | 0, this._newPartsExcess += nN * this._scaledUpdateSpeed - NN
          }
          if (this._newPartsExcess > 1 && (NN += this._newPartsExcess | 0, this._newPartsExcess -= this._newPartsExcess | 0), this._alive = !1, this._stopped ? NN = 0 : (this._actualFrame += this._scaledUpdateSpeed, this.targetStopDuration && this._actualFrame >= this.targetStopDuration && this.stop()), this._update(NN), this._stopped && (this._alive || (this._started = !1, this.onAnimationEnd && this.onAnimationEnd(), this.disposeOnStop && this._scene && this._scene._toBeDisposed.push(this))), !nN) {
            let NN = 0;
            for (let nN = 0; nN < this._particles.length; nN++) {
              const eN = this._particles[nN];
              this._appendParticleVertices(NN, eN), NN += this._useInstancing ? 1 : 4
            }
            if (this._vertexBuffer)
              if (this._useFixedCapacityForSnapshot) {
                const NN = this._vertexBufferSize * (this._useInstancing ? 1 : 4),
                  nN = this._particles.length;
                nN < this._fixedCapacityHighWaterMark && this._vertexData.fill(0, nN * NN, this._fixedCapacityHighWaterMark * NN), this._fixedCapacityHighWaterMark = nN, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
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
        const NN = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
        this._vertexData.fill(0, 0, this._fixedCapacityHighWaterMark * NN), this._fixedCapacityHighWaterMark = 0, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
      }
      _calculateEmitRate() {
        let NN = this.emitRate;
        if (this._emitRateGradients && this._emitRateGradients.length > 0 && this.targetStopDuration) {
          const nN = this._actualFrame / this.targetStopDuration;
          tN.l.GetCurrentGradient(nN, this._emitRateGradients, ((nN, eN, tN) => {
            nN !== this._currentEmitRateGradient && (this._currentEmitRate1 = this._currentEmitRate2, this._currentEmitRate2 = eN.getFactor(), this._currentEmitRateGradient = nN), NN = (0, LN.Lerp)(this._currentEmitRate1, this._currentEmitRate2, tN)
          }))
        }
        return NN
      }
      _appendParticleVertices(NN, nN) {
        this._appendParticleVertex(NN++, nN, 0, 0), this._useInstancing || (this._appendParticleVertex(NN++, nN, 1, 0), this._appendParticleVertex(NN++, nN, 1, 1), this._appendParticleVertex(NN, nN, 0, 1))
      }
      rebuild() {
        this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._createIndexBuffer(), this._spriteBuffer?._rebuild(), this._createVertexBuffers(), this.resetDrawCache()
      }
      async _initShaderSourceAsync() {
        this._engine.isWebGPU && !Mn.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([eN.e(712).then((() => eN(68588))), eN.e(706).then((() => eN(68595)))])) : await Promise.all([eN.e(695).then((() => eN(68601))), Promise.all([eN.e(688), eN.e(722)]).then((() => eN(68608)))]), this._shadersLoaded = !0
      }
      isReady() {
        if (!this._shadersLoaded) return !1;
        if (!this.emitter || this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady() || !this.particleTexture || !this.particleTexture.isReady()) return !1;
        if (this.blendMode !== JN.BLENDMODE_MULTIPLYADD) {
          if (!this._getWrapper(this.blendMode).effect.isReady()) return !1
        } else {
          if (!this._getWrapper(JN.BLENDMODE_MULTIPLY).effect.isReady()) return !1;
          if (!this._getWrapper(JN.BLENDMODE_ADD).effect.isReady()) return !1
        }
        return !0
      }
      _render(NN) {
        const nN = this._getWrapper(NN),
          eN = nN.effect,
          tN = this._engine;
        tN.enableEffect(nN);
        const ON = this.defaultViewMatrix ?? this._scene.getViewMatrix();
        eN.setTexture("diffuseSampler", this.particleTexture), eN.setMatrix("view", ON);
        const uN = this.defaultProjectionMatrix ?? this._scene.getProjectionMatrix();
        if (eN.setMatrix("projection", uN), this._isAnimationSheetEnabled && this.particleTexture) {
          const NN = this.particleTexture.getBaseSize();
          eN.setFloat3("particlesInfos", this.spriteCellWidth / NN.width, this.spriteCellHeight / NN.height, this.spriteCellWidth / NN.width)
        }
        if (eN.setVector2("translationPivot", this.translationPivot), eN.setFloat4("textureMask", this.textureMask.r, this.textureMask.g, this.textureMask.b, this.textureMask.a), this._isBillboardBased && this._scene) {
          const NN = this._scene.activeCamera;
          eN.setVector3("eyePosition", NN.globalPosition)
        }
        this._rampGradientsTexture && (this._rampGradients && this._rampGradients.length || (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), eN.setTexture("rampSampler", this._rampGradientsTexture));
        const KN = eN.defines;
        this._scene && ((0, QN.d)(eN, this, this._scene), this.applyFog && (0, lN.j)(this._scene, void 0, eN)), KN.indexOf("#define BILLBOARDMODE_ALL") >= 0 && (ON.invertToRef(VN.m.Matrix[0]), eN.setMatrix("invView", VN.m.Matrix[0])), eN._multiTarget && this._bindGeometryRendering(eN), void 0 !== this._vertexArrayObject ? this._scene?.forceWireframe ? tN.bindBuffers(this._vertexBuffers, this._linesIndexBufferUseInstancing, eN) : (this._vertexArrayObject || (this._vertexArrayObject = this._engine.recordVertexArrayObject(this._vertexBuffers, this._indexBuffer, eN)), this._engine.bindVertexArrayObject(this._vertexArrayObject, this._indexBuffer)) : this._indexBuffer ? tN.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBuffer : this._indexBuffer, eN) : tN.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBufferUseInstancing : null, eN), this.useLogarithmicDepth && this._scene && (0, lN.x)(KN, eN, this._scene), this._imageProcessingConfiguration && !this._imageProcessingConfiguration.applyByPostProcess && this._imageProcessingConfiguration.bind(eN), this._setEngineBasedOnBlendMode(NN), eN._multiTarget && Cn.c._BindZeroAlphaDiscard(tN, eN);
        let HN = !1;
        try {
          Cn.c._BindAttachmentsForEffect(tN, eN) && (this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.notifyObservers(eN), this._useInstancing ? this._scene?.forceWireframe ? tN.drawElementsType(6, 0, 10, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : tN.drawArraysType(7, 0, 4, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : this._scene?.forceWireframe ? tN.drawElementsType(1, 0, 10 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)) : tN.drawElementsType(0, 0, 6 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)), HN = !0)
        } finally {
          Cn.c._RestoreAttachments(tN)
        }
        return HN ? this._particles.length : 0
      }
      render() {
        if (!this.isReady() || !this._particles.length && !this._useFixedCapacityForSnapshot) return 0;
        const NN = this._engine;
        let nN;
        return NN.setState && (NN.setState(!1), this.forceDepthWrite && NN.setDepthWrite(!0)), nN = this.blendMode === JN.BLENDMODE_MULTIPLYADD ? this._render(JN.BLENDMODE_MULTIPLY) + this._render(JN.BLENDMODE_ADD) : this._render(this.blendMode), this._engine.unbindInstanceAttributes(), this._engine.setAlphaMode(0), nN
      }
      _onDispose() {}
      dispose() {
        let NN = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this._engine._onReleaseRenderPassObservable?.remove(this._renderPassObserver), this._renderPassObserver = null, this.resetDrawCache(), this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._indexBuffer && (this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null), this._linesIndexBuffer && (this._engine._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null), this._linesIndexBufferUseInstancing && (this._engine._releaseBuffer(this._linesIndexBufferUseInstancing), this._linesIndexBufferUseInstancing = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayObject = null), NN && this.particleTexture && (this.particleTexture.dispose(), this.particleTexture = null), NN && this.noiseTexture && (this.noiseTexture.dispose(), this.noiseTexture = null), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._onDispose(nN, eN), this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.clear(), this._scene) {
          const NN = this._scene.Sy.indexOf(this);
          NN > -1 && this._scene.Sy.splice(NN, 1), this._scene._activeParticleSystems.dispose()
        }
        this.xW.notifyObservers(this), this.xW.clear(), this.onStoppedObservable.clear(), this.onStartedObservable.clear(), this.reset(), this._isDisposed = !0
      }
    }
    Mn.ForceGLSL = !1;
    var Dn, pn = eN(41304);
    ! function(NN) {
      NN[NN.ATTACHED = 0] = "ATTACHED", NN[NN.END = 1] = "END"
    }(Dn || (Dn = {}));
    class vn {
      constructor(NN) {
        if (this.particleSystem = NN, this.type = 1, this.inheritDirection = !1, this.inheritedVelocityAmount = 0, !NN.emitter || !NN.emitter.dispose) {
          const nN = (0, pn.c)("BABYLON.AbstractMesh");
          NN.emitter = new nN("SubemitterSystemEmitter", NN.UW()), NN._disposeEmitterOnDispose = !0
        }
      }
      clone() {
        let NN = this.particleSystem.emitter;
        if (NN) {
          if (NN instanceof VN.q) NN = NN.clone();
          else if (-1 !== NN.getClassName().indexOf("Mesh")) {
            NN = new((0, pn.c)("BABYLON.Mesh"))("", NN.UW()), NN.isVisible = !1
          }
        } else NN = new VN.q;
        const nN = new vn(this.particleSystem.clone(this.particleSystem.name, NN));
        return nN.particleSystem.name += "Clone", nN.type = this.type, nN.inheritDirection = this.inheritDirection, nN.inheritedVelocityAmount = this.inheritedVelocityAmount, nN.particleSystem._disposeEmitterOnDispose = !0, nN.particleSystem.disposeOnStop = !0, nN
      }
      serialize() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const nN = {};
        return nN.type = this.type, nN.inheritDirection = this.inheritDirection, nN.inheritedVelocityAmount = this.inheritedVelocityAmount, nN.particleSystem = this.particleSystem.serialize(NN), nN
      }
      static _ParseParticleSystem(NN, nN, eN) {
        throw (0, pN.k)("ParseParticle")
      }
      static Parse(NN, nN, eN) {
        const tN = NN.particleSystem,
          ON = new vn(vn._ParseParticleSystem(tN, nN, eN, !0));
        return ON.type = NN.type, ON.inheritDirection = NN.inheritDirection, ON.inheritedVelocityAmount = NN.inheritedVelocityAmount, ON.particleSystem._isSubEmitter = !0, ON
      }
      dispose() {
        this.particleSystem.dispose()
      }
    }
    var In = eN(44672),
      Sn = eN(44795);
    const kn = () => {};
    class Un {
      constructor() {
        this.particlePositionGenerator = kn, this.particleDestinationGenerator = kn, this.particleDirectionGenerator = kn
      }
      startDirectionFunction(NN, nN, eN, tN) {
        const ON = VN.m.AB[0];
        if (this.particleDirectionGenerator && this.particleDirectionGenerator !== kn) this.particleDirectionGenerator(-1, eN, ON);
        else if (this.particleDestinationGenerator && this.particleDestinationGenerator !== kn) {
          this.particleDestinationGenerator(-1, eN, ON);
          const NN = VN.m.AB[1];
          ON.subtractToRef(eN.position, NN), NN.scaleToRef(1 / eN.lifeTime, ON)
        } else ON.set(0, 0, 0);
        tN ? nN.bS(ON) : VN.q.TransformNormalToRef(ON, NN, nN)
      }
      startPositionFunction(NN, nN, eN, tN) {
        const ON = VN.m.AB[0];
        this.particlePositionGenerator && this.particlePositionGenerator !== kn ? this.particlePositionGenerator(-1, eN, ON) : ON.set(0, 0, 0), tN ? nN.bS(ON) : VN.q.TransformCoordinatesToRef(ON, NN, nN)
      }
      clone() {
        const NN = new Un;
        return dN.d.DeepCopy(this, NN), NN
      }
      applyToShader(NN) {}
      buildUniformLayout(NN) {}
      getEffectDefines() {
        return "#define CUSTOMEMITTER"
      }
      getClassName() {
        return "CustomParticleEmitter"
      }
      serialize() {
        const NN = {};
        return NN.type = this.getClassName(), NN.particlePositionGenerator = this.particlePositionGenerator, NN.particleDestinationGenerator = this.particleDestinationGenerator, NN
      }
      parse(NN) {
        NN.particlePositionGenerator && (this.particlePositionGenerator = NN.particlePositionGenerator), NN.particleDestinationGenerator && (this.particleDestinationGenerator = NN.particleDestinationGenerator)
      }
    }
    const Qn = VN.q.Zero(),
      xn = VN.q.Zero(),
      an = VN.q.Zero();
    class Pn {
      constructor() {
        this.strength = 0, this.position = VN.q.Zero()
      }
      _processParticle(NN, nN) {
        this.position.subtractToRef(NN.position, Qn);
        const eN = Qn.lengthSquared() + 1;
        Qn.normalize().scaleToRef(this.strength / eN, xn), xn.scaleToRef(nN._tempScaledUpdateSpeed, an), NN.direction.addInPlace(an)
      }
      serialize() {
        return {
          position: this.position.muN(),
          strength: this.strength
        }
      }
    }
    const En = ["level", "hasAlpha", "getAlphaFromRGB", "gammaSpace", "coordinatesIndex", "coordinatesMode", "wrapU", "wrapV", "wrapR", "anisotropicFilteringLevel", "uOffset", "vOffset", "uScale", "vScale", "uAng", "vAng", "wAng", "uRotationCenter", "vRotationCenter", "wRotationCenter"];
    class mn extends Mn {
      constructor() {
        super(...arguments), this._disposeEmitterOnDispose = !1, this.doNotSerialize = !1, this.canStart = () => !0, this._flowMap = null, this._flowMapUpdate = null, this._source = null, this._blockReference = 0, this.flowMapStrength = 1, this._attractorUpdate = null, this.metadata = null, this._emitFromParticle = NN => {
          if (!this._subEmitters || 0 === this._subEmitters.length) return;
          const nN = Math.floor(Math.random() * this._subEmitters.length);
          for (const eN of this._subEmitters[nN])
            if (1 === eN.type) {
              const nN = eN.clone();
              NN._inheritParticleInfoToSubEmitter(nN), nN.particleSystem._rootParticleSystem = this, this.activeSubSystems.push(nN.particleSystem), nN.particleSystem.start()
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
      set flowMap(NN) {
        this._flowMap !== NN && (this._flowMap = NN, this._flowMapUpdate && (yn(this._flowMapUpdate), this._flowMapUpdate = null), NN && (this._flowMapUpdate = {
          process: NN => {
            const nN = this.UW()?.getTransformMatrix();
            this._flowMap._processParticle(NN, this.flowMapStrength * this._tempScaledUpdateSpeed, nN)
          },
          previousItem: null,
          nextItem: null
        }, cn(this._flowMapUpdate, this._directionProcessing)))
      }
      addAttractor(NN) {
        super.addAttractor(NN), 1 === this._attractors.length && (this._attractorUpdate = {
          process: NN => {
            for (const nN of this._attractors) nN._processParticle(NN, this)
          },
          previousItem: null,
          nextItem: null
        }, cn(this._attractorUpdate, this._directionProcessing))
      }
      removeAttractor(NN) {
        super.removeAttractor(NN), 0 === this._attractors.length && this._attractorUpdate && yn(this._attractorUpdate)
      }
      start() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
        this.canStart() && super.start(NN)
      }
      _prepareSubEmitterInternalArray() {
        if (this._subEmitters = new Array, this.subEmitters)
          for (const NN of this.subEmitters) NN instanceof mn ? this._subEmitters.push([new vn(NN)]) : NN instanceof vn ? this._subEmitters.push([NN]) : NN instanceof Array && this._subEmitters.push(NN)
      }
      _stopSubEmitters() {
        if (this.activeSubSystems) {
          for (const NN of this.activeSubSystems) NN.stop(!0);
          this.activeSubSystems = []
        }
      }
      _removeFromRoot() {
        if (!this._rootParticleSystem) return;
        const NN = this._rootParticleSystem.activeSubSystems.indexOf(this); - 1 !== NN && this._rootParticleSystem.activeSubSystems.splice(NN, 1), this._rootParticleSystem = null
      }
      _preStart() {
        this._prepareSubEmitterInternalArray(), this._subEmitters && 0 != this._subEmitters.length && (this.activeSubSystems = [])
      }
      _postStop(NN) {
        NN && this._stopSubEmitters()
      }
      _prepareParticle(NN) {
        if (this._subEmitters && this._subEmitters.length > 0) {
          const nN = this._subEmitters[Math.floor(Math.random() * this._subEmitters.length)];
          NN._properties.attachedSubEmitters = [];
          for (const eN of nN)
            if (0 === eN.type) {
              const nN = eN.clone();
              NN._properties.attachedSubEmitters.push(nN), nN.particleSystem.start()
            }
        }
      }
      _onDispose() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._removeFromRoot(), this.subEmitters && !this._subEmitters && this._prepareSubEmitterInternalArray(), NN && this.particles)
          for (const eN of this.particles)
            if (eN._properties.attachedSubEmitters)
              for (let NN = eN._properties.attachedSubEmitters.length - 1; NN >= 0; NN -= 1) eN._properties.attachedSubEmitters[NN].dispose();
        if (nN && this.activeSubSystems)
          for (let eN = this.activeSubSystems.length - 1; eN >= 0; eN -= 1) this.activeSubSystems[eN].dispose();
        if (this._subEmitters && this._subEmitters.length) {
          for (let NN = 0; NN < this._subEmitters.length; NN++)
            for (const nN of this._subEmitters[NN]) nN.dispose();
          this._subEmitters = [], this.subEmitters = []
        }
        this._disposeEmitterOnDispose && this.emitter && this.emitter.dispose && this.emitter.dispose(!0)
      }
      static _Parse(NN, nN, eN, tN) {
        let ON;
        ON = eN instanceof In.d ? null : eN;
        const uN = (0, pn.c)("BABYLON.Texture");
        if (uN && ON)
          if (NN.texture) nN.particleTexture = uN.Parse(NN.texture, ON, tN);
          else if (NN.textureName) {
          const eN = NN.textureSettings;
          if (nN.particleTexture = new uN(tN + NN.textureName, ON, !1, void 0 === NN.invertY || NN.invertY, eN ? eN.samplingMode : void 0), nN.particleTexture.name = NN.textureName, eN) {
            const NN = nN.particleTexture;
            for (const nN of En) void 0 !== eN[nN] && (NN[nN] = eN[nN])
          }
        }
        if (NN.emitterId || 0 === NN.emitterId || void 0 !== NN.emitter ? (NN.emitterId || 0 === NN.emitterId) && ON ? (nN.emitter = ON.getLastMeshById(NN.emitterId), nN.emitter || (nN.emitter = VN.q.Zero())) : nN.emitter = VN.q.FromArray(NN.emitter) : nN.emitter = VN.q.Zero(), nN.isLocal = !!NN.isLocal, void 0 !== NN.renderingGroupId && (nN.renderingGroupId = NN.renderingGroupId), void 0 !== NN.isBillboardBased && (nN.isBillboardBased = NN.isBillboardBased), void 0 !== NN.billboardMode && (nN.billboardMode = NN.billboardMode), void 0 !== NN.useLogarithmicDepth && (nN.useLogarithmicDepth = NN.useLogarithmicDepth), NN.animations) {
          for (let eN = 0; eN < NN.animations.length; eN++) {
            const tN = NN.animations[eN],
              ON = (0, pn.c)("BABYLON.Animation");
            ON && nN.animations.push(ON.Parse(tN))
          }
          nN.beginAnimationOnStart = NN.beginAnimationOnStart, nN.beginAnimationFrom = NN.beginAnimationFrom, nN.beginAnimationTo = NN.beginAnimationTo, nN.beginAnimationLoop = NN.beginAnimationLoop
        }
        if (NN.autoAnimate && ON && ON.beginAnimation(nN, NN.autoAnimateFrom, NN.autoAnimateTo, NN.autoAnimateLoop, NN.autoAnimateSpeed || 1), nN.startDelay = 0 | NN.startDelay, nN.minAngularSpeed = NN.minAngularSpeed, nN.maxAngularSpeed = NN.maxAngularSpeed, nN.minSize = NN.minSize, nN.maxSize = NN.maxSize, NN.minScaleX && (nN.minScaleX = NN.minScaleX, nN.maxScaleX = NN.maxScaleX, nN.minScaleY = NN.minScaleY, nN.maxScaleY = NN.maxScaleY), void 0 !== NN.preWarmCycles && (nN.preWarmCycles = NN.preWarmCycles, nN.preWarmStepOffset = NN.preWarmStepOffset), void 0 !== NN.minInitialRotation && (nN.minInitialRotation = NN.minInitialRotation, nN.maxInitialRotation = NN.maxInitialRotation), nN.minLifeTime = NN.minLifeTime, nN.maxLifeTime = NN.maxLifeTime, nN.minEmitPower = NN.minEmitPower, nN.maxEmitPower = NN.maxEmitPower, nN.emitRate = NN.emitRate, nN.gravity = VN.q.FromArray(NN.gravity), NN.noiseStrength && (nN.noiseStrength = VN.q.FromArray(NN.noiseStrength)), nN.color1 = fN.f.FromArray(NN.color1), nN.color2 = fN.f.FromArray(NN.color2), nN.colorDead = fN.f.FromArray(NN.colorDead), nN.updateSpeed = NN.updateSpeed, nN.targetStopDuration = NN.targetStopDuration, nN.blendMode = NN.blendMode, NN.colorGradients)
          for (const VN of NN.colorGradients) nN.addColorGradient(VN.gradient, fN.f.FromArray(VN.color1), VN.color2 ? fN.f.FromArray(VN.color2) : void 0);
        if (NN.rampGradients) {
          for (const eN of NN.rampGradients) nN.addRampGradient(eN.gradient, fN.d.FromArray(eN.color));
          nN.useRampGradients = NN.useRampGradients
        }
        if (NN.colorRemapGradients)
          for (const VN of NN.colorRemapGradients) nN.addColorRemapGradient(VN.gradient, void 0 !== VN.factor1 ? VN.factor1 : VN.factor, VN.factor2);
        if (NN.alphaRemapGradients)
          for (const VN of NN.alphaRemapGradients) nN.addAlphaRemapGradient(VN.gradient, void 0 !== VN.factor1 ? VN.factor1 : VN.factor, VN.factor2);
        if (NN.sizeGradients)
          for (const VN of NN.sizeGradients) nN.addSizeGradient(VN.gradient, void 0 !== VN.factor1 ? VN.factor1 : VN.factor, VN.factor2);
        if (NN.angularSpeedGradients)
          for (const VN of NN.angularSpeedGradients) nN.addAngularSpeedGradient(VN.gradient, void 0 !== VN.factor1 ? VN.factor1 : VN.factor, VN.factor2);
        if (NN.velocityGradients)
          for (const VN of NN.velocityGradients) nN.addVelocityGradient(VN.gradient, void 0 !== VN.factor1 ? VN.factor1 : VN.factor, VN.factor2);
        if (NN.dragGradients)
          for (const VN of NN.dragGradients) nN.addDragGradient(VN.gradient, void 0 !== VN.factor1 ? VN.factor1 : VN.factor, VN.factor2);
        if (NN.emitRateGradients)
          for (const VN of NN.emitRateGradients) nN.addEmitRateGradient(VN.gradient, void 0 !== VN.factor1 ? VN.factor1 : VN.factor, VN.factor2);
        if (NN.startSizeGradients)
          for (const VN of NN.startSizeGradients) nN.addStartSizeGradient(VN.gradient, void 0 !== VN.factor1 ? VN.factor1 : VN.factor, VN.factor2);
        if (NN.lifeTimeGradients)
          for (const VN of NN.lifeTimeGradients) nN.addLifeTimeGradient(VN.gradient, void 0 !== VN.factor1 ? VN.factor1 : VN.factor, VN.factor2);
        if (NN.limitVelocityGradients) {
          for (const eN of NN.limitVelocityGradients) nN.addLimitVelocityGradient(eN.gradient, void 0 !== eN.factor1 ? eN.factor1 : eN.factor, eN.factor2);
          nN.limitVelocityDamping = NN.limitVelocityDamping
        }
        if (NN.noiseTexture && ON) {
          const eN = (0, pn.c)("BABYLON.ProceduralTexture");
          nN.noiseTexture = eN.Parse(NN.noiseTexture, ON, tN)
        }
        let KN;
        if (NN.particleEmitterType) {
          switch (NN.particleEmitterType.type) {
            case "SphereParticleEmitter":
              KN = new TN;
              break;
            case "SphereDirectedParticleEmitter":
              KN = new hN;
              break;
            case "ConeEmitter":
            case "ConeParticleEmitter":
              KN = new XN;
              break;
            case "ConeDirectedParticleEmitter":
              KN = new YN;
              break;
            case "CylinderParticleEmitter":
              KN = new RN.e;
              break;
            case "CylinderDirectedParticleEmitter":
              KN = new RN.b;
              break;
            case "HemisphericParticleEmitter":
              KN = new jN;
              break;
            case "PointParticleEmitter":
              KN = new BN;
              break;
            case "MeshParticleEmitter":
              KN = new gN;
              break;
            case "CustomParticleEmitter":
              KN = new Un;
              break;
            default:
              KN = new rN.c
          }
          KN.parse(NN.particleEmitterType, ON)
        } else KN = new rN.c, KN.parse(NN, ON);
        nN.particleEmitterType = KN, nN.startSpriteCellID = NN.startSpriteCellID, nN.endSpriteCellID = NN.endSpriteCellID, nN.spriteCellLoop = NN.spriteCellLoop ?? !0, nN.spriteCellWidth = NN.spriteCellWidth, nN.spriteCellHeight = NN.spriteCellHeight, nN.spriteCellChangeSpeed = NN.spriteCellChangeSpeed, nN.spriteRandomStartCell = NN.spriteRandomStartCell, nN.disposeOnStop = NN.disposeOnStop ?? !1, nN.manualEmitCount = NN.manualEmitCount ?? -1
      }
      static Parse(NN, nN, eN) {
        let tN = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          ON = arguments.length > 4 ? arguments[4] : void 0;
        const uN = NN.name;
        let KN, HN, FN = null,
          rN = null;
        if (nN instanceof In.d ? KN = nN : (HN = nN, KN = HN.zB()), NN.customShader && (0, pN.e)(KN.createEffectForParticles)) {
          rN = NN.customShader;
          const nN = rN.shaderOptions.defines.length > 0 ? rN.shaderOptions.defines.join("\n") : "";
          FN = KN.createEffectForParticles(rN.shaderPath.fragmentElement, rN.shaderOptions.uniforms, rN.shaderOptions.samplers, nN)
        }
        const dN = new mn(uN, ON || NN.capacity, nN, FN, NN.isAnimationSheetEnabled);
        if (dN.customShader = rN, dN._rootUrl = eN, NN.id && (dN.id = NN.id), NN.subEmitters) {
          dN.subEmitters = [];
          for (const tN of NN.subEmitters) {
            const NN = [];
            for (const ON of tN) NN.push(vn.Parse(ON, nN, eN));
            dN.subEmitters.push(NN)
          }
        }
        if (NN.attractors)
          for (const fN of NN.attractors) {
            const NN = new Pn;
            NN.position = VN.q.FromArray(fN.position), NN.strength = fN.strength, dN.addAttractor(NN)
          }
        return mn._Parse(NN, dN, nN, eN), NN.textureMask && (dN.textureMask = fN.f.FromArray(NN.textureMask)), NN.worldOffset && (dN.worldOffset = VN.q.FromArray(NN.worldOffset)), NN.preventAutoStart && (dN.preventAutoStart = NN.preventAutoStart), NN.metadata && (dN.metadata = NN.metadata), tN || dN.preventAutoStart || dN.start(), dN
      }
      serialize() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const nN = {};
        if (mn._Serialize(nN, this, NN), nN.textureMask = this.textureMask.muN(), nN.customShader = this.customShader, nN.preventAutoStart = this.preventAutoStart, nN.worldOffset = this.worldOffset.muN(), this.metadata && (nN.metadata = this.metadata), this.subEmitters) {
          nN.subEmitters = [], this._subEmitters || this._prepareSubEmitterInternalArray();
          for (const eN of this._subEmitters) {
            const tN = [];
            for (const nN of eN) nN.particleSystem.doNotSerialize || tN.push(nN.serialize(NN));
            nN.subEmitters.push(tN)
          }
        }
        if (this._attractors && this._attractors.length) {
          nN.attractors = [];
          for (const NN of this._attractors) nN.attractors.push(NN.serialize())
        }
        return nN
      }
      static _Serialize(NN, nN, eN) {
        if (NN.name = nN.name, NN.id = nN.id, NN.capacity = nN.getCapacity(), NN.disposeOnStop = nN.disposeOnStop, NN.manualEmitCount = nN.manualEmitCount, nN.emitter.position) {
          const eN = nN.emitter;
          NN.emitterId = eN.id
        } else {
          const eN = nN.emitter;
          NN.emitter = eN.muN()
        }
        if (nN.particleEmitterType && (NN.particleEmitterType = nN.particleEmitterType.serialize()), nN.particleTexture)
          if (eN) NN.texture = nN.particleTexture.serialize();
          else {
            const eN = nN.particleTexture;
            NN.textureName = nN.particleTexture.name, NN.invertY = !!eN._invertY;
            const tN = {};
            for (const NN of En) tN[NN] = eN[NN];
            tN.samplingMode = eN.samplingMode, NN.textureSettings = tN
          } NN.isLocal = nN.isLocal, Sn.b.AppendSerializedAnimations(nN, NN), NN.beginAnimationOnStart = nN.beginAnimationOnStart, NN.beginAnimationFrom = nN.beginAnimationFrom, NN.beginAnimationTo = nN.beginAnimationTo, NN.beginAnimationLoop = nN.beginAnimationLoop, NN.startDelay = nN.startDelay, NN.renderingGroupId = nN.renderingGroupId, NN.isBillboardBased = nN.isBillboardBased, NN.billboardMode = nN.billboardMode, NN.minAngularSpeed = nN.minAngularSpeed, NN.maxAngularSpeed = nN.maxAngularSpeed, NN.minSize = nN.minSize, NN.maxSize = nN.maxSize, NN.minScaleX = nN.minScaleX, NN.maxScaleX = nN.maxScaleX, NN.minScaleY = nN.minScaleY, NN.maxScaleY = nN.maxScaleY, NN.minEmitPower = nN.minEmitPower, NN.maxEmitPower = nN.maxEmitPower, NN.minLifeTime = nN.minLifeTime, NN.maxLifeTime = nN.maxLifeTime, NN.emitRate = nN.emitRate, NN.gravity = nN.gravity.muN(), NN.noiseStrength = nN.noiseStrength.muN(), NN.color1 = nN.color1.muN(), NN.color2 = nN.color2.muN(), NN.colorDead = nN.colorDead.muN(), NN.updateSpeed = nN.updateSpeed, NN.targetStopDuration = nN.targetStopDuration, NN.blendMode = nN.blendMode, NN.preWarmCycles = nN.preWarmCycles, NN.preWarmStepOffset = nN.preWarmStepOffset, NN.minInitialRotation = nN.minInitialRotation, NN.maxInitialRotation = nN.maxInitialRotation, NN.startSpriteCellID = nN.startSpriteCellID, NN.spriteCellLoop = nN.spriteCellLoop, NN.endSpriteCellID = nN.endSpriteCellID, NN.spriteCellChangeSpeed = nN.spriteCellChangeSpeed, NN.spriteCellWidth = nN.spriteCellWidth, NN.spriteCellHeight = nN.spriteCellHeight, NN.spriteRandomStartCell = nN.spriteRandomStartCell, NN.isAnimationSheetEnabled = nN.isAnimationSheetEnabled, NN.useLogarithmicDepth = nN.useLogarithmicDepth;
        const tN = nN.getColorGradients();
        if (tN) {
          NN.colorGradients = [];
          for (const nN of tN) {
            const eN = {
              gradient: nN.gradient,
              color1: nN.color1.muN()
            };
            nN.color2 ? eN.color2 = nN.color2.muN() : eN.color2 = nN.color1.muN(), NN.colorGradients.push(eN)
          }
        }
        const ON = nN.getRampGradients();
        if (ON) {
          NN.rampGradients = [];
          for (const nN of ON) {
            const eN = {
              gradient: nN.gradient,
              color: nN.color.muN()
            };
            NN.rampGradients.push(eN)
          }
          NN.useRampGradients = nN.useRampGradients
        }
        const VN = nN.getColorRemapGradients();
        if (VN) {
          NN.colorRemapGradients = [];
          for (const nN of VN) {
            const eN = {
              gradient: nN.gradient,
              factor1: nN.factor1
            };
            void 0 !== nN.factor2 ? eN.factor2 = nN.factor2 : eN.factor2 = nN.factor1, NN.colorRemapGradients.push(eN)
          }
        }
        const uN = nN.getAlphaRemapGradients();
        if (uN) {
          NN.alphaRemapGradients = [];
          for (const nN of uN) {
            const eN = {
              gradient: nN.gradient,
              factor1: nN.factor1
            };
            void 0 !== nN.factor2 ? eN.factor2 = nN.factor2 : eN.factor2 = nN.factor1, NN.alphaRemapGradients.push(eN)
          }
        }
        const KN = nN.getSizeGradients();
        if (KN) {
          NN.sizeGradients = [];
          for (const nN of KN) {
            const eN = {
              gradient: nN.gradient,
              factor1: nN.factor1
            };
            void 0 !== nN.factor2 ? eN.factor2 = nN.factor2 : eN.factor2 = nN.factor1, NN.sizeGradients.push(eN)
          }
        }
        const HN = nN.getAngularSpeedGradients();
        if (HN) {
          NN.angularSpeedGradients = [];
          for (const nN of HN) {
            const eN = {
              gradient: nN.gradient,
              factor1: nN.factor1
            };
            void 0 !== nN.factor2 ? eN.factor2 = nN.factor2 : eN.factor2 = nN.factor1, NN.angularSpeedGradients.push(eN)
          }
        }
        const FN = nN.getVelocityGradients();
        if (FN) {
          NN.velocityGradients = [];
          for (const nN of FN) {
            const eN = {
              gradient: nN.gradient,
              factor1: nN.factor1
            };
            void 0 !== nN.factor2 ? eN.factor2 = nN.factor2 : eN.factor2 = nN.factor1, NN.velocityGradients.push(eN)
          }
        }
        const fN = nN.getDragGradients();
        if (fN) {
          NN.dragGradients = [];
          for (const nN of fN) {
            const eN = {
              gradient: nN.gradient,
              factor1: nN.factor1
            };
            void 0 !== nN.factor2 ? eN.factor2 = nN.factor2 : eN.factor2 = nN.factor1, NN.dragGradients.push(eN)
          }
        }
        const rN = nN.getEmitRateGradients();
        if (rN) {
          NN.emitRateGradients = [];
          for (const nN of rN) {
            const eN = {
              gradient: nN.gradient,
              factor1: nN.factor1
            };
            void 0 !== nN.factor2 ? eN.factor2 = nN.factor2 : eN.factor2 = nN.factor1, NN.emitRateGradients.push(eN)
          }
        }
        const dN = nN.getStartSizeGradients();
        if (dN) {
          NN.startSizeGradients = [];
          for (const nN of dN) {
            const eN = {
              gradient: nN.gradient,
              factor1: nN.factor1
            };
            void 0 !== nN.factor2 ? eN.factor2 = nN.factor2 : eN.factor2 = nN.factor1, NN.startSizeGradients.push(eN)
          }
        }
        const LN = nN.getLifeTimeGradients();
        if (LN) {
          NN.lifeTimeGradients = [];
          for (const nN of LN) {
            const eN = {
              gradient: nN.gradient,
              factor1: nN.factor1
            };
            void 0 !== nN.factor2 ? eN.factor2 = nN.factor2 : eN.factor2 = nN.factor1, NN.lifeTimeGradients.push(eN)
          }
        }
        const BN = nN.getLimitVelocityGradients();
        if (BN) {
          NN.limitVelocityGradients = [];
          for (const nN of BN) {
            const eN = {
              gradient: nN.gradient,
              factor1: nN.factor1
            };
            void 0 !== nN.factor2 ? eN.factor2 = nN.factor2 : eN.factor2 = nN.factor1, NN.limitVelocityGradients.push(eN)
          }
          NN.limitVelocityDamping = nN.limitVelocityDamping
        }
        nN.noiseTexture && (NN.noiseTexture = nN.noiseTexture.serialize())
      }
      clone(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const tN = {
          ...this._customWrappers
        };
        let ON = null;
        const VN = this._engine;
        if ((0, pN.e)(VN.createEffectForParticles) && null != this.customShader) {
          ON = this.customShader;
          const NN = ON.shaderOptions.defines.length > 0 ? ON.shaderOptions.defines.join("\n") : "",
            nN = VN.createEffectForParticles(ON.shaderPath.fragmentElement, ON.shaderOptions.uniforms, ON.shaderOptions.samplers, NN);
          tN[0] ? tN[0].effect = nN : this.setCustomEffect(nN, 0)
        }
        const uN = this.serialize(eN),
          KN = !1 === eN && this.particleTexture ? this.particleTexture.clone() : null;
        KN && (uN.textureName = void 0);
        const HN = mn.Parse(uN, this._scene || this._engine, this._rootUrl);
        return HN.name = NN, HN.customShader = ON, HN._customWrappers = tN, KN && (HN.particleTexture = KN), void 0 === nN && (nN = this.emitter), this.noiseTexture && (HN.noiseTexture = this.noiseTexture.clone()), HN.emitter = nN, this.preventAutoStart || HN.start(), HN
      }
    }
    mn.BILLBOARDMODE_Y = 2, mn.BILLBOARDMODE_ALL = 7, mn.BILLBOARDMODE_STRETCHED = 8, mn.BILLBOARDMODE_STRETCHED_LOCAL = 9;
    let Wn = !1;
    Wn || (Wn = !0, vn._ParseParticleSystem = mn.Parse)
  },
  57884: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      SkyMaterial: () => XN,
      _MaxColorValueForRenderTarget: () => RN
    });
    var tN = eN(44781),
      ON = eN(44785),
      VN = eN(44795),
      uN = eN(41252),
      KN = eN(45061),
      HN = eN(45120),
      FN = eN(57827),
      fN = eN(45878),
      rN = eN(44862),
      dN = eN(41304),
      LN = eN(45140),
      BN = eN(45126),
      jN = eN(45110),
      TN = eN(45104);
    class hN extends KN.d {
      constructor() {
        super(), this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.VERTEXCOLOR = !1, this.VERTEXALPHA = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.SKIPFINALCOLORCLAMP = !1, this.DITHER = !1, this.LOGARITHMICDEPTH = !1, this.SKY_RAW_HDR_OUTPUT = !1, this.rebuild()
      }
    }

    function RN(NN) {
      switch (NN) {
        case FN.b.TEXTURETYPE_HALF_FLOAT:
          return 65504;
        case FN.b.TEXTURETYPE_FLOAT:
          return 3e38;
        default:
          return 1
      }
    }
    let XN = (() => {
      var NN;
      let nN, KN, FN, dN, XN, YN, gN, JN, iN, wN, ZN, bN, GN, sN, cN, oN = HN.d,
        yN = [],
        CN = [],
        MN = [],
        DN = [],
        pN = [],
        vN = [],
        IN = [],
        SN = [],
        kN = [],
        UN = [],
        QN = [],
        lN = [],
        xN = [],
        aN = [],
        PN = [],
        EN = [],
        mN = [],
        WN = [],
        zN = [],
        qN = [],
        AN = [],
        Nn = [],
        nn = [],
        en = [],
        tn = [],
        On = [],
        Vn = [],
        un = [],
        Kn = [],
        Hn = [];
      return NN = class extends oN {
        constructor(NN, nN) {
          super(NN, nN, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.luminance = (0, tN.m)(this, yN, 1), this.turbidity = ((0, tN.m)(this, CN), (0, tN.m)(this, MN, 10)), this.rayleigh = ((0, tN.m)(this, DN), (0, tN.m)(this, pN, 2)), this.mieCoefficient = ((0, tN.m)(this, vN), (0, tN.m)(this, IN, .005)), this.mieDirectionalG = ((0, tN.m)(this, SN), (0, tN.m)(this, kN, .8)), this.fL = ((0, tN.m)(this, UN), (0, tN.m)(this, QN, 500)), this.inclination = ((0, tN.m)(this, lN), (0, tN.m)(this, xN, .49)), this.azimuth = ((0, tN.m)(this, aN), (0, tN.m)(this, PN, .25)), this.sunPosition = ((0, tN.m)(this, EN), (0, tN.m)(this, mN, new uN.AB(0, 100, 0))), this.useSunPosition = ((0, tN.m)(this, WN), (0, tN.m)(this, zN, !1)), this.cameraOffset = ((0, tN.m)(this, qN), (0, tN.m)(this, AN, uN.AB.Zero())), this.up = ((0, tN.m)(this, Nn), (0, tN.m)(this, nn, uN.AB.Up())), this.dithering = ((0, tN.m)(this, en), (0, tN.m)(this, tn, !1)), this.rawHdrOutput = ((0, tN.m)(this, On), (0, tN.m)(this, Vn, !1)), this.cloudiness = ((0, tN.m)(this, un), (0, tN.m)(this, Kn, 0)), this._cameraPosition = ((0, tN.m)(this, Hn), uN.AB.Zero()), this._skyOrientation = new uN.Quaternion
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
        isReadyForSubMesh(nN, eN) {
          const tN = eN._drawWrapper;
          if (this.isFrozen && tN.effect && tN._wasPreviouslyReady) return !0;
          eN.materialDefines || (eN.materialDefines = new hN);
          const ON = eN.materialDefines,
            VN = this.UW();
          if (this._isReadyForSubMesh(eN)) return !0;
          if ((0, TN.ib)(nN, VN, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, !1, ON, void 0, void 0, void 0, this._isVertexOutputInvariant), (0, TN.T)(nN, ON, !0, !1), ON.IMAGEPROCESSINGPOSTPROCESS !== VN.imageProcessingConfiguration.applyByPostProcess && ON.markAsMiscDirty(), ON.DITHER !== this.dithering && ON.markAsMiscDirty(), ON.SKY_RAW_HDR_OUTPUT !== this.rawHdrOutput && ON.markAsMiscDirty(), ON.isDirty) {
            ON.markAsProcessed(), VN.resetCachedMaterial();
            const nN = new BN.b;
            ON.FOG && nN.addFallback(1, "FOG"), ON.IMAGEPROCESSINGPOSTPROCESS = VN.imageProcessingConfiguration.applyByPostProcess, ON.DITHER = this.dithering, ON.SKY_RAW_HDR_OUTPUT = this.rawHdrOutput;
            const tN = [fN.d.PositionKind];
            ON.VERTEXCOLOR && tN.push(fN.d.ColorKind);
            const uN = "sky",
              KN = ["world", "viewProjection", "view", "vFogInfos", "vFogColor", "logarithmicDepthConstant", "pointSize", "luminance", "turbidity", "rayleigh", "mieCoefficient", "mieDirectionalG", "sunPosition", "cameraPosition", "cameraOffset", "up", "cloudiness", "maxColorValue"];
            (0, jN.b)(KN);
            const HN = ON.toString();
            eN.setEffect(VN.zB().createEffect(uN, {
              attributes: tN,
              uniformsNames: KN,
              uniformBuffersNames: [],
              samplers: [],
              defines: HN,
              fallbacks: nN,
              onCompiled: this.onCompiled,
              onError: this.onError,
              shaderLanguage: this._shaderLanguage,
              extraInitializationsAsync: NN._ShaderLoader.getLoadCallback(this._shaderLanguage)
            }, VN.zB()), ON, this._materialContext)
          }
          return !(!eN.effect || !eN.effect.isReady()) && (ON._renderId = VN.getRenderId(), tN._wasPreviouslyReady = !0, !0)
        }
        bindForSubMesh(NN, nN, eN) {
          const tN = this.UW(),
            ON = eN.materialDefines;
          if (!ON) return;
          const VN = eN.effect;
          if (!VN) return;
          this._activeEffect = VN, this.bindOnlyWorldMatrix(NN), this._activeEffect.setMatrix("viewProjection", tN.getTransformMatrix()), this._mustRebind(tN, VN, eN) && ((0, jN.d)(VN, this, tN), this.pointsCloud && this._activeEffect.setFloat("pointSize", this.pointSize), this._useLogarithmicDepth && (0, TN.x)(ON, VN, tN)), tN.fogEnabled && nN.applyFog && tN.fogMode !== rN.e.FOGMODE_NONE && this._activeEffect.setMatrix("view", tN.getViewMatrix()), (0, TN.j)(tN, nN, this._activeEffect, this.rawHdrOutput);
          const KN = tN.activeCamera;
          if (KN) {
            const NN = KN.getWorldMatrix();
            this._cameraPosition.x = NN.m[12], this._cameraPosition.y = NN.m[13], this._cameraPosition.z = NN.m[14], this._activeEffect.setVector3("cameraPosition", uN.TmpVectors.AB[0].bS(this._cameraPosition).IFN(tN.floatingOriginOffset))
          }
          if (this._activeEffect.setVector3("cameraOffset", this.cameraOffset), this._activeEffect.setVector3("up", this.up), (this.rawHdrOutput || this.luminance > 0) && this._activeEffect.setFloat("luminance", this.luminance), this._activeEffect.setFloat("turbidity", this.turbidity), this._activeEffect.setFloat("rayleigh", this.rayleigh), this._activeEffect.setFloat("mieCoefficient", this.mieCoefficient), this._activeEffect.setFloat("mieDirectionalG", this.mieDirectionalG), this._activeEffect.setFloat("cloudiness", this.cloudiness), this.rawHdrOutput) {
            const NN = tN.zB()._currentRenderTarget;
            this._activeEffect.setFloat("maxColorValue", RN(NN?.texture?.type))
          }
          if (!this.useSunPosition) {
            const NN = Math.PI * (this.inclination - .5),
              nN = 2 * Math.PI * (this.azimuth - .5);
            this.sunPosition.x = this.fL * Math.cos(nN) * Math.cos(NN), this.sunPosition.y = this.fL * Math.sin(-NN), this.sunPosition.z = this.fL * Math.sin(nN) * Math.cos(NN), uN.Quaternion.FromUnitVectorsToRef(uN.AB.UpReadOnly, this.up, this._skyOrientation), this.sunPosition.rotateByQuaternionToRef(this._skyOrientation, this.sunPosition)
          }
          this._activeEffect.setVector3("sunPosition", this.sunPosition), this._afterBind(nN, this._activeEffect, eN)
        }
        getAnimatables() {
          return []
        }
        dispose(NN) {
          super.dispose(NN)
        }
        clone(nN) {
          return VN.b.Clone((() => new NN(nN, this.UW())), this)
        }
        serialize() {
          const NN = super.serialize();
          return NN.customType = "BABYLON.SkyMaterial", NN
        }
        getClassName() {
          return "SkyMaterial"
        }
        static Parse(nN, eN, tN) {
          return VN.b.Parse((() => new NN(nN.name, eN)), nN, eN, tN)
        }
      }, (() => {
        const eN = "function" === typeof Symbol && Symbol.metadata ? Object.create(oN[Symbol.metadata] ?? null) : void 0;
        nN = [(0, ON.A)()], KN = [(0, ON.A)()], FN = [(0, ON.A)()], dN = [(0, ON.A)()], XN = [(0, ON.A)()], YN = [(0, ON.A)()], gN = [(0, ON.A)()], JN = [(0, ON.A)()], iN = [(0, ON.w)()], wN = [(0, ON.A)()], ZN = [(0, ON.w)()], bN = [(0, ON.w)()], GN = [(0, ON.A)()], sN = [(0, ON.A)()], cN = [(0, ON.A)()], (0, tN.i)(null, null, nN, {
          kind: "field",
          name: "luminance",
          static: !1,
          private: !1,
          access: {
            has: NN => "luminance" in NN,
            get: NN => NN.luminance,
            set: (NN, nN) => {
              NN.luminance = nN
            }
          },
          metadata: eN
        }, yN, CN), (0, tN.i)(null, null, KN, {
          kind: "field",
          name: "turbidity",
          static: !1,
          private: !1,
          access: {
            has: NN => "turbidity" in NN,
            get: NN => NN.turbidity,
            set: (NN, nN) => {
              NN.turbidity = nN
            }
          },
          metadata: eN
        }, MN, DN), (0, tN.i)(null, null, FN, {
          kind: "field",
          name: "rayleigh",
          static: !1,
          private: !1,
          access: {
            has: NN => "rayleigh" in NN,
            get: NN => NN.rayleigh,
            set: (NN, nN) => {
              NN.rayleigh = nN
            }
          },
          metadata: eN
        }, pN, vN), (0, tN.i)(null, null, dN, {
          kind: "field",
          name: "mieCoefficient",
          static: !1,
          private: !1,
          access: {
            has: NN => "mieCoefficient" in NN,
            get: NN => NN.mieCoefficient,
            set: (NN, nN) => {
              NN.mieCoefficient = nN
            }
          },
          metadata: eN
        }, IN, SN), (0, tN.i)(null, null, XN, {
          kind: "field",
          name: "mieDirectionalG",
          static: !1,
          private: !1,
          access: {
            has: NN => "mieDirectionalG" in NN,
            get: NN => NN.mieDirectionalG,
            set: (NN, nN) => {
              NN.mieDirectionalG = nN
            }
          },
          metadata: eN
        }, kN, UN), (0, tN.i)(null, null, YN, {
          kind: "field",
          name: "fL",
          static: !1,
          private: !1,
          access: {
            has: NN => "fL" in NN,
            get: NN => NN.fL,
            set: (NN, nN) => {
              NN.fL = nN
            }
          },
          metadata: eN
        }, QN, lN), (0, tN.i)(null, null, gN, {
          kind: "field",
          name: "inclination",
          static: !1,
          private: !1,
          access: {
            has: NN => "inclination" in NN,
            get: NN => NN.inclination,
            set: (NN, nN) => {
              NN.inclination = nN
            }
          },
          metadata: eN
        }, xN, aN), (0, tN.i)(null, null, JN, {
          kind: "field",
          name: "azimuth",
          static: !1,
          private: !1,
          access: {
            has: NN => "azimuth" in NN,
            get: NN => NN.azimuth,
            set: (NN, nN) => {
              NN.azimuth = nN
            }
          },
          metadata: eN
        }, PN, EN), (0, tN.i)(null, null, iN, {
          kind: "field",
          name: "sunPosition",
          static: !1,
          private: !1,
          access: {
            has: NN => "sunPosition" in NN,
            get: NN => NN.sunPosition,
            set: (NN, nN) => {
              NN.sunPosition = nN
            }
          },
          metadata: eN
        }, mN, WN), (0, tN.i)(null, null, wN, {
          kind: "field",
          name: "useSunPosition",
          static: !1,
          private: !1,
          access: {
            has: NN => "useSunPosition" in NN,
            get: NN => NN.useSunPosition,
            set: (NN, nN) => {
              NN.useSunPosition = nN
            }
          },
          metadata: eN
        }, zN, qN), (0, tN.i)(null, null, ZN, {
          kind: "field",
          name: "cameraOffset",
          static: !1,
          private: !1,
          access: {
            has: NN => "cameraOffset" in NN,
            get: NN => NN.cameraOffset,
            set: (NN, nN) => {
              NN.cameraOffset = nN
            }
          },
          metadata: eN
        }, AN, Nn), (0, tN.i)(null, null, bN, {
          kind: "field",
          name: "up",
          static: !1,
          private: !1,
          access: {
            has: NN => "up" in NN,
            get: NN => NN.up,
            set: (NN, nN) => {
              NN.up = nN
            }
          },
          metadata: eN
        }, nn, en), (0, tN.i)(null, null, GN, {
          kind: "field",
          name: "dithering",
          static: !1,
          private: !1,
          access: {
            has: NN => "dithering" in NN,
            get: NN => NN.dithering,
            set: (NN, nN) => {
              NN.dithering = nN
            }
          },
          metadata: eN
        }, tn, On), (0, tN.i)(null, null, sN, {
          kind: "field",
          name: "rawHdrOutput",
          static: !1,
          private: !1,
          access: {
            has: NN => "rawHdrOutput" in NN,
            get: NN => NN.rawHdrOutput,
            set: (NN, nN) => {
              NN.rawHdrOutput = nN
            }
          },
          metadata: eN
        }, Vn, un), (0, tN.i)(null, null, cN, {
          kind: "field",
          name: "cloudiness",
          static: !1,
          private: !1,
          access: {
            has: NN => "cloudiness" in NN,
            get: NN => NN.cloudiness,
            set: (NN, nN) => {
              NN.cloudiness = nN
            }
          },
          metadata: eN
        }, Kn, Hn), eN && Object.defineProperty(NN, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: eN
        })
      })(), NN._ShaderLoader = new LN.c((() => [eN.e(696).then((() => eN(68612))), eN.e(689).then((() => eN(68619)))]), (() => [eN.e(713).then((() => eN(68624))), eN.e(707).then((() => eN(68633)))])), NN
    })();
    (0, dN.e)("BABYLON.SkyMaterial", XN)
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);