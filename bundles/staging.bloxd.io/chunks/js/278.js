export const id = 278;
export const ids = [278];
export const modules = {
  54194: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => nJ
    });
    var eJ = cJ(42058),
      sJ = cJ(54198);
    class nJ {
      constructor(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.maxDepth = cJ, this.HsJ = [], this._maxBlockCapacity = ZJ || 64, this._selectionContent = new eJ.d(1024), this._creationFunc = JJ
      }
      update(JJ, ZJ, cJ) {
        sJ.d._CreateBlocks(JJ, ZJ, cJ, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
      }
      jsJ(JJ) {
        for (let ZJ = 0; ZJ < this.blocks.length; ZJ++) {
          this.blocks[ZJ].addEntry(JJ)
        }
      }
      pY(JJ) {
        for (let ZJ = 0; ZJ < this.blocks.length; ZJ++) {
          this.blocks[ZJ].removeEntry(JJ)
        }
      }
      select(JJ, ZJ) {
        this._selectionContent.reset();
        for (let cJ = 0; cJ < this.blocks.length; cJ++) {
          this.blocks[cJ].select(JJ, this._selectionContent, ZJ)
        }
        return ZJ ? this._selectionContent.concat(this.HsJ) : this._selectionContent.concatWithNoDuplicate(this.HsJ), this._selectionContent
      }
      intersects(JJ, ZJ, cJ) {
        this._selectionContent.reset();
        for (let eJ = 0; eJ < this.blocks.length; eJ++) {
          this.blocks[eJ].intersects(JJ, ZJ, this._selectionContent, cJ)
        }
        return cJ ? this._selectionContent.concat(this.HsJ) : this._selectionContent.concatWithNoDuplicate(this.HsJ), this._selectionContent
      }
      intersectsRay(JJ) {
        this._selectionContent.reset();
        for (let ZJ = 0; ZJ < this.blocks.length; ZJ++) {
          this.blocks[ZJ].intersectsRay(JJ, this._selectionContent)
        }
        return this._selectionContent.concatWithNoDuplicate(this.HsJ), this._selectionContent
      }
    }
    nJ.CreationFuncForMeshes = (JJ, ZJ) => {
      const cJ = JJ.TY();
      !JJ.isBlocked && cJ.boundingBox.intersectsMinMax(ZJ.qsJ, ZJ.psJ) && ZJ.entries.push(JJ)
    }, nJ.CreationFuncForSubMeshes = (JJ, ZJ) => {
      JJ.TY().boundingBox.intersectsMinMax(ZJ.qsJ, ZJ.psJ) && ZJ.entries.push(JJ)
    }
  },
  54198: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => nJ
    });
    var eJ = cJ(38579),
      sJ = cJ(42270);
    class nJ {
      constructor(JJ, ZJ, cJ, eJ, sJ, nJ) {
        this.entries = [], this.asJ = new Array, this._capacity = cJ, this._depth = eJ, this._maxDepth = sJ, this._creationFunc = nJ, this._minPoint = JJ, this._maxPoint = ZJ, this.asJ.push(JJ.clone()), this.asJ.push(ZJ.clone()), this.asJ.push(JJ.clone()), this.asJ[2].x = ZJ.x, this.asJ.push(JJ.clone()), this.asJ[3].y = ZJ.y, this.asJ.push(JJ.clone()), this.asJ[4].z = ZJ.z, this.asJ.push(ZJ.clone()), this.asJ[5].z = JJ.z, this.asJ.push(ZJ.clone()), this.asJ[6].x = JJ.x, this.asJ.push(ZJ.clone()), this.asJ[7].y = JJ.y
      }
      get tS() {
        return this._capacity
      }
      get qsJ() {
        return this._minPoint
      }
      get psJ() {
        return this._maxPoint
      }
      addEntry(JJ) {
        if (this.blocks)
          for (let ZJ = 0; ZJ < this.blocks.length; ZJ++) {
            this.blocks[ZJ].addEntry(JJ)
          } else this._creationFunc(JJ, this), this.entries.length > this.tS && this._depth < this._maxDepth && this.createInnerBlocks()
      }
      removeEntry(JJ) {
        if (this.blocks) {
          for (let ZJ = 0; ZJ < this.blocks.length; ZJ++) {
            this.blocks[ZJ].removeEntry(JJ)
          }
          return
        }
        const ZJ = this.entries.indexOf(JJ);
        ZJ > -1 && this.entries.splice(ZJ, 1)
      }
      addEntries(JJ) {
        for (let ZJ = 0; ZJ < JJ.length; ZJ++) {
          const cJ = JJ[ZJ];
          this.addEntry(cJ)
        }
      }
      select(JJ, ZJ, cJ) {
        if (sJ.d.IsInFrustum(this.asJ, JJ)) {
          if (this.blocks) {
            for (let eJ = 0; eJ < this.blocks.length; eJ++) {
              this.blocks[eJ].select(JJ, ZJ, cJ)
            }
            return
          }
          cJ ? ZJ.concat(this.entries) : ZJ.concatWithNoDuplicate(this.entries)
        }
      }
      intersects(JJ, ZJ, cJ, eJ) {
        if (sJ.d.IntersectsSphere(this._minPoint, this._maxPoint, JJ, ZJ)) {
          if (this.blocks) {
            for (let sJ = 0; sJ < this.blocks.length; sJ++) {
              this.blocks[sJ].intersects(JJ, ZJ, cJ, eJ)
            }
            return
          }
          eJ ? cJ.concat(this.entries) : cJ.concatWithNoDuplicate(this.entries)
        }
      }
      intersectsRay(JJ, ZJ) {
        if (JJ.intersectsBoxMinMax(this._minPoint, this._maxPoint)) {
          if (this.blocks) {
            for (let cJ = 0; cJ < this.blocks.length; cJ++) {
              this.blocks[cJ].intersectsRay(JJ, ZJ)
            }
            return
          }
          ZJ.concatWithNoDuplicate(this.entries)
        }
      }
      createInnerBlocks() {
        nJ._CreateBlocks(this._minPoint, this._maxPoint, this.entries, this._capacity, this._depth, this._maxDepth, this, this._creationFunc), this.entries.splice(0)
      }
      static _CreateBlocks(JJ, ZJ, cJ, sJ, WJ, PJ, xJ, FJ) {
        xJ.blocks = new Array;
        const iJ = new eJ.o((ZJ.x - JJ.x) / 2, (ZJ.y - JJ.y) / 2, (ZJ.z - JJ.z) / 2);
        for (let eJ = 0; eJ < 2; eJ++)
          for (let ZJ = 0; ZJ < 2; ZJ++)
            for (let hJ = 0; hJ < 2; hJ++) {
              const SJ = JJ.add(iJ.multiplyByFloats(eJ, ZJ, hJ)),
                RJ = JJ.add(iJ.multiplyByFloats(eJ + 1, ZJ + 1, hJ + 1)),
                CJ = new nJ(SJ, RJ, sJ, WJ + 1, PJ, FJ);
              CJ.addEntries(cJ), xJ.blocks.push(CJ)
            }
      }
    }
  },
  54204: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => iJ
    });
    var eJ = cJ(42035),
      sJ = cJ(38579),
      nJ = cJ(42403),
      WJ = cJ(54139),
      PJ = cJ(42117),
      xJ = cJ(38604),
      FJ = cJ(54194);
    class iJ {
      constructor(JJ) {
        this.name = PJ.d.NAME_OCTREE, this.checksIsEnabled = !0, this._tempRay = new WJ.A(sJ.o.Zero(), new sJ.o(1, 1, 1)), (JJ = JJ || xJ.d.LastCreatedScene) && (this.hg = JJ, this.hg.getActiveMeshCandidates = () => this.getActiveMeshCandidates(), this.hg.getActiveSubMeshCandidates = JJ => this.getActiveSubMeshCandidates(JJ), this.hg.getCollidingSubMeshCandidates = (JJ, ZJ) => this.getCollidingSubMeshCandidates(JJ, ZJ), this.hg.getIntersectingSubMeshCandidates = (JJ, ZJ) => this.getIntersectingSubMeshCandidates(JJ, ZJ))
      }
      register() {
        this.hg.onMeshRemovedObservable.add((JJ => {
          const ZJ = this.hg.selectionOctree;
          if (void 0 !== ZJ && null !== ZJ) {
            const cJ = ZJ.HsJ.indexOf(JJ); - 1 !== cJ && ZJ.HsJ.splice(cJ, 1)
          }
        })), this.hg.onMeshImportedObservable.add((JJ => {
          const ZJ = this.hg.selectionOctree;
          void 0 !== ZJ && null !== ZJ && ZJ.jsJ(JJ)
        }))
      }
      getActiveMeshCandidates() {
        return this.hg.ksJ?.select(this.hg.frustumPlanes) || this.hg._getDefaultMeshCandidates()
      }
      getActiveSubMeshCandidates(JJ) {
        if (JJ._submeshesOctree && JJ.useOctreeForRenderingSelection) {
          return JJ._submeshesOctree.select(this.hg.frustumPlanes)
        }
        return this.hg._getDefaultSubMeshCandidates(JJ)
      }
      getIntersectingSubMeshCandidates(JJ, ZJ) {
        if (JJ._submeshesOctree && JJ.useOctreeForPicking) {
          WJ.A.TransformToRef(ZJ, JJ.getWorldMatrix(), this._tempRay);
          return JJ._submeshesOctree.intersectsRay(this._tempRay)
        }
        return this.hg._getDefaultSubMeshCandidates(JJ)
      }
      getCollidingSubMeshCandidates(JJ, ZJ) {
        if (JJ._submeshesOctree && JJ.useOctreeForCollisions) {
          const cJ = ZJ._velocityWorldLength + Math.max(ZJ._radius.x, ZJ._radius.y, ZJ._radius.z);
          return JJ._submeshesOctree.intersects(ZJ._basePointWorld, cJ)
        }
        return this.hg._getDefaultSubMeshCandidates(JJ)
      }
      rebuild() {}
      dispose() {}
    }
    let hJ = !1;
    hJ || (hJ = !0, eJ.h.prototype.createOrUpdateSelectionOctree = function() {
      let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2,
        cJ = this._getComponent(PJ.d.NAME_OCTREE);
      cJ || (cJ = new iJ(this), this.aeJ(cJ)), this.ksJ || (this.ksJ = new FJ.b(FJ.b.CreationFuncForMeshes, JJ, ZJ));
      const eJ = this.getWorldExtends();
      return this.ksJ.update(eJ.min, eJ.max, this.meshes), this.ksJ
    }, Object.defineProperty(eJ.h.prototype, "selectionOctree", {
      get: function() {
        return this.ksJ
      },
      enumerable: !0,
      configurable: !0
    }), nJ.e.prototype.createOrUpdateSubmeshesOctree = function() {
      let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
      const cJ = this.rM();
      let eJ = cJ._getComponent(PJ.d.NAME_OCTREE);
      eJ || (eJ = new iJ(cJ), cJ.aeJ(eJ)), this._submeshesOctree || (this._submeshesOctree = new FJ.b(FJ.b.CreationFuncForSubMeshes, JJ, ZJ)), this.computeWorldMatrix(!0);
      const sJ = this.TY().boundingBox;
      return this._submeshesOctree.update(sJ.minimumWorld, sJ.maximumWorld, this.TE), this._submeshesOctree
    })
  },
  54139: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      A: () => hJ,
      d: () => zJ,
      e: () => tJ,
      g: () => CJ,
      k: () => RJ,
      o: () => aJ,
      q: () => HJ,
      s: () => AJ,
      u: () => EJ,
      w: () => bJ
    });
    var eJ = cJ(38584),
      sJ = cJ(38579),
      nJ = cJ(38590),
      WJ = cJ(42253),
      PJ = cJ(42083),
      xJ = cJ(38604),
      FJ = cJ(42141);
    const iJ = {
      internalPickerForMesh: void 0
    };
    class hJ {
      constructor(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Number.MAX_VALUE,
          sJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : eJ.b;
        this.origin = JJ, this.direction = ZJ, this.length = cJ, this.epsilon = sJ
      }
      clone() {
        return new hJ(this.origin.clone(), this.direction.clone(), this.length)
      }
      intersectsBoxMinMax(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const eJ = hJ._TmpVector3[0].VJJ(JJ.x - cJ, JJ.y - cJ, JJ.z - cJ),
          sJ = hJ._TmpVector3[1].VJJ(ZJ.x + cJ, ZJ.y + cJ, ZJ.z + cJ);
        let nJ, WJ, PJ, xJ, FJ = 0,
          iJ = Number.MAX_VALUE;
        if (Math.abs(this.direction.x) < 1e-7) {
          if (this.origin.x < eJ.x || this.origin.x > sJ.x) return !1
        } else if (nJ = 1 / this.direction.x, WJ = (eJ.x - this.origin.x) * nJ, PJ = (sJ.x - this.origin.x) * nJ, PJ === -1 / 0 && (PJ = 1 / 0), WJ > PJ && (xJ = WJ, WJ = PJ, PJ = xJ), FJ = Math.max(WJ, FJ), iJ = Math.min(PJ, iJ), FJ > iJ) return !1;
        if (Math.abs(this.direction.y) < 1e-7) {
          if (this.origin.y < eJ.y || this.origin.y > sJ.y) return !1
        } else if (nJ = 1 / this.direction.y, WJ = (eJ.y - this.origin.y) * nJ, PJ = (sJ.y - this.origin.y) * nJ, PJ === -1 / 0 && (PJ = 1 / 0), WJ > PJ && (xJ = WJ, WJ = PJ, PJ = xJ), FJ = Math.max(WJ, FJ), iJ = Math.min(PJ, iJ), FJ > iJ) return !1;
        if (Math.abs(this.direction.z) < 1e-7) {
          if (this.origin.z < eJ.z || this.origin.z > sJ.z) return !1
        } else if (nJ = 1 / this.direction.z, WJ = (eJ.z - this.origin.z) * nJ, PJ = (sJ.z - this.origin.z) * nJ, PJ === -1 / 0 && (PJ = 1 / 0), WJ > PJ && (xJ = WJ, WJ = PJ, PJ = xJ), FJ = Math.max(WJ, FJ), iJ = Math.min(PJ, iJ), FJ > iJ) return !1;
        return !0
      }
      intersectsBox(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.intersectsBoxMinMax(JJ.minimum, JJ.maximum, ZJ)
      }
      intersectsSphere(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const cJ = JJ.center.x - this.origin.x,
          eJ = JJ.center.y - this.origin.y,
          sJ = JJ.center.z - this.origin.z,
          nJ = cJ * cJ + eJ * eJ + sJ * sJ,
          WJ = JJ.radius + ZJ,
          PJ = WJ * WJ;
        if (nJ <= PJ) return !0;
        const xJ = cJ * this.direction.x + eJ * this.direction.y + sJ * this.direction.z;
        if (xJ < 0) return !1;
        return nJ - xJ * xJ <= PJ
      }
      intersectsTriangle(JJ, ZJ, cJ) {
        const eJ = hJ._TmpVector3[0],
          nJ = hJ._TmpVector3[1],
          PJ = hJ._TmpVector3[2],
          xJ = hJ._TmpVector3[3],
          FJ = hJ._TmpVector3[4];
        ZJ.subtractToRef(JJ, eJ), cJ.subtractToRef(JJ, nJ), sJ.o.CrossToRef(this.direction, nJ, PJ);
        const iJ = sJ.o.Dot(eJ, PJ);
        if (0 === iJ) return null;
        const SJ = 1 / iJ;
        this.origin.subtractToRef(JJ, xJ);
        const RJ = sJ.o.Dot(xJ, PJ) * SJ;
        if (RJ < -this.epsilon || RJ > 1 + this.epsilon) return null;
        sJ.o.CrossToRef(xJ, eJ, FJ);
        const CJ = sJ.o.Dot(this.direction, FJ) * SJ;
        if (CJ < -this.epsilon || RJ + CJ > 1 + this.epsilon) return null;
        const tJ = sJ.o.Dot(nJ, FJ) * SJ;
        return tJ > this.length || tJ < 0 ? null : new WJ.c(1 - RJ - CJ, RJ, tJ)
      }
      intersectsPlane(JJ) {
        let ZJ;
        const cJ = sJ.o.Dot(JJ.normal, this.direction);
        if (Math.abs(cJ) < 9.99999997475243e-7) return null;
        {
          const eJ = sJ.o.Dot(JJ.normal, this.origin);
          return ZJ = (-JJ.d - eJ) / cJ, ZJ < 0 ? ZJ < -9.99999997475243e-7 ? null : 0 : ZJ
        }
      }
      intersectsAxis(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        switch (JJ) {
          case "y": {
            const JJ = (this.origin.y - ZJ) / this.direction.y;
            return JJ > 0 ? null : new sJ.o(this.origin.x + this.direction.x * -JJ, ZJ, this.origin.z + this.direction.z * -JJ)
          }
          case "x": {
            const JJ = (this.origin.x - ZJ) / this.direction.x;
            return JJ > 0 ? null : new sJ.o(ZJ, this.origin.y + this.direction.y * -JJ, this.origin.z + this.direction.z * -JJ)
          }
          case "z": {
            const JJ = (this.origin.z - ZJ) / this.direction.z;
            return JJ > 0 ? null : new sJ.o(this.origin.x + this.direction.x * -JJ, this.origin.y + this.direction.y * -JJ, ZJ)
          }
          default:
            return null
        }
      }
      osJ(JJ, ZJ, cJ) {
        let eJ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          nJ = arguments.length > 4 ? arguments[4] : void 0,
          WJ = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const PJ = sJ.k.Matrix[0];
        return JJ.getWorldMatrix().invertToRef(PJ), this._tmpRay ? hJ.TransformToRef(this, PJ, this._tmpRay) : this._tmpRay = hJ.Transform(this, PJ), JJ.intersects(this._tmpRay, ZJ, cJ, eJ, nJ, WJ)
      }
      intersectsMeshes(JJ, ZJ, cJ) {
        cJ ? cJ.length = 0 : cJ = [];
        for (let eJ = 0; eJ < JJ.length; eJ++) {
          const sJ = this.osJ(JJ[eJ], ZJ);
          sJ.hit && cJ.push(sJ)
        }
        return cJ.sort(this._comparePickingInfo), cJ
      }
      _comparePickingInfo(JJ, ZJ) {
        return JJ.distance < ZJ.distance ? -1 : JJ.distance > ZJ.distance ? 1 : 0
      }
      intersectionSegment(JJ, ZJ, cJ) {
        const eJ = this.origin,
          nJ = sJ.k.Jt[0],
          WJ = sJ.k.Jt[1],
          PJ = sJ.k.Jt[2],
          xJ = sJ.k.Jt[3];
        ZJ.subtractToRef(JJ, nJ), this.direction.scaleToRef(hJ._Rayl, PJ), eJ.addToRef(PJ, WJ), JJ.subtractToRef(eJ, xJ);
        const FJ = sJ.o.Dot(nJ, nJ),
          iJ = sJ.o.Dot(nJ, PJ),
          SJ = sJ.o.Dot(PJ, PJ),
          RJ = sJ.o.Dot(nJ, xJ),
          CJ = sJ.o.Dot(PJ, xJ),
          tJ = FJ * SJ - iJ * iJ;
        let gJ, pJ, qJ = tJ,
          jJ = tJ;
        tJ < hJ._Smallnum ? (gJ = 0, qJ = 1, pJ = CJ, jJ = SJ) : (gJ = iJ * CJ - SJ * RJ, pJ = FJ * CJ - iJ * RJ, gJ < 0 ? (gJ = 0, pJ = CJ, jJ = SJ) : gJ > qJ && (gJ = qJ, pJ = CJ + iJ, jJ = SJ)), pJ < 0 ? (pJ = 0, -RJ < 0 ? gJ = 0 : -RJ > FJ ? gJ = qJ : (gJ = -RJ, qJ = FJ)) : pJ > jJ && (pJ = jJ, -RJ + iJ < 0 ? gJ = 0 : -RJ + iJ > FJ ? gJ = qJ : (gJ = -RJ + iJ, qJ = FJ));
        const IJ = Math.abs(gJ) < hJ._Smallnum ? 0 : gJ / qJ,
          wJ = Math.abs(pJ) < hJ._Smallnum ? 0 : pJ / jJ,
          LJ = sJ.k.Jt[4];
        PJ.scaleToRef(wJ, LJ);
        const AJ = sJ.k.Jt[5];
        nJ.scaleToRef(IJ, AJ), AJ.addInPlace(xJ);
        const bJ = sJ.k.Jt[6];
        AJ.subtractToRef(LJ, bJ);
        return wJ > 0 && wJ <= this.length && bJ.lengthSquared() < cJ * cJ ? AJ.length() : -1
      }
      update(JJ, ZJ, cJ, eJ, nJ, WJ, PJ) {
        if (arguments.length > 7 && void 0 !== arguments[7] && arguments[7]) {
          hJ._RayDistant || (hJ._RayDistant = hJ.Zero()), hJ._RayDistant.unprojectRayToRef(JJ, ZJ, cJ, eJ, sJ.e.IdentityReadOnly, WJ, PJ);
          const xJ = sJ.k.Matrix[0];
          nJ.invertToRef(xJ), hJ.TransformToRef(hJ._RayDistant, xJ, this)
        } else this.unprojectRayToRef(JJ, ZJ, cJ, eJ, nJ, WJ, PJ);
        return this
      }
      static Zero() {
        return new hJ(sJ.o.Zero(), sJ.o.Zero())
      }
      static CreateNew(JJ, ZJ, cJ, eJ, sJ, nJ, WJ) {
        return hJ.Zero().update(JJ, ZJ, cJ, eJ, sJ, nJ, WJ)
      }
      static CreateNewFromTo(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sJ.e.IdentityReadOnly;
        const eJ = new hJ(new sJ.o(0, 0, 0), new sJ.o(0, 0, 0));
        return hJ.CreateFromToToRef(JJ, ZJ, eJ, cJ)
      }
      static CreateFromToToRef(JJ, ZJ, cJ) {
        let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : sJ.e.IdentityReadOnly;
        cJ.origin.yV(JJ);
        const nJ = ZJ.subtractToRef(JJ, cJ.direction),
          WJ = Math.sqrt(nJ.x * nJ.x + nJ.y * nJ.y + nJ.z * nJ.z);
        return cJ.length = WJ, cJ.direction.normalize(), hJ.TransformToRef(cJ, eJ, cJ)
      }
      static Transform(JJ, ZJ) {
        const cJ = new hJ(new sJ.o(0, 0, 0), new sJ.o(0, 0, 0));
        return hJ.TransformToRef(JJ, ZJ, cJ), cJ
      }
      static TransformToRef(JJ, ZJ, cJ) {
        sJ.o.TransformCoordinatesToRef(JJ.origin, ZJ, cJ.origin), sJ.o.TransformNormalToRef(JJ.direction, ZJ, cJ.direction), cJ.length = JJ.length, cJ.epsilon = JJ.epsilon;
        const eJ = cJ.direction,
          nJ = eJ.length();
        if (0 !== nJ && 1 !== nJ) {
          const JJ = 1 / nJ;
          eJ.x *= JJ, eJ.y *= JJ, eJ.z *= JJ, cJ.length *= nJ
        }
        return cJ
      }
      unprojectRayToRef(JJ, ZJ, cJ, eJ, nJ, WJ, PJ) {
        const FJ = sJ.k.Matrix[0];
        nJ.multiplyToRef(WJ, FJ), FJ.multiplyToRef(PJ, FJ), FJ.invert();
        const iJ = xJ.d.LastCreatedEngine,
          hJ = sJ.k.Jt[0];
        hJ.x = JJ / cJ * 2 - 1, hJ.y = -(ZJ / eJ * 2 - 1), hJ.z = iJ?.YeJ ? 1 : iJ?.isNDCHalfZRange ? 0 : -1;
        const SJ = sJ.k.Jt[1].VJJ(hJ.x, hJ.y, 1 - 1e-8),
          RJ = sJ.k.Jt[2],
          CJ = sJ.k.Jt[3];
        sJ.o.TransformCoordinatesToRef(hJ, FJ, RJ), sJ.o.TransformCoordinatesToRef(SJ, FJ, CJ), this.origin.yV(RJ), CJ.subtractToRef(RJ, this.direction), this.direction.normalize()
      }
    }

    function SJ(JJ, ZJ, cJ, eJ, sJ) {
      let nJ = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const WJ = hJ.Zero();
      return RJ(JJ, ZJ, cJ, eJ, WJ, sJ, nJ), WJ
    }

    function RJ(JJ, ZJ, cJ, eJ, nJ, WJ) {
      let PJ = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        xJ = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      const FJ = JJ.TC();
      if (!WJ && !(WJ = JJ.activeCamera) && !(WJ = JJ.cameraToUseForPointers)) return JJ;
      const iJ = WJ.viewport,
        hJ = FJ.getRenderHeight(),
        {
          x: SJ,
          y: RJ,
          width: CJ,
          height: tJ
        } = iJ.toGlobal(FJ.getRenderWidth(), hJ),
        gJ = 1 / FJ.getHardwareScalingLevel();
      return ZJ = ZJ * gJ - SJ, cJ = cJ * gJ - (hJ - RJ - tJ), nJ.update(ZJ, cJ, CJ, tJ, eJ || sJ.e.IdentityReadOnly, PJ ? sJ.e.IdentityReadOnly : WJ.getViewMatrix(), WJ.getProjectionMatrix(), xJ), JJ
    }

    function CJ(JJ, ZJ, cJ, eJ) {
      const sJ = hJ.Zero();
      return tJ(JJ, ZJ, cJ, sJ, eJ), sJ
    }

    function tJ(JJ, ZJ, cJ, eJ, nJ) {
      if (!PJ.b) return JJ;
      const WJ = JJ.TC();
      if (!nJ && !(nJ = JJ.activeCamera) && !(nJ = JJ.cameraToUseForPointers)) throw new Error("Active camera not set");
      const xJ = nJ.viewport,
        FJ = WJ.getRenderHeight(),
        {
          x: iJ,
          y: hJ,
          width: SJ,
          height: RJ
        } = xJ.toGlobal(WJ.getRenderWidth(), FJ),
        CJ = sJ.e.Identity(),
        tJ = 1 / WJ.getHardwareScalingLevel();
      return ZJ = ZJ * tJ - iJ, cJ = cJ * tJ - (FJ - hJ - RJ), eJ.update(ZJ, cJ, SJ, RJ, CJ, CJ, nJ.getProjectionMatrix()), JJ
    }

    function gJ(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ) {
      return pJ(JJ, cJ, eJ, ZJ(eJ, cJ.enableDistantPicking), sJ, nJ, WJ, PJ)
    }

    function pJ(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ) {
      const xJ = ZJ.intersects(eJ, sJ, WJ, nJ, cJ, PJ);
      return xJ && xJ.hit ? !sJ && null != JJ && xJ.distance >= JJ.distance ? null : xJ : null
    }

    function qJ(JJ, ZJ) {
      return "InstancedLinesMesh" === JJ || "LinesMesh" === JJ ? ZJ.intersectionThreshold : 0
    }

    function jJ(JJ) {
      const ZJ = JJ.getClassName();
      if ("GreasedLineMesh" === ZJ) return {
        rawBoundingInfo: null,
        intersectionThreshold: 0
      };
      const cJ = JJ.rawBoundingInfo;
      return {
        rawBoundingInfo: cJ,
        intersectionThreshold: cJ ? qJ(ZJ, JJ) : 0
      }
    }

    function IJ(JJ, ZJ, cJ, eJ, sJ) {
      const nJ = JJ(cJ, ZJ.enableDistantPicking);
      return nJ.intersectsSphere(eJ.MsJ, sJ) && nJ.intersectsBox(eJ.boundingBox, sJ) ? nJ : null
    }

    function wJ(JJ, ZJ, cJ, eJ, nJ, WJ) {
      let xJ = null;
      const FJ = !!(JJ.activeCameras && JJ.activeCameras.length > 1 && JJ.cameraToUseForPointers !== JJ.activeCamera),
        hJ = JJ.cameraToUseForPointers || JJ.activeCamera,
        SJ = iJ.internalPickerForMesh || gJ,
        RJ = SJ === gJ;
      for (let PJ = 0; PJ < JJ.meshes.length; PJ++) {
        const iJ = JJ.meshes[PJ];
        if (cJ) {
          if (!cJ(iJ, -1)) continue
        } else if (!iJ.isEnabled() || !iJ.isVisible || !iJ.Rg) continue;
        const CJ = FJ && iJ.isWorldMatrixCameraDependent(),
          tJ = iJ.computeWorldMatrix(CJ, hJ);
        if (iJ.hasThinInstances && iJ.icJ) {
          const JJ = SJ(xJ, ZJ, iJ, tJ, !0, !0, WJ);
          if (JJ) {
            if (nJ) return JJ;
            const {
              rawBoundingInfo: PJ,
              intersectionThreshold: FJ
            } = jJ(iJ), hJ = iJ._thinInstanceDataStorage.matrixData;
            if (hJ) {
              const JJ = sJ.k.Matrix[0],
                CJ = sJ.k.Matrix[1],
                gJ = Math.min(iJ.iJJ, hJ.length >> 4);
              for (let qJ = 0; qJ < gJ; qJ++) {
                if (cJ && !cJ(iJ, qJ)) continue;
                sJ.e.FromArrayToRef(hJ, qJ << 4, JJ), JJ.multiplyToRef(tJ, CJ);
                const gJ = RJ && PJ ? IJ(ZJ, iJ, CJ, PJ, FJ) : null;
                if (RJ && PJ && !gJ) continue;
                const jJ = RJ && gJ ? pJ(xJ, iJ, CJ, gJ, eJ, nJ, WJ, !0) : SJ(xJ, ZJ, iJ, CJ, eJ, nJ, WJ, !0);
                if (jJ && (xJ = jJ, xJ.thinInstanceIndex = qJ, eJ)) return xJ
              }
            }
          }
        } else {
          const JJ = SJ(xJ, ZJ, iJ, tJ, eJ, nJ, WJ);
          if (JJ && (xJ = JJ, eJ)) return xJ
        }
      }
      return xJ || new PJ.b
    }

    function LJ(JJ, ZJ, cJ, eJ) {
      if (!PJ.b) return null;
      const nJ = [],
        WJ = !!(JJ.activeCameras && JJ.activeCameras.length > 1 && JJ.cameraToUseForPointers !== JJ.activeCamera),
        xJ = JJ.cameraToUseForPointers || JJ.activeCamera,
        FJ = iJ.internalPickerForMesh || gJ,
        hJ = FJ === gJ;
      for (let PJ = 0; PJ < JJ.meshes.length; PJ++) {
        const iJ = JJ.meshes[PJ];
        if (cJ) {
          if (!cJ(iJ, -1)) continue
        } else if (!iJ.isEnabled() || !iJ.isVisible || !iJ.Rg) continue;
        const SJ = WJ && iJ.isWorldMatrixCameraDependent(),
          RJ = iJ.computeWorldMatrix(SJ, xJ);
        if (iJ.hasThinInstances && iJ.icJ) {
          if (FJ(null, ZJ, iJ, RJ, !0, !0, eJ)) {
            const {
              rawBoundingInfo: JJ,
              intersectionThreshold: WJ
            } = jJ(iJ), PJ = iJ._thinInstanceDataStorage.matrixData;
            if (PJ) {
              const xJ = sJ.k.Matrix[0],
                SJ = sJ.k.Matrix[1],
                CJ = Math.min(iJ.iJJ, PJ.length >> 4);
              for (let tJ = 0; tJ < CJ; tJ++) {
                if (cJ && !cJ(iJ, tJ)) continue;
                sJ.e.FromArrayToRef(PJ, tJ << 4, xJ), xJ.multiplyToRef(RJ, SJ);
                const CJ = hJ && JJ ? IJ(ZJ, iJ, SJ, JJ, WJ) : null;
                if (hJ && JJ && !CJ) continue;
                const gJ = hJ && CJ ? pJ(null, iJ, SJ, CJ, !1, !1, eJ, !0) : FJ(null, ZJ, iJ, SJ, !1, !1, eJ, !0);
                gJ && (gJ.thinInstanceIndex = tJ, nJ.push(gJ))
              }
            }
          }
        } else {
          const JJ = FJ(null, ZJ, iJ, RJ, !1, !1, eJ);
          JJ && nJ.push(JJ)
        }
      }
      return nJ
    }

    function AJ(JJ, ZJ, cJ, eJ, nJ, WJ) {
      if (!PJ.b) return null;
      const xJ = wJ(JJ, (eJ => (JJ._tempPickingRay || (JJ._tempPickingRay = hJ.Zero()), RJ(JJ, ZJ, cJ, eJ, JJ._tempPickingRay, WJ || null), JJ._tempPickingRay)), eJ, nJ, !0);
      return xJ && (xJ.ray = SJ(JJ, ZJ, cJ, sJ.e.Identity(), WJ || null)), xJ
    }

    function bJ(JJ, ZJ, cJ, eJ, nJ, WJ, PJ) {
      const xJ = wJ(JJ, ((eJ, sJ) => (JJ._tempPickingRay || (JJ._tempPickingRay = hJ.Zero()), RJ(JJ, ZJ, cJ, eJ, JJ._tempPickingRay, WJ || null, !1, sJ), JJ._tempPickingRay)), eJ, nJ, !1, PJ);
      return xJ && (xJ.ray = SJ(JJ, ZJ, cJ, sJ.e.Identity(), WJ || null)), xJ
    }

    function EJ(JJ, ZJ, cJ, eJ, nJ) {
      const WJ = wJ(JJ, (cJ => (JJ._pickWithRayInverseMatrix || (JJ._pickWithRayInverseMatrix = sJ.e.Identity()), cJ.invertToRef(JJ._pickWithRayInverseMatrix), JJ._cachedRayForTransform || (JJ._cachedRayForTransform = hJ.Zero()), hJ.TransformToRef(ZJ, JJ._pickWithRayInverseMatrix, JJ._cachedRayForTransform), JJ._cachedRayForTransform)), cJ, eJ, !1, nJ);
      return WJ && (WJ.ray = ZJ), WJ
    }

    function HJ(JJ, ZJ, cJ, eJ, sJ, nJ) {
      return LJ(JJ, (eJ => SJ(JJ, ZJ, cJ, eJ, sJ || null)), eJ, nJ)
    }

    function aJ(JJ, ZJ, cJ, eJ) {
      return LJ(JJ, (cJ => (JJ._pickWithRayInverseMatrix || (JJ._pickWithRayInverseMatrix = sJ.e.Identity()), cJ.invertToRef(JJ._pickWithRayInverseMatrix), JJ._cachedRayForTransform || (JJ._cachedRayForTransform = hJ.Zero()), hJ.TransformToRef(ZJ, JJ._pickWithRayInverseMatrix, JJ._cachedRayForTransform), JJ._cachedRayForTransform)), cJ, eJ)
    }

    function vJ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        eJ = arguments.length > 3 ? arguments[3] : void 0,
        nJ = arguments.length > 4 ? arguments[4] : void 0;
      eJ || (eJ = JJ.getWorldMatrix()), ZJ.length = cJ, nJ ? ZJ.origin.yV(nJ) : ZJ.origin.yV(JJ.position);
      const WJ = sJ.k.Jt[2];
      WJ.set(0, 0, JJ._scene.useRightHandedSystem ? -1 : 1);
      const PJ = sJ.k.Jt[3];
      return sJ.o.TransformNormalToRef(WJ, eJ, PJ), sJ.o.NormalizeToRef(PJ, ZJ.direction), ZJ
    }

    function zJ(JJ, ZJ) {
      ZJ && (ZJ.prototype.getForwardRay = function() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 100,
          ZJ = arguments.length > 1 ? arguments[1] : void 0,
          cJ = arguments.length > 2 ? arguments[2] : void 0;
        return vJ(this, new hJ(sJ.o.Zero(), sJ.o.Zero(), JJ), JJ, ZJ, cJ)
      }, ZJ.prototype.getForwardRayToRef = function(JJ) {
        return vJ(this, JJ, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100, arguments.length > 2 ? arguments[2] : void 0, arguments.length > 3 ? arguments[3] : void 0)
      }), JJ && (FJ.e._IsPickingAvailable = !0, JJ.prototype.createPickingRay = function(JJ, ZJ, cJ, eJ) {
        return SJ(this, JJ, ZJ, cJ, eJ, arguments.length > 4 && void 0 !== arguments[4] && arguments[4])
      })
    }
    hJ._TmpVector3 = (0, nJ.d)(6, sJ.o.Zero), hJ._RayDistant = hJ.Zero(), hJ._Smallnum = 1e-8, hJ._Rayl = 1e9
  },
  54133: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => nJ.A
    });
    var eJ = cJ(42035),
      sJ = cJ(42159),
      nJ = cJ(54139);
    let WJ = !1;
    WJ || (WJ = !0, (0, nJ.d)(eJ.h, sJ.b), eJ.h.prototype.createPickingRayToRef = function(JJ, ZJ, cJ, eJ, sJ) {
      let WJ = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        PJ = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, nJ.k)(this, JJ, ZJ, cJ, eJ, sJ, WJ, PJ)
    }, eJ.h.prototype.createPickingRayInCameraSpace = function(JJ, ZJ, cJ) {
      return (0, nJ.g)(this, JJ, ZJ, cJ)
    }, eJ.h.prototype.createPickingRayInCameraSpaceToRef = function(JJ, ZJ, cJ, eJ) {
      return (0, nJ.e)(this, JJ, ZJ, cJ, eJ)
    }, eJ.h.prototype.pickWithBoundingInfo = function(JJ, ZJ, cJ, eJ, sJ) {
      return (0, nJ.s)(this, JJ, ZJ, cJ, eJ, sJ)
    }, eJ.h.prototype.GR = function(JJ, ZJ, cJ, eJ, sJ, WJ) {
      let PJ = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, nJ.w)(this, JJ, ZJ, cJ, eJ, sJ, WJ, PJ)
    }, eJ.h.prototype.pickWithRay = function(JJ, ZJ, cJ, eJ) {
      return (0, nJ.u)(this, JJ, ZJ, cJ, eJ)
    }, eJ.h.prototype.multiPick = function(JJ, ZJ, cJ, eJ, sJ) {
      return (0, nJ.q)(this, JJ, ZJ, cJ, eJ, sJ)
    }, eJ.h.prototype.multiPickWithRay = function(JJ, ZJ, cJ) {
      return (0, nJ.o)(this, JJ, ZJ, cJ)
    })
  },
  54147: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => iJ
    });
    var eJ = cJ(41949),
      sJ = cJ(41952),
      nJ = cJ(38579),
      WJ = cJ(42213),
      PJ = cJ(54155),
      xJ = cJ(42162),
      FJ = cJ(38627);
    let iJ = (() => {
        var JJ;
        let ZJ, cJ, xJ, FJ, iJ, hJ, SJ, RJ, CJ = PJ.d,
          tJ = [],
          gJ = [],
          pJ = [],
          qJ = [],
          jJ = [],
          IJ = [],
          wJ = [],
          LJ = [],
          AJ = [],
          bJ = [],
          EJ = [],
          HJ = [],
          aJ = [];
        return JJ = class extends CJ {
          get shadowFrustumSize() {
            return this._shadowFrustumSize
          }
          set shadowFrustumSize(JJ) {
            this._shadowFrustumSize = JJ, this.forceProjectionMatrixCompute()
          }
          get shadowOrthoScale() {
            return this._shadowOrthoScale
          }
          set shadowOrthoScale(JJ) {
            this._shadowOrthoScale = JJ, this.forceProjectionMatrixCompute()
          }
          get orthoLeft() {
            return this._orthoLeft
          }
          set orthoLeft(JJ) {
            this._orthoLeft = JJ
          }
          get orthoRight() {
            return this._orthoRight
          }
          set orthoRight(JJ) {
            this._orthoRight = JJ
          }
          get orthoTop() {
            return this._orthoTop
          }
          set orthoTop(JJ) {
            this._orthoTop = JJ
          }
          get orthoBottom() {
            return this._orthoBottom
          }
          set orthoBottom(JJ) {
            this._orthoBottom = JJ
          }
          constructor(JJ, ZJ, cJ, sJ) {
            super(JJ, cJ, sJ), this._shadowFrustumSize = ((0, eJ.i)(this, tJ), 0), this._shadowOrthoScale = .1, this.autoUpdateExtends = (0, eJ.i)(this, gJ, !0), this.autoCalcShadowZBounds = ((0, eJ.i)(this, pJ), (0, eJ.i)(this, qJ, !1)), this._orthoLeft = ((0, eJ.i)(this, jJ), (0, eJ.i)(this, IJ, Number.MAX_VALUE)), this._orthoRight = ((0, eJ.i)(this, wJ), (0, eJ.i)(this, LJ, Number.MIN_VALUE)), this._orthoTop = ((0, eJ.i)(this, AJ), (0, eJ.i)(this, bJ, Number.MIN_VALUE)), this._orthoBottom = ((0, eJ.i)(this, EJ), (0, eJ.i)(this, HJ, Number.MAX_VALUE)), (0, eJ.i)(this, aJ), this.position = ZJ.scale(-1), this.direction = ZJ
          }
          getClassName() {
            return "DirectionalLight"
          }
          getTypeID() {
            return WJ.c.LIGHTTYPEID_DIRECTIONALLIGHT
          }
          _setDefaultShadowProjectionMatrix(JJ, ZJ, cJ) {
            this.shadowFrustumSize > 0 ? this._setDefaultFixedFrustumShadowProjectionMatrix(JJ) : this._setDefaultAutoExtendShadowProjectionMatrix(JJ, ZJ, cJ)
          }
          _setDefaultFixedFrustumShadowProjectionMatrix(JJ) {
            const ZJ = this.rM().activeCamera;
            nJ.e.OrthoLHToRef(this.shadowFrustumSize, this.shadowFrustumSize, void 0 !== this.shadowMinZ ? this.shadowMinZ : ZJ ? ZJ.minZ : 0, void 0 !== this.shadowMaxZ ? this.shadowMaxZ : ZJ ? ZJ.maxZ : 1e4, JJ, this.rM().TC().isNDCHalfZRange)
          }
          _setDefaultAutoExtendShadowProjectionMatrix(JJ, ZJ, cJ) {
            const eJ = this.rM().activeCamera;
            if (this.autoUpdateExtends || this._orthoLeft === Number.MAX_VALUE) {
              const JJ = nJ.o.Zero();
              this._orthoLeft = Number.MAX_VALUE, this._orthoRight = -Number.MAX_VALUE, this._orthoTop = -Number.MAX_VALUE, this._orthoBottom = Number.MAX_VALUE;
              let eJ = Number.MAX_VALUE,
                sJ = -Number.MAX_VALUE;
              for (let WJ = 0; WJ < cJ.length; WJ++) {
                const PJ = cJ[WJ];
                if (!PJ) continue;
                const xJ = PJ.TY().boundingBox;
                for (let cJ = 0; cJ < xJ.vectorsWorld.length; cJ++) nJ.o.TransformCoordinatesToRef(xJ.vectorsWorld[cJ], ZJ, JJ), JJ.x < this._orthoLeft && (this._orthoLeft = JJ.x), JJ.y < this._orthoBottom && (this._orthoBottom = JJ.y), JJ.x > this._orthoRight && (this._orthoRight = JJ.x), JJ.y > this._orthoTop && (this._orthoTop = JJ.y), this.autoCalcShadowZBounds && (JJ.z < eJ && (eJ = JJ.z), JJ.z > sJ && (sJ = JJ.z))
              }
              this.autoCalcShadowZBounds && (this._shadowMinZ = eJ, this._shadowMaxZ = sJ)
            }
            const sJ = this._orthoRight - this._orthoLeft,
              WJ = this._orthoTop - this._orthoBottom,
              PJ = void 0 !== this.shadowMinZ ? this.shadowMinZ : eJ?.minZ || 0,
              xJ = void 0 !== this.shadowMaxZ ? this.shadowMaxZ : eJ?.maxZ || 1e4,
              FJ = this.rM().TC().YeJ;
            nJ.e.OrthoOffCenterLHToRef(this._orthoLeft - sJ * this.shadowOrthoScale, this._orthoRight + sJ * this.shadowOrthoScale, this._orthoBottom - WJ * this.shadowOrthoScale, this._orthoTop + WJ * this.shadowOrthoScale, FJ ? xJ : PJ, FJ ? PJ : xJ, JJ, this.rM().TC().isNDCHalfZRange)
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          transferToEffect(JJ, ZJ) {
            return this.computeTransformedInformation() ? (this._uniformBuffer.updateFloat4("vLightData", this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z, 1, ZJ), this) : (this._uniformBuffer.updateFloat4("vLightData", this.direction.x, this.direction.y, this.direction.z, 1, ZJ), this)
          }
          transferToNodeMaterialEffect(JJ, ZJ) {
            return this.computeTransformedInformation() ? (JJ.setFloat3(ZJ, this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z), this) : (JJ.setFloat3(ZJ, this.direction.x, this.direction.y, this.direction.z), this)
          }
          getDepthMinZ(JJ) {
            const ZJ = this._scene.TC();
            return !ZJ.YeJ && ZJ.isNDCHalfZRange ? 0 : 1
          }
          getDepthMaxZ(JJ) {
            const ZJ = this._scene.TC();
            return ZJ.YeJ && ZJ.isNDCHalfZRange ? 0 : 1
          }
          prepareLightSpecificDefines(JJ, ZJ) {
            JJ["DIRLIGHT" + ZJ] = !0
          }
        }, (() => {
          const nJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(CJ[Symbol.metadata] ?? null) : void 0;
          ZJ = [(0, sJ.I)()], cJ = [(0, sJ.I)()], xJ = [(0, sJ.I)()], FJ = [(0, sJ.I)()], iJ = [(0, sJ.I)("orthoLeft")], hJ = [(0, sJ.I)("orthoRight")], SJ = [(0, sJ.I)("orthoTop")], RJ = [(0, sJ.I)("orthoBottom")], (0, eJ.h)(JJ, null, ZJ, {
            kind: "getter",
            name: "shadowFrustumSize",
            static: !1,
            private: !1,
            access: {
              has: JJ => "shadowFrustumSize" in JJ,
              get: JJ => JJ.shadowFrustumSize
            },
            metadata: nJ
          }, null, tJ), (0, eJ.h)(JJ, null, cJ, {
            kind: "getter",
            name: "shadowOrthoScale",
            static: !1,
            private: !1,
            access: {
              has: JJ => "shadowOrthoScale" in JJ,
              get: JJ => JJ.shadowOrthoScale
            },
            metadata: nJ
          }, null, tJ), (0, eJ.h)(null, null, xJ, {
            kind: "field",
            name: "autoUpdateExtends",
            static: !1,
            private: !1,
            access: {
              has: JJ => "autoUpdateExtends" in JJ,
              get: JJ => JJ.autoUpdateExtends,
              set: (JJ, ZJ) => {
                JJ.autoUpdateExtends = ZJ
              }
            },
            metadata: nJ
          }, gJ, pJ), (0, eJ.h)(null, null, FJ, {
            kind: "field",
            name: "autoCalcShadowZBounds",
            static: !1,
            private: !1,
            access: {
              has: JJ => "autoCalcShadowZBounds" in JJ,
              get: JJ => JJ.autoCalcShadowZBounds,
              set: (JJ, ZJ) => {
                JJ.autoCalcShadowZBounds = ZJ
              }
            },
            metadata: nJ
          }, qJ, jJ), (0, eJ.h)(null, null, iJ, {
            kind: "field",
            name: "_orthoLeft",
            static: !1,
            private: !1,
            access: {
              has: JJ => "_orthoLeft" in JJ,
              get: JJ => JJ._orthoLeft,
              set: (JJ, ZJ) => {
                JJ._orthoLeft = ZJ
              }
            },
            metadata: nJ
          }, IJ, wJ), (0, eJ.h)(null, null, hJ, {
            kind: "field",
            name: "_orthoRight",
            static: !1,
            private: !1,
            access: {
              has: JJ => "_orthoRight" in JJ,
              get: JJ => JJ._orthoRight,
              set: (JJ, ZJ) => {
                JJ._orthoRight = ZJ
              }
            },
            metadata: nJ
          }, LJ, AJ), (0, eJ.h)(null, null, SJ, {
            kind: "field",
            name: "_orthoTop",
            static: !1,
            private: !1,
            access: {
              has: JJ => "_orthoTop" in JJ,
              get: JJ => JJ._orthoTop,
              set: (JJ, ZJ) => {
                JJ._orthoTop = ZJ
              }
            },
            metadata: nJ
          }, bJ, EJ), (0, eJ.h)(null, null, RJ, {
            kind: "field",
            name: "_orthoBottom",
            static: !1,
            private: !1,
            access: {
              has: JJ => "_orthoBottom" in JJ,
              get: JJ => JJ._orthoBottom,
              set: (JJ, ZJ) => {
                JJ._orthoBottom = ZJ
              }
            },
            metadata: nJ
          }, HJ, aJ), nJ && Object.defineProperty(JJ, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: nJ
          })
        })(), JJ
      })(),
      hJ = !1;
    hJ || (hJ = !0, xJ.c.AddNodeConstructor("Light_Type_1", ((JJ, ZJ) => () => new iJ(JJ, nJ.o.Zero(), ZJ))), (0, FJ.f)("BABYLON.DirectionalLight", iJ))
  },
  40286: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => sJ,
      i: () => nJ,
      m: () => WJ,
      p: () => PJ
    });
    var eJ = cJ(38702);
    class sJ {
      constructor(JJ, ZJ, cJ) {
        this.gradient = JJ, this.color1 = ZJ, this.color2 = cJ
      }
      getColorToRef(JJ) {
        this.color2 ? eJ.f.LerpToRef(this.color1, this.color2, Math.random(), JJ) : JJ.yV(this.color1)
      }
    }
    class nJ {
      constructor(JJ, ZJ) {
        this.gradient = JJ, this.color = ZJ
      }
    }
    class WJ {
      constructor(JJ, ZJ, cJ) {
        this.gradient = JJ, this.factor1 = ZJ, this.factor2 = cJ
      }
      getFactor() {
        return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
      }
    }
    class PJ {
      static GetCurrentGradient(JJ, ZJ, cJ) {
        if (ZJ[0].gradient > JJ) return void cJ(ZJ[0], ZJ[0], 1);
        for (let sJ = 0; sJ < ZJ.length - 1; sJ++) {
          const eJ = ZJ[sJ],
            nJ = ZJ[sJ + 1];
          if (JJ >= eJ.gradient && JJ <= nJ.gradient) {
            return void cJ(eJ, nJ, (JJ - eJ.gradient) / (nJ.gradient - eJ.gradient))
          }
        }
        const eJ = ZJ.length - 1;
        cJ(ZJ[eJ], ZJ[eJ], 1)
      }
    }
  },
  40294: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => WJ
    });
    var eJ = cJ(38579),
      sJ = cJ(38615),
      nJ = cJ(40249);
    class WJ {
      constructor() {
        this.direction1 = new eJ.o(0, 1, 0), this.direction2 = new eJ.o(0, 1, 0), this.minEmitBox = new eJ.o(-.5, -.5, -.5), this.maxEmitBox = new eJ.o(.5, .5, .5)
      }
      startDirectionFunction(JJ, ZJ, cJ, nJ) {
        const WJ = (0, sJ.RandomRange)(this.direction1.x, this.direction2.x),
          PJ = (0, sJ.RandomRange)(this.direction1.y, this.direction2.y),
          xJ = (0, sJ.RandomRange)(this.direction1.z, this.direction2.z);
        if (nJ) return ZJ.x = WJ, ZJ.y = PJ, void(ZJ.z = xJ);
        eJ.o.TransformNormalFromFloatsToRef(WJ, PJ, xJ, JJ, ZJ)
      }
      startPositionFunction(JJ, ZJ, cJ, nJ) {
        const WJ = (0, sJ.RandomRange)(this.minEmitBox.x, this.maxEmitBox.x),
          PJ = (0, sJ.RandomRange)(this.minEmitBox.y, this.maxEmitBox.y),
          xJ = (0, sJ.RandomRange)(this.minEmitBox.z, this.maxEmitBox.z);
        if (nJ) return ZJ.x = WJ, ZJ.y = PJ, void(ZJ.z = xJ);
        eJ.o.TransformCoordinatesFromFloatsToRef(WJ, PJ, xJ, JJ, ZJ)
      }
      clone() {
        const JJ = new WJ;
        return nJ.b.DeepCopy(this, JJ), JJ
      }
      applyToShader(JJ) {
        JJ.setVector3("direction1", this.direction1), JJ.setVector3("direction2", this.direction2), JJ.setVector3("minEmitBox", this.minEmitBox), JJ.setVector3("maxEmitBox", this.maxEmitBox)
      }
      buildUniformLayout(JJ) {
        JJ.addUniform("direction1", 3), JJ.addUniform("direction2", 3), JJ.addUniform("minEmitBox", 3), JJ.addUniform("maxEmitBox", 3)
      }
      getEffectDefines() {
        return "#define BOXEMITTER"
      }
      getClassName() {
        return "BoxParticleEmitter"
      }
      serialize() {
        const JJ = {};
        return JJ.type = this.getClassName(), JJ.direction1 = this.direction1.gsJ(), JJ.direction2 = this.direction2.gsJ(), JJ.minEmitBox = this.minEmitBox.gsJ(), JJ.maxEmitBox = this.maxEmitBox.gsJ(), JJ
      }
      parse(JJ) {
        eJ.o.FromArrayToRef(JJ.direction1, 0, this.direction1), eJ.o.FromArrayToRef(JJ.direction2, 0, this.direction2), eJ.o.FromArrayToRef(JJ.minEmitBox, 0, this.minEmitBox), eJ.o.FromArrayToRef(JJ.maxEmitBox, 0, this.maxEmitBox)
      }
    }
  },
  40240: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => PJ,
      g: () => WJ
    });
    var eJ = cJ(38579),
      sJ = cJ(38615),
      nJ = cJ(40249);
    class WJ {
      constructor() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          sJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.radius = JJ, this.height = ZJ, this.radiusRange = cJ, this.directionRandomizer = sJ, this._tempVector = eJ.o.Zero()
      }
      startDirectionFunction(JJ, ZJ, cJ, nJ, WJ) {
        cJ.position.subtractToRef(JJ.getTranslation(), this._tempVector), this._tempVector.normalize(), eJ.o.TransformNormalToRef(this._tempVector, WJ, this._tempVector);
        const PJ = (0, sJ.RandomRange)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
        let xJ = Math.atan2(this._tempVector.x, this._tempVector.z);
        xJ += (0, sJ.RandomRange)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = PJ, this._tempVector.x = Math.sin(xJ), this._tempVector.z = Math.cos(xJ), this._tempVector.normalize(), nJ ? ZJ.yV(this._tempVector) : eJ.o.TransformNormalFromFloatsToRef(this._tempVector.x, this._tempVector.y, this._tempVector.z, JJ, ZJ)
      }
      startPositionFunction(JJ, ZJ, cJ, nJ) {
        const WJ = (0, sJ.RandomRange)(-this.height / 2, this.height / 2),
          PJ = (0, sJ.RandomRange)(0, 2 * Math.PI),
          xJ = (0, sJ.RandomRange)((1 - this.radiusRange) * (1 - this.radiusRange), 1),
          FJ = Math.sqrt(xJ) * this.radius,
          iJ = FJ * Math.cos(PJ),
          hJ = FJ * Math.sin(PJ);
        nJ ? ZJ.VJJ(iJ, WJ, hJ) : eJ.o.TransformCoordinatesFromFloatsToRef(iJ, WJ, hJ, JJ, ZJ)
      }
      clone() {
        const JJ = new WJ(this.radius, this.directionRandomizer);
        return nJ.b.DeepCopy(this, JJ), JJ
      }
      applyToShader(JJ) {
        JJ.setFloat("radius", this.radius), JJ.setFloat("height", this.height), JJ.setFloat("radiusRange", this.radiusRange), JJ.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(JJ) {
        JJ.addUniform("radius", 1), JJ.addUniform("height", 1), JJ.addUniform("radiusRange", 1), JJ.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderParticleEmitter"
      }
      serialize() {
        const JJ = {};
        return JJ.type = this.getClassName(), JJ.radius = this.radius, JJ.height = this.height, JJ.radiusRange = this.radiusRange, JJ.directionRandomizer = this.directionRandomizer, JJ
      }
      parse(JJ) {
        this.radius = JJ.radius, this.height = JJ.height, this.radiusRange = JJ.radiusRange, this.directionRandomizer = JJ.directionRandomizer
      }
    }
    class PJ extends WJ {
      constructor() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          sJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new eJ.o(0, 1, 0),
          nJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new eJ.o(0, 1, 0);
        super(JJ, ZJ, cJ), this.direction1 = sJ, this.direction2 = nJ
      }
      startDirectionFunction(JJ, ZJ, cJ, nJ) {
        const WJ = (0, sJ.RandomRange)(this.direction1.x, this.direction2.x),
          PJ = (0, sJ.RandomRange)(this.direction1.y, this.direction2.y),
          xJ = (0, sJ.RandomRange)(this.direction1.z, this.direction2.z);
        nJ ? ZJ.VJJ(WJ, PJ, xJ) : eJ.o.TransformNormalFromFloatsToRef(WJ, PJ, xJ, JJ, ZJ)
      }
      clone() {
        const JJ = new PJ(this.radius, this.height, this.radiusRange, this.direction1, this.direction2);
        return nJ.b.DeepCopy(this, JJ), JJ
      }
      applyToShader(JJ) {
        JJ.setFloat("radius", this.radius), JJ.setFloat("height", this.height), JJ.setFloat("radiusRange", this.radiusRange), JJ.setVector3("direction1", this.direction1), JJ.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(JJ) {
        JJ.addUniform("radius", 1), JJ.addUniform("height", 1), JJ.addUniform("radiusRange", 1), JJ.addUniform("direction1", 3), JJ.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER\n#define DIRECTEDCYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderDirectedParticleEmitter"
      }
      serialize() {
        const JJ = super.serialize();
        return JJ.direction1 = this.direction1.gsJ(), JJ.direction2 = this.direction2.gsJ(), JJ
      }
      parse(JJ) {
        super.parse(JJ), eJ.o.FromArrayToRef(JJ.direction1, 0, this.direction1), eJ.o.FromArrayToRef(JJ.direction2, 0, this.direction2)
      }
    }
  },
  54160: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => BZ
    });
    var eJ = cJ(40286),
      sJ = cJ(38612),
      nJ = cJ(38579),
      WJ = cJ(42085),
      PJ = cJ(54168),
      xJ = cJ(38604),
      FJ = cJ(42234),
      iJ = cJ(38702),
      hJ = cJ(40294),
      SJ = cJ(40249),
      RJ = cJ(38615);
    class CJ {
      constructor() {
        this.direction1 = new nJ.o(0, 1, 0), this.direction2 = new nJ.o(0, 1, 0)
      }
      startDirectionFunction(JJ, ZJ, cJ, eJ) {
        const sJ = (0, RJ.RandomRange)(this.direction1.x, this.direction2.x),
          WJ = (0, RJ.RandomRange)(this.direction1.y, this.direction2.y),
          PJ = (0, RJ.RandomRange)(this.direction1.z, this.direction2.z);
        eJ ? ZJ.VJJ(sJ, WJ, PJ) : nJ.o.TransformNormalFromFloatsToRef(sJ, WJ, PJ, JJ, ZJ)
      }
      startPositionFunction(JJ, ZJ, cJ, eJ) {
        eJ ? ZJ.VJJ(0, 0, 0) : nJ.o.TransformCoordinatesFromFloatsToRef(0, 0, 0, JJ, ZJ)
      }
      clone() {
        const JJ = new CJ;
        return SJ.b.DeepCopy(this, JJ), JJ
      }
      applyToShader(JJ) {
        JJ.setVector3("direction1", this.direction1), JJ.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(JJ) {
        JJ.addUniform("direction1", 3), JJ.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define POINTEMITTER"
      }
      getClassName() {
        return "PointParticleEmitter"
      }
      serialize() {
        const JJ = {};
        return JJ.type = this.getClassName(), JJ.direction1 = this.direction1.gsJ(), JJ.direction2 = this.direction2.gsJ(), JJ
      }
      parse(JJ) {
        nJ.o.FromArrayToRef(JJ.direction1, 0, this.direction1), nJ.o.FromArrayToRef(JJ.direction2, 0, this.direction2)
      }
    }
    class tJ {
      constructor() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = JJ, this.radiusRange = ZJ, this.directionRandomizer = cJ
      }
      startDirectionFunction(JJ, ZJ, cJ, eJ) {
        const sJ = cJ.position.subtract(JJ.getTranslation()).normalize(),
          WJ = (0, RJ.RandomRange)(0, this.directionRandomizer),
          PJ = (0, RJ.RandomRange)(0, this.directionRandomizer),
          xJ = (0, RJ.RandomRange)(0, this.directionRandomizer);
        sJ.x += WJ, sJ.y += PJ, sJ.z += xJ, sJ.normalize(), eJ ? ZJ.yV(sJ) : nJ.o.TransformNormalFromFloatsToRef(sJ.x, sJ.y, sJ.z, JJ, ZJ)
      }
      startPositionFunction(JJ, ZJ, cJ, eJ) {
        const sJ = this.radius - (0, RJ.RandomRange)(0, this.radius * this.radiusRange),
          WJ = (0, RJ.RandomRange)(0, 1),
          PJ = (0, RJ.RandomRange)(0, 2 * Math.PI),
          xJ = Math.acos(2 * WJ - 1),
          FJ = sJ * Math.cos(PJ) * Math.sin(xJ),
          iJ = sJ * Math.cos(xJ),
          hJ = sJ * Math.sin(PJ) * Math.sin(xJ);
        eJ ? ZJ.VJJ(FJ, Math.abs(iJ), hJ) : nJ.o.TransformCoordinatesFromFloatsToRef(FJ, Math.abs(iJ), hJ, JJ, ZJ)
      }
      clone() {
        const JJ = new tJ(this.radius, this.directionRandomizer);
        return SJ.b.DeepCopy(this, JJ), JJ
      }
      applyToShader(JJ) {
        JJ.setFloat("radius", this.radius), JJ.setFloat("radiusRange", this.radiusRange), JJ.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(JJ) {
        JJ.addUniform("radius", 1), JJ.addUniform("radiusRange", 1), JJ.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define HEMISPHERICEMITTER"
      }
      getClassName() {
        return "HemisphericParticleEmitter"
      }
      serialize() {
        const JJ = {};
        return JJ.type = this.getClassName(), JJ.radius = this.radius, JJ.radiusRange = this.radiusRange, JJ.directionRandomizer = this.directionRandomizer, JJ
      }
      parse(JJ) {
        this.radius = JJ.radius, this.radiusRange = JJ.radiusRange, this.directionRandomizer = JJ.directionRandomizer
      }
    }
    class gJ {
      constructor() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = JJ, this.radiusRange = ZJ, this.directionRandomizer = cJ
      }
      startDirectionFunction(JJ, ZJ, cJ, eJ) {
        const sJ = cJ.position.subtract(JJ.getTranslation()).normalize(),
          WJ = (0, RJ.RandomRange)(0, this.directionRandomizer),
          PJ = (0, RJ.RandomRange)(0, this.directionRandomizer),
          xJ = (0, RJ.RandomRange)(0, this.directionRandomizer);
        sJ.x += WJ, sJ.y += PJ, sJ.z += xJ, sJ.normalize(), eJ ? ZJ.yV(sJ) : nJ.o.TransformNormalFromFloatsToRef(sJ.x, sJ.y, sJ.z, JJ, ZJ)
      }
      startPositionFunction(JJ, ZJ, cJ, eJ) {
        const sJ = this.radius - (0, RJ.RandomRange)(0, this.radius * this.radiusRange),
          WJ = (0, RJ.RandomRange)(0, 1),
          PJ = (0, RJ.RandomRange)(0, 2 * Math.PI),
          xJ = Math.acos(2 * WJ - 1),
          FJ = sJ * Math.cos(PJ) * Math.sin(xJ),
          iJ = sJ * Math.cos(xJ),
          hJ = sJ * Math.sin(PJ) * Math.sin(xJ);
        eJ ? ZJ.VJJ(FJ, iJ, hJ) : nJ.o.TransformCoordinatesFromFloatsToRef(FJ, iJ, hJ, JJ, ZJ)
      }
      clone() {
        const JJ = new gJ(this.radius, this.directionRandomizer);
        return SJ.b.DeepCopy(this, JJ), JJ
      }
      applyToShader(JJ) {
        JJ.setFloat("radius", this.radius), JJ.setFloat("radiusRange", this.radiusRange), JJ.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(JJ) {
        JJ.addUniform("radius", 1), JJ.addUniform("radiusRange", 1), JJ.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define SPHEREEMITTER"
      }
      getClassName() {
        return "SphereParticleEmitter"
      }
      serialize() {
        const JJ = {};
        return JJ.type = this.getClassName(), JJ.radius = this.radius, JJ.radiusRange = this.radiusRange, JJ.directionRandomizer = this.directionRandomizer, JJ
      }
      parse(JJ) {
        this.radius = JJ.radius, this.radiusRange = JJ.radiusRange, this.directionRandomizer = JJ.directionRandomizer
      }
    }
    class pJ extends gJ {
      constructor() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new nJ.o(0, 1, 0),
          cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new nJ.o(0, 1, 0);
        super(JJ), this.direction1 = ZJ, this.direction2 = cJ
      }
      startDirectionFunction(JJ, ZJ, cJ, eJ) {
        const sJ = (0, RJ.RandomRange)(this.direction1.x, this.direction2.x),
          WJ = (0, RJ.RandomRange)(this.direction1.y, this.direction2.y),
          PJ = (0, RJ.RandomRange)(this.direction1.z, this.direction2.z);
        eJ ? ZJ.VJJ(sJ, WJ, PJ) : nJ.o.TransformNormalFromFloatsToRef(sJ, WJ, PJ, JJ, ZJ)
      }
      clone() {
        const JJ = new pJ(this.radius, this.direction1, this.direction2);
        return SJ.b.DeepCopy(this, JJ), JJ
      }
      applyToShader(JJ) {
        JJ.setFloat("radius", this.radius), JJ.setFloat("radiusRange", this.radiusRange), JJ.setVector3("direction1", this.direction1), JJ.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(JJ) {
        JJ.addUniform("radius", 1), JJ.addUniform("radiusRange", 1), JJ.addUniform("direction1", 3), JJ.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define SPHEREEMITTER\n#define DIRECTEDSPHEREEMITTER"
      }
      getClassName() {
        return "SphereDirectedParticleEmitter"
      }
      serialize() {
        const JJ = super.serialize();
        return JJ.direction1 = this.direction1.gsJ(), JJ.direction2 = this.direction2.gsJ(), JJ
      }
      parse(JJ) {
        super.parse(JJ), nJ.o.FromArrayToRef(JJ.direction1, 0, this.direction1), nJ.o.FromArrayToRef(JJ.direction2, 0, this.direction2)
      }
    }
    var qJ = cJ(40240);
    class jJ {
      get radius() {
        return this._radius
      }
      set radius(JJ) {
        this._radius = JJ, this._buildHeight()
      }
      get angle() {
        return this._angle
      }
      set angle(JJ) {
        this._angle = JJ, this._buildHeight()
      }
      _buildHeight() {
        0 !== this._angle ? this._height = this._radius / Math.tan(this._angle / 2) : this._height = 1
      }
      constructor() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.directionRandomizer = cJ, this.radiusRange = 1, this.heightRange = 1, this.emitFromSpawnPointOnly = !1, this.angle = ZJ, this.radius = JJ
      }
      startDirectionFunction(JJ, ZJ, cJ, eJ) {
        const sJ = cJ.position.subtract(JJ.getTranslation()).normalize(),
          WJ = (0, RJ.RandomRange)(0, this.directionRandomizer),
          PJ = (0, RJ.RandomRange)(0, this.directionRandomizer),
          xJ = (0, RJ.RandomRange)(0, this.directionRandomizer);
        sJ.x += WJ, sJ.y += PJ, sJ.z += xJ, sJ.normalize(), eJ ? ZJ.yV(sJ) : nJ.o.TransformNormalFromFloatsToRef(sJ.x, sJ.y, sJ.z, JJ, ZJ)
      }
      startPositionFunction(JJ, ZJ, cJ, eJ) {
        const sJ = (0, RJ.RandomRange)(0, 2 * Math.PI);
        let WJ;
        this.emitFromSpawnPointOnly ? WJ = 1e-4 : (WJ = (0, RJ.RandomRange)(0, this.heightRange), WJ = 1 - WJ * WJ);
        let PJ = this._radius - (0, RJ.RandomRange)(0, this._radius * this.radiusRange);
        PJ *= WJ;
        const xJ = PJ * Math.sin(sJ),
          FJ = PJ * Math.cos(sJ),
          iJ = WJ * this._height;
        if (eJ) return ZJ.x = xJ, ZJ.y = iJ, void(ZJ.z = FJ);
        nJ.o.TransformCoordinatesFromFloatsToRef(xJ, iJ, FJ, JJ, ZJ)
      }
      clone() {
        const JJ = new jJ(this._radius, this._angle, this.directionRandomizer);
        return SJ.b.DeepCopy(this, JJ), JJ
      }
      applyToShader(JJ) {
        JJ.setFloat2("radius", this._radius, this.radiusRange), JJ.setFloat("coneAngle", this._angle), JJ.setFloat2("height", this._height, this.heightRange), JJ.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(JJ) {
        JJ.addUniform("radius", 2), JJ.addUniform("coneAngle", 1), JJ.addUniform("height", 2), JJ.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        let JJ = "#define CONEEMITTER";
        return this.emitFromSpawnPointOnly && (JJ += "\n#define CONEEMITTERSPAWNPOINT"), JJ
      }
      getClassName() {
        return "ConeParticleEmitter"
      }
      serialize() {
        const JJ = {};
        return JJ.type = this.getClassName(), JJ.radius = this._radius, JJ.angle = this._angle, JJ.directionRandomizer = this.directionRandomizer, JJ.radiusRange = this.radiusRange, JJ.heightRange = this.heightRange, JJ.emitFromSpawnPointOnly = this.emitFromSpawnPointOnly, JJ
      }
      parse(JJ) {
        this.radius = JJ.radius, this.angle = JJ.angle, this.directionRandomizer = JJ.directionRandomizer, this.radiusRange = void 0 !== JJ.radiusRange ? JJ.radiusRange : 1, this.heightRange = void 0 !== JJ.heightRange ? JJ.heightRange : 1, this.emitFromSpawnPointOnly = void 0 !== JJ.emitFromSpawnPointOnly && JJ.emitFromSpawnPointOnly
      }
    }
    class IJ extends jJ {
      constructor() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new nJ.o(0, 1, 0),
          eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new nJ.o(0, 1, 0);
        super(JJ, ZJ), this.direction1 = cJ, this.direction2 = eJ
      }
      startDirectionFunction(JJ, ZJ, cJ, eJ) {
        const sJ = (0, RJ.RandomRange)(this.direction1.x, this.direction2.x),
          WJ = (0, RJ.RandomRange)(this.direction1.y, this.direction2.y),
          PJ = (0, RJ.RandomRange)(this.direction1.z, this.direction2.z);
        eJ ? ZJ.VJJ(sJ, WJ, PJ) : nJ.o.TransformNormalFromFloatsToRef(sJ, WJ, PJ, JJ, ZJ)
      }
      clone() {
        const JJ = new IJ(this.radius, this.angle, this.direction1, this.direction2);
        return SJ.b.DeepCopy(this, JJ), JJ
      }
      applyToShader(JJ) {
        super.applyToShader(JJ), JJ.setVector3("direction1", this.direction1), JJ.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(JJ) {
        super.buildUniformLayout(JJ), JJ.addUniform("direction1", 3), JJ.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CONEEMITTER\n#define DIRECTEDCONEEMITTER"
      }
      getClassName() {
        return "ConeDirectedParticleEmitter"
      }
      serialize() {
        const JJ = super.serialize();
        return JJ.direction1 = this.direction1.gsJ(), JJ.direction2 = this.direction2.gsJ(), JJ
      }
      parse(JJ) {
        super.parse(JJ), nJ.o.FromArrayToRef(JJ.direction1, 0, this.direction1), nJ.o.FromArrayToRef(JJ.direction2, 0, this.direction2)
      }
    }
    class wJ {
      get mesh() {
        return this._mesh
      }
      set mesh(JJ) {
        this._mesh !== JJ && (this._mesh = JJ, JJ ? (this._indices = JJ.cnJ(), this._positions = JJ.getVerticesData(WJ.j.PositionKind), this._normals = JJ.getVerticesData(WJ.j.NormalKind)) : (this._indices = null, this._positions = null, this._normals = null))
      }
      constructor() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this._indices = null, this._positions = null, this._normals = null, this._storedNormal = nJ.o.Zero(), this._mesh = null, this.direction1 = new nJ.o(0, 1, 0), this.direction2 = new nJ.o(0, 1, 0), this.useMeshNormalsForDirection = !0, this.mesh = JJ
      }
      startDirectionFunction(JJ, ZJ, cJ, eJ) {
        if (this.useMeshNormalsForDirection && this._normals) return void nJ.o.TransformNormalToRef(this._storedNormal, JJ, ZJ);
        const sJ = (0, RJ.RandomRange)(this.direction1.x, this.direction2.x),
          WJ = (0, RJ.RandomRange)(this.direction1.y, this.direction2.y),
          PJ = (0, RJ.RandomRange)(this.direction1.z, this.direction2.z);
        eJ ? ZJ.VJJ(sJ, WJ, PJ) : nJ.o.TransformNormalFromFloatsToRef(sJ, WJ, PJ, JJ, ZJ)
      }
      startPositionFunction(JJ, ZJ, cJ, eJ) {
        if (!this._indices || !this._positions) return;
        const sJ = 3 * (Math.random() * (this._indices.length / 3) | 0),
          WJ = Math.random(),
          PJ = Math.random() * (1 - WJ),
          xJ = 1 - WJ - PJ,
          FJ = this._indices[sJ],
          iJ = this._indices[sJ + 1],
          hJ = this._indices[sJ + 2],
          SJ = nJ.k.Jt[0],
          RJ = nJ.k.Jt[1],
          CJ = nJ.k.Jt[2],
          tJ = nJ.k.Jt[3];
        nJ.o.FromArrayToRef(this._positions, 3 * FJ, SJ), nJ.o.FromArrayToRef(this._positions, 3 * iJ, RJ), nJ.o.FromArrayToRef(this._positions, 3 * hJ, CJ), tJ.x = WJ * SJ.x + PJ * RJ.x + xJ * CJ.x, tJ.y = WJ * SJ.y + PJ * RJ.y + xJ * CJ.y, tJ.z = WJ * SJ.z + PJ * RJ.z + xJ * CJ.z, eJ ? ZJ.VJJ(tJ.x, tJ.y, tJ.z) : nJ.o.TransformCoordinatesFromFloatsToRef(tJ.x, tJ.y, tJ.z, JJ, ZJ), this.useMeshNormalsForDirection && this._normals && (nJ.o.FromArrayToRef(this._normals, 3 * FJ, SJ), nJ.o.FromArrayToRef(this._normals, 3 * iJ, RJ), nJ.o.FromArrayToRef(this._normals, 3 * hJ, CJ), this._storedNormal.x = WJ * SJ.x + PJ * RJ.x + xJ * CJ.x, this._storedNormal.y = WJ * SJ.y + PJ * RJ.y + xJ * CJ.y, this._storedNormal.z = WJ * SJ.z + PJ * RJ.z + xJ * CJ.z)
      }
      clone() {
        const JJ = new wJ(this.mesh);
        return SJ.b.DeepCopy(this, JJ), JJ
      }
      applyToShader(JJ) {
        JJ.setVector3("direction1", this.direction1), JJ.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(JJ) {
        JJ.addUniform("direction1", 3), JJ.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return ""
      }
      getClassName() {
        return "MeshParticleEmitter"
      }
      serialize() {
        const JJ = {};
        return JJ.type = this.getClassName(), JJ.direction1 = this.direction1.gsJ(), JJ.direction2 = this.direction2.gsJ(), JJ.meshId = this.mesh?.id, JJ.useMeshNormalsForDirection = this.useMeshNormalsForDirection, JJ
      }
      parse(JJ, ZJ) {
        nJ.o.FromArrayToRef(JJ.direction1, 0, this.direction1), nJ.o.FromArrayToRef(JJ.direction2, 0, this.direction2), JJ.meshId && ZJ && (this.mesh = ZJ.getLastMeshById(JJ.meshId)), this.useMeshNormalsForDirection = JJ.useMeshNormalsForDirection
      }
    }
    class LJ {
      get targetStopDuration() {
        return this._targetStopDuration
      }
      set targetStopDuration(JJ) {
        this._targetStopDuration !== JJ && (this._targetStopDuration = JJ)
      }
      get isNodeGenerated() {
        return !1
      }
      get noiseTexture() {
        return this._noiseTexture
      }
      set noiseTexture(JJ) {
        this._noiseTexture !== JJ && (this._noiseTexture = JJ, this._reset())
      }
      get attractors() {
        return this._attractors.slice(0)
      }
      addAttractor(JJ) {
        this._attractors.push(JJ)
      }
      removeAttractor(JJ) {
        const ZJ = this._attractors.indexOf(JJ); - 1 !== ZJ && this._attractors.splice(ZJ, 1)
      }
      get _isAnimationSheetEnabled() {
        return this._animationSheetEnabled
      }
      set _isAnimationSheetEnabled(JJ) {
        this._animationSheetEnabled !== JJ && (this._animationSheetEnabled = JJ)
      }
      get isAnimationSheetEnabled() {
        return this._isAnimationSheetEnabled
      }
      set isAnimationSheetEnabled(JJ) {
        this._isAnimationSheetEnabled != JJ && (this._isAnimationSheetEnabled = JJ, this._reset())
      }
      get useLogarithmicDepth() {
        return this._useLogarithmicDepth
      }
      set useLogarithmicDepth(JJ) {
        this._useLogarithmicDepth = JJ && this.rM().TC().getCaps().fragmentDepthSupported
      }
      rM() {
        return this._scene
      }
      _hasTargetStopDurationDependantGradient() {
        return this._startSizeGradients && this._startSizeGradients.length > 0 || this._emitRateGradients && this._emitRateGradients.length > 0 || this._lifeTimeGradients && this._lifeTimeGradients.length > 0
      }
      _setEngineBasedOnBlendMode(JJ) {
        switch (JJ) {
          case LJ.BLENDMODE_MULTIPLYADD:
            return;
          case LJ.BLENDMODE_ADD:
            JJ = 1;
            break;
          case LJ.BLENDMODE_ONEONE:
            JJ = 6;
            break;
          case LJ.BLENDMODE_STANDARD:
            JJ = 2;
            break;
          case LJ.BLENDMODE_MULTIPLY:
            JJ = 4;
            break;
          case LJ.BLENDMODE_SUBTRACT:
            JJ = 3
        }
        this._engine.setAlphaMode(JJ)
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
      addEmitRateGradient(JJ, ZJ, cJ) {
        return this._emitRateGradients || (this._emitRateGradients = []), this._addFactorGradient(this._emitRateGradients, JJ, ZJ, cJ), this
      }
      removeEmitRateGradient(JJ) {
        return this._removeFactorGradient(this._emitRateGradients, JJ), this
      }
      get direction1() {
        return this.particleEmitterType.direction1 ? this.particleEmitterType.direction1 : nJ.o.Zero()
      }
      set direction1(JJ) {
        this.particleEmitterType.direction1 && (this.particleEmitterType.direction1 = JJ)
      }
      get direction2() {
        return this.particleEmitterType.direction2 ? this.particleEmitterType.direction2 : nJ.o.Zero()
      }
      set direction2(JJ) {
        this.particleEmitterType.direction2 && (this.particleEmitterType.direction2 = JJ)
      }
      get minEmitBox() {
        return this.particleEmitterType.minEmitBox ? this.particleEmitterType.minEmitBox : nJ.o.Zero()
      }
      set minEmitBox(JJ) {
        this.particleEmitterType.minEmitBox && (this.particleEmitterType.minEmitBox = JJ)
      }
      get maxEmitBox() {
        return this.particleEmitterType.maxEmitBox ? this.particleEmitterType.maxEmitBox : nJ.o.Zero()
      }
      set maxEmitBox(JJ) {
        this.particleEmitterType.maxEmitBox && (this.particleEmitterType.maxEmitBox = JJ)
      }
      get billboardMode() {
        return this._billboardMode
      }
      set billboardMode(JJ) {
        this._billboardMode !== JJ && (this._billboardMode = JJ, this._reset())
      }
      get isBillboardBased() {
        return this._isBillboardBased
      }
      set isBillboardBased(JJ) {
        this._isBillboardBased !== JJ && (this._isBillboardBased = JJ, this._reset())
      }
      get imageProcessingConfiguration() {
        return this._imageProcessingConfiguration
      }
      set imageProcessingConfiguration(JJ) {
        this._attachImageProcessingConfiguration(JJ)
      }
      _attachImageProcessingConfiguration(JJ) {
        JJ !== this._imageProcessingConfiguration && (!JJ && this._scene ? this._imageProcessingConfiguration = this._scene.imageProcessingConfiguration : this._imageProcessingConfiguration = JJ)
      }
      _reset() {}
      _addFactorGradient(JJ, ZJ, cJ, sJ) {
        const nJ = new eJ.m(ZJ, cJ, sJ);
        JJ.push(nJ), JJ.sort(((JJ, ZJ) => JJ.gradient < ZJ.gradient ? -1 : JJ.gradient > ZJ.gradient ? 1 : 0))
      }
      _removeFactorGradient(JJ, ZJ) {
        if (!JJ) return;
        let cJ = 0;
        for (const eJ of JJ) {
          if (eJ.gradient === ZJ) {
            JJ.splice(cJ, 1);
            break
          }
          cJ++
        }
      }
      _removeGradientAndTexture(JJ, ZJ, cJ) {
        if (!ZJ) return this;
        let eJ = 0;
        for (const sJ of ZJ) {
          if (sJ.gradient === JJ) {
            ZJ.splice(eJ, 1);
            break
          }
          eJ++
        }
        return cJ && cJ.dispose(), this
      }
      constructor(JJ) {
        this.animations = [], this.renderingGroupId = 0, this.emitter = nJ.o.Zero(), this.emitRate = 10, this.manualEmitCount = -1, this.updateSpeed = .01, this._targetStopDuration = 0, this.disposeOnStop = !1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minSize = 1, this.maxSize = 1, this.minScaleX = 1, this.maxScaleX = 1, this.minScaleY = 1, this.maxScaleY = 1, this.minInitialRotation = 0, this.maxInitialRotation = 0, this.minAngularSpeed = 0, this.maxAngularSpeed = 0, this.layerMask = 268435455, this.customShader = null, this.preventAutoStart = !1, this.applyFog = !1, this._wasDispatched = !1, this._rootUrl = "", this.noiseStrength = new nJ.o(10, 10, 10), this._attractors = [], this.onAnimationEnd = null, this.blendMode = LJ.BLENDMODE_ONEONE, this.forceDepthWrite = !1, this.preWarmCycles = 0, this.preWarmStepOffset = 1, this.spriteCellChangeSpeed = 1, this.startSpriteCellID = 0, this.endSpriteCellID = 0, this.spriteCellWidth = 0, this.spriteCellHeight = 0, this.spriteCellLoop = !0, this.spriteRandomStartCell = !1, this.translationPivot = new nJ.n(0, 0), this._animationSheetEnabled = !1, this.beginAnimationOnStart = !1, this.beginAnimationFrom = 0, this.beginAnimationTo = 60, this.beginAnimationLoop = !1, this.worldOffset = new nJ.o(0, 0, 0), this._useLogarithmicDepth = !1, this.gravity = nJ.o.Zero(), this._colorGradients = null, this._sizeGradients = null, this._lifeTimeGradients = null, this._angularSpeedGradients = null, this._velocityGradients = null, this._limitVelocityGradients = null, this._dragGradients = null, this._emitRateGradients = null, this._startSizeGradients = null, this._rampGradients = null, this._colorRemapGradients = null, this._alphaRemapGradients = null, this.startDelay = 0, this.limitVelocityDamping = .4, this.color1 = new iJ.f(1, 1, 1, 1), this.color2 = new iJ.f(1, 1, 1, 1), this.colorDead = new iJ.f(0, 0, 0, 1), this.textureMask = new iJ.f(1, 1, 1, 1), this._isSubEmitter = !1, this._billboardMode = 7, this._isBillboardBased = !0, this._imageProcessingConfigurationDefines = new FJ.d, this.id = JJ, this.name = JJ
      }
      createPointEmitter(JJ, ZJ) {
        const cJ = function(JJ, ZJ) {
          const cJ = new CJ;
          return cJ.direction1 = JJ, cJ.direction2 = ZJ, cJ
        }(JJ, ZJ);
        return this.particleEmitterType = cJ, cJ
      }
      createHemisphericEmitter() {
        const JJ = function() {
          return new tJ(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = JJ, JJ
      }
      createSphereEmitter() {
        const JJ = function() {
          return new gJ(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = JJ, JJ
      }
      createDirectedSphereEmitter() {
        const JJ = function() {
          let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new nJ.o(0, 1, 0),
            cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new nJ.o(0, 1, 0);
          return new pJ(JJ, ZJ, cJ)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new nJ.o(0, 1, 0), arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new nJ.o(0, 1, 0));
        return this.particleEmitterType = JJ, JJ
      }
      createCylinderEmitter() {
        const JJ = function() {
          let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
            cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
          return new qJ.g(JJ, ZJ, cJ, eJ)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
        return this.particleEmitterType = JJ, JJ
      }
      createDirectedCylinderEmitter() {
        const JJ = function() {
          let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
            cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new nJ.o(0, 1, 0),
            sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new nJ.o(0, 1, 0);
          return new qJ.e(JJ, ZJ, cJ, eJ, sJ)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new nJ.o(0, 1, 0), arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new nJ.o(0, 1, 0));
        return this.particleEmitterType = JJ, JJ
      }
      createConeEmitter() {
        const JJ = function() {
          let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4;
          return new jJ(JJ, ZJ)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4);
        return this.particleEmitterType = JJ, JJ
      }
      createDirectedConeEmitter() {
        const JJ = function() {
          let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4,
            cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new nJ.o(0, 1, 0),
            eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new nJ.o(0, 1, 0);
          return new IJ(JJ, ZJ, cJ, eJ)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new nJ.o(0, 1, 0), arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new nJ.o(0, 1, 0));
        return this.particleEmitterType = JJ, JJ
      }
      createBoxEmitter(JJ, ZJ, cJ, eJ) {
        const sJ = new hJ.b;
        return this.particleEmitterType = sJ, this.direction1 = JJ, this.direction2 = ZJ, this.minEmitBox = cJ, this.maxEmitBox = eJ, sJ
      }
      createMeshEmitter() {
        const JJ = function() {
          return new wJ(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null);
        return this.particleEmitterType = JJ, JJ
      }
    }
    LJ.BLENDMODE_ONEONE = 0, LJ.BLENDMODE_STANDARD = 1, LJ.BLENDMODE_ADD = 2, LJ.BLENDMODE_MULTIPLY = 3, LJ.BLENDMODE_MULTIPLYADD = 4, LJ.BLENDMODE_SUBTRACT = -1;
    class AJ {
      constructor() {
        this.attachedSubEmitters = null, this.currentColor1 = new iJ.f(0, 0, 0, 0), this.currentColor2 = new iJ.f(0, 0, 0, 0), this.currentSize1 = 0, this.currentSize2 = 0, this.currentAngularSpeed1 = 0, this.currentAngularSpeed2 = 0, this.currentVelocity1 = 0, this.currentVelocity2 = 0, this.scaledDirection = nJ.o.Zero(), this.currentLimitVelocity1 = 0, this.currentLimitVelocity2 = 0, this.currentDrag1 = 0, this.currentDrag2 = 0
      }
      reset() {
        this.currentColorGradient = null, this.currentSizeGradient = null, this.currentAngularSpeedGradient = null, this.currentVelocityGradient = null, this.currentLimitVelocityGradient = null, this.currentDragGradient = null, this.randomCellOffset = void 0, this.randomNoiseCoordinates1 = null, this.randomNoiseCoordinates2 = null
      }
    }
    class bJ {
      constructor(JJ) {
        this.particleSystem = JJ, this.position = nJ.o.Zero(), this.direction = nJ.o.Zero(), this.color = new iJ.f(0, 0, 0, 0), this.colorStep = new iJ.f(0, 0, 0, 0), this.initialColor = new iJ.f(0, 0, 0, 0), this.colorDead = new iJ.f(0, 0, 0, 0), this.lifeTime = 1, this.age = 0, this.size = 0, this.scale = new nJ.n(1, 1), this.angle = 0, this.angularSpeed = 0, this.cellIndex = 0, this.metadata = null, this._properties = new AJ, this.id = bJ._Count++, this.particleSystem.isAnimationSheetEnabled && this._updateCellInfoFromSystem()
      }
      _updateCellInfoFromSystem() {
        this.cellIndex = this.particleSystem.startSpriteCellID
      }
      updateCellIndex() {
        let JJ = this.age,
          ZJ = this.particleSystem.spriteCellChangeSpeed;
        this.particleSystem.spriteRandomStartCell && (void 0 === this._properties.randomCellOffset && (this._properties.randomCellOffset = Math.random() * this.lifeTime), 0 === ZJ ? (ZJ = 1, JJ = this._properties.randomCellOffset) : JJ += this._properties.randomCellOffset);
        const cJ = this._properties.initialEndSpriteCellId - this._properties.initialStartSpriteCellId + 1;
        let eJ;
        eJ = this._properties.initialSpriteCellLoop ? (0, RJ.Clamp)(JJ * ZJ % this.lifeTime / this.lifeTime) : (0, RJ.Clamp)(JJ * ZJ / this.lifeTime), this.cellIndex = this._properties.initialStartSpriteCellId + eJ * cJ | 0
      }
      _inheritParticleInfoToSubEmitter(JJ) {
        if (JJ.particleSystem.emitter.position) {
          const ZJ = JJ.particleSystem.emitter;
          if (ZJ.position.yV(this.position), JJ.inheritDirection) {
            const JJ = nJ.k.Jt[0];
            this.direction.normalizeToRef(JJ), ZJ.setDirection(JJ, 0, Math.PI / 2)
          }
        } else {
          JJ.particleSystem.emitter.yV(this.position)
        }
        this.direction.scaleToRef(JJ.inheritedVelocityAmount / 2, nJ.k.Jt[0]), JJ.particleSystem._inheritedVelocityOffset.yV(nJ.k.Jt[0])
      }
      _inheritParticleInfoToSubEmitters() {
        if (this._properties.attachedSubEmitters && this._properties.attachedSubEmitters.length > 0)
          for (const JJ of this._properties.attachedSubEmitters) this._inheritParticleInfoToSubEmitter(JJ)
      }
      _reset() {
        this._properties.onReset && this._properties.onReset(), this.age = 0, this.id = bJ._Count++, this._properties.reset(), this.metadata = null, this.cellIndex = this.particleSystem.startSpriteCellID
      }
      copyTo(JJ) {
        JJ.position.yV(this.position), this._properties.initialDirection ? JJ._properties.initialDirection ? JJ._properties.initialDirection.yV(this._properties.initialDirection) : JJ._properties.initialDirection = this._properties.initialDirection.clone() : JJ._properties.initialDirection = null, JJ.direction.yV(this.direction), this._properties.localPosition && (JJ._properties.localPosition ? JJ._properties.localPosition.yV(this._properties.localPosition) : JJ._properties.localPosition = this._properties.localPosition.clone()), JJ.color.yV(this.color), JJ.colorStep.yV(this.colorStep), JJ.initialColor.yV(this.initialColor), JJ.colorDead.yV(this.colorDead), JJ.lifeTime = this.lifeTime, JJ.age = this.age, JJ._properties.randomCellOffset = this._properties.randomCellOffset, JJ.size = this.size, JJ.scale.yV(this.scale), JJ.angle = this.angle, JJ.angularSpeed = this.angularSpeed, JJ.particleSystem = this.particleSystem, JJ.cellIndex = this.cellIndex, JJ.id = this.id, JJ._properties.attachedSubEmitters = this._properties.attachedSubEmitters, this._properties.currentColorGradient && (JJ._properties.currentColorGradient = this._properties.currentColorGradient, JJ._properties.currentColor1.yV(this._properties.currentColor1), JJ._properties.currentColor2.yV(this._properties.currentColor2)), this._properties.currentSizeGradient && (JJ._properties.currentSizeGradient = this._properties.currentSizeGradient, JJ._properties.currentSize1 = this._properties.currentSize1, JJ._properties.currentSize2 = this._properties.currentSize2), this._properties.currentAngularSpeedGradient && (JJ._properties.currentAngularSpeedGradient = this._properties.currentAngularSpeedGradient, JJ._properties.currentAngularSpeed1 = this._properties.currentAngularSpeed1, JJ._properties.currentAngularSpeed2 = this._properties.currentAngularSpeed2), this._properties.currentVelocityGradient && (JJ._properties.currentVelocityGradient = this._properties.currentVelocityGradient, JJ._properties.currentVelocity1 = this._properties.currentVelocity1, JJ._properties.currentVelocity2 = this._properties.currentVelocity2), this._properties.currentLimitVelocityGradient && (JJ._properties.currentLimitVelocityGradient = this._properties.currentLimitVelocityGradient, JJ._properties.currentLimitVelocity1 = this._properties.currentLimitVelocity1, JJ._properties.currentLimitVelocity2 = this._properties.currentLimitVelocity2), this._properties.currentDragGradient && (JJ._properties.currentDragGradient = this._properties.currentDragGradient, JJ._properties.currentDrag1 = this._properties.currentDrag1, JJ._properties.currentDrag2 = this._properties.currentDrag2), this.particleSystem.isAnimationSheetEnabled && (JJ._properties.initialStartSpriteCellId = this._properties.initialStartSpriteCellId, JJ._properties.initialEndSpriteCellId = this._properties.initialEndSpriteCellId, JJ._properties.initialSpriteCellLoop = this._properties.initialSpriteCellLoop), this.particleSystem.useRampGradients && (JJ.remapData && this.remapData ? JJ.remapData.yV(this.remapData) : JJ.remapData = new nJ.r(0, 0, 0, 0)), this._properties.randomNoiseCoordinates1 && this._properties.randomNoiseCoordinates2 && (JJ._properties.randomNoiseCoordinates1 && JJ._properties.randomNoiseCoordinates2 ? (JJ._properties.randomNoiseCoordinates1.yV(this._properties.randomNoiseCoordinates1), JJ._properties.randomNoiseCoordinates2.yV(this._properties.randomNoiseCoordinates2)) : (JJ._properties.randomNoiseCoordinates1 = this._properties.randomNoiseCoordinates1.clone(), JJ._properties.randomNoiseCoordinates2 = this._properties.randomNoiseCoordinates2.clone())), JJ.metadata = this.metadata
      }
    }
    bJ._Count = 0;
    var EJ = cJ(43060);
    class HJ {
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
      constructor(JJ, ZJ, cJ, eJ) {
        if (this._events = new Array, this._currentFrame = 0, this._originalValue = new Array, this._originalBlendValue = null, this._offsetsCache = {}, this._highLimitsCache = {}, this._stopped = !1, this._blendingFactor = 0, this._currentValue = null, this._currentActiveTarget = null, this._directTarget = null, this._targetPath = "", this._weight = 1, this._absoluteFrameOffset = 0, this._previousElapsedTime = 0, this._yoyoDirection = 1, this._previousAbsoluteFrame = 0, this._playbackFrom = 0, this._playbackTo = 0, this._playbackFrames = 0, this._playbackProgress = 0, this._playbackSyncRoot = null, this._playbackJumped = !1, this._playbackSyncMasterPlayed = 0, this._playbackSyncMasterFrame = 0, this._targetIsArray = !1, this._coreRuntimeAnimation = null, this._animation = ZJ, this.mh = JJ, this._scene = cJ, this._host = eJ, this._activeTargets = [], ZJ._runtimeAnimations.push(this), this._animationState = {
            key: 0,
            repeatCount: 0,
            gc: this._getCorrectLoopMode()
          }, this._animation.dataType === EJ.b.ANIMATIONTYPE_MATRIX && (this._animationState.workValue = nJ.e.Zero()), this._keys = this._animation.getKeys(), this._minFrame = this._keys[0].frame, this._maxFrame = this._keys[this._keys.length - 1].frame, 0 !== this._minFrame) {
          const JJ = {
            frame: 0,
            value: this._keys[0].value
          };
          this._keys.splice(0, 0, JJ)
        }
        if (this.mh instanceof Array) {
          let JJ = 0;
          for (const ZJ of this.mh) this._preparePath(ZJ, JJ), this._getOriginalValues(JJ), JJ++;
          this._targetIsArray = !0
        } else this._preparePath(this.mh), this._getOriginalValues(), this._targetIsArray = !1, this._directTarget = this._activeTargets[0];
        const sJ = ZJ.getEvents();
        if (sJ && sJ.length > 0)
          for (const nJ of sJ) this._events.push(nJ._clone());
        this._enableBlending = JJ && JJ.animationPropertiesOverride ? JJ.animationPropertiesOverride.enableBlending : this._animation.enableBlending
      }
      _preparePath(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const cJ = this._animation.targetPropertyPath;
        if (cJ.length > 1) {
          let eJ = JJ;
          for (let JJ = 0; JJ < cJ.length - 1; JJ++) {
            const ZJ = cJ[JJ];
            if (eJ = eJ[ZJ], void 0 === eJ) throw new Error(`Invalid property (${ZJ}) in property path (${cJ.join(".")})`)
          }
          this._targetPath = cJ[cJ.length - 1], this._activeTargets[ZJ] = eJ
        } else this._targetPath = cJ[0], this._activeTargets[ZJ] = JJ;
        if (void 0 === this._activeTargets[ZJ][this._targetPath]) throw new Error(`Invalid property (${this._targetPath}) in property path (${cJ.join(".")})`)
      }
      get animation() {
        return this._animation
      }
      reset() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
          if (this.mh instanceof Array) {
            let JJ = 0;
            for (const ZJ of this.mh) void 0 !== this._originalValue[JJ] && this._setValue(ZJ, this._activeTargets[JJ], this._originalValue[JJ], -1, JJ), JJ++
          } else void 0 !== this._originalValue[0] && this._setValue(this.mh, this._directTarget, this._originalValue[0], -1, 0);
        this._offsetsCache = {}, this._highLimitsCache = {}, this._currentFrame = 0, this._blendingFactor = 0;
        for (let JJ = 0; JJ < this._events.length; JJ++) this._events[JJ].isDone = !1
      }
      isStopped() {
        return this._stopped
      }
      dispose() {
        const JJ = this._animation.runtimeAnimations.indexOf(this);
        JJ > -1 && this._animation.runtimeAnimations.splice(JJ, 1)
      }
      setValue(JJ, ZJ) {
        if (this._targetIsArray)
          for (let cJ = 0; cJ < this.mh.length; cJ++) {
            const eJ = this.mh[cJ];
            this._setValue(eJ, this._activeTargets[cJ], JJ, ZJ, cJ)
          } else this._setValue(this.mh, this._directTarget, JJ, ZJ, 0)
      }
      _getOriginalValues() {
        let JJ, ZJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        const cJ = this._activeTargets[ZJ];
        if (EJ.b.InheritOriginalValueFromActiveAnimations) {
          const JJ = this._scene._activeAnimatables;
          for (let eJ = 0; eJ < JJ.length; eJ++) {
            const sJ = JJ[eJ]._runtimeAnimations;
            for (let JJ = 0; JJ < sJ.length; JJ++) {
              const eJ = sJ[JJ];
              if (eJ !== this && eJ._targetPath === this._targetPath)
                for (let JJ = 0; JJ < eJ._activeTargets.length; JJ++)
                  if (eJ._activeTargets[JJ] === cJ && void 0 !== eJ._originalValue[JJ]) return void(eJ._originalValue[JJ] && eJ._originalValue[JJ].clone ? this._originalValue[ZJ] = eJ._originalValue[JJ].clone() : this._originalValue[ZJ] = eJ._originalValue[JJ])
            }
          }
        }
        JJ = cJ.getLocalMatrix && "_matrix" === this._targetPath ? cJ.getLocalMatrix() : cJ[this._targetPath], JJ && JJ.clone ? this._originalValue[ZJ] = JJ.clone() : this._originalValue[ZJ] = JJ
      }
      _registerTargetForLateAnimationBinding(JJ, ZJ) {
        const cJ = JJ.target;
        this._scene._registeredForLateAnimationBindings.pushNoDuplicate(cJ), cJ._lateAnimationHolders || (cJ._lateAnimationHolders = {}), cJ._lateAnimationHolders[JJ.targetPath] || (cJ._lateAnimationHolders[JJ.targetPath] = {
          totalWeight: 0,
          totalAdditiveWeight: 0,
          animations: [],
          additiveAnimations: [],
          originalValue: ZJ
        }), JJ.isAdditive ? (cJ._lateAnimationHolders[JJ.targetPath].additiveAnimations.push(JJ), cJ._lateAnimationHolders[JJ.targetPath].totalAdditiveWeight += JJ.weight) : (cJ._lateAnimationHolders[JJ.targetPath].animations.push(JJ), cJ._lateAnimationHolders[JJ.targetPath].totalWeight += JJ.weight)
      }
      _setValue(JJ, ZJ, cJ, eJ, sJ) {
        const WJ = this._scene._animationWrites,
          PJ = this._scene._animationWriteCount++;
        let xJ = WJ[PJ];
        if (xJ || (xJ = WJ[PJ] = {
            runtimeAnimation: this,
            target: JJ,
            weight: eJ,
            additive: !1,
            blendingFactor: 1,
            lg: !1
          }), xJ.runtimeAnimation = this, xJ.target = JJ, xJ.weight = eJ, xJ.additive = this.isAdditive, xJ.lg = !1, this._currentActiveTarget = ZJ, this._weight = eJ, this._enableBlending && this._blendingFactor <= 1) {
          if (!this._originalBlendValue) {
            const JJ = ZJ[this._targetPath];
            JJ.clone ? this._originalBlendValue = JJ.clone() : this._originalBlendValue = JJ
          }
          this._originalBlendValue.m ? EJ.b.AllowMatrixDecomposeForInterpolation ? this._currentValue ? nJ.e.DecomposeLerpToRef(this._originalBlendValue, cJ, this._blendingFactor, this._currentValue) : this._currentValue = nJ.e.DecomposeLerp(this._originalBlendValue, cJ, this._blendingFactor) : this._currentValue ? nJ.e.LerpToRef(this._originalBlendValue, cJ, this._blendingFactor, this._currentValue) : this._currentValue = nJ.e.Lerp(this._originalBlendValue, cJ, this._blendingFactor) : this._currentValue = EJ.b._UniversalLerp(this._originalBlendValue, cJ, this._blendingFactor);
          const eJ = JJ && JJ.animationPropertiesOverride ? JJ.animationPropertiesOverride.blendingSpeed : this._animation.blendingSpeed;
          xJ.blendingFactor = this._blendingFactor, this._blendingFactor += eJ
        } else xJ.blendingFactor = 1, this._currentValue ? this._currentValue.yV ? this._currentValue.yV(cJ) : this._currentValue = cJ : this._currentValue = cJ?.clone ? cJ.clone() : cJ; - 1 !== eJ ? this._registerTargetForLateAnimationBinding(this, this._originalValue[sJ]) : this._animationState.gc === EJ.b.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT ? this._currentValue.addToRef ? this._currentValue.addToRef(this._originalValue[sJ], ZJ[this._targetPath]) : ZJ[this._targetPath] = this._originalValue[sJ] + this._currentValue : ZJ[this._targetPath] = this._currentValue, JJ.jcJ && JJ.jcJ(this._animation.targetProperty)
      }
      _getCorrectLoopMode() {
        if (this.mh && this.mh.animationPropertiesOverride) {
          return "MorphTarget" === this.mh.getClassName?.() && null == this.mh._animationPropertiesOverride ? this._animation.gc : this.mh.animationPropertiesOverride.gc
        }
        return this._animation.gc
      }
      goToFrame(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        const cJ = this._animation.getKeys();
        JJ < cJ[0].frame ? JJ = cJ[0].frame : JJ > cJ[cJ.length - 1].frame && (JJ = cJ[cJ.length - 1].frame);
        const eJ = this._events;
        if (eJ.length)
          for (let nJ = 0; nJ < eJ.length; nJ++) eJ[nJ].onlyOnce || (eJ[nJ].isDone = eJ[nJ].frame < JJ);
        this._currentFrame = JJ;
        const sJ = this._animation._interpolate(JJ, this._animationState);
        this.setValue(sJ, ZJ)
      }
      _prepareForSpeedRatioChange(JJ) {
        const ZJ = this._previousElapsedTime * (this._animation.framePerSecond * JJ) / 1e3;
        this._absoluteFrameOffset = this._previousAbsoluteFrame - ZJ
      }
      animate(JJ, ZJ, cJ, eJ, sJ) {
        let nJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : -1;
        const WJ = this._animation,
          PJ = WJ.targetPropertyPath;
        if (!PJ || PJ.length < 1) return this._stopped = !0, !1;
        let xJ, FJ = !0;
        const iJ = this._events;
        let hJ;
        if (this._coreRuntimeAnimation) hJ = cJ - ZJ, xJ = this._coreRuntimeAnimation.currentFrame, this._currentFrame = xJ, this._animationState.repeatCount = this._coreRuntimeAnimation._animationState.repeatCount, this._animationState.highLimitValue = this._coreRuntimeAnimation._animationState.highLimitValue, this._animationState.offsetValue = this._coreRuntimeAnimation._animationState.offsetValue, this._playbackFrom = this._coreRuntimeAnimation._playbackFrom, this._playbackTo = this._coreRuntimeAnimation._playbackTo, this._playbackFrames = this._coreRuntimeAnimation._playbackFrames, this._playbackProgress = this._coreRuntimeAnimation._playbackProgress, this._playbackJumped = this._coreRuntimeAnimation._playbackJumped, this._playbackSyncRoot = this._coreRuntimeAnimation._playbackSyncRoot;
        else {
          let nJ;
          (ZJ < this._minFrame || ZJ > this._maxFrame) && (ZJ = this._minFrame), (cJ < this._minFrame || cJ > this._maxFrame) && (cJ = this._maxFrame), hJ = cJ - ZJ;
          let PJ = JJ * (WJ.framePerSecond * sJ) / 1e3 + this._absoluteFrameOffset,
            SJ = 0,
            RJ = !1;
          const CJ = eJ && this._animationState.gc === EJ.b.ANIMATIONLOOPMODE_YOYO;
          if (CJ) {
            const JJ = (PJ - ZJ) / hJ,
              cJ = Math.sin(JJ * Math.PI);
            PJ = Math.abs(cJ) * hJ + ZJ;
            const eJ = cJ >= 0 ? 1 : -1;
            this._yoyoDirection !== eJ && (RJ = !0), this._yoyoDirection = eJ
          }
          if (this._previousElapsedTime = JJ, this._previousAbsoluteFrame = PJ, !eJ && cJ >= ZJ && (PJ >= hJ && sJ > 0 || PJ <= 0 && sJ < 0)) FJ = !1, SJ = WJ.evaluate(cJ);
          else if (!eJ && ZJ >= cJ && (PJ <= hJ && sJ < 0 || PJ >= 0 && sJ > 0)) FJ = !1, SJ = WJ.evaluate(ZJ);
          else if (this._animationState.gc !== EJ.b.ANIMATIONLOOPMODE_CYCLE) {
            const JJ = cJ.toString() + ZJ.toString();
            if (!this._offsetsCache[JJ]) {
              this._animationState.repeatCount = 0, this._animationState.gc = EJ.b.ANIMATIONLOOPMODE_CYCLE;
              const eJ = WJ._interpolate(ZJ, this._animationState),
                sJ = WJ._interpolate(cJ, this._animationState);
              switch (this._animationState.gc = this._getCorrectLoopMode(), WJ.dataType) {
                case EJ.b.ANIMATIONTYPE_FLOAT:
                  this._offsetsCache[JJ] = sJ - eJ;
                  break;
                case EJ.b.ANIMATIONTYPE_QUATERNION:
                case EJ.b.ANIMATIONTYPE_VECTOR3:
                case EJ.b.ANIMATIONTYPE_VECTOR2:
                case EJ.b.ANIMATIONTYPE_SIZE:
                case EJ.b.ANIMATIONTYPE_COLOR3:
                case EJ.b.ANIMATIONTYPE_COLOR4:
                  this._offsetsCache[JJ] = sJ.subtract(eJ)
              }
              this._highLimitsCache[JJ] = sJ
            }
            SJ = this._highLimitsCache[JJ], nJ = this._offsetsCache[JJ]
          }
          if (void 0 === nJ) switch (WJ.dataType) {
            case EJ.b.ANIMATIONTYPE_FLOAT:
              nJ = 0;
              break;
            case EJ.b.ANIMATIONTYPE_QUATERNION:
              nJ = EJ.l;
              break;
            case EJ.b.ANIMATIONTYPE_VECTOR3:
              nJ = EJ.s;
              break;
            case EJ.b.ANIMATIONTYPE_VECTOR2:
              nJ = EJ.q;
              break;
            case EJ.b.ANIMATIONTYPE_SIZE:
              nJ = EJ.o;
              break;
            case EJ.b.ANIMATIONTYPE_COLOR3:
              nJ = EJ.f;
              break;
            case EJ.b.ANIMATIONTYPE_COLOR4:
              nJ = EJ.i
          }
          const tJ = this._host ? this._host.syncRoot : null;
          let gJ, pJ = this._playbackFrames,
            qJ = !1;
          if (tJ) {
            const JJ = tJ.toFrame - tJ.fromFrame,
              cJ = tJ.masterFrame,
              eJ = (cJ - tJ.fromFrame) / JJ;
            xJ = ZJ + hJ * eJ;
            const sJ = tJ.getAnimations()[0];
            if (sJ && 0 !== JJ) {
              const JJ = hJ * eJ,
                ZJ = sJ._playbackTo - sJ._playbackFrom;
              if (0 !== ZJ && sJ._playbackFrom <= tJ.fromFrame && sJ._playbackTo >= tJ.toFrame) {
                pJ = hJ * Math.round((sJ._playbackFrames - (sJ._currentFrame - sJ._playbackFrom)) / ZJ) + JJ
              } else qJ = (cJ - this._playbackSyncMasterFrame) * (sJ._playbackFrames - this._playbackSyncMasterPlayed) < 0, pJ = JJ;
              qJ = qJ || sJ._playbackJumped, this._playbackSyncMasterPlayed = sJ._playbackFrames, this._playbackSyncMasterFrame = cJ
            }
          } else xJ = PJ > 0 && ZJ > cJ || PJ < 0 && ZJ < cJ ? FJ && 0 !== hJ ? cJ + PJ % hJ : ZJ : FJ && 0 !== hJ ? ZJ + PJ % hJ : cJ;
          if (!CJ && (sJ > 0 && this.currentFrame > xJ || sJ < 0 && this.currentFrame < xJ) || CJ && RJ) {
            this._onLoop();
            for (let JJ = 0; JJ < iJ.length; JJ++) iJ[JJ].onlyOnce || (iJ[JJ].isDone = !1);
            this._animationState.key = sJ > 0 ? 0 : WJ.getKeys().length - 1
          }
          if (this._currentFrame = xJ, this._animationState.repeatCount = 0 === hJ ? 0 : PJ / hJ | 0, this._animationState.highLimitValue = SJ, this._animationState.offsetValue = nJ, this._playbackFrom = ZJ, this._playbackTo = cJ, this._playbackJumped = qJ, this._playbackSyncRoot = tJ, tJ) gJ = pJ;
          else if (FJ) gJ = CJ ? xJ === ZJ && PJ === cJ ? hJ : xJ - ZJ : PJ;
          else {
            const JJ = 0 !== hJ ? Math.floor(this._playbackFrames / hJ) : 0;
            gJ = (xJ === cJ ? JJ + 1 : JJ) * hJ
          }
          this._playbackFrames = gJ, this._playbackProgress = this._animationState.gc === EJ.b.ANIMATIONLOOPMODE_CONSTANT && this._animationState.repeatCount > 0 ? hJ : gJ
        }
        const SJ = WJ._interpolate(xJ, this._animationState);
        if (this.setValue(SJ, nJ), iJ.length)
          for (let RJ = 0; RJ < iJ.length; RJ++)
            if (hJ >= 0 && xJ >= iJ[RJ].frame && iJ[RJ].frame >= ZJ || hJ < 0 && xJ <= iJ[RJ].frame && iJ[RJ].frame <= ZJ) {
              const JJ = iJ[RJ];
              JJ.isDone || (JJ.onlyOnce && (iJ.splice(RJ, 1), RJ--), JJ.isDone = !0, JJ.action(xJ))
            } return FJ || (this._stopped = !0), FJ
      }
    }
    var aJ = cJ(41866);
    class vJ {
      get syncRoot() {
        return this._syncRoot
      }
      get masterFrame() {
        return 0 === this._runtimeAnimations.length ? 0 : this._runtimeAnimations[0].currentFrame
      }
      get weight() {
        return this._weight
      }
      set weight(JJ) {
        this._weight = -1 !== JJ ? Math.min(Math.max(JJ, 0), 1) : -1
      }
      get speedRatio() {
        return this._speedRatio
      }
      set speedRatio(JJ) {
        for (let ZJ = 0; ZJ < this._runtimeAnimations.length; ZJ++) {
          this._runtimeAnimations[ZJ]._prepareForSpeedRatioChange(JJ)
        }
        this._speedRatio = JJ, null !== this._goToFrame && this.goToFrame(this._goToFrame)
      }
      get elapsedTime() {
        return null === this._localDelayOffset ? 0 : this._scene._animationTime - this._localDelayOffset
      }
      constructor(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 100,
          nJ = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          WJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          PJ = arguments.length > 6 ? arguments[6] : void 0,
          xJ = arguments.length > 7 ? arguments[7] : void 0,
          FJ = arguments.length > 8 ? arguments[8] : void 0,
          iJ = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          hJ = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0;
        this.target = ZJ, this.fromFrame = cJ, this.toFrame = eJ, this.loopAnimation = nJ, this.onAnimationEnd = PJ, this.onAnimationLoop = FJ, this.isAdditive = iJ, this.playOrder = hJ, this._localDelayOffset = null, this._pausedDelay = null, this._manualJumpDelay = null, this._runtimeAnimations = new Array, this.Bh = !1, this._speedRatio = 1, this._weight = -1, this._previousWeight = -1, this._syncRoot = null, this._frameToSyncFromJump = null, this._goToFrame = null, this.disposeOnEnd = !0, this.animationStarted = !1, this.onAnimationEndObservable = new sJ.e, this.onAnimationLoopObservable = new sJ.e, this._scene = JJ, xJ && this.appendAnimations(ZJ, xJ), this._speedRatio = WJ, JJ._activeAnimatables.push(this)
      }
      syncWith(JJ) {
        if (this._syncRoot = JJ, JJ) {
          const JJ = this._scene._activeAnimatables.indexOf(this);
          JJ > -1 && (this._scene._activeAnimatables.splice(JJ, 1), this._scene._activeAnimatables.push(this))
        }
        return this
      }
      getAnimations() {
        return this._runtimeAnimations
      }
      appendAnimations(JJ, ZJ) {
        for (let cJ = 0; cJ < ZJ.length; cJ++) {
          const eJ = ZJ[cJ],
            sJ = new HJ(JJ, eJ, this._scene, this);
          sJ._onLoop = () => {
            this.onAnimationLoopObservable.notifyObservers(this), this.onAnimationLoop && this.onAnimationLoop()
          }, this._runtimeAnimations.push(sJ)
        }
      }
      getAnimationByTargetProperty(JJ) {
        const ZJ = this._runtimeAnimations;
        for (let cJ = 0; cJ < ZJ.length; cJ++)
          if (ZJ[cJ].animation.targetProperty === JJ) return ZJ[cJ].animation;
        return null
      }
      getRuntimeAnimationByTargetProperty(JJ) {
        const ZJ = this._runtimeAnimations;
        for (let cJ = 0; cJ < ZJ.length; cJ++)
          if (ZJ[cJ].animation.targetProperty === JJ) return ZJ[cJ];
        return null
      }
      reset() {
        const JJ = this._runtimeAnimations;
        for (let ZJ = 0; ZJ < JJ.length; ZJ++) JJ[ZJ].reset(!0);
        this._localDelayOffset = null, this._pausedDelay = null
      }
      enableBlending(JJ) {
        const ZJ = this._runtimeAnimations;
        for (let cJ = 0; cJ < ZJ.length; cJ++) ZJ[cJ].animation.enableBlending = !0, ZJ[cJ].animation.blendingSpeed = JJ
      }
      disableBlending() {
        const JJ = this._runtimeAnimations;
        for (let ZJ = 0; ZJ < JJ.length; ZJ++) JJ[ZJ].animation.enableBlending = !1
      }
      goToFrame(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const cJ = this._runtimeAnimations;
        if (cJ[0]) {
          const ZJ = cJ[0].animation.framePerSecond;
          this._frameToSyncFromJump = this._frameToSyncFromJump ?? cJ[0].currentFrame;
          const eJ = 0 === this.speedRatio ? 0 : (JJ - this._frameToSyncFromJump) / ZJ * 1e3 / this.speedRatio;
          this._manualJumpDelay = -eJ
        }
        for (let eJ = 0; eJ < cJ.length; eJ++) cJ[eJ].goToFrame(JJ, ZJ ? this._weight : -1);
        this._goToFrame = JJ
      }
      get paused() {
        return this.Bh
      }
      pause() {
        this.Bh || (this.Bh = !0)
      }
      restart() {
        this.Bh = !1
      }
      _raiseOnAnimationEnd() {
        this.onAnimationEnd && this.onAnimationEnd(), this.onAnimationEndObservable.notifyObservers(this)
      }
      stop(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          eJ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (JJ || ZJ) {
          const sJ = this._scene._activeAnimatables.indexOf(this);
          if (sJ > -1) {
            const nJ = this._runtimeAnimations;
            for (let cJ = nJ.length - 1; cJ >= 0; cJ--) {
              const eJ = nJ[cJ];
              JJ && eJ.animation.name != JJ || (ZJ && !ZJ(eJ.target) || (eJ.dispose(), nJ.splice(cJ, 1)))
            }
            0 == nJ.length && (cJ || this._scene._activeAnimatables.splice(sJ, 1), eJ || this._raiseOnAnimationEnd())
          }
        } else {
          const JJ = this._scene._activeAnimatables.indexOf(this);
          if (JJ > -1) {
            cJ || this._scene._activeAnimatables.splice(JJ, 1);
            const ZJ = this._runtimeAnimations;
            for (let JJ = 0; JJ < ZJ.length; JJ++) ZJ[JJ].dispose();
            this._runtimeAnimations.length = 0, eJ || this._raiseOnAnimationEnd()
          }
        }
      }
      async waitAsync() {
        return await new Promise((JJ => {
          this.onAnimationEndObservable.add((() => {
            JJ(this)
          }), void 0, void 0, this, !0)
        }))
      }
      _animate(JJ) {
        if (this.Bh) return this.animationStarted = !1, null === this._pausedDelay && (this._pausedDelay = JJ), !0;
        if (null === this._localDelayOffset ? (this._localDelayOffset = JJ, this._pausedDelay = null) : null !== this._pausedDelay && (this._localDelayOffset += JJ - this._pausedDelay, this._pausedDelay = null), null !== this._manualJumpDelay && (this._localDelayOffset += this.speedRatio < 0 ? -this._manualJumpDelay : this._manualJumpDelay, this._manualJumpDelay = null, this._frameToSyncFromJump = null), this._goToFrame = null, !vJ.ProcessPausedAnimatables && 0 === this._weight && 0 === this._previousWeight) return !0;
        this._previousWeight = this._weight;
        let ZJ = !1;
        const cJ = this._runtimeAnimations;
        let eJ;
        for (eJ = 0; eJ < cJ.length; eJ++) {
          const sJ = cJ[eJ].animate(JJ - this._localDelayOffset, this.fromFrame, this.toFrame, this.loopAnimation, this._speedRatio, this._weight);
          ZJ = ZJ || sJ
        }
        if (this.animationStarted = ZJ, !ZJ) {
          if (this.disposeOnEnd)
            for (eJ = this._scene._activeAnimatables.indexOf(this), this._scene._activeAnimatables.splice(eJ, 1), eJ = 0; eJ < cJ.length; eJ++) cJ[eJ].dispose();
          this._raiseOnAnimationEnd(), this.disposeOnEnd && (this.onAnimationEnd = null, this.onAnimationLoop = null, this.onAnimationLoopObservable.clear(), this.onAnimationEndObservable.clear())
        }
        return ZJ
      }
    }

    function zJ(JJ) {
      if (0 === JJ.totalWeight && 0 === JJ.totalAdditiveWeight) return JJ.originalValue;
      let ZJ = 1;
      const cJ = nJ.k.Jt[0],
        eJ = nJ.k.Jt[1],
        sJ = nJ.k.Quaternion[0];
      let WJ = 0;
      const PJ = JJ.animations[0],
        xJ = JJ.originalValue;
      let FJ, iJ = !1;
      if (JJ.totalWeight < 1) FJ = 1 - JJ.totalWeight, xJ.decompose(eJ, sJ, cJ);
      else {
        if (WJ = 1, ZJ = JJ.totalWeight, FJ = PJ.weight / ZJ, 1 == FJ) {
          if (!JJ.totalAdditiveWeight) return PJ.currentValue;
          iJ = !0
        }
        PJ.currentValue.decompose(eJ, sJ, cJ)
      }
      if (!iJ) {
        eJ.scaleInPlace(FJ), cJ.scaleInPlace(FJ), sJ.scaleInPlace(FJ);
        for (let PJ = WJ; PJ < JJ.animations.length; PJ++) {
          const WJ = JJ.animations[PJ];
          if (0 === WJ.weight) continue;
          FJ = WJ.weight / ZJ;
          const xJ = nJ.k.Jt[2],
            iJ = nJ.k.Jt[3],
            hJ = nJ.k.Quaternion[1];
          WJ.currentValue.decompose(iJ, hJ, xJ), iJ.scaleAndAddToRef(FJ, eJ), hJ.scaleAndAddToRef(nJ.f.Dot(sJ, hJ) > 0 ? FJ : -FJ, sJ), xJ.scaleAndAddToRef(FJ, cJ)
        }
        sJ.normalize()
      }
      for (let SJ = 0; SJ < JJ.additiveAnimations.length; SJ++) {
        const ZJ = JJ.additiveAnimations[SJ];
        if (0 === ZJ.weight) continue;
        const WJ = nJ.k.Jt[2],
          PJ = nJ.k.Jt[3],
          xJ = nJ.k.Quaternion[1];
        ZJ.currentValue.decompose(PJ, xJ, WJ), PJ.multiplyToRef(eJ, PJ), nJ.o.LerpToRef(eJ, PJ, ZJ.weight, eJ), sJ.multiplyToRef(xJ, xJ), nJ.f.SlerpToRef(sJ, xJ, ZJ.weight, sJ), WJ.scaleAndAddToRef(ZJ.weight, cJ)
      }
      const hJ = PJ ? PJ._animationState.workValue : nJ.k.Matrix[0].clone();
      return nJ.e.ComposeToRef(eJ, sJ, cJ, hJ), hJ
    }

    function QJ(JJ, ZJ) {
      if (0 === JJ.totalWeight && 0 === JJ.totalAdditiveWeight) return ZJ;
      const cJ = JJ.animations[0],
        eJ = JJ.originalValue;
      let sJ = ZJ;
      if (0 === JJ.totalWeight && JJ.totalAdditiveWeight > 0) sJ.yV(eJ);
      else if (1 === JJ.animations.length) {
        if (nJ.f.SlerpToRef(eJ, cJ.currentValue, Math.min(1, JJ.totalWeight), sJ), 0 === JJ.totalAdditiveWeight) return sJ
      } else if (JJ.animations.length > 1) {
        let cJ, WJ, PJ = 1;
        if (JJ.totalWeight < 1) {
          const ZJ = 1 - JJ.totalWeight;
          cJ = [], WJ = [], cJ.push(eJ), WJ.push(ZJ)
        } else {
          if (2 === JJ.animations.length && (nJ.f.SlerpToRef(JJ.animations[0].currentValue, JJ.animations[1].currentValue, JJ.animations[1].weight / JJ.totalWeight, ZJ), 0 === JJ.totalAdditiveWeight)) return ZJ;
          cJ = [], WJ = [], PJ = JJ.totalWeight
        }
        for (let ZJ = 0; ZJ < JJ.animations.length; ZJ++) {
          const eJ = JJ.animations[ZJ];
          cJ.push(eJ.currentValue), WJ.push(eJ.weight / PJ)
        }
        let xJ = 0;
        for (let JJ = 0; JJ < cJ.length;) JJ ? (xJ += WJ[JJ], nJ.f.SlerpToRef(sJ, cJ[JJ], WJ[JJ] / xJ, sJ), JJ++) : (nJ.f.SlerpToRef(cJ[JJ], cJ[JJ + 1], WJ[JJ + 1] / (WJ[JJ] + WJ[JJ + 1]), ZJ), sJ = ZJ, xJ = WJ[JJ] + WJ[JJ + 1], JJ += 2)
      }
      for (let WJ = 0; WJ < JJ.additiveAnimations.length; WJ++) {
        const ZJ = JJ.additiveAnimations[WJ];
        0 !== ZJ.weight && (sJ.multiplyToRef(ZJ.currentValue, nJ.k.Quaternion[0]), nJ.f.SlerpToRef(sJ, nJ.k.Quaternion[0], ZJ.weight, sJ))
      }
      return sJ
    }

    function VJ(JJ, ZJ) {
      ZJ && (ZJ.prototype.copyAnimationRange = function(JJ, ZJ, cJ) {
        let eJ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        0 === this.animations.length && (this.animations.push(new EJ.b(this.name, "_matrix", JJ.animations[0].framePerSecond, EJ.b.ANIMATIONTYPE_MATRIX, 0)), this.animations[0].setKeys([]));
        const nJ = JJ.animations[0].getRange(ZJ);
        if (!nJ) return !1;
        const WJ = nJ.from,
          PJ = nJ.to,
          xJ = JJ.animations[0].getKeys(),
          FJ = JJ.length,
          iJ = JJ.getParent(),
          hJ = this.getParent(),
          SJ = eJ && iJ && FJ && this.length && FJ !== this.length,
          RJ = SJ && hJ && iJ ? hJ.length / iJ.length : 1,
          CJ = eJ && !hJ && sJ && (1 !== sJ.x || 1 !== sJ.y || 1 !== sJ.z),
          tJ = this.animations[0].getKeys();
        let gJ, pJ, qJ;
        for (let jJ = 0, IJ = xJ.length; jJ < IJ; jJ++) gJ = xJ[jJ], gJ.frame >= WJ && gJ.frame <= PJ && (eJ ? (qJ = gJ.value.clone(), SJ ? (pJ = qJ.getTranslation(), qJ.setTranslation(pJ.scaleInPlace(RJ))) : CJ && sJ ? (pJ = qJ.getTranslation(), qJ.setTranslation(pJ.multiplyInPlace(sJ))) : qJ = gJ.value) : qJ = gJ.value, tJ.push({
          frame: gJ.frame + cJ,
          value: qJ
        }));
        return this.animations[0].createRange(ZJ, WJ + cJ, PJ + cJ), !0
      }), JJ && (JJ.prototype._animate = function(JJ) {
        const ZJ = this._animationWrites,
          cJ = this._animationWriteCount;
        let eJ = 0;
        for (let nJ = this._animationStepWriteCount; nJ < cJ; nJ++) {
          const JJ = ZJ[nJ];
          JJ.lg && -1 === JJ.weight || (JJ.lg = !0, ZJ[nJ] = ZJ[eJ], ZJ[eJ] = JJ, eJ++)
        }
        for (let nJ = eJ; nJ < cJ; nJ++) {
          const JJ = ZJ[nJ];
          JJ.runtimeAnimation = null, JJ.target = null
        }
        if (this._animationWriteCount = eJ, this._animationStepWriteCount = 0, this._animationStepEvaluated = !1, !this.animationsEnabled) return;
        const sJ = aJ.b.Now;
        if (!this._animationTimeLast) {
          if (this._pendingData.length > 0) return;
          this._animationTimeLast = sJ
        }
        this.deltaTime = void 0 !== JJ ? JJ : this.useConstantAnimationDeltaTime ? 16 : (sJ - this._animationTimeLast) * this.animationTimeScale, this._animationTimeLast = sJ;
        const WJ = this._activeAnimatables;
        if (0 === WJ.length) return;
        this._animationTime += this.deltaTime;
        const PJ = this._animationTime;
        this._animationStepEvaluated = !0;
        for (let nJ = 0; nJ < WJ.length; nJ++) {
          const JJ = WJ[nJ];
          !JJ._animate(PJ) && JJ.disposeOnEnd && nJ--
        }! function(JJ) {
          if (JJ._registeredForLateAnimationBindings.length) {
            for (let ZJ = 0; ZJ < JJ._registeredForLateAnimationBindings.length; ZJ++) {
              const cJ = JJ._registeredForLateAnimationBindings.data[ZJ];
              for (const JJ in cJ._lateAnimationHolders) {
                const ZJ = cJ._lateAnimationHolders[JJ],
                  eJ = ZJ.animations[0],
                  sJ = ZJ.originalValue;
                if (void 0 === sJ || null === sJ) continue;
                const WJ = EJ.b.AllowMatrixDecomposeForInterpolation && sJ.m;
                let PJ = cJ[JJ];
                if (WJ) PJ = zJ(ZJ);
                else if (void 0 !== sJ.w) PJ = QJ(ZJ, PJ || nJ.f.Identity());
                else {
                  let JJ = 0,
                    cJ = 1;
                  const nJ = eJ && eJ._animationState.gc === EJ.b.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT;
                  if (ZJ.totalWeight < 1) PJ = nJ ? sJ.clone ? sJ.clone() : sJ : eJ && sJ.scale ? sJ.scale(1 - ZJ.totalWeight) : eJ ? sJ * (1 - ZJ.totalWeight) : sJ.clone ? sJ.clone() : sJ;
                  else if (eJ) {
                    cJ = ZJ.totalWeight;
                    const WJ = eJ.weight / cJ;
                    PJ = 1 !== WJ ? eJ.currentValue.scale ? eJ.currentValue.scale(WJ) : eJ.currentValue * WJ : (ZJ.animations.length > 1 || ZJ.additiveAnimations.length > 0) && eJ.currentValue.clone ? eJ.currentValue.clone() : eJ.currentValue, nJ && (PJ.addToRef ? PJ.addToRef(sJ, PJ) : PJ += sJ), JJ = 1
                  }
                  for (let eJ = JJ; eJ < ZJ.animations.length; eJ++) {
                    const JJ = ZJ.animations[eJ],
                      sJ = JJ.weight / cJ;
                    sJ && (JJ.currentValue.scaleAndAddToRef ? JJ.currentValue.scaleAndAddToRef(sJ, PJ) : PJ += JJ.currentValue * sJ)
                  }
                  for (let eJ = 0; eJ < ZJ.additiveAnimations.length; eJ++) {
                    const JJ = ZJ.additiveAnimations[eJ],
                      cJ = JJ.weight;
                    cJ && (JJ.currentValue.scaleAndAddToRef ? JJ.currentValue.scaleAndAddToRef(cJ, PJ) : PJ += JJ.currentValue * cJ)
                  }
                }
                cJ[JJ] = PJ
              }
              cJ._lateAnimationHolders = {}
            }
            JJ._registeredForLateAnimationBindings.reset()
          }
        }(this), this._animationStepWriteCount = this._animationWriteCount
      }, JJ.prototype.sortActiveAnimatables = function() {
        this._activeAnimatables.sort(((JJ, ZJ) => JJ.playOrder - ZJ.playOrder))
      }, JJ.prototype.beginWeightedAnimation = function(JJ, ZJ, cJ) {
        let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          sJ = arguments.length > 4 ? arguments[4] : void 0,
          nJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          WJ = arguments.length > 6 ? arguments[6] : void 0,
          PJ = arguments.length > 7 ? arguments[7] : void 0,
          xJ = arguments.length > 8 ? arguments[8] : void 0,
          FJ = arguments.length > 9 ? arguments[9] : void 0,
          iJ = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const hJ = this.beginAnimation(JJ, ZJ, cJ, sJ, nJ, WJ, PJ, !1, xJ, FJ, iJ);
        return hJ.weight = eJ, hJ
      }, JJ.prototype.beginAnimation = function(JJ, ZJ, cJ, eJ) {
        let sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
          nJ = arguments.length > 5 ? arguments[5] : void 0,
          WJ = arguments.length > 6 ? arguments[6] : void 0,
          PJ = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          xJ = arguments.length > 8 ? arguments[8] : void 0,
          FJ = arguments.length > 9 ? arguments[9] : void 0,
          iJ = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        if (sJ < 0) {
          const JJ = ZJ;
          ZJ = cJ, cJ = JJ, sJ = -sJ
        }
        ZJ > cJ && (sJ = -sJ), PJ && this.stopAnimation(JJ, void 0, xJ), WJ || (WJ = new vJ(this, JJ, ZJ, cJ, eJ, sJ, nJ, void 0, FJ, iJ));
        const hJ = !xJ || xJ(JJ);
        if (JJ.animations && hJ && WJ.appendAnimations(JJ, JJ.animations), JJ.getAnimatables) {
          const iJ = JJ.getAnimatables();
          for (let JJ = 0; JJ < iJ.length; JJ++) this.beginAnimation(iJ[JJ], ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ, FJ)
        }
        return WJ.reset(), WJ
      }, JJ.prototype.beginHierarchyAnimation = function(JJ, ZJ, cJ, eJ, sJ) {
        let nJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          WJ = arguments.length > 6 ? arguments[6] : void 0,
          PJ = arguments.length > 7 ? arguments[7] : void 0,
          xJ = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          FJ = arguments.length > 9 ? arguments[9] : void 0,
          iJ = arguments.length > 11 && void 0 !== arguments[11] && arguments[11];
        const hJ = JJ.getDescendants(ZJ),
          SJ = [];
        SJ.push(this.beginAnimation(JJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ, FJ, void 0, iJ));
        for (const RJ of hJ) SJ.push(this.beginAnimation(RJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ, FJ, void 0, iJ));
        return SJ
      }, JJ.prototype.beginDirectAnimation = function(JJ, ZJ, cJ, eJ, sJ) {
        let nJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1;
        if (nJ < 0) {
          const JJ = cJ;
          cJ = eJ, eJ = JJ, nJ = -nJ
        }
        cJ > eJ && (nJ = -nJ);
        return new vJ(this, JJ, cJ, eJ, sJ, nJ, arguments.length > 6 ? arguments[6] : void 0, ZJ, arguments.length > 7 ? arguments[7] : void 0, arguments.length > 8 && void 0 !== arguments[8] && arguments[8])
      }, JJ.prototype.beginDirectHierarchyAnimation = function(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ) {
        let FJ = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
        const iJ = JJ.getDescendants(ZJ),
          hJ = [];
        hJ.push(this.beginDirectAnimation(JJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ, FJ));
        for (const SJ of iJ) hJ.push(this.beginDirectAnimation(SJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ, FJ));
        return hJ
      }, JJ.prototype.getAnimatableByTarget = function(JJ) {
        for (let ZJ = 0; ZJ < this._activeAnimatables.length; ZJ++)
          if (this._activeAnimatables[ZJ].target === JJ) return this._activeAnimatables[ZJ];
        return null
      }, JJ.prototype.getAllAnimatablesByTarget = function(JJ) {
        const ZJ = [];
        for (let cJ = 0; cJ < this._activeAnimatables.length; cJ++) this._activeAnimatables[cJ].target === JJ && ZJ.push(this._activeAnimatables[cJ]);
        return ZJ
      }, JJ.prototype.stopAnimation = function(JJ, ZJ, cJ) {
        const eJ = this.getAllAnimatablesByTarget(JJ);
        for (const sJ of eJ) sJ.stop(ZJ, cJ)
      }, JJ.prototype.stopAllAnimations = function() {
        if (this._activeAnimatables) {
          for (let JJ = 0; JJ < this._activeAnimatables.length; JJ++) this._activeAnimatables[JJ].stop(void 0, void 0, !0);
          this._activeAnimatables.length = 0
        }
        for (const JJ of this.animationGroups) JJ.stop()
      })
    }
    vJ.ProcessPausedAnimatables = !1;
    var GJ, kJ = cJ(38590),
      dJ = cJ(42162),
      MJ = cJ(41835);
    class YJ extends dJ.c {
      get _matrix() {
        return this._compose(), this._localMatrix
      }
      set _matrix(JJ) {
        (JJ.updateFlag !== this._localMatrix.updateFlag || this._needToCompose) && (this._needToCompose = !1, this._localMatrix.yV(JJ), this._markAsDirtyAndDecompose())
      }
      constructor(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          WJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          PJ = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        super(JJ, ZJ.rM(), !1), this.name = JJ, this.children = [], this.animations = [], this._index = null, this._scalingDeterminant = 1, this._needToDecompose = !0, this._needToCompose = !1, this._linkedTransformNode = null, this._waitingTransformNodeId = null, this._waitingTransformNodeUniqueId = null, this._skeleton = ZJ, this._localMatrix = eJ?.clone() ?? nJ.e.Identity(), this._restMatrix = sJ ?? this._localMatrix.clone(), this._bindMatrix = WJ ?? this._localMatrix.clone(), this._index = PJ, this._absoluteMatrix = new nJ.e, this._absoluteBindMatrix = new nJ.e, this._absoluteInverseBindMatrix = new nJ.e, this._finalMatrix = new nJ.e, ZJ.bones.push(this), this.setParent(cJ, !1), this._updateAbsoluteBindMatrices()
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
      set parent(JJ) {
        this.setParent(JJ)
      }
      setParent(JJ) {
        let ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (this.parent !== JJ) {
          if (this.parent) {
            const JJ = this.parent.children.indexOf(this); - 1 !== JJ && this.parent.children.splice(JJ, 1)
          }
          this._parentNode = JJ, this.parent && this.parent.children.push(this), ZJ && this._updateAbsoluteBindMatrices(), this.jcJ()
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
      setRestMatrix(JJ) {
        this._restMatrix.yV(JJ)
      }
      setRestPose(JJ) {
        this.setRestMatrix(JJ)
      }
      getBindPose() {
        return this.getBindMatrix()
      }
      setBindMatrix(JJ) {
        this.pJJ(JJ)
      }
      setBindPose(JJ) {
        this.setBindMatrix(JJ)
      }
      getFinalMatrix() {
        return this._finalMatrix
      }
      getWorldMatrix() {
        return this.getFinalMatrix()
      }
      returnToRest() {
        if (this._linkedTransformNode) {
          const JJ = nJ.k.Jt[0],
            ZJ = nJ.k.Quaternion[0],
            cJ = nJ.k.Jt[1];
          this.getRestMatrix().decompose(JJ, ZJ, cJ), this._linkedTransformNode.position.yV(cJ), this._linkedTransformNode.rotationQuaternion = this._linkedTransformNode.rotationQuaternion ?? nJ.f.Identity(), this._linkedTransformNode.rotationQuaternion.yV(ZJ), this._linkedTransformNode.Nh.yV(JJ)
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
      linkTransformNode(JJ) {
        this._linkedTransformNode && this._skeleton._numBonesWithLinkedTransformNode--, this._linkedTransformNode = JJ, this._linkedTransformNode && this._skeleton._numBonesWithLinkedTransformNode++
      }
      getTransformNode() {
        return this._linkedTransformNode
      }
      get position() {
        return this._decompose(), this.dZJ
      }
      set position(JJ) {
        this._decompose(), this.dZJ.yV(JJ), this._markAsDirtyAndCompose()
      }
      get rotation() {
        return this.getRotation()
      }
      set rotation(JJ) {
        this.setRotation(JJ)
      }
      get rotationQuaternion() {
        return this._decompose(), this._localRotation
      }
      set rotationQuaternion(JJ) {
        this.setRotationQuaternion(JJ)
      }
      get Nh() {
        return this.getScale()
      }
      set Nh(JJ) {
        this.setScale(JJ)
      }
      get animationPropertiesOverride() {
        return this._skeleton.animationPropertiesOverride
      }
      _decompose() {
        this._needToDecompose && (this._needToDecompose = !1, this._localScaling || (this._localScaling = nJ.o.Zero(), this._localRotation = nJ.f.Zero(), this.dZJ = nJ.o.Zero()), this._localMatrix.decompose(this._localScaling, this._localRotation, this.dZJ))
      }
      _compose() {
        this._needToCompose && (this._localScaling ? (this._needToCompose = !1, nJ.e.ComposeToRef(this._localScaling, this._localRotation, this.dZJ, this._localMatrix)) : this._needToCompose = !1)
      }
      pJJ(JJ) {
        let ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          cJ = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._bindMatrix.yV(JJ), ZJ && this._updateAbsoluteBindMatrices(), cJ ? this._matrix = JJ : this.jcJ()
      }
      _updateAbsoluteBindMatrices(JJ) {
        let ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (JJ || (JJ = this._bindMatrix), this.parent ? JJ.multiplyToRef(this.parent._absoluteBindMatrix, this._absoluteBindMatrix) : this._absoluteBindMatrix.yV(JJ), this._absoluteBindMatrix.invertToRef(this._absoluteInverseBindMatrix), ZJ)
          for (let cJ = 0; cJ < this.children.length; cJ++) this.children[cJ]._updateAbsoluteBindMatrices();
        this._scalingDeterminant = this._absoluteBindMatrix.determinant() < 0 ? -1 : 1
      }
      jcJ() {
        return this._currentRenderId++, this._childUpdateId++, this._skeleton._markAsDirty(), this
      }
      _markAsDirtyAndCompose() {
        this.jcJ(), this._needToCompose = !0
      }
      _markAsDirtyAndDecompose() {
        this.jcJ(), this._needToDecompose = !0
      }
      _updatePosition(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          cJ = arguments.length > 2 ? arguments[2] : void 0,
          eJ = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const sJ = this.getLocalMatrix();
        if (0 == ZJ) eJ ? (sJ.addAtIndex(12, JJ.x), sJ.addAtIndex(13, JJ.y), sJ.addAtIndex(14, JJ.z)) : sJ.setTranslationFromFloats(JJ.x, JJ.y, JJ.z);
        else {
          const ZJ = YJ._TmpMats[0],
            WJ = YJ._TmpVecs[0];
          this.parent ? (ZJ.yV(this.parent.getAbsoluteMatrix()), cJ && ZJ.multiplyToRef(cJ.getWorldMatrix(), ZJ)) : nJ.e.IdentityToRef(ZJ), eJ && ZJ.setTranslationFromFloats(0, 0, 0), ZJ.invert(), nJ.o.TransformCoordinatesToRef(JJ, ZJ, WJ), eJ ? (sJ.addAtIndex(12, WJ.x), sJ.addAtIndex(13, WJ.y), sJ.addAtIndex(14, WJ.z)) : sJ.setTranslationFromFloats(WJ.x, WJ.y, WJ.z)
        }
        this._markAsDirtyAndDecompose()
      }
      translate(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          cJ = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(JJ, ZJ, cJ, !0)
      }
      setPosition(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          cJ = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(JJ, ZJ, cJ, !1)
      }
      setAbsolutePosition(JJ, ZJ) {
        this.setPosition(JJ, 1, ZJ)
      }
      scale(JJ, ZJ, cJ) {
        let eJ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const sJ = this.getLocalMatrix(),
          WJ = YJ._TmpMats[0];
        nJ.e.ScalingToRef(JJ, ZJ, cJ, WJ), WJ.multiplyToRef(sJ, sJ), WJ.invert();
        for (const nJ of this.children) {
          const eJ = nJ.getLocalMatrix();
          eJ.multiplyToRef(WJ, eJ), eJ.multiplyAtIndex(12, JJ), eJ.multiplyAtIndex(13, ZJ), eJ.multiplyAtIndex(14, cJ), nJ._markAsDirtyAndDecompose()
        }
        if (this._markAsDirtyAndDecompose(), eJ)
          for (const nJ of this.children) nJ.scale(JJ, ZJ, cJ, eJ)
      }
      setScale(JJ) {
        this._decompose(), this._localScaling.yV(JJ), this._markAsDirtyAndCompose()
      }
      getScale() {
        return this._decompose(), this._localScaling
      }
      getScaleToRef(JJ) {
        this._decompose(), JJ.yV(this._localScaling)
      }
      setYawPitchRoll(JJ, ZJ, cJ) {
        let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          sJ = arguments.length > 4 ? arguments[4] : void 0;
        if (0 === eJ) {
          const WJ = YJ._TmpQuat;
          return nJ.f.RotationYawPitchRollToRef(JJ, ZJ, cJ, WJ), void this.setRotationQuaternion(WJ, eJ, sJ)
        }
        const WJ = YJ._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(WJ, sJ)) return;
        const PJ = YJ._TmpMats[1];
        nJ.e.RotationYawPitchRollToRef(JJ, ZJ, cJ, PJ), WJ.multiplyToRef(PJ, PJ), this._rotateWithMatrix(PJ, eJ, sJ)
      }
      rotate(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          eJ = arguments.length > 3 ? arguments[3] : void 0;
        const sJ = YJ._TmpMats[0];
        sJ.setTranslationFromFloats(0, 0, 0), nJ.e.RotationAxisToRef(JJ, ZJ, sJ), this._rotateWithMatrix(sJ, cJ, eJ)
      }
      setAxisAngle(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          eJ = arguments.length > 3 ? arguments[3] : void 0;
        if (0 === cJ) {
          const sJ = YJ._TmpQuat;
          return nJ.f.RotationAxisToRef(JJ, ZJ, sJ), void this.setRotationQuaternion(sJ, cJ, eJ)
        }
        const sJ = YJ._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(sJ, eJ)) return;
        const WJ = YJ._TmpMats[1];
        nJ.e.RotationAxisToRef(JJ, ZJ, WJ), sJ.multiplyToRef(WJ, WJ), this._rotateWithMatrix(WJ, cJ, eJ)
      }
      setRotation(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          cJ = arguments.length > 2 ? arguments[2] : void 0;
        this.setYawPitchRoll(JJ.y, JJ.x, JJ.z, ZJ, cJ)
      }
      setRotationQuaternion(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          cJ = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === ZJ) return this._decompose(), this._localRotation.yV(JJ), void this._markAsDirtyAndCompose();
        const eJ = YJ._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(eJ, cJ)) return;
        const sJ = YJ._TmpMats[1];
        nJ.e.FromQuaternionToRef(JJ, sJ), eJ.multiplyToRef(sJ, sJ), this._rotateWithMatrix(sJ, ZJ, cJ)
      }
      setRotationMatrix(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          cJ = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === ZJ) {
          const eJ = YJ._TmpQuat;
          return nJ.f.FromRotationMatrixToRef(JJ, eJ), void this.setRotationQuaternion(eJ, ZJ, cJ)
        }
        const eJ = YJ._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(eJ, cJ)) return;
        const sJ = YJ._TmpMats[1];
        sJ.yV(JJ), eJ.multiplyToRef(JJ, sJ), this._rotateWithMatrix(sJ, ZJ, cJ)
      }
      _rotateWithMatrix(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          cJ = arguments.length > 2 ? arguments[2] : void 0;
        const eJ = this.getLocalMatrix(),
          sJ = eJ.m[12],
          nJ = eJ.m[13],
          WJ = eJ.m[14],
          PJ = this.getParent(),
          xJ = YJ._TmpMats[3],
          FJ = YJ._TmpMats[4];
        PJ && 1 == ZJ ? (cJ ? (xJ.yV(cJ.getWorldMatrix()), PJ.getAbsoluteMatrix().multiplyToRef(xJ, xJ)) : xJ.yV(PJ.getAbsoluteMatrix()), FJ.yV(xJ), FJ.invert(), eJ.multiplyToRef(xJ, eJ), eJ.multiplyToRef(JJ, eJ), eJ.multiplyToRef(FJ, eJ)) : 1 == ZJ && cJ ? (xJ.yV(cJ.getWorldMatrix()), FJ.yV(xJ), FJ.invert(), eJ.multiplyToRef(xJ, eJ), eJ.multiplyToRef(JJ, eJ), eJ.multiplyToRef(FJ, eJ)) : eJ.multiplyToRef(JJ, eJ), eJ.setTranslationFromFloats(sJ, nJ, WJ), this._markAsDirtyAndDecompose()
      }
      _getAbsoluteInverseMatrixUnscaledToRef(JJ, ZJ) {
        const cJ = YJ._TmpMats[2];
        return JJ.yV(this.getAbsoluteMatrix()), ZJ ? (JJ.multiplyToRef(ZJ.getWorldMatrix(), JJ), nJ.e.ScalingToRef(ZJ.Nh.x, ZJ.Nh.y, ZJ.Nh.z, cJ)) : nJ.e.IdentityToRef(cJ), JJ.invert(), !isNaN(JJ.m[0]) && (cJ.multiplyAtIndex(0, this._scalingDeterminant), JJ.multiplyToRef(cJ, JJ), !0)
      }
      vI() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const cJ = nJ.o.Zero();
        return this.getPositionToRef(JJ, ZJ, cJ), cJ
      }
      getPositionToRef() {
        let JJ = arguments.length > 1 ? arguments[1] : void 0,
          ZJ = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) {
          const JJ = this.getLocalMatrix();
          ZJ.x = JJ.m[12], ZJ.y = JJ.m[13], ZJ.z = JJ.m[14]
        } else {
          const cJ = YJ._TmpMats[0].yV(this.getAbsoluteMatrix());
          JJ && cJ.multiplyToRef(JJ.getWorldMatrix(), cJ), ZJ.x = cJ.m[12], ZJ.y = cJ.m[13], ZJ.z = cJ.m[14]
        }
      }
      getAbsolutePosition() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        const ZJ = nJ.o.Zero();
        return this.getPositionToRef(1, JJ, ZJ), ZJ
      }
      getAbsolutePositionToRef(JJ, ZJ) {
        this.getPositionToRef(1, JJ, ZJ)
      }
      computeAbsoluteMatrices() {
        if (this._compose(), this.parent) this._localMatrix.multiplyToRef(this.parent._absoluteMatrix, this._absoluteMatrix);
        else {
          this._absoluteMatrix.yV(this._localMatrix);
          const JJ = this._skeleton.getPoseMatrix();
          JJ && this._absoluteMatrix.multiplyToRef(JJ, this._absoluteMatrix)
        }
        const JJ = this.children,
          ZJ = JJ.length;
        for (let cJ = 0; cJ < ZJ; cJ++) JJ[cJ].computeAbsoluteMatrices()
      }
      computeAbsoluteTransforms() {
        this.computeAbsoluteMatrices()
      }
      B5(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const cJ = nJ.o.Zero();
        return this.getDirectionToRef(JJ, ZJ, cJ), cJ
      }
      getDirectionToRef(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          cJ = arguments.length > 2 ? arguments[2] : void 0;
        const eJ = YJ._TmpMats[0].yV(this.getAbsoluteMatrix());
        ZJ && eJ.multiplyToRef(ZJ.getWorldMatrix(), eJ), nJ.o.TransformNormalToRef(JJ, eJ, cJ), cJ.normalize()
      }
      getRotation() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const cJ = nJ.o.Zero();
        return this.getRotationToRef(JJ, ZJ, cJ), cJ
      }
      getRotationToRef() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          cJ = arguments.length > 2 ? arguments[2] : void 0;
        const eJ = YJ._TmpQuat;
        this.getRotationQuaternionToRef(JJ, ZJ, eJ), eJ.toEulerAnglesToRef(cJ)
      }
      getRotationQuaternion() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const cJ = nJ.f.Identity();
        return this.getRotationQuaternionToRef(JJ, ZJ, cJ), cJ
      }
      getRotationQuaternionToRef() {
        let JJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          ZJ = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this._decompose(), ZJ.yV(this._localRotation);
        else {
          const cJ = YJ._TmpMats[0],
            eJ = this.getAbsoluteMatrix();
          JJ ? eJ.multiplyToRef(JJ.getWorldMatrix(), cJ) : cJ.yV(eJ), cJ.multiplyAtIndex(0, this._scalingDeterminant), cJ.multiplyAtIndex(1, this._scalingDeterminant), cJ.multiplyAtIndex(2, this._scalingDeterminant), cJ.decompose(void 0, ZJ, void 0)
        }
      }
      getRotationMatrix() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ZJ = arguments.length > 1 ? arguments[1] : void 0;
        const cJ = nJ.e.Identity();
        return this.getRotationMatrixToRef(JJ, ZJ, cJ), cJ
      }
      getRotationMatrixToRef() {
        let JJ = arguments.length > 1 ? arguments[1] : void 0,
          ZJ = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this.getLocalMatrix().getRotationMatrixToRef(ZJ);
        else {
          const cJ = YJ._TmpMats[0],
            eJ = this.getAbsoluteMatrix();
          JJ ? eJ.multiplyToRef(JJ.getWorldMatrix(), cJ) : cJ.yV(eJ), cJ.multiplyAtIndex(0, this._scalingDeterminant), cJ.multiplyAtIndex(1, this._scalingDeterminant), cJ.multiplyAtIndex(2, this._scalingDeterminant), cJ.getRotationMatrixToRef(ZJ)
        }
      }
      getAbsolutePositionFromLocal(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const cJ = nJ.o.Zero();
        return this.getAbsolutePositionFromLocalToRef(JJ, ZJ, cJ), cJ
      }
      getAbsolutePositionFromLocalToRef(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          cJ = arguments.length > 2 ? arguments[2] : void 0;
        const eJ = YJ._TmpMats[0].yV(this.getAbsoluteMatrix());
        ZJ && eJ.multiplyToRef(ZJ.getWorldMatrix(), eJ), nJ.o.TransformCoordinatesToRef(JJ, eJ, cJ)
      }
      getLocalPositionFromAbsolute(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const cJ = nJ.o.Zero();
        return this.getLocalPositionFromAbsoluteToRef(JJ, ZJ, cJ), cJ
      }
      getLocalPositionFromAbsoluteToRef(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          cJ = arguments.length > 2 ? arguments[2] : void 0;
        const eJ = YJ._TmpMats[0].yV(this.getAbsoluteMatrix());
        ZJ && eJ.multiplyToRef(ZJ.getWorldMatrix(), eJ), eJ.invert(), nJ.o.TransformCoordinatesToRef(JJ, eJ, cJ)
      }
      setCurrentPoseAsRest() {
        this.setRestMatrix(this.getLocalMatrix())
      }
      dispose() {
        this._linkedTransformNode = null;
        const JJ = this._skeleton.bones.indexOf(this);
        if (-1 !== JJ && this._skeleton.bones.splice(JJ, 1), this._parentNode && this._parentNode.children) {
          const JJ = this._parentNode.children,
            ZJ = JJ.indexOf(this); - 1 !== ZJ && JJ.splice(ZJ, 1)
        }
        super.dispose()
      }
    }
    YJ._TmpVecs = (0, kJ.d)(2, nJ.o.Zero), YJ._TmpQuat = nJ.f.Identity(), YJ._TmpMats = (0, kJ.d)(5, nJ.e.Identity), (GJ = YJ.prototype).copyAnimationRange ?? (GJ.copyAnimationRange = (0, MJ.g)("Bone", "copyAnimationRange"));
    var uJ = cJ(42035);
    let OJ = !1;
    var KJ = cJ(41923),
      lJ = cJ(42286),
      NJ = cJ(42298),
      yJ = cJ(42295),
      DJ = cJ(42072);

    function BJ(JJ, ZJ) {
      const cJ = (0, RJ.RandomRange)(0, 1);
      iJ.f.LerpToRef(ZJ.color1, ZJ.color2, cJ, JJ.color)
    }

    function rJ(JJ, ZJ) {
      ZJ.colorDead.subtractToRef(JJ.color, ZJ._colorDiff), ZJ._colorDiff.scaleToRef(1 / JJ.lifeTime, JJ.colorStep)
    }

    function mJ(JJ, ZJ) {
      JJ._properties.currentColorGradient = ZJ._colorGradients[0], JJ._properties.currentColorGradient.getColorToRef(JJ.color), JJ._properties.currentColor1.yV(JJ.color), ZJ._colorGradients.length > 1 ? ZJ._colorGradients[1].getColorToRef(JJ._properties.currentColor2) : JJ._properties.currentColor2.yV(JJ.color)
    }

    function fJ(JJ, ZJ) {
      const cJ = ZJ._colorGradients;
      eJ.p.GetCurrentGradient(ZJ._ratio, cJ, ((ZJ, cJ, eJ) => {
        ZJ !== JJ._properties.currentColorGradient && (JJ._properties.currentColor1.yV(JJ._properties.currentColor2), cJ.getColorToRef(JJ._properties.currentColor2), JJ._properties.currentColorGradient = ZJ), iJ.f.LerpToRef(JJ._properties.currentColor1, JJ._properties.currentColor2, eJ, JJ.color), JJ.color.a < 0 && (JJ.color.a = 0)
      }))
    }

    function XJ(JJ, ZJ) {
      JJ.colorStep.scaleToRef(ZJ._scaledUpdateSpeed, ZJ._scaledColorStep), JJ.color.addInPlace(ZJ._scaledColorStep), JJ.color.a < 0 && (JJ.color.a = 0)
    }

    function UJ(JJ, ZJ) {
      eJ.p.GetCurrentGradient(ZJ._ratio, ZJ._angularSpeedGradients, ((ZJ, cJ, eJ) => {
        ZJ !== JJ._properties.currentAngularSpeedGradient && (JJ._properties.currentAngularSpeed1 = JJ._properties.currentAngularSpeed2, JJ._properties.currentAngularSpeed2 = cJ.getFactor(), JJ._properties.currentAngularSpeedGradient = ZJ), JJ.angularSpeed = (0, RJ.Lerp)(JJ._properties.currentAngularSpeed1, JJ._properties.currentAngularSpeed2, eJ)
      }))
    }

    function TJ(JJ, ZJ) {
      JJ.angle += JJ.angularSpeed * ZJ._scaledUpdateSpeed
    }

    function oJ(JJ, ZJ) {
      ZJ.particleEmitterType.startDirectionFunction(ZJ._emitterWorldMatrix, JJ.direction, JJ, ZJ.isLocal, ZJ._emitterInverseWorldMatrix)
    }

    function JZ(JJ, ZJ) {
      ZJ.startDirectionFunction(ZJ._emitterWorldMatrix, JJ.direction, JJ, ZJ.isLocal)
    }

    function ZZ(JJ, ZJ) {
      JJ._properties.currentVelocityGradient = ZJ._velocityGradients[0], JJ._properties.currentVelocity1 = JJ._properties.currentVelocityGradient.getFactor(), ZJ._velocityGradients.length > 1 ? JJ._properties.currentVelocity2 = ZJ._velocityGradients[1].getFactor() : JJ._properties.currentVelocity2 = JJ._properties.currentVelocity1
    }

    function cZ(JJ, ZJ) {
      JJ._properties.currentLimitVelocityGradient = ZJ._limitVelocityGradients[0], JJ._properties.currentLimitVelocity1 = JJ._properties.currentLimitVelocityGradient.getFactor(), ZJ._limitVelocityGradients.length > 1 ? JJ._properties.currentLimitVelocity2 = ZJ._limitVelocityGradients[1].getFactor() : JJ._properties.currentLimitVelocity2 = JJ._properties.currentLimitVelocity1
    }

    function eZ(JJ, ZJ) {
      eJ.p.GetCurrentGradient(ZJ._ratio, ZJ._velocityGradients, ((ZJ, cJ, eJ) => {
        ZJ !== JJ._properties.currentVelocityGradient && (JJ._properties.currentVelocity1 = JJ._properties.currentVelocity2, JJ._properties.currentVelocity2 = cJ.getFactor(), JJ._properties.currentVelocityGradient = ZJ), JJ._properties.directionScale *= (0, RJ.Lerp)(JJ._properties.currentVelocity1, JJ._properties.currentVelocity2, eJ)
      }))
    }

    function sZ(JJ, ZJ) {
      eJ.p.GetCurrentGradient(ZJ._ratio, ZJ._limitVelocityGradients, ((cJ, eJ, sJ) => {
        cJ !== JJ._properties.currentLimitVelocityGradient && (JJ._properties.currentLimitVelocity1 = JJ._properties.currentLimitVelocity2, JJ._properties.currentLimitVelocity2 = eJ.getFactor(), JJ._properties.currentLimitVelocityGradient = cJ);
        const nJ = (0, RJ.Lerp)(JJ._properties.currentLimitVelocity1, JJ._properties.currentLimitVelocity2, sJ);
        JJ.direction.length() > nJ && JJ.direction.scaleInPlace(ZJ.limitVelocityDamping)
      }))
    }

    function nZ(JJ) {
      JJ.direction.scaleToRef(JJ._properties.directionScale, JJ._properties.scaledDirection)
    }

    function WZ(JJ, ZJ) {
      ZJ.particleEmitterType.startPositionFunction(ZJ._emitterWorldMatrix, JJ.position, JJ, ZJ.isLocal)
    }

    function PZ(JJ, ZJ) {
      ZJ.startPositionFunction(ZJ._emitterWorldMatrix, JJ.position, JJ, ZJ.isLocal)
    }

    function xZ(JJ, ZJ) {
      JJ._properties.localPosition ? JJ._properties.localPosition.yV(JJ.position) : JJ._properties.localPosition = JJ.position.clone(), nJ.o.TransformCoordinatesToRef(JJ._properties.localPosition, ZJ._emitterWorldMatrix, JJ.position)
    }

    function FZ(JJ, ZJ) {
      ZJ.isLocal && JJ._properties.localPosition ? (JJ._properties.localPosition.addInPlace(JJ._properties.scaledDirection), nJ.o.TransformCoordinatesToRef(JJ._properties.localPosition, ZJ._emitterWorldMatrix, JJ.position)) : JJ.position.addInPlace(JJ._properties.scaledDirection)
    }

    function iZ(JJ, ZJ) {
      JJ._properties.currentDragGradient = ZJ._dragGradients[0], JJ._properties.currentDrag1 = JJ._properties.currentDragGradient.getFactor(), ZJ._dragGradients.length > 1 ? JJ._properties.currentDrag2 = ZJ._dragGradients[1].getFactor() : JJ._properties.currentDrag2 = JJ._properties.currentDrag1
    }

    function hZ(JJ, ZJ) {
      eJ.p.GetCurrentGradient(ZJ._ratio, ZJ._dragGradients, ((ZJ, cJ, eJ) => {
        ZJ !== JJ._properties.currentDragGradient && (JJ._properties.currentDrag1 = JJ._properties.currentDrag2, JJ._properties.currentDrag2 = cJ.getFactor(), JJ._properties.currentDragGradient = ZJ);
        const sJ = (0, RJ.Lerp)(JJ._properties.currentDrag1, JJ._properties.currentDrag2, eJ);
        JJ._properties.scaledDirection.scaleInPlace(1 - sJ)
      }))
    }

    function SZ(JJ, ZJ) {
      JJ._properties.randomNoiseCoordinates1 && JJ._properties.randomNoiseCoordinates2 ? (JJ._properties.randomNoiseCoordinates1.VJJ(Math.random(), Math.random(), Math.random()), JJ._properties.randomNoiseCoordinates2.VJJ(Math.random(), Math.random(), Math.random())) : (JJ._properties.randomNoiseCoordinates1 = new nJ.o(Math.random(), Math.random(), Math.random()), JJ._properties.randomNoiseCoordinates2 = new nJ.o(Math.random(), Math.random(), Math.random()))
    }

    function RZ(JJ, ZJ) {
      const cJ = ZJ._noiseTextureData,
        eJ = ZJ._noiseTextureSize;
      if (cJ && eJ && JJ._properties.randomNoiseCoordinates1 && JJ._properties.randomNoiseCoordinates2) {
        const sJ = ZJ._fetchR(JJ._properties.randomNoiseCoordinates1.x, JJ._properties.randomNoiseCoordinates1.y, eJ.width, eJ.height, cJ),
          WJ = ZJ._fetchR(JJ._properties.randomNoiseCoordinates1.z, JJ._properties.randomNoiseCoordinates2.x, eJ.width, eJ.height, cJ),
          PJ = ZJ._fetchR(JJ._properties.randomNoiseCoordinates2.y, JJ._properties.randomNoiseCoordinates2.z, eJ.width, eJ.height, cJ),
          xJ = nJ.k.Jt[0],
          FJ = nJ.k.Jt[1];
        xJ.VJJ((2 * sJ - 1) * ZJ.noiseStrength.x, (2 * WJ - 1) * ZJ.noiseStrength.y, (2 * PJ - 1) * ZJ.noiseStrength.z), xJ.scaleToRef(ZJ._tempScaledUpdateSpeed, FJ), JJ.direction.addInPlace(FJ)
      }
    }

    function CZ(JJ, ZJ) {
      ZJ.gravity.scaleToRef(ZJ._tempScaledUpdateSpeed, ZJ._scaledGravity), JJ.direction.addInPlace(ZJ._scaledGravity)
    }

    function tZ(JJ, ZJ) {
      JJ.size = (0, RJ.RandomRange)(ZJ.minSize, ZJ.maxSize), JJ.scale.VJJ((0, RJ.RandomRange)(ZJ.minScaleX, ZJ.maxScaleX), (0, RJ.RandomRange)(ZJ.minScaleY, ZJ.maxScaleY))
    }

    function gZ(JJ, ZJ) {
      JJ._properties.currentSizeGradient = ZJ._sizeGradients[0], JJ._properties.currentSize1 = JJ._properties.currentSizeGradient.getFactor(), JJ.size = JJ._properties.currentSize1, ZJ._sizeGradients.length > 1 ? JJ._properties.currentSize2 = ZJ._sizeGradients[1].getFactor() : JJ._properties.currentSize2 = JJ._properties.currentSize1, JJ.scale.VJJ((0, RJ.RandomRange)(ZJ.minScaleX, ZJ.maxScaleX), (0, RJ.RandomRange)(ZJ.minScaleY, ZJ.maxScaleY))
    }

    function pZ(JJ, ZJ) {
      const cJ = ZJ._actualFrame / ZJ.targetStopDuration;
      eJ.p.GetCurrentGradient(cJ, ZJ._startSizeGradients, ((cJ, eJ, sJ) => {
        cJ !== ZJ._currentStartSizeGradient && (ZJ._currentStartSize1 = ZJ._currentStartSize2, ZJ._currentStartSize2 = eJ.getFactor(), ZJ._currentStartSizeGradient = cJ);
        const nJ = (0, RJ.Lerp)(ZJ._currentStartSize1, ZJ._currentStartSize2, sJ);
        JJ.scale.scaleInPlace(nJ)
      }))
    }

    function qZ(JJ, ZJ) {
      eJ.p.GetCurrentGradient(ZJ._ratio, ZJ._sizeGradients, ((ZJ, cJ, eJ) => {
        ZJ !== JJ._properties.currentSizeGradient && (JJ._properties.currentSize1 = JJ._properties.currentSize2, JJ._properties.currentSize2 = cJ.getFactor(), JJ._properties.currentSizeGradient = ZJ), JJ.size = (0, RJ.Lerp)(JJ._properties.currentSize1, JJ._properties.currentSize2, eJ)
      }))
    }

    function jZ(JJ, ZJ) {
      JJ.remapData = new nJ.r(0, 1, 0, 1)
    }

    function IZ(JJ, ZJ) {
      ZJ._colorRemapGradients && ZJ._colorRemapGradients.length > 0 && eJ.p.GetCurrentGradient(ZJ._ratio, ZJ._colorRemapGradients, ((ZJ, cJ, eJ) => {
        const sJ = (0, RJ.Lerp)(ZJ.factor1, cJ.factor1, eJ),
          nJ = (0, RJ.Lerp)(ZJ.factor2, cJ.factor2, eJ);
        JJ.remapData.x = sJ, JJ.remapData.y = nJ - sJ
      })), ZJ._alphaRemapGradients && ZJ._alphaRemapGradients.length > 0 && eJ.p.GetCurrentGradient(ZJ._ratio, ZJ._alphaRemapGradients, ((ZJ, cJ, eJ) => {
        const sJ = (0, RJ.Lerp)(ZJ.factor1, cJ.factor1, eJ),
          nJ = (0, RJ.Lerp)(ZJ.factor2, cJ.factor2, eJ);
        JJ.remapData.z = sJ, JJ.remapData.w = nJ - sJ
      }))
    }

    function wZ(JJ, ZJ) {
      const cJ = (0, RJ.Clamp)(ZJ._actualFrame / ZJ.targetStopDuration);
      eJ.p.GetCurrentGradient(cJ, ZJ._lifeTimeGradients, ((ZJ, eJ) => {
        const sJ = ZJ,
          nJ = eJ,
          WJ = sJ.getFactor(),
          PJ = nJ.getFactor(),
          xJ = (cJ - sJ.gradient) / (nJ.gradient - sJ.gradient);
        JJ.lifeTime = (0, RJ.Lerp)(WJ, PJ, xJ)
      })), ZJ._emitPower = (0, RJ.RandomRange)(ZJ.minEmitPower, ZJ.maxEmitPower)
    }

    function LZ(JJ, ZJ) {
      JJ.lifeTime = (0, RJ.RandomRange)(ZJ.minLifeTime, ZJ.maxLifeTime), ZJ._emitPower = (0, RJ.RandomRange)(ZJ.minEmitPower, ZJ.maxEmitPower)
    }

    function AZ(JJ, ZJ) {
      0 === ZJ._emitPower ? (JJ._properties.initialDirection ? JJ._properties.initialDirection.yV(JJ.direction) : JJ._properties.initialDirection = JJ.direction.clone(), JJ.direction.set(0, 0, 0)) : (JJ._properties.initialDirection = null, JJ.direction.scaleInPlace(ZJ._emitPower)), JJ.direction.addInPlace(ZJ._inheritedVelocityOffset)
    }

    function bZ(JJ, ZJ) {
      JJ.angularSpeed = (0, RJ.RandomRange)(ZJ.minAngularSpeed, ZJ.maxAngularSpeed), JJ.angle = (0, RJ.RandomRange)(ZJ.minInitialRotation, ZJ.maxInitialRotation)
    }

    function EZ(JJ, ZJ) {
      JJ._properties.currentAngularSpeedGradient = ZJ._angularSpeedGradients[0], JJ.angularSpeed = JJ._properties.currentAngularSpeedGradient.getFactor(), JJ._properties.currentAngularSpeed1 = JJ.angularSpeed, ZJ._angularSpeedGradients.length > 1 ? JJ._properties.currentAngularSpeed2 = ZJ._angularSpeedGradients[1].getFactor() : JJ._properties.currentAngularSpeed2 = JJ._properties.currentAngularSpeed1, JJ.angle = (0, RJ.RandomRange)(ZJ.minInitialRotation, ZJ.maxInitialRotation)
    }

    function HZ(JJ, ZJ) {
      JJ._properties.initialStartSpriteCellId = ZJ.startSpriteCellID, JJ._properties.initialEndSpriteCellId = ZJ.endSpriteCellID, JJ._properties.initialSpriteCellLoop = ZJ.spriteCellLoop
    }

    function aZ(JJ, ZJ) {
      JJ.previousItem = ZJ.previousItem, JJ.nextItem = ZJ, ZJ.previousItem && (ZJ.previousItem.nextItem = JJ), ZJ.previousItem = JJ
    }

    function vZ(JJ, ZJ) {
      JJ.previousItem = ZJ, JJ.nextItem = ZJ.nextItem, ZJ.nextItem && (ZJ.nextItem.previousItem = JJ), ZJ.nextItem = JJ
    }

    function zZ(JJ) {
      JJ.previousItem && (JJ.previousItem.nextItem = JJ.nextItem), JJ.nextItem && (JJ.nextItem.previousItem = JJ.previousItem)
    }
    var QZ = cJ(42345);
    class VZ extends LJ {
      get startDirectionFunction() {
        return this._startDirectionFunction
      }
      set startDirectionFunction(JJ) {
        this._startDirectionFunction !== JJ && (this._startDirectionFunction = JJ, this._directionCreation.process = JJ ? JZ : oJ)
      }
      get startPositionFunction() {
        return this._startPositionFunction
      }
      set startPositionFunction(JJ) {
        this._startPositionFunction !== JJ && (this._startPositionFunction = JJ, this._positionCreation.process = JJ ? PZ : WZ)
      }
      set onDispose(JJ) {
        this._onDisposeObserver && this.XM.remove(this._onDisposeObserver), this._onDisposeObserver = this.XM.add(JJ)
      }
      get uH() {
        return this._isDisposed
      }
      get useRampGradients() {
        return this._useRampGradients
      }
      set useRampGradients(JJ) {
        this._useRampGradients !== JJ && (this._useRampGradients = JJ, this._resetEffect(), JJ ? (this._rampCreation = {
          process: jZ,
          previousItem: null,
          nextItem: null
        }, vZ(this._rampCreation, this._colorDeadCreation), this._gravityProcessing && (this._remapGradientProcessing = {
          process: IZ,
          previousItem: null,
          nextItem: null
        }, vZ(this._remapGradientProcessing, this._gravityProcessing))) : (zZ(this._rampCreation), zZ(this._remapGradientProcessing)))
      }
      get isLocal() {
        return this._isLocal
      }
      set isLocal(JJ) {
        this._isLocal !== JJ && (this._isLocal = JJ, JJ ? (this._isLocalCreation = {
          process: xZ,
          previousItem: null,
          nextItem: null
        }, vZ(this._isLocalCreation, this._positionCreation)) : zZ(this._isLocalCreation))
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
      set _isAnimationSheetEnabled(JJ) {
        this._animationSheetEnabled !== JJ && (this._animationSheetEnabled = JJ, JJ ? (this._sheetCreation = {
          process: HZ,
          previousItem: null,
          nextItem: null
        }, vZ(this._sheetCreation, this._colorDeadCreation)) : zZ(this._sheetCreation), this._reset())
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
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._customWrappers[JJ]?.effect ?? this._customWrappers[0].effect
      }
      _getCustomDrawWrapper() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._customWrappers[JJ] ?? this._customWrappers[0]
      }
      setCustomEffect(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this._customWrappers[ZJ] = new lJ.d(this._engine), this._customWrappers[ZJ].effect = JJ, this._customWrappers[ZJ].drawContext && (this._customWrappers[ZJ].drawContext.useInstancing = this._useInstancing)
      }
      get onBeforeDrawParticlesObservable() {
        return this._onBeforeDrawParticlesObservable || (this._onBeforeDrawParticlesObservable = new sJ.e), this._onBeforeDrawParticlesObservable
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
      set noiseTexture(JJ) {
        if (this.noiseTexture !== JJ) {
          if (this._noiseTexture = JJ, !JJ) return zZ(this._noiseCreation), void zZ(this._noiseProcessing);
          this._noiseCreation = {
            process: SZ,
            previousItem: null,
            nextItem: null
          }, vZ(this._noiseCreation, this._colorDeadCreation), this._noiseProcessing = {
            process: RZ,
            previousItem: null,
            nextItem: null
          }, vZ(this._noiseProcessing, this._positionProcessing)
        }
      }
      constructor(JJ, ZJ, cJ) {
        let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          WJ = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          PJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .01,
          FJ = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        OJ || (OJ = !0, VJ(uJ.h, YJ)), (0, KJ.c)(), super(JJ), this._emitterInverseWorldMatrix = nJ.e.Identity(), this._startDirectionFunction = null, this._startPositionFunction = null, this._inheritedVelocityOffset = new nJ.o, this.XM = new sJ.e, this.onStoppedObservable = new sJ.e, this.onStartedObservable = new sJ.e, this._noiseTextureSize = null, this._noiseTextureData = null, this._particles = new Array, this._stockParticles = new Array, this._newPartsExcess = 0, this._vertexBuffers = {}, this._renderPassObserver = null, this._scaledColorStep = new iJ.f(0, 0, 0, 0), this._colorDiff = new iJ.f(0, 0, 0, 0), this._scaledGravity = nJ.o.Zero(), this._currentRenderId = -1, this._useInstancing = !1, this._useFixedCapacityForSnapshot = !1, this._fixedCapacityHighWaterMark = 0, this._isDisposed = !1, this._started = !1, this._stopped = !1, this._actualFrame = 0, this._currentEmitRate1 = 0, this._currentEmitRate2 = 0, this._currentStartSize1 = 0, this._currentStartSize2 = 0, this.updateInAnimate = !0, this._rawTextureWidth = 256, this._useRampGradients = !1, this._updateQueueStart = null, this._startSizeCreation = null, this._createQueueStart = null, this._isLocal = !1, this.isGPU = !1, this._shaderLanguage = 0, this._onBeforeDrawParticlesObservable = null, this._emitFromParticle = JJ => {}, this.recycleParticle = JJ => {
          const ZJ = this._particles.pop();
          ZJ !== JJ && ZJ.copyTo(JJ), ZJ.metadata = null, this._stockParticles.push(ZJ)
        }, this._createParticle = () => {
          let JJ;
          return 0 !== this._stockParticles.length ? (JJ = this._stockParticles.pop(), JJ._reset()) : JJ = new bJ(this), this._prepareParticle(JJ), JJ
        }, this.paused = !1, this._shadersLoaded = !1, this._capacity = ZJ, this._epsilon = PJ, cJ && "Scene" !== cJ.getClassName() ? (this._engine = cJ, this.defaultProjectionMatrix = nJ.e.PerspectiveFovLH(.8, 1, .1, 100, this._engine.isNDCHalfZRange)) : (this._scene = cJ || xJ.d.LastCreatedScene, this._engine = this._scene.TC(), this.uniqueId = this._scene.getUniqueId(), this.layerMask = this._scene.defaultRenderableLayerMask, this._scene.ZH.push(this)), this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._initShaderSourceAsync(), this._lifeTimeCreation = {
          process: LZ,
          previousItem: null,
          nextItem: null
        }, this._positionCreation = {
          process: WZ,
          previousItem: null,
          nextItem: null
        }, vZ(this._positionCreation, this._lifeTimeCreation), this._directionCreation = {
          process: oJ,
          previousItem: null,
          nextItem: null
        }, vZ(this._directionCreation, this._positionCreation), this._emitPowerCreation = {
          process: AZ,
          previousItem: null,
          nextItem: null
        }, vZ(this._emitPowerCreation, this._directionCreation), this._sizeCreation = {
          process: tZ,
          previousItem: null,
          nextItem: null
        }, vZ(this._sizeCreation, this._emitPowerCreation), this._angleCreation = {
          process: bZ,
          previousItem: null,
          nextItem: null
        }, vZ(this._angleCreation, this._sizeCreation), this._colorCreation = {
          process: BJ,
          previousItem: null,
          nextItem: null
        }, vZ(this._colorCreation, this._angleCreation), this._colorDeadCreation = {
          process: rJ,
          previousItem: null,
          nextItem: null
        }, vZ(this._colorDeadCreation, this._colorCreation), this._createQueueStart = this._lifeTimeCreation, FJ || (this._colorProcessing = {
          process: XJ,
          previousItem: null,
          nextItem: null
        }, this._angularSpeedProcessing = {
          process: TJ,
          previousItem: null,
          nextItem: null
        }, vZ(this._angularSpeedProcessing, this._colorProcessing), this._directionProcessing = {
          process: nZ,
          previousItem: null,
          nextItem: null
        }, vZ(this._directionProcessing, this._angularSpeedProcessing), this._positionProcessing = {
          process: FZ,
          previousItem: null,
          nextItem: null
        }, vZ(this._positionProcessing, this._directionProcessing), this._gravityProcessing = {
          process: CZ,
          previousItem: null,
          nextItem: null
        }, vZ(this._gravityProcessing, this._positionProcessing), this._updateQueueStart = this._colorProcessing), this._isAnimationSheetEnabled = WJ, this._attachImageProcessingConfiguration(null), this._customWrappers = {
          0: new lJ.d(this._engine)
        }, this._customWrappers[0].effect = eJ, this._drawWrappers = [], this._useInstancing = this._engine.getCaps().instancedArrays, this._createIndexBuffer(), this._createVertexBuffers(), this.particleEmitterType = new hJ.b, this.updateFunction = JJ => {
          this.noiseTexture && (this._noiseTextureSize = this.noiseTexture.getSize(), this.noiseTexture.getContent()?.then((JJ => {
            this._noiseTextureData = JJ
          })));
          const ZJ = JJ === this._particles;
          for (let cJ = 0; cJ < JJ.length; cJ++) {
            const eJ = JJ[cJ];
            this._tempScaledUpdateSpeed = this._scaledUpdateSpeed;
            const sJ = eJ.age;
            if (eJ.age += this._tempScaledUpdateSpeed, eJ.age > eJ.lifeTime) {
              const JJ = eJ.age - sJ,
                ZJ = eJ.lifeTime - sJ;
              this._tempScaledUpdateSpeed = ZJ * this._tempScaledUpdateSpeed / JJ, eJ.age = eJ.lifeTime
            }
            this._ratio = eJ.age / eJ.lifeTime, eJ._properties.directionScale = this._tempScaledUpdateSpeed;
            let nJ = this._updateQueueStart;
            for (; nJ;) nJ.process(eJ, this), nJ = nJ.nextItem;
            if (this._isAnimationSheetEnabled && !FJ && eJ.updateCellIndex(), eJ._inheritParticleInfoToSubEmitters(), eJ.age >= eJ.lifeTime) {
              if (this._emitFromParticle(eJ), eJ._properties.attachedSubEmitters) {
                for (const JJ of eJ._properties.attachedSubEmitters) JJ.particleSystem.disposeOnStop = !0, JJ.particleSystem.stop();
                eJ._properties.attachedSubEmitters = null
              }
              this.recycleParticle(eJ), ZJ && cJ--
            } else;
          }
        }
      }
      serialize(JJ) {
        throw new Error("Method not implemented.")
      }
      clone(JJ, ZJ) {
        throw new Error("Method not implemented.")
      }
      _syncLifeTimeCreation() {
        this.targetStopDuration && this._lifeTimeGradients && this._lifeTimeGradients.length > 0 ? this._lifeTimeCreation.process = wZ : this._lifeTimeCreation.process = LZ
      }
      _syncStartSizeCreation() {
        this._startSizeGradients && this._startSizeGradients[0] && this.targetStopDuration ? this._startSizeCreation || (this._startSizeCreation = {
          process: pZ,
          previousItem: null,
          nextItem: null
        }, vZ(this._startSizeCreation, this._sizeCreation)) : this._startSizeCreation && (zZ(this._startSizeCreation), this._startSizeCreation = null)
      }
      get targetStopDuration() {
        return this._targetStopDuration
      }
      set targetStopDuration(JJ) {
        this.targetStopDuration !== JJ && (this._targetStopDuration = JJ, this._syncLifeTimeCreation(), this._syncStartSizeCreation())
      }
      addLifeTimeGradient(JJ, ZJ, cJ) {
        return this._lifeTimeGradients || (this._lifeTimeGradients = []), this._addFactorGradient(this._lifeTimeGradients, JJ, ZJ, cJ), this._syncLifeTimeCreation(), this
      }
      removeLifeTimeGradient(JJ) {
        return this._removeFactorGradient(this._lifeTimeGradients, JJ), this._syncLifeTimeCreation(), this
      }
      addSizeGradient(JJ, ZJ, cJ) {
        return this._sizeGradients || (this._sizeGradients = []), 0 === this._sizeGradients.length && (this._sizeCreation.process = gZ, this._sizeGradientProcessing = {
          process: qZ,
          previousItem: null,
          nextItem: null
        }, aZ(this._sizeGradientProcessing, this._gravityProcessing)), this._addFactorGradient(this._sizeGradients, JJ, ZJ, cJ), this
      }
      removeSizeGradient(JJ) {
        return this._removeFactorGradient(this._sizeGradients, JJ), 0 === this._sizeGradients?.length && (zZ(this._sizeGradientProcessing), this._sizeCreation.process = tZ), this
      }
      addColorRemapGradient(JJ, ZJ, cJ) {
        return this._colorRemapGradients || (this._colorRemapGradients = []), this._addFactorGradient(this._colorRemapGradients, JJ, ZJ, cJ), this
      }
      removeColorRemapGradient(JJ) {
        return this._removeFactorGradient(this._colorRemapGradients, JJ), this
      }
      addAlphaRemapGradient(JJ, ZJ, cJ) {
        return this._alphaRemapGradients || (this._alphaRemapGradients = []), this._addFactorGradient(this._alphaRemapGradients, JJ, ZJ, cJ), this
      }
      removeAlphaRemapGradient(JJ) {
        return this._removeFactorGradient(this._alphaRemapGradients, JJ), this
      }
      addAngularSpeedGradient(JJ, ZJ, cJ) {
        return this._angularSpeedGradients || (this._angularSpeedGradients = []), 0 === this._angularSpeedGradients.length && (this._angleCreation.process = EZ, this._angularSpeedGradientProcessing = {
          process: UJ,
          previousItem: null,
          nextItem: null
        }, aZ(this._angularSpeedGradientProcessing, this._angularSpeedProcessing)), this._addFactorGradient(this._angularSpeedGradients, JJ, ZJ, cJ), this
      }
      removeAngularSpeedGradient(JJ) {
        return this._removeFactorGradient(this._angularSpeedGradients, JJ), 0 === this._angularSpeedGradients?.length && (this._angleCreation.process = bZ, zZ(this._angularSpeedGradientProcessing)), this
      }
      addVelocityGradient(JJ, ZJ, cJ) {
        return this._velocityGradients || (this._velocityGradients = []), 0 === this._velocityGradients.length && (this._velocityCreation = {
          process: ZZ,
          previousItem: null,
          nextItem: null
        }, vZ(this._velocityCreation, this._angleCreation), this._velocityGradientProcessing = {
          process: eZ,
          previousItem: null,
          nextItem: null
        }, aZ(this._velocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._velocityGradients, JJ, ZJ, cJ), this
      }
      removeVelocityGradient(JJ) {
        return this._removeFactorGradient(this._velocityGradients, JJ), 0 === this._velocityGradients?.length && (zZ(this._velocityCreation), zZ(this._velocityGradientProcessing)), this
      }
      addLimitVelocityGradient(JJ, ZJ, cJ) {
        return this._limitVelocityGradients || (this._limitVelocityGradients = []), 0 === this._limitVelocityGradients.length && (this._limitVelocityCreation = {
          process: cZ,
          previousItem: null,
          nextItem: null
        }, vZ(this._limitVelocityCreation, this._angleCreation), this._limitVelocityGradientProcessing = {
          process: sZ,
          previousItem: null,
          nextItem: null
        }, vZ(this._limitVelocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._limitVelocityGradients, JJ, ZJ, cJ), this
      }
      removeLimitVelocityGradient(JJ) {
        return this._removeFactorGradient(this._limitVelocityGradients, JJ), 0 === this._limitVelocityGradients?.length && (zZ(this._limitVelocityCreation), zZ(this._limitVelocityGradientProcessing)), this
      }
      addDragGradient(JJ, ZJ, cJ) {
        return this._dragGradients || (this._dragGradients = []), 0 === this._dragGradients.length && (this._dragCreation = {
          process: iZ,
          previousItem: null,
          nextItem: null
        }, aZ(this._dragCreation, this._colorDeadCreation), this._dragGradientProcessing = {
          process: hZ,
          previousItem: null,
          nextItem: null
        }, aZ(this._dragGradientProcessing, this._positionProcessing)), this._addFactorGradient(this._dragGradients, JJ, ZJ, cJ), this
      }
      removeDragGradient(JJ) {
        return this._removeFactorGradient(this._dragGradients, JJ), 0 === this._dragGradients?.length && (zZ(this._dragCreation), zZ(this._dragGradientProcessing)), this
      }
      addStartSizeGradient(JJ, ZJ, cJ) {
        return this._startSizeGradients || (this._startSizeGradients = []), this._addFactorGradient(this._startSizeGradients, JJ, ZJ, cJ), this._syncStartSizeCreation(), this
      }
      removeStartSizeGradient(JJ) {
        return this._removeFactorGradient(this._startSizeGradients, JJ), this._syncStartSizeCreation(), this
      }
      _createRampGradientTexture() {
        if (!this._rampGradients || !this._rampGradients.length || this._rampGradientsTexture || !this._scene) return;
        const JJ = new Uint8Array(4 * this._rawTextureWidth),
          ZJ = iJ.k.Color3[0];
        for (let cJ = 0; cJ < this._rawTextureWidth; cJ++) {
          const sJ = cJ / this._rawTextureWidth;
          eJ.p.GetCurrentGradient(sJ, this._rampGradients, ((eJ, sJ, nJ) => {
            iJ.b.LerpToRef(eJ.color, sJ.color, nJ, ZJ), JJ[4 * cJ] = 255 * ZJ.r, JJ[4 * cJ + 1] = 255 * ZJ.g, JJ[4 * cJ + 2] = 255 * ZJ.b, JJ[4 * cJ + 3] = 255
          }))
        }
        this._rampGradientsTexture = PJ.e.CreateRGBATexture(JJ, this._rawTextureWidth, 1, this._scene, !1, !1, 1)
      }
      getRampGradients() {
        return this._rampGradients
      }
      forceRefreshGradients() {
        this._syncRampGradientTexture()
      }
      _syncRampGradientTexture() {
        this._rampGradients && (this._rampGradients.sort(((JJ, ZJ) => JJ.gradient < ZJ.gradient ? -1 : JJ.gradient > ZJ.gradient ? 1 : 0)), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._createRampGradientTexture())
      }
      addRampGradient(JJ, ZJ) {
        this._rampGradients || (this._rampGradients = []);
        const cJ = new eJ.i(JJ, ZJ);
        return this._rampGradients.push(cJ), this._syncRampGradientTexture(), this
      }
      removeRampGradient(JJ) {
        return this._removeGradientAndTexture(JJ, this._rampGradients, this._rampGradientsTexture), this._rampGradientsTexture = null, this._rampGradients && this._rampGradients.length > 0 && this._createRampGradientTexture(), this
      }
      addColorGradient(JJ, ZJ, cJ) {
        this._colorGradients || (this._colorGradients = []), 0 === this._colorGradients.length && (this._colorCreation.process = mJ, this._colorProcessing.process = fJ);
        const sJ = new eJ.e(JJ, ZJ, cJ);
        return this._colorGradients.push(sJ), this._colorGradients.sort(((JJ, ZJ) => JJ.gradient < ZJ.gradient ? -1 : JJ.gradient > ZJ.gradient ? 1 : 0)), this
      }
      removeColorGradient(JJ) {
        if (!this._colorGradients) return this;
        let ZJ = 0;
        for (const cJ of this._colorGradients) {
          if (cJ.gradient === JJ) {
            this._colorGradients.splice(ZJ, 1);
            break
          }
          ZJ++
        }
        return 0 === this._colorGradients.length && (this._colorCreation.process = BJ, this._colorProcessing.process = XJ), this
      }
      resetDrawCache() {
        if (this._drawWrappers) {
          for (const JJ of this._drawWrappers)
            if (JJ)
              for (const ZJ of JJ) ZJ?.dispose();
          this._drawWrappers = []
        }
      }
      _fetchR(JJ, ZJ, cJ, eJ, sJ) {
        return sJ[4 * (((JJ = .5 * Math.abs(JJ) + .5) * cJ % cJ | 0) + ((ZJ = .5 * Math.abs(ZJ) + .5) * eJ % eJ | 0) * cJ)] / 255
      }
      _reset() {
        this._resetEffect()
      }
      _resetEffect() {
        this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayObject = null), this._createVertexBuffers()
      }
      _createVertexBuffers() {
        this._vertexBufferSize = this._useInstancing ? 10 : 12, this._isAnimationSheetEnabled && (this._vertexBufferSize += 1), this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexBufferSize += 3), this._useRampGradients && (this._vertexBufferSize += 4);
        const JJ = this._engine,
          ZJ = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
        this._vertexData = new Float32Array(this._capacity * ZJ), this._vertexBuffer = new WJ.d(JJ, this._vertexData, !0, ZJ);
        let cJ = 0;
        const eJ = this._vertexBuffer.createVertexBuffer(WJ.j.PositionKind, cJ, 3, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[WJ.j.PositionKind] = eJ, cJ += 3;
        const sJ = this._vertexBuffer.createVertexBuffer(WJ.j.ColorKind, cJ, 4, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[WJ.j.ColorKind] = sJ, cJ += 4;
        const nJ = this._vertexBuffer.createVertexBuffer("angle", cJ, 1, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.angle = nJ, cJ += 1;
        const PJ = this._vertexBuffer.createVertexBuffer("size", cJ, 2, this._vertexBufferSize, this._useInstancing);
        if (this._vertexBuffers.size = PJ, cJ += 2, this._isAnimationSheetEnabled) {
          const JJ = this._vertexBuffer.createVertexBuffer("cellIndex", cJ, 1, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.cellIndex = JJ, cJ += 1
        }
        if (!this._isBillboardBased || 8 === this.billboardMode || 9 === this.billboardMode) {
          const JJ = this._vertexBuffer.createVertexBuffer("direction", cJ, 3, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.direction = JJ, cJ += 3
        }
        if (this._useRampGradients) {
          const JJ = this._vertexBuffer.createVertexBuffer("remapData", cJ, 4, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.remapData = JJ, cJ += 4
        }
        let xJ;
        if (this._useInstancing) {
          const ZJ = new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]);
          this._spriteBuffer = new WJ.d(JJ, ZJ, !1, 2), xJ = this._spriteBuffer.createVertexBuffer("offset", 0, 2)
        } else xJ = this._vertexBuffer.createVertexBuffer("offset", cJ, 2, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.offset = xJ, this.resetDrawCache()
      }
      _createIndexBuffer() {
        if (this._useInstancing) return void(this._linesIndexBufferUseInstancing = this._engine.createIndexBuffer(new Uint32Array([0, 1, 1, 3, 3, 2, 2, 0, 0, 3])));
        const JJ = [],
          ZJ = [];
        let cJ = 0;
        for (let eJ = 0; eJ < this._capacity; eJ++) JJ.push(cJ), JJ.push(cJ + 1), JJ.push(cJ + 2), JJ.push(cJ), JJ.push(cJ + 2), JJ.push(cJ + 3), ZJ.push(cJ, cJ + 1, cJ + 1, cJ + 2, cJ + 2, cJ + 3, cJ + 3, cJ, cJ, cJ + 3), cJ += 4;
        this._indexBuffer = this._engine.createIndexBuffer(JJ), this._linesIndexBuffer = this._engine.createIndexBuffer(ZJ)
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
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
        if (!this.targetStopDuration && this._hasTargetStopDurationDependantGradient()) throw "Particle system started with a targetStopDuration dependant gradient (eg. startSizeGradients) but no targetStopDuration set";
        if (JJ) return this.startDelay = JJ, void setTimeout((() => {
          this.start(0)
        }), JJ);
        if (this._started = !0, this._stopped = !1, this._actualFrame = 0, this._preStart(), this._emitRateGradients && (this._emitRateGradients.length > 0 && (this._currentEmitRateGradient = this._emitRateGradients[0], this._currentEmitRate1 = this._currentEmitRateGradient.getFactor(), this._currentEmitRate2 = this._currentEmitRate1), this._emitRateGradients.length > 1 && (this._currentEmitRate2 = this._emitRateGradients[1].getFactor())), this._startSizeGradients && (this._startSizeGradients.length > 0 && (this._currentStartSizeGradient = this._startSizeGradients[0], this._currentStartSize1 = this._currentStartSizeGradient.getFactor(), this._currentStartSize2 = this._currentStartSize1), this._startSizeGradients.length > 1 && (this._currentStartSize2 = this._startSizeGradients[1].getFactor())), this.preWarmCycles) {
          -1 !== this.emitter?.getClassName().indexOf("Mesh") && this.emitter.computeWorldMatrix(!0), this._scene?.updateTransformMatrix();
          const JJ = this.noiseTexture;
          if (JJ && JJ.onGeneratedObservable) JJ.onGeneratedObservable.addOnce((() => {
            setTimeout((() => {
              for (let ZJ = 0; ZJ < this.preWarmCycles; ZJ++) this.animate(!0), JJ.render()
            }))
          }));
          else
            for (let ZJ = 0; ZJ < this.preWarmCycles; ZJ++) this.animate(!0)
        }
        this.beginAnimationOnStart && this.animations && this.animations.length > 0 && this._scene && this._scene.beginAnimation(this, this.beginAnimationFrom, this.beginAnimationTo, this.beginAnimationLoop), this.onStartedObservable.notifyObservers(this)
      }
      stop() {
        let JJ = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._stopped || (this.onStoppedObservable.notifyObservers(this), this._stopped = !0, this._postStop(JJ))
      }
      _postStop(JJ) {}
      reset() {
        this._stockParticles.length = 0, this._particles.length = 0
      }
      _appendParticleVertex(JJ, ZJ, cJ, eJ) {
        let sJ = JJ * this._vertexBufferSize;
        const WJ = nJ.k.Jt[0].yV(this._scene?.floatingOriginOffset || nJ.o.ZeroReadOnly);
        if (this._vertexData[sJ++] = ZJ.position.x + this.worldOffset.x - WJ.x, this._vertexData[sJ++] = ZJ.position.y + this.worldOffset.y - WJ.y, this._vertexData[sJ++] = ZJ.position.z + this.worldOffset.z - WJ.z, this._vertexData[sJ++] = ZJ.color.r, this._vertexData[sJ++] = ZJ.color.g, this._vertexData[sJ++] = ZJ.color.b, this._vertexData[sJ++] = ZJ.color.a, this._vertexData[sJ++] = ZJ.angle, this._vertexData[sJ++] = ZJ.scale.x * ZJ.size, this._vertexData[sJ++] = ZJ.scale.y * ZJ.size, this._isAnimationSheetEnabled && (this._vertexData[sJ++] = ZJ.cellIndex), this._isBillboardBased) 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexData[sJ++] = ZJ.direction.x, this._vertexData[sJ++] = ZJ.direction.y, this._vertexData[sJ++] = ZJ.direction.z);
        else if (ZJ._properties.initialDirection) {
          let JJ = ZJ._properties.initialDirection;
          this.isLocal && (nJ.o.TransformNormalToRef(JJ, this._emitterWorldMatrix, nJ.k.Jt[0]), JJ = nJ.k.Jt[0]), 0 === JJ.x && 0 === JJ.z && (JJ.x = .001), this._vertexData[sJ++] = JJ.x, this._vertexData[sJ++] = JJ.y, this._vertexData[sJ++] = JJ.z
        } else {
          let JJ = ZJ.direction;
          this.isLocal && (nJ.o.TransformNormalToRef(JJ, this._emitterWorldMatrix, nJ.k.Jt[0]), JJ = nJ.k.Jt[0]), 0 === JJ.x && 0 === JJ.z && (JJ.x = .001), this._vertexData[sJ++] = JJ.x, this._vertexData[sJ++] = JJ.y, this._vertexData[sJ++] = JJ.z
        }
        this._useRampGradients && ZJ.remapData && (this._vertexData[sJ++] = ZJ.remapData.x, this._vertexData[sJ++] = ZJ.remapData.y, this._vertexData[sJ++] = ZJ.remapData.z, this._vertexData[sJ++] = ZJ.remapData.w), this._useInstancing || (this._isAnimationSheetEnabled && (0 === cJ ? cJ = this._epsilon : 1 === cJ && (cJ = 1 - this._epsilon), 0 === eJ ? eJ = this._epsilon : 1 === eJ && (eJ = 1 - this._epsilon)), this._vertexData[sJ++] = cJ, this._vertexData[sJ] = eJ)
      }
      _prepareParticle(JJ) {}
      _createNewOnes(JJ) {
        let ZJ;
        for (let cJ = 0; cJ < JJ && this._particles.length !== this._capacity; cJ++) {
          ZJ = this._createParticle(), this._particles.push(ZJ);
          let JJ = this._createQueueStart;
          for (; JJ;) JJ.process(ZJ, this), JJ = JJ.nextItem;
          ZJ._inheritParticleInfoToSubEmitters()
        }
      }
      _update(JJ) {
        if (this._alive = this._particles.length > 0, this.emitter.position) {
          const JJ = this.emitter;
          this._emitterWorldMatrix = JJ.getWorldMatrix()
        } else {
          const JJ = this.emitter;
          this._emitterWorldMatrix = nJ.e.Translation(JJ.x, JJ.y, JJ.z)
        }
        this._emitterWorldMatrix.invertToRef(this._emitterInverseWorldMatrix), this.updateFunction(this._particles), this._createNewOnes(JJ)
      }
      static _GetAttributeNamesOrOptions() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const eJ = [WJ.j.PositionKind, WJ.j.ColorKind, "angle", "offset", "size"];
        return JJ && eJ.push("cellIndex"), ZJ || eJ.push("direction"), cJ && eJ.push("remapData"), eJ
      }
      static _GetEffectCreationOptions() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const eJ = ["invView", "view", "projection", "textureMask", "translationPivot", "eyePosition"];
        return (0, NJ.c)(eJ), JJ && eJ.push("particlesInfos"), ZJ && eJ.push("logarithmicDepthConstant"), cJ && (eJ.push("vFogInfos"), eJ.push("vFogColor")), eJ
      }
      fillDefines(JJ, ZJ) {
        let cJ = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._scene && ((0, NJ.o)(this, this._scene, JJ), this.applyFog && this._scene.fogEnabled && 0 !== this._scene.fogMode && JJ.push("#define FOG")), this._isAnimationSheetEnabled && JJ.push("#define ANIMATESHEET"), this.useLogarithmicDepth && JJ.push("#define LOGARITHMICDEPTH"), ZJ === LJ.BLENDMODE_MULTIPLY && JJ.push("#define BLENDMULTIPLYMODE"), this.isLocal && JJ.push("#define LOCAL"), this._useRampGradients && JJ.push("#define RAMPGRADIENT"), this._isBillboardBased) switch (JJ.push("#define BILLBOARD"), this.billboardMode) {
          case 2:
            JJ.push("#define BILLBOARDY");
            break;
          case 8:
          case 9:
            JJ.push("#define BILLBOARDSTRETCHED"), 9 === this.billboardMode && JJ.push("#define BILLBOARDSTRETCHED_LOCAL");
            break;
          case 7:
            JJ.push("#define BILLBOARDMODE_ALL")
        }
        cJ && this._imageProcessingConfiguration && (this._imageProcessingConfiguration.prepareDefines(this._imageProcessingConfigurationDefines), JJ.push(this._imageProcessingConfigurationDefines.toString()))
      }
      fillUniformsAttributesAndSamplerNames(JJ, ZJ, cJ) {
        ZJ.push(...VZ._GetAttributeNamesOrOptions(this._isAnimationSheetEnabled, this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode, this._useRampGradients)), JJ.push(...VZ._GetEffectCreationOptions(this._isAnimationSheetEnabled, this.useLogarithmicDepth, this.applyFog)), cJ.push("diffuseSampler", "rampSampler"), this._imageProcessingConfiguration && ((0, DJ.e)(JJ, this._imageProcessingConfigurationDefines), (0, DJ.c)(cJ, this._imageProcessingConfigurationDefines))
      }
      _getWrapper(JJ) {
        var ZJ;
        const cJ = this._getCustomDrawWrapper(JJ);
        if (cJ?.effect) return cJ;
        const eJ = [];
        this.fillDefines(eJ, JJ);
        const nJ = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          WJ = QZ.b._PrepareStringDefines(nJ, eJ),
          PJ = WJ ? QZ.b.GetConfiguration(nJ) : void 0;
        let xJ = this._drawWrappers[nJ];
        xJ || (xJ = this._drawWrappers[nJ] = [], 0 === nJ || this._renderPassObserver || (this._renderPassObserver = ((ZJ = this._engine)._onReleaseRenderPassObservable ?? (ZJ._onReleaseRenderPassObservable = new sJ.e)).add((JJ => {
          const ZJ = this._drawWrappers[JJ];
          if (ZJ) {
            for (const JJ of ZJ) JJ?.dispose();
            delete this._drawWrappers[JJ]
          }
        }))));
        let FJ = xJ[JJ];
        FJ || (FJ = new lJ.d(this._engine), FJ.drawContext && (FJ.drawContext.useInstancing = this._useInstancing), xJ[JJ] = FJ);
        const iJ = eJ.join("\n");
        if (FJ.defines !== iJ) {
          const JJ = [],
            ZJ = [],
            cJ = [];
          this.fillUniformsAttributesAndSamplerNames(ZJ, JJ, cJ), WJ && (ZJ.push("cameraInfo", "objectId", "meshBlendTag", "geometryZeroAlphaDiscard"), this.isLocal && void 0 !== PJ?.defines.PREPASS_LOCAL_POSITION_INDEX && ZJ.push("inverseEmitterWM", "geometryWorldOffset")), FJ.setEffect(this._engine.createEffect("particles", {
            attributes: JJ,
            uniformsNames: ZJ,
            samplers: cJ,
            defines: iJ,
            shaderLanguage: this._shaderLanguage,
            multiTarget: WJ,
            indexParameters: WJ ? {
              buffersCount: PJ?._mrtCount ?? 0
            } : void 0
          }, this._engine), iJ)
        }
        return FJ
      }
      _bindGeometryRendering(JJ) {
        const ZJ = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          cJ = QZ.b.GetConfiguration(ZJ);
        if (!cJ?._defines) return;
        JJ.setFloat("objectId", 0), JJ.setInt("meshBlendTag", 0);
        const eJ = this._scene?.activeCamera;
        if (JJ.setFloat2("cameraInfo", eJ?.minZ ?? 0, eJ?.maxZ ?? 1), this.isLocal && void 0 !== cJ.defines.PREPASS_LOCAL_POSITION_INDEX) {
          JJ.setMatrix("inverseEmitterWM", this._emitterInverseWorldMatrix);
          const ZJ = this.worldOffset.subtractToRef(this._scene?.floatingOriginOffset || nJ.o.ZeroReadOnly, nJ.k.Jt[0]);
          JJ.setVector3("geometryWorldOffset", ZJ)
        }
      }
      animate() {
        let JJ, ZJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._started && !this.paused) {
          if (!ZJ && this._scene) {
            if (!this.isReady()) return;
            if (this._currentRenderId === this._scene.getFrameId()) return;
            this._currentRenderId = this._scene.getFrameId()
          }
          if (this._scaledUpdateSpeed = this.updateSpeed * (ZJ ? this.preWarmStepOffset : this._scene?.getAnimationRatio() || 1), this.manualEmitCount > -1) JJ = this.manualEmitCount, this._newPartsExcess = 0, this.manualEmitCount = 0;
          else {
            const ZJ = this._calculateEmitRate();
            JJ = ZJ * this._scaledUpdateSpeed | 0, this._newPartsExcess += ZJ * this._scaledUpdateSpeed - JJ
          }
          if (this._newPartsExcess > 1 && (JJ += this._newPartsExcess | 0, this._newPartsExcess -= this._newPartsExcess | 0), this._alive = !1, this._stopped ? JJ = 0 : (this._actualFrame += this._scaledUpdateSpeed, this.targetStopDuration && this._actualFrame >= this.targetStopDuration && this.stop()), this._update(JJ), this._stopped && (this._alive || (this._started = !1, this.onAnimationEnd && this.onAnimationEnd(), this.disposeOnStop && this._scene && this._scene._toBeDisposed.push(this))), !ZJ) {
            let JJ = 0;
            for (let ZJ = 0; ZJ < this._particles.length; ZJ++) {
              const cJ = this._particles[ZJ];
              this._appendParticleVertices(JJ, cJ), JJ += this._useInstancing ? 1 : 4
            }
            if (this._vertexBuffer)
              if (this._useFixedCapacityForSnapshot) {
                const JJ = this._vertexBufferSize * (this._useInstancing ? 1 : 4),
                  ZJ = this._particles.length;
                ZJ < this._fixedCapacityHighWaterMark && this._vertexData.fill(0, ZJ * JJ, this._fixedCapacityHighWaterMark * JJ), this._fixedCapacityHighWaterMark = ZJ, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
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
        const JJ = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
        this._vertexData.fill(0, 0, this._fixedCapacityHighWaterMark * JJ), this._fixedCapacityHighWaterMark = 0, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
      }
      _calculateEmitRate() {
        let JJ = this.emitRate;
        if (this._emitRateGradients && this._emitRateGradients.length > 0 && this.targetStopDuration) {
          const ZJ = this._actualFrame / this.targetStopDuration;
          eJ.p.GetCurrentGradient(ZJ, this._emitRateGradients, ((ZJ, cJ, eJ) => {
            ZJ !== this._currentEmitRateGradient && (this._currentEmitRate1 = this._currentEmitRate2, this._currentEmitRate2 = cJ.getFactor(), this._currentEmitRateGradient = ZJ), JJ = (0, RJ.Lerp)(this._currentEmitRate1, this._currentEmitRate2, eJ)
          }))
        }
        return JJ
      }
      _appendParticleVertices(JJ, ZJ) {
        this._appendParticleVertex(JJ++, ZJ, 0, 0), this._useInstancing || (this._appendParticleVertex(JJ++, ZJ, 1, 0), this._appendParticleVertex(JJ++, ZJ, 1, 1), this._appendParticleVertex(JJ, ZJ, 0, 1))
      }
      rebuild() {
        this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._createIndexBuffer(), this._spriteBuffer?._rebuild(), this._createVertexBuffers(), this.resetDrawCache()
      }
      async _initShaderSourceAsync() {
        this._engine.isWebGPU && !VZ.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([cJ.e(665).then((() => cJ(64915))), cJ.e(659).then((() => cJ(64919)))])) : await Promise.all([cJ.e(648).then((() => cJ(64927))), Promise.all([cJ.e(641), cJ.e(674)]).then((() => cJ(64934)))]), this._shadersLoaded = !0
      }
      isReady() {
        if (!this._shadersLoaded) return !1;
        if (!this.emitter || this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady() || !this.particleTexture || !this.particleTexture.isReady()) return !1;
        if (this.blendMode !== LJ.BLENDMODE_MULTIPLYADD) {
          if (!this._getWrapper(this.blendMode).effect.isReady()) return !1
        } else {
          if (!this._getWrapper(LJ.BLENDMODE_MULTIPLY).effect.isReady()) return !1;
          if (!this._getWrapper(LJ.BLENDMODE_ADD).effect.isReady()) return !1
        }
        return !0
      }
      _render(JJ) {
        const ZJ = this._getWrapper(JJ),
          cJ = ZJ.effect,
          eJ = this._engine;
        eJ.enableEffect(ZJ);
        const sJ = this.defaultViewMatrix ?? this._scene.getViewMatrix();
        cJ.setTexture("diffuseSampler", this.particleTexture), cJ.setMatrix("view", sJ);
        const WJ = this.defaultProjectionMatrix ?? this._scene.getProjectionMatrix();
        if (cJ.setMatrix("projection", WJ), this._isAnimationSheetEnabled && this.particleTexture) {
          const JJ = this.particleTexture.getBaseSize();
          cJ.setFloat3("particlesInfos", this.spriteCellWidth / JJ.width, this.spriteCellHeight / JJ.height, this.spriteCellWidth / JJ.width)
        }
        if (cJ.setVector2("translationPivot", this.translationPivot), cJ.setFloat4("textureMask", this.textureMask.r, this.textureMask.g, this.textureMask.b, this.textureMask.a), this._isBillboardBased && this._scene) {
          const JJ = this._scene.activeCamera;
          cJ.setVector3("eyePosition", JJ.globalPosition)
        }
        this._rampGradientsTexture && (this._rampGradients && this._rampGradients.length || (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), cJ.setTexture("rampSampler", this._rampGradientsTexture));
        const PJ = cJ.defines;
        this._scene && ((0, NJ.g)(cJ, this, this._scene), this.applyFog && (0, yJ.h)(this._scene, void 0, cJ)), PJ.indexOf("#define BILLBOARDMODE_ALL") >= 0 && (sJ.invertToRef(nJ.k.Matrix[0]), cJ.setMatrix("invView", nJ.k.Matrix[0])), cJ._multiTarget && this._bindGeometryRendering(cJ), void 0 !== this._vertexArrayObject ? this._scene?.forceWireframe ? eJ.bindBuffers(this._vertexBuffers, this._linesIndexBufferUseInstancing, cJ) : (this._vertexArrayObject || (this._vertexArrayObject = this._engine.recordVertexArrayObject(this._vertexBuffers, this._indexBuffer, cJ)), this._engine.bindVertexArrayObject(this._vertexArrayObject, this._indexBuffer)) : this._indexBuffer ? eJ.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBuffer : this._indexBuffer, cJ) : eJ.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBufferUseInstancing : null, cJ), this.useLogarithmicDepth && this._scene && (0, yJ.s)(PJ, cJ, this._scene), this._imageProcessingConfiguration && !this._imageProcessingConfiguration.applyByPostProcess && this._imageProcessingConfiguration.bind(cJ), this._setEngineBasedOnBlendMode(JJ), cJ._multiTarget && QZ.b._BindZeroAlphaDiscard(eJ, cJ);
        let xJ = !1;
        try {
          QZ.b._BindAttachmentsForEffect(eJ, cJ) && (this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.notifyObservers(cJ), this._useInstancing ? this._scene?.forceWireframe ? eJ.drawElementsType(6, 0, 10, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : eJ.drawArraysType(7, 0, 4, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : this._scene?.forceWireframe ? eJ.drawElementsType(1, 0, 10 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)) : eJ.drawElementsType(0, 0, 6 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)), xJ = !0)
        } finally {
          QZ.b._RestoreAttachments(eJ)
        }
        return xJ ? this._particles.length : 0
      }
      render() {
        if (!this.isReady() || !this._particles.length && !this._useFixedCapacityForSnapshot) return 0;
        const JJ = this._engine;
        let ZJ;
        return JJ.setState && (JJ.setState(!1), this.forceDepthWrite && JJ.setDepthWrite(!0)), ZJ = this.blendMode === LJ.BLENDMODE_MULTIPLYADD ? this._render(LJ.BLENDMODE_MULTIPLY) + this._render(LJ.BLENDMODE_ADD) : this._render(this.blendMode), this._engine.unbindInstanceAttributes(), this._engine.setAlphaMode(0), ZJ
      }
      _onDispose() {}
      dispose() {
        let JJ = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this._engine._onReleaseRenderPassObservable?.remove(this._renderPassObserver), this._renderPassObserver = null, this.resetDrawCache(), this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._indexBuffer && (this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null), this._linesIndexBuffer && (this._engine._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null), this._linesIndexBufferUseInstancing && (this._engine._releaseBuffer(this._linesIndexBufferUseInstancing), this._linesIndexBufferUseInstancing = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayObject = null), JJ && this.particleTexture && (this.particleTexture.dispose(), this.particleTexture = null), JJ && this.noiseTexture && (this.noiseTexture.dispose(), this.noiseTexture = null), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._onDispose(ZJ, cJ), this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.clear(), this._scene) {
          const JJ = this._scene.ZH.indexOf(this);
          JJ > -1 && this._scene.ZH.splice(JJ, 1), this._scene._activeParticleSystems.dispose()
        }
        this.XM.notifyObservers(this), this.XM.clear(), this.onStoppedObservable.clear(), this.onStartedObservable.clear(), this.reset(), this._isDisposed = !0
      }
    }
    VZ.ForceGLSL = !1;
    var GZ, kZ = cJ(38627);
    ! function(JJ) {
      JJ[JJ.ATTACHED = 0] = "ATTACHED", JJ[JJ.END = 1] = "END"
    }(GZ || (GZ = {}));
    class dZ {
      constructor(JJ) {
        if (this.particleSystem = JJ, this.type = 1, this.inheritDirection = !1, this.inheritedVelocityAmount = 0, !JJ.emitter || !JJ.emitter.dispose) {
          const ZJ = (0, kZ.b)("BABYLON.AbstractMesh");
          JJ.emitter = new ZJ("SubemitterSystemEmitter", JJ.rM()), JJ._disposeEmitterOnDispose = !0
        }
      }
      clone() {
        let JJ = this.particleSystem.emitter;
        if (JJ) {
          if (JJ instanceof nJ.o) JJ = JJ.clone();
          else if (-1 !== JJ.getClassName().indexOf("Mesh")) {
            JJ = new((0, kZ.b)("BABYLON.Mesh"))("", JJ.rM()), JJ.isVisible = !1
          }
        } else JJ = new nJ.o;
        const ZJ = new dZ(this.particleSystem.clone(this.particleSystem.name, JJ));
        return ZJ.particleSystem.name += "Clone", ZJ.type = this.type, ZJ.inheritDirection = this.inheritDirection, ZJ.inheritedVelocityAmount = this.inheritedVelocityAmount, ZJ.particleSystem._disposeEmitterOnDispose = !0, ZJ.particleSystem.disposeOnStop = !0, ZJ
      }
      serialize() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const ZJ = {};
        return ZJ.type = this.type, ZJ.inheritDirection = this.inheritDirection, ZJ.inheritedVelocityAmount = this.inheritedVelocityAmount, ZJ.particleSystem = this.particleSystem.serialize(JJ), ZJ
      }
      static _ParseParticleSystem(JJ, ZJ, cJ) {
        throw (0, MJ.h)("ParseParticle")
      }
      static Parse(JJ, ZJ, cJ) {
        const eJ = JJ.particleSystem,
          sJ = new dZ(dZ._ParseParticleSystem(eJ, ZJ, cJ, !0));
        return sJ.type = JJ.type, sJ.inheritDirection = JJ.inheritDirection, sJ.inheritedVelocityAmount = JJ.inheritedVelocityAmount, sJ.particleSystem._isSubEmitter = !0, sJ
      }
      dispose() {
        this.particleSystem.dispose()
      }
    }
    var MZ = cJ(41858),
      YZ = cJ(41968);
    const uZ = () => {};
    class OZ {
      constructor() {
        this.particlePositionGenerator = uZ, this.particleDestinationGenerator = uZ, this.particleDirectionGenerator = uZ
      }
      startDirectionFunction(JJ, ZJ, cJ, eJ) {
        const sJ = nJ.k.Jt[0];
        if (this.particleDirectionGenerator && this.particleDirectionGenerator !== uZ) this.particleDirectionGenerator(-1, cJ, sJ);
        else if (this.particleDestinationGenerator && this.particleDestinationGenerator !== uZ) {
          this.particleDestinationGenerator(-1, cJ, sJ);
          const JJ = nJ.k.Jt[1];
          sJ.subtractToRef(cJ.position, JJ), JJ.scaleToRef(1 / cJ.lifeTime, sJ)
        } else sJ.set(0, 0, 0);
        eJ ? ZJ.yV(sJ) : nJ.o.TransformNormalToRef(sJ, JJ, ZJ)
      }
      startPositionFunction(JJ, ZJ, cJ, eJ) {
        const sJ = nJ.k.Jt[0];
        this.particlePositionGenerator && this.particlePositionGenerator !== uZ ? this.particlePositionGenerator(-1, cJ, sJ) : sJ.set(0, 0, 0), eJ ? ZJ.yV(sJ) : nJ.o.TransformCoordinatesToRef(sJ, JJ, ZJ)
      }
      clone() {
        const JJ = new OZ;
        return SJ.b.DeepCopy(this, JJ), JJ
      }
      applyToShader(JJ) {}
      buildUniformLayout(JJ) {}
      getEffectDefines() {
        return "#define CUSTOMEMITTER"
      }
      getClassName() {
        return "CustomParticleEmitter"
      }
      serialize() {
        const JJ = {};
        return JJ.type = this.getClassName(), JJ.particlePositionGenerator = this.particlePositionGenerator, JJ.particleDestinationGenerator = this.particleDestinationGenerator, JJ
      }
      parse(JJ) {
        JJ.particlePositionGenerator && (this.particlePositionGenerator = JJ.particlePositionGenerator), JJ.particleDestinationGenerator && (this.particleDestinationGenerator = JJ.particleDestinationGenerator)
      }
    }
    const KZ = nJ.o.Zero(),
      lZ = nJ.o.Zero(),
      NZ = nJ.o.Zero();
    class yZ {
      constructor() {
        this.strength = 0, this.position = nJ.o.Zero()
      }
      _processParticle(JJ, ZJ) {
        this.position.subtractToRef(JJ.position, KZ);
        const cJ = KZ.lengthSquared() + 1;
        KZ.normalize().scaleToRef(this.strength / cJ, lZ), lZ.scaleToRef(ZJ._tempScaledUpdateSpeed, NZ), JJ.direction.addInPlace(NZ)
      }
      serialize() {
        return {
          position: this.position.gsJ(),
          strength: this.strength
        }
      }
    }
    const DZ = ["level", "hasAlpha", "getAlphaFromRGB", "gammaSpace", "coordinatesIndex", "coordinatesMode", "wrapU", "wrapV", "wrapR", "anisotropicFilteringLevel", "uOffset", "vOffset", "uScale", "vScale", "uAng", "vAng", "wAng", "uRotationCenter", "vRotationCenter", "wRotationCenter"];
    class BZ extends VZ {
      constructor() {
        super(...arguments), this._disposeEmitterOnDispose = !1, this.doNotSerialize = !1, this.canStart = () => !0, this._flowMap = null, this._flowMapUpdate = null, this._source = null, this._blockReference = 0, this.flowMapStrength = 1, this._attractorUpdate = null, this.metadata = null, this._emitFromParticle = JJ => {
          if (!this._subEmitters || 0 === this._subEmitters.length) return;
          const ZJ = Math.floor(Math.random() * this._subEmitters.length);
          for (const cJ of this._subEmitters[ZJ])
            if (1 === cJ.type) {
              const ZJ = cJ.clone();
              JJ._inheritParticleInfoToSubEmitter(ZJ), ZJ.particleSystem._rootParticleSystem = this, this.activeSubSystems.push(ZJ.particleSystem), ZJ.particleSystem.start()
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
      set flowMap(JJ) {
        this._flowMap !== JJ && (this._flowMap = JJ, this._flowMapUpdate && (zZ(this._flowMapUpdate), this._flowMapUpdate = null), JJ && (this._flowMapUpdate = {
          process: JJ => {
            const ZJ = this.rM()?.getTransformMatrix();
            this._flowMap._processParticle(JJ, this.flowMapStrength * this._tempScaledUpdateSpeed, ZJ)
          },
          previousItem: null,
          nextItem: null
        }, vZ(this._flowMapUpdate, this._directionProcessing)))
      }
      addAttractor(JJ) {
        super.addAttractor(JJ), 1 === this._attractors.length && (this._attractorUpdate = {
          process: JJ => {
            for (const ZJ of this._attractors) ZJ._processParticle(JJ, this)
          },
          previousItem: null,
          nextItem: null
        }, vZ(this._attractorUpdate, this._directionProcessing))
      }
      removeAttractor(JJ) {
        super.removeAttractor(JJ), 0 === this._attractors.length && this._attractorUpdate && zZ(this._attractorUpdate)
      }
      start() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
        this.canStart() && super.start(JJ)
      }
      _prepareSubEmitterInternalArray() {
        if (this._subEmitters = new Array, this.subEmitters)
          for (const JJ of this.subEmitters) JJ instanceof BZ ? this._subEmitters.push([new dZ(JJ)]) : JJ instanceof dZ ? this._subEmitters.push([JJ]) : JJ instanceof Array && this._subEmitters.push(JJ)
      }
      _stopSubEmitters() {
        if (this.activeSubSystems) {
          for (const JJ of this.activeSubSystems) JJ.stop(!0);
          this.activeSubSystems = []
        }
      }
      _removeFromRoot() {
        if (!this._rootParticleSystem) return;
        const JJ = this._rootParticleSystem.activeSubSystems.indexOf(this); - 1 !== JJ && this._rootParticleSystem.activeSubSystems.splice(JJ, 1), this._rootParticleSystem = null
      }
      _preStart() {
        this._prepareSubEmitterInternalArray(), this._subEmitters && 0 != this._subEmitters.length && (this.activeSubSystems = [])
      }
      _postStop(JJ) {
        JJ && this._stopSubEmitters()
      }
      _prepareParticle(JJ) {
        if (this._subEmitters && this._subEmitters.length > 0) {
          const ZJ = this._subEmitters[Math.floor(Math.random() * this._subEmitters.length)];
          JJ._properties.attachedSubEmitters = [];
          for (const cJ of ZJ)
            if (0 === cJ.type) {
              const ZJ = cJ.clone();
              JJ._properties.attachedSubEmitters.push(ZJ), ZJ.particleSystem.start()
            }
        }
      }
      _onDispose() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._removeFromRoot(), this.subEmitters && !this._subEmitters && this._prepareSubEmitterInternalArray(), JJ && this.particles)
          for (const cJ of this.particles)
            if (cJ._properties.attachedSubEmitters)
              for (let JJ = cJ._properties.attachedSubEmitters.length - 1; JJ >= 0; JJ -= 1) cJ._properties.attachedSubEmitters[JJ].dispose();
        if (ZJ && this.activeSubSystems)
          for (let cJ = this.activeSubSystems.length - 1; cJ >= 0; cJ -= 1) this.activeSubSystems[cJ].dispose();
        if (this._subEmitters && this._subEmitters.length) {
          for (let JJ = 0; JJ < this._subEmitters.length; JJ++)
            for (const ZJ of this._subEmitters[JJ]) ZJ.dispose();
          this._subEmitters = [], this.subEmitters = []
        }
        this._disposeEmitterOnDispose && this.emitter && this.emitter.dispose && this.emitter.dispose(!0)
      }
      static _Parse(JJ, ZJ, cJ, eJ) {
        let sJ;
        sJ = cJ instanceof MZ.c ? null : cJ;
        const WJ = (0, kZ.b)("BABYLON.Texture");
        if (WJ && sJ)
          if (JJ.texture) ZJ.particleTexture = WJ.Parse(JJ.texture, sJ, eJ);
          else if (JJ.textureName) {
          const cJ = JJ.textureSettings;
          if (ZJ.particleTexture = new WJ(eJ + JJ.textureName, sJ, !1, void 0 === JJ.invertY || JJ.invertY, cJ ? cJ.samplingMode : void 0), ZJ.particleTexture.name = JJ.textureName, cJ) {
            const JJ = ZJ.particleTexture;
            for (const ZJ of DZ) void 0 !== cJ[ZJ] && (JJ[ZJ] = cJ[ZJ])
          }
        }
        if (JJ.emitterId || 0 === JJ.emitterId || void 0 !== JJ.emitter ? (JJ.emitterId || 0 === JJ.emitterId) && sJ ? (ZJ.emitter = sJ.getLastMeshById(JJ.emitterId), ZJ.emitter || (ZJ.emitter = nJ.o.Zero())) : ZJ.emitter = nJ.o.FromArray(JJ.emitter) : ZJ.emitter = nJ.o.Zero(), ZJ.isLocal = !!JJ.isLocal, void 0 !== JJ.renderingGroupId && (ZJ.renderingGroupId = JJ.renderingGroupId), void 0 !== JJ.isBillboardBased && (ZJ.isBillboardBased = JJ.isBillboardBased), void 0 !== JJ.billboardMode && (ZJ.billboardMode = JJ.billboardMode), void 0 !== JJ.useLogarithmicDepth && (ZJ.useLogarithmicDepth = JJ.useLogarithmicDepth), JJ.animations) {
          for (let cJ = 0; cJ < JJ.animations.length; cJ++) {
            const eJ = JJ.animations[cJ],
              sJ = (0, kZ.b)("BABYLON.Animation");
            sJ && ZJ.animations.push(sJ.Parse(eJ))
          }
          ZJ.beginAnimationOnStart = JJ.beginAnimationOnStart, ZJ.beginAnimationFrom = JJ.beginAnimationFrom, ZJ.beginAnimationTo = JJ.beginAnimationTo, ZJ.beginAnimationLoop = JJ.beginAnimationLoop
        }
        if (JJ.autoAnimate && sJ && sJ.beginAnimation(ZJ, JJ.autoAnimateFrom, JJ.autoAnimateTo, JJ.autoAnimateLoop, JJ.autoAnimateSpeed || 1), ZJ.startDelay = 0 | JJ.startDelay, ZJ.minAngularSpeed = JJ.minAngularSpeed, ZJ.maxAngularSpeed = JJ.maxAngularSpeed, ZJ.minSize = JJ.minSize, ZJ.maxSize = JJ.maxSize, JJ.minScaleX && (ZJ.minScaleX = JJ.minScaleX, ZJ.maxScaleX = JJ.maxScaleX, ZJ.minScaleY = JJ.minScaleY, ZJ.maxScaleY = JJ.maxScaleY), void 0 !== JJ.preWarmCycles && (ZJ.preWarmCycles = JJ.preWarmCycles, ZJ.preWarmStepOffset = JJ.preWarmStepOffset), void 0 !== JJ.minInitialRotation && (ZJ.minInitialRotation = JJ.minInitialRotation, ZJ.maxInitialRotation = JJ.maxInitialRotation), ZJ.minLifeTime = JJ.minLifeTime, ZJ.maxLifeTime = JJ.maxLifeTime, ZJ.minEmitPower = JJ.minEmitPower, ZJ.maxEmitPower = JJ.maxEmitPower, ZJ.emitRate = JJ.emitRate, ZJ.gravity = nJ.o.FromArray(JJ.gravity), JJ.noiseStrength && (ZJ.noiseStrength = nJ.o.FromArray(JJ.noiseStrength)), ZJ.color1 = iJ.f.FromArray(JJ.color1), ZJ.color2 = iJ.f.FromArray(JJ.color2), ZJ.colorDead = iJ.f.FromArray(JJ.colorDead), ZJ.updateSpeed = JJ.updateSpeed, ZJ.targetStopDuration = JJ.targetStopDuration, ZJ.blendMode = JJ.blendMode, JJ.colorGradients)
          for (const nJ of JJ.colorGradients) ZJ.addColorGradient(nJ.gradient, iJ.f.FromArray(nJ.color1), nJ.color2 ? iJ.f.FromArray(nJ.color2) : void 0);
        if (JJ.rampGradients) {
          for (const cJ of JJ.rampGradients) ZJ.addRampGradient(cJ.gradient, iJ.b.FromArray(cJ.color));
          ZJ.useRampGradients = JJ.useRampGradients
        }
        if (JJ.colorRemapGradients)
          for (const nJ of JJ.colorRemapGradients) ZJ.addColorRemapGradient(nJ.gradient, void 0 !== nJ.factor1 ? nJ.factor1 : nJ.factor, nJ.factor2);
        if (JJ.alphaRemapGradients)
          for (const nJ of JJ.alphaRemapGradients) ZJ.addAlphaRemapGradient(nJ.gradient, void 0 !== nJ.factor1 ? nJ.factor1 : nJ.factor, nJ.factor2);
        if (JJ.sizeGradients)
          for (const nJ of JJ.sizeGradients) ZJ.addSizeGradient(nJ.gradient, void 0 !== nJ.factor1 ? nJ.factor1 : nJ.factor, nJ.factor2);
        if (JJ.angularSpeedGradients)
          for (const nJ of JJ.angularSpeedGradients) ZJ.addAngularSpeedGradient(nJ.gradient, void 0 !== nJ.factor1 ? nJ.factor1 : nJ.factor, nJ.factor2);
        if (JJ.velocityGradients)
          for (const nJ of JJ.velocityGradients) ZJ.addVelocityGradient(nJ.gradient, void 0 !== nJ.factor1 ? nJ.factor1 : nJ.factor, nJ.factor2);
        if (JJ.dragGradients)
          for (const nJ of JJ.dragGradients) ZJ.addDragGradient(nJ.gradient, void 0 !== nJ.factor1 ? nJ.factor1 : nJ.factor, nJ.factor2);
        if (JJ.emitRateGradients)
          for (const nJ of JJ.emitRateGradients) ZJ.addEmitRateGradient(nJ.gradient, void 0 !== nJ.factor1 ? nJ.factor1 : nJ.factor, nJ.factor2);
        if (JJ.startSizeGradients)
          for (const nJ of JJ.startSizeGradients) ZJ.addStartSizeGradient(nJ.gradient, void 0 !== nJ.factor1 ? nJ.factor1 : nJ.factor, nJ.factor2);
        if (JJ.lifeTimeGradients)
          for (const nJ of JJ.lifeTimeGradients) ZJ.addLifeTimeGradient(nJ.gradient, void 0 !== nJ.factor1 ? nJ.factor1 : nJ.factor, nJ.factor2);
        if (JJ.limitVelocityGradients) {
          for (const cJ of JJ.limitVelocityGradients) ZJ.addLimitVelocityGradient(cJ.gradient, void 0 !== cJ.factor1 ? cJ.factor1 : cJ.factor, cJ.factor2);
          ZJ.limitVelocityDamping = JJ.limitVelocityDamping
        }
        if (JJ.noiseTexture && sJ) {
          const cJ = (0, kZ.b)("BABYLON.ProceduralTexture");
          ZJ.noiseTexture = cJ.Parse(JJ.noiseTexture, sJ, eJ)
        }
        let PJ;
        if (JJ.particleEmitterType) {
          switch (JJ.particleEmitterType.type) {
            case "SphereParticleEmitter":
              PJ = new gJ;
              break;
            case "SphereDirectedParticleEmitter":
              PJ = new pJ;
              break;
            case "ConeEmitter":
            case "ConeParticleEmitter":
              PJ = new jJ;
              break;
            case "ConeDirectedParticleEmitter":
              PJ = new IJ;
              break;
            case "CylinderParticleEmitter":
              PJ = new qJ.g;
              break;
            case "CylinderDirectedParticleEmitter":
              PJ = new qJ.e;
              break;
            case "HemisphericParticleEmitter":
              PJ = new tJ;
              break;
            case "PointParticleEmitter":
              PJ = new CJ;
              break;
            case "MeshParticleEmitter":
              PJ = new wJ;
              break;
            case "CustomParticleEmitter":
              PJ = new OZ;
              break;
            default:
              PJ = new hJ.b
          }
          PJ.parse(JJ.particleEmitterType, sJ)
        } else PJ = new hJ.b, PJ.parse(JJ, sJ);
        ZJ.particleEmitterType = PJ, ZJ.startSpriteCellID = JJ.startSpriteCellID, ZJ.endSpriteCellID = JJ.endSpriteCellID, ZJ.spriteCellLoop = JJ.spriteCellLoop ?? !0, ZJ.spriteCellWidth = JJ.spriteCellWidth, ZJ.spriteCellHeight = JJ.spriteCellHeight, ZJ.spriteCellChangeSpeed = JJ.spriteCellChangeSpeed, ZJ.spriteRandomStartCell = JJ.spriteRandomStartCell, ZJ.disposeOnStop = JJ.disposeOnStop ?? !1, ZJ.manualEmitCount = JJ.manualEmitCount ?? -1
      }
      static Parse(JJ, ZJ, cJ) {
        let eJ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          sJ = arguments.length > 4 ? arguments[4] : void 0;
        const WJ = JJ.name;
        let PJ, xJ, FJ = null,
          hJ = null;
        if (ZJ instanceof MZ.c ? PJ = ZJ : (xJ = ZJ, PJ = xJ.TC()), JJ.customShader && (0, MJ.d)(PJ.createEffectForParticles)) {
          hJ = JJ.customShader;
          const ZJ = hJ.shaderOptions.defines.length > 0 ? hJ.shaderOptions.defines.join("\n") : "";
          FJ = PJ.createEffectForParticles(hJ.shaderPath.fragmentElement, hJ.shaderOptions.uniforms, hJ.shaderOptions.samplers, ZJ)
        }
        const SJ = new BZ(WJ, sJ || JJ.tS, ZJ, FJ, JJ.isAnimationSheetEnabled);
        if (SJ.customShader = hJ, SJ._rootUrl = cJ, JJ.id && (SJ.id = JJ.id), JJ.subEmitters) {
          SJ.subEmitters = [];
          for (const eJ of JJ.subEmitters) {
            const JJ = [];
            for (const sJ of eJ) JJ.push(dZ.Parse(sJ, ZJ, cJ));
            SJ.subEmitters.push(JJ)
          }
        }
        if (JJ.attractors)
          for (const iJ of JJ.attractors) {
            const JJ = new yZ;
            JJ.position = nJ.o.FromArray(iJ.position), JJ.strength = iJ.strength, SJ.addAttractor(JJ)
          }
        return BZ._Parse(JJ, SJ, ZJ, cJ), JJ.textureMask && (SJ.textureMask = iJ.f.FromArray(JJ.textureMask)), JJ.worldOffset && (SJ.worldOffset = nJ.o.FromArray(JJ.worldOffset)), JJ.preventAutoStart && (SJ.preventAutoStart = JJ.preventAutoStart), JJ.metadata && (SJ.metadata = JJ.metadata), eJ || SJ.preventAutoStart || SJ.start(), SJ
      }
      serialize() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const ZJ = {};
        if (BZ._Serialize(ZJ, this, JJ), ZJ.textureMask = this.textureMask.gsJ(), ZJ.customShader = this.customShader, ZJ.preventAutoStart = this.preventAutoStart, ZJ.worldOffset = this.worldOffset.gsJ(), this.metadata && (ZJ.metadata = this.metadata), this.subEmitters) {
          ZJ.subEmitters = [], this._subEmitters || this._prepareSubEmitterInternalArray();
          for (const cJ of this._subEmitters) {
            const eJ = [];
            for (const ZJ of cJ) ZJ.particleSystem.doNotSerialize || eJ.push(ZJ.serialize(JJ));
            ZJ.subEmitters.push(eJ)
          }
        }
        if (this._attractors && this._attractors.length) {
          ZJ.attractors = [];
          for (const JJ of this._attractors) ZJ.attractors.push(JJ.serialize())
        }
        return ZJ
      }
      static _Serialize(JJ, ZJ, cJ) {
        if (JJ.name = ZJ.name, JJ.id = ZJ.id, JJ.tS = ZJ.getCapacity(), JJ.disposeOnStop = ZJ.disposeOnStop, JJ.manualEmitCount = ZJ.manualEmitCount, ZJ.emitter.position) {
          const cJ = ZJ.emitter;
          JJ.emitterId = cJ.id
        } else {
          const cJ = ZJ.emitter;
          JJ.emitter = cJ.gsJ()
        }
        if (ZJ.particleEmitterType && (JJ.particleEmitterType = ZJ.particleEmitterType.serialize()), ZJ.particleTexture)
          if (cJ) JJ.texture = ZJ.particleTexture.serialize();
          else {
            const cJ = ZJ.particleTexture;
            JJ.textureName = ZJ.particleTexture.name, JJ.invertY = !!cJ._invertY;
            const eJ = {};
            for (const JJ of DZ) eJ[JJ] = cJ[JJ];
            eJ.samplingMode = cJ.samplingMode, JJ.textureSettings = eJ
          } JJ.isLocal = ZJ.isLocal, YZ.e.AppendSerializedAnimations(ZJ, JJ), JJ.beginAnimationOnStart = ZJ.beginAnimationOnStart, JJ.beginAnimationFrom = ZJ.beginAnimationFrom, JJ.beginAnimationTo = ZJ.beginAnimationTo, JJ.beginAnimationLoop = ZJ.beginAnimationLoop, JJ.startDelay = ZJ.startDelay, JJ.renderingGroupId = ZJ.renderingGroupId, JJ.isBillboardBased = ZJ.isBillboardBased, JJ.billboardMode = ZJ.billboardMode, JJ.minAngularSpeed = ZJ.minAngularSpeed, JJ.maxAngularSpeed = ZJ.maxAngularSpeed, JJ.minSize = ZJ.minSize, JJ.maxSize = ZJ.maxSize, JJ.minScaleX = ZJ.minScaleX, JJ.maxScaleX = ZJ.maxScaleX, JJ.minScaleY = ZJ.minScaleY, JJ.maxScaleY = ZJ.maxScaleY, JJ.minEmitPower = ZJ.minEmitPower, JJ.maxEmitPower = ZJ.maxEmitPower, JJ.minLifeTime = ZJ.minLifeTime, JJ.maxLifeTime = ZJ.maxLifeTime, JJ.emitRate = ZJ.emitRate, JJ.gravity = ZJ.gravity.gsJ(), JJ.noiseStrength = ZJ.noiseStrength.gsJ(), JJ.color1 = ZJ.color1.gsJ(), JJ.color2 = ZJ.color2.gsJ(), JJ.colorDead = ZJ.colorDead.gsJ(), JJ.updateSpeed = ZJ.updateSpeed, JJ.targetStopDuration = ZJ.targetStopDuration, JJ.blendMode = ZJ.blendMode, JJ.preWarmCycles = ZJ.preWarmCycles, JJ.preWarmStepOffset = ZJ.preWarmStepOffset, JJ.minInitialRotation = ZJ.minInitialRotation, JJ.maxInitialRotation = ZJ.maxInitialRotation, JJ.startSpriteCellID = ZJ.startSpriteCellID, JJ.spriteCellLoop = ZJ.spriteCellLoop, JJ.endSpriteCellID = ZJ.endSpriteCellID, JJ.spriteCellChangeSpeed = ZJ.spriteCellChangeSpeed, JJ.spriteCellWidth = ZJ.spriteCellWidth, JJ.spriteCellHeight = ZJ.spriteCellHeight, JJ.spriteRandomStartCell = ZJ.spriteRandomStartCell, JJ.isAnimationSheetEnabled = ZJ.isAnimationSheetEnabled, JJ.useLogarithmicDepth = ZJ.useLogarithmicDepth;
        const eJ = ZJ.getColorGradients();
        if (eJ) {
          JJ.colorGradients = [];
          for (const ZJ of eJ) {
            const cJ = {
              gradient: ZJ.gradient,
              color1: ZJ.color1.gsJ()
            };
            ZJ.color2 ? cJ.color2 = ZJ.color2.gsJ() : cJ.color2 = ZJ.color1.gsJ(), JJ.colorGradients.push(cJ)
          }
        }
        const sJ = ZJ.getRampGradients();
        if (sJ) {
          JJ.rampGradients = [];
          for (const ZJ of sJ) {
            const cJ = {
              gradient: ZJ.gradient,
              color: ZJ.color.gsJ()
            };
            JJ.rampGradients.push(cJ)
          }
          JJ.useRampGradients = ZJ.useRampGradients
        }
        const nJ = ZJ.getColorRemapGradients();
        if (nJ) {
          JJ.colorRemapGradients = [];
          for (const ZJ of nJ) {
            const cJ = {
              gradient: ZJ.gradient,
              factor1: ZJ.factor1
            };
            void 0 !== ZJ.factor2 ? cJ.factor2 = ZJ.factor2 : cJ.factor2 = ZJ.factor1, JJ.colorRemapGradients.push(cJ)
          }
        }
        const WJ = ZJ.getAlphaRemapGradients();
        if (WJ) {
          JJ.alphaRemapGradients = [];
          for (const ZJ of WJ) {
            const cJ = {
              gradient: ZJ.gradient,
              factor1: ZJ.factor1
            };
            void 0 !== ZJ.factor2 ? cJ.factor2 = ZJ.factor2 : cJ.factor2 = ZJ.factor1, JJ.alphaRemapGradients.push(cJ)
          }
        }
        const PJ = ZJ.getSizeGradients();
        if (PJ) {
          JJ.sizeGradients = [];
          for (const ZJ of PJ) {
            const cJ = {
              gradient: ZJ.gradient,
              factor1: ZJ.factor1
            };
            void 0 !== ZJ.factor2 ? cJ.factor2 = ZJ.factor2 : cJ.factor2 = ZJ.factor1, JJ.sizeGradients.push(cJ)
          }
        }
        const xJ = ZJ.getAngularSpeedGradients();
        if (xJ) {
          JJ.angularSpeedGradients = [];
          for (const ZJ of xJ) {
            const cJ = {
              gradient: ZJ.gradient,
              factor1: ZJ.factor1
            };
            void 0 !== ZJ.factor2 ? cJ.factor2 = ZJ.factor2 : cJ.factor2 = ZJ.factor1, JJ.angularSpeedGradients.push(cJ)
          }
        }
        const FJ = ZJ.getVelocityGradients();
        if (FJ) {
          JJ.velocityGradients = [];
          for (const ZJ of FJ) {
            const cJ = {
              gradient: ZJ.gradient,
              factor1: ZJ.factor1
            };
            void 0 !== ZJ.factor2 ? cJ.factor2 = ZJ.factor2 : cJ.factor2 = ZJ.factor1, JJ.velocityGradients.push(cJ)
          }
        }
        const iJ = ZJ.getDragGradients();
        if (iJ) {
          JJ.dragGradients = [];
          for (const ZJ of iJ) {
            const cJ = {
              gradient: ZJ.gradient,
              factor1: ZJ.factor1
            };
            void 0 !== ZJ.factor2 ? cJ.factor2 = ZJ.factor2 : cJ.factor2 = ZJ.factor1, JJ.dragGradients.push(cJ)
          }
        }
        const hJ = ZJ.getEmitRateGradients();
        if (hJ) {
          JJ.emitRateGradients = [];
          for (const ZJ of hJ) {
            const cJ = {
              gradient: ZJ.gradient,
              factor1: ZJ.factor1
            };
            void 0 !== ZJ.factor2 ? cJ.factor2 = ZJ.factor2 : cJ.factor2 = ZJ.factor1, JJ.emitRateGradients.push(cJ)
          }
        }
        const SJ = ZJ.getStartSizeGradients();
        if (SJ) {
          JJ.startSizeGradients = [];
          for (const ZJ of SJ) {
            const cJ = {
              gradient: ZJ.gradient,
              factor1: ZJ.factor1
            };
            void 0 !== ZJ.factor2 ? cJ.factor2 = ZJ.factor2 : cJ.factor2 = ZJ.factor1, JJ.startSizeGradients.push(cJ)
          }
        }
        const RJ = ZJ.getLifeTimeGradients();
        if (RJ) {
          JJ.lifeTimeGradients = [];
          for (const ZJ of RJ) {
            const cJ = {
              gradient: ZJ.gradient,
              factor1: ZJ.factor1
            };
            void 0 !== ZJ.factor2 ? cJ.factor2 = ZJ.factor2 : cJ.factor2 = ZJ.factor1, JJ.lifeTimeGradients.push(cJ)
          }
        }
        const CJ = ZJ.getLimitVelocityGradients();
        if (CJ) {
          JJ.limitVelocityGradients = [];
          for (const ZJ of CJ) {
            const cJ = {
              gradient: ZJ.gradient,
              factor1: ZJ.factor1
            };
            void 0 !== ZJ.factor2 ? cJ.factor2 = ZJ.factor2 : cJ.factor2 = ZJ.factor1, JJ.limitVelocityGradients.push(cJ)
          }
          JJ.limitVelocityDamping = ZJ.limitVelocityDamping
        }
        ZJ.noiseTexture && (JJ.noiseTexture = ZJ.noiseTexture.serialize())
      }
      clone(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const eJ = {
          ...this._customWrappers
        };
        let sJ = null;
        const nJ = this._engine;
        if ((0, MJ.d)(nJ.createEffectForParticles) && null != this.customShader) {
          sJ = this.customShader;
          const JJ = sJ.shaderOptions.defines.length > 0 ? sJ.shaderOptions.defines.join("\n") : "",
            ZJ = nJ.createEffectForParticles(sJ.shaderPath.fragmentElement, sJ.shaderOptions.uniforms, sJ.shaderOptions.samplers, JJ);
          eJ[0] ? eJ[0].effect = ZJ : this.setCustomEffect(ZJ, 0)
        }
        const WJ = this.serialize(cJ),
          PJ = !1 === cJ && this.particleTexture ? this.particleTexture.clone() : null;
        PJ && (WJ.textureName = void 0);
        const xJ = BZ.Parse(WJ, this._scene || this._engine, this._rootUrl);
        return xJ.name = JJ, xJ.customShader = sJ, xJ._customWrappers = eJ, PJ && (xJ.particleTexture = PJ), void 0 === ZJ && (ZJ = this.emitter), this.noiseTexture && (xJ.noiseTexture = this.noiseTexture.clone()), xJ.emitter = ZJ, this.preventAutoStart || xJ.start(), xJ
      }
    }
    BZ.BILLBOARDMODE_Y = 2, BZ.BILLBOARDMODE_ALL = 7, BZ.BILLBOARDMODE_STRETCHED = 8, BZ.BILLBOARDMODE_STRETCHED_LOCAL = 9;
    let rZ = !1;
    rZ || (rZ = !0, dZ._ParseParticleSystem = BZ.Parse)
  },
  54221: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      SkyMaterial: () => jJ,
      _MaxColorValueForRenderTarget: () => qJ
    });
    var eJ = cJ(41949),
      sJ = cJ(41952),
      nJ = cJ(41968),
      WJ = cJ(38576),
      PJ = cJ(42237),
      xJ = cJ(42308),
      FJ = cJ(54177),
      iJ = cJ(43141),
      hJ = cJ(42033),
      SJ = cJ(38627),
      RJ = cJ(42340),
      CJ = cJ(42314),
      tJ = cJ(42298),
      gJ = cJ(42295);
    class pJ extends PJ.c {
      constructor() {
        super(), this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.VERTEXCOLOR = !1, this.VERTEXALPHA = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.SKIPFINALCOLORCLAMP = !1, this.DITHER = !1, this.LOGARITHMICDEPTH = !1, this.SKY_RAW_HDR_OUTPUT = !1, this.rebuild()
      }
    }

    function qJ(JJ) {
      switch (JJ) {
        case FJ.e.TEXTURETYPE_HALF_FLOAT:
          return 65504;
        case FJ.e.TEXTURETYPE_FLOAT:
          return 3e38;
        default:
          return 1
      }
    }
    let jJ = (() => {
      var JJ;
      let ZJ, PJ, FJ, SJ, jJ, IJ, wJ, LJ, AJ, bJ, EJ, HJ, aJ, vJ, zJ, QJ = xJ.c,
        VJ = [],
        GJ = [],
        kJ = [],
        dJ = [],
        MJ = [],
        YJ = [],
        uJ = [],
        OJ = [],
        KJ = [],
        lJ = [],
        NJ = [],
        yJ = [],
        DJ = [],
        BJ = [],
        rJ = [],
        mJ = [],
        fJ = [],
        XJ = [],
        UJ = [],
        TJ = [],
        oJ = [],
        JZ = [],
        ZZ = [],
        cZ = [],
        eZ = [],
        sZ = [],
        nZ = [],
        WZ = [],
        PZ = [],
        xZ = [];
      return JJ = class extends QJ {
        constructor(JJ, ZJ) {
          super(JJ, ZJ, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.luminance = (0, eJ.i)(this, VJ, 1), this.turbidity = ((0, eJ.i)(this, GJ), (0, eJ.i)(this, kJ, 10)), this.rayleigh = ((0, eJ.i)(this, dJ), (0, eJ.i)(this, MJ, 2)), this.mieCoefficient = ((0, eJ.i)(this, YJ), (0, eJ.i)(this, uJ, .005)), this.mieDirectionalG = ((0, eJ.i)(this, OJ), (0, eJ.i)(this, KJ, .8)), this.distance = ((0, eJ.i)(this, lJ), (0, eJ.i)(this, NJ, 500)), this.inclination = ((0, eJ.i)(this, yJ), (0, eJ.i)(this, DJ, .49)), this.azimuth = ((0, eJ.i)(this, BJ), (0, eJ.i)(this, rJ, .25)), this.sunPosition = ((0, eJ.i)(this, mJ), (0, eJ.i)(this, fJ, new WJ.Jt(0, 100, 0))), this.useSunPosition = ((0, eJ.i)(this, XJ), (0, eJ.i)(this, UJ, !1)), this.cameraOffset = ((0, eJ.i)(this, TJ), (0, eJ.i)(this, oJ, WJ.Jt.Zero())), this.up = ((0, eJ.i)(this, JZ), (0, eJ.i)(this, ZZ, WJ.Jt.Up())), this.dithering = ((0, eJ.i)(this, cZ), (0, eJ.i)(this, eZ, !1)), this.rawHdrOutput = ((0, eJ.i)(this, sZ), (0, eJ.i)(this, nZ, !1)), this.cloudiness = ((0, eJ.i)(this, WZ), (0, eJ.i)(this, PZ, 0)), this._cameraPosition = ((0, eJ.i)(this, xZ), WJ.Jt.Zero()), this._skyOrientation = new WJ.Quaternion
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
        isReadyForSubMesh(ZJ, cJ) {
          const eJ = cJ._drawWrapper;
          if (this.isFrozen && eJ.effect && eJ._wasPreviouslyReady) return !0;
          cJ.materialDefines || (cJ.materialDefines = new pJ);
          const sJ = cJ.materialDefines,
            nJ = this.rM();
          if (this._isReadyForSubMesh(cJ)) return !0;
          if ((0, gJ.W)(ZJ, nJ, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, !1, sJ, void 0, void 0, void 0, this._isVertexOutputInvariant), (0, gJ.N)(ZJ, sJ, !0, !1), sJ.IMAGEPROCESSINGPOSTPROCESS !== nJ.imageProcessingConfiguration.applyByPostProcess && sJ.markAsMiscDirty(), sJ.DITHER !== this.dithering && sJ.markAsMiscDirty(), sJ.SKY_RAW_HDR_OUTPUT !== this.rawHdrOutput && sJ.markAsMiscDirty(), sJ.isDirty) {
            sJ.markAsProcessed(), nJ.resetCachedMaterial();
            const ZJ = new CJ.e;
            sJ.FOG && ZJ.addFallback(1, "FOG"), sJ.IMAGEPROCESSINGPOSTPROCESS = nJ.imageProcessingConfiguration.applyByPostProcess, sJ.DITHER = this.dithering, sJ.SKY_RAW_HDR_OUTPUT = this.rawHdrOutput;
            const eJ = [iJ.c.PositionKind];
            sJ.VERTEXCOLOR && eJ.push(iJ.c.ColorKind);
            const WJ = "sky",
              PJ = ["world", "viewProjection", "view", "vFogInfos", "vFogColor", "logarithmicDepthConstant", "pointSize", "luminance", "turbidity", "rayleigh", "mieCoefficient", "mieDirectionalG", "sunPosition", "cameraPosition", "cameraOffset", "up", "cloudiness", "maxColorValue"];
            (0, tJ.c)(PJ);
            const xJ = sJ.toString();
            cJ.setEffect(nJ.TC().createEffect(WJ, {
              attributes: eJ,
              uniformsNames: PJ,
              uniformBuffersNames: [],
              samplers: [],
              defines: xJ,
              fallbacks: ZJ,
              onCompiled: this.onCompiled,
              onError: this.onError,
              shaderLanguage: this._shaderLanguage,
              extraInitializationsAsync: JJ._ShaderLoader.getLoadCallback(this._shaderLanguage)
            }, nJ.TC()), sJ, this._materialContext)
          }
          return !(!cJ.effect || !cJ.effect.isReady()) && (sJ._renderId = nJ.getRenderId(), eJ._wasPreviouslyReady = !0, !0)
        }
        bindForSubMesh(JJ, ZJ, cJ) {
          const eJ = this.rM(),
            sJ = cJ.materialDefines;
          if (!sJ) return;
          const nJ = cJ.effect;
          if (!nJ) return;
          this._activeEffect = nJ, this.bindOnlyWorldMatrix(JJ), this._activeEffect.setMatrix("viewProjection", eJ.getTransformMatrix()), this._mustRebind(eJ, nJ, cJ) && ((0, tJ.g)(nJ, this, eJ), this.pointsCloud && this._activeEffect.setFloat("pointSize", this.pointSize), this._useLogarithmicDepth && (0, gJ.s)(sJ, nJ, eJ)), eJ.fogEnabled && ZJ.applyFog && eJ.fogMode !== hJ.c.FOGMODE_NONE && this._activeEffect.setMatrix("view", eJ.getViewMatrix()), (0, gJ.h)(eJ, ZJ, this._activeEffect, this.rawHdrOutput);
          const PJ = eJ.activeCamera;
          if (PJ) {
            const JJ = PJ.getWorldMatrix();
            this._cameraPosition.x = JJ.m[12], this._cameraPosition.y = JJ.m[13], this._cameraPosition.z = JJ.m[14], this._activeEffect.setVector3("cameraPosition", WJ.TmpVectors.Jt[0].yV(this._cameraPosition).VsJ(eJ.floatingOriginOffset))
          }
          if (this._activeEffect.setVector3("cameraOffset", this.cameraOffset), this._activeEffect.setVector3("up", this.up), (this.rawHdrOutput || this.luminance > 0) && this._activeEffect.setFloat("luminance", this.luminance), this._activeEffect.setFloat("turbidity", this.turbidity), this._activeEffect.setFloat("rayleigh", this.rayleigh), this._activeEffect.setFloat("mieCoefficient", this.mieCoefficient), this._activeEffect.setFloat("mieDirectionalG", this.mieDirectionalG), this._activeEffect.setFloat("cloudiness", this.cloudiness), this.rawHdrOutput) {
            const JJ = eJ.TC()._currentRenderTarget;
            this._activeEffect.setFloat("maxColorValue", qJ(JJ?.texture?.type))
          }
          if (!this.useSunPosition) {
            const JJ = Math.PI * (this.inclination - .5),
              ZJ = 2 * Math.PI * (this.azimuth - .5);
            this.sunPosition.x = this.distance * Math.cos(ZJ) * Math.cos(JJ), this.sunPosition.y = this.distance * Math.sin(-JJ), this.sunPosition.z = this.distance * Math.sin(ZJ) * Math.cos(JJ), WJ.Quaternion.FromUnitVectorsToRef(WJ.Jt.UpReadOnly, this.up, this._skyOrientation), this.sunPosition.rotateByQuaternionToRef(this._skyOrientation, this.sunPosition)
          }
          this._activeEffect.setVector3("sunPosition", this.sunPosition), this._afterBind(ZJ, this._activeEffect, cJ)
        }
        getAnimatables() {
          return []
        }
        dispose(JJ) {
          super.dispose(JJ)
        }
        clone(ZJ) {
          return nJ.e.Clone((() => new JJ(ZJ, this.rM())), this)
        }
        serialize() {
          const JJ = super.serialize();
          return JJ.customType = "BABYLON.SkyMaterial", JJ
        }
        getClassName() {
          return "SkyMaterial"
        }
        static Parse(ZJ, cJ, eJ) {
          return nJ.e.Parse((() => new JJ(ZJ.name, cJ)), ZJ, cJ, eJ)
        }
      }, (() => {
        const cJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(QJ[Symbol.metadata] ?? null) : void 0;
        ZJ = [(0, sJ.I)()], PJ = [(0, sJ.I)()], FJ = [(0, sJ.I)()], SJ = [(0, sJ.I)()], jJ = [(0, sJ.I)()], IJ = [(0, sJ.I)()], wJ = [(0, sJ.I)()], LJ = [(0, sJ.I)()], AJ = [(0, sJ.F)()], bJ = [(0, sJ.I)()], EJ = [(0, sJ.F)()], HJ = [(0, sJ.F)()], aJ = [(0, sJ.I)()], vJ = [(0, sJ.I)()], zJ = [(0, sJ.I)()], (0, eJ.h)(null, null, ZJ, {
          kind: "field",
          name: "luminance",
          static: !1,
          private: !1,
          access: {
            has: JJ => "luminance" in JJ,
            get: JJ => JJ.luminance,
            set: (JJ, ZJ) => {
              JJ.luminance = ZJ
            }
          },
          metadata: cJ
        }, VJ, GJ), (0, eJ.h)(null, null, PJ, {
          kind: "field",
          name: "turbidity",
          static: !1,
          private: !1,
          access: {
            has: JJ => "turbidity" in JJ,
            get: JJ => JJ.turbidity,
            set: (JJ, ZJ) => {
              JJ.turbidity = ZJ
            }
          },
          metadata: cJ
        }, kJ, dJ), (0, eJ.h)(null, null, FJ, {
          kind: "field",
          name: "rayleigh",
          static: !1,
          private: !1,
          access: {
            has: JJ => "rayleigh" in JJ,
            get: JJ => JJ.rayleigh,
            set: (JJ, ZJ) => {
              JJ.rayleigh = ZJ
            }
          },
          metadata: cJ
        }, MJ, YJ), (0, eJ.h)(null, null, SJ, {
          kind: "field",
          name: "mieCoefficient",
          static: !1,
          private: !1,
          access: {
            has: JJ => "mieCoefficient" in JJ,
            get: JJ => JJ.mieCoefficient,
            set: (JJ, ZJ) => {
              JJ.mieCoefficient = ZJ
            }
          },
          metadata: cJ
        }, uJ, OJ), (0, eJ.h)(null, null, jJ, {
          kind: "field",
          name: "mieDirectionalG",
          static: !1,
          private: !1,
          access: {
            has: JJ => "mieDirectionalG" in JJ,
            get: JJ => JJ.mieDirectionalG,
            set: (JJ, ZJ) => {
              JJ.mieDirectionalG = ZJ
            }
          },
          metadata: cJ
        }, KJ, lJ), (0, eJ.h)(null, null, IJ, {
          kind: "field",
          name: "distance",
          static: !1,
          private: !1,
          access: {
            has: JJ => "distance" in JJ,
            get: JJ => JJ.distance,
            set: (JJ, ZJ) => {
              JJ.distance = ZJ
            }
          },
          metadata: cJ
        }, NJ, yJ), (0, eJ.h)(null, null, wJ, {
          kind: "field",
          name: "inclination",
          static: !1,
          private: !1,
          access: {
            has: JJ => "inclination" in JJ,
            get: JJ => JJ.inclination,
            set: (JJ, ZJ) => {
              JJ.inclination = ZJ
            }
          },
          metadata: cJ
        }, DJ, BJ), (0, eJ.h)(null, null, LJ, {
          kind: "field",
          name: "azimuth",
          static: !1,
          private: !1,
          access: {
            has: JJ => "azimuth" in JJ,
            get: JJ => JJ.azimuth,
            set: (JJ, ZJ) => {
              JJ.azimuth = ZJ
            }
          },
          metadata: cJ
        }, rJ, mJ), (0, eJ.h)(null, null, AJ, {
          kind: "field",
          name: "sunPosition",
          static: !1,
          private: !1,
          access: {
            has: JJ => "sunPosition" in JJ,
            get: JJ => JJ.sunPosition,
            set: (JJ, ZJ) => {
              JJ.sunPosition = ZJ
            }
          },
          metadata: cJ
        }, fJ, XJ), (0, eJ.h)(null, null, bJ, {
          kind: "field",
          name: "useSunPosition",
          static: !1,
          private: !1,
          access: {
            has: JJ => "useSunPosition" in JJ,
            get: JJ => JJ.useSunPosition,
            set: (JJ, ZJ) => {
              JJ.useSunPosition = ZJ
            }
          },
          metadata: cJ
        }, UJ, TJ), (0, eJ.h)(null, null, EJ, {
          kind: "field",
          name: "cameraOffset",
          static: !1,
          private: !1,
          access: {
            has: JJ => "cameraOffset" in JJ,
            get: JJ => JJ.cameraOffset,
            set: (JJ, ZJ) => {
              JJ.cameraOffset = ZJ
            }
          },
          metadata: cJ
        }, oJ, JZ), (0, eJ.h)(null, null, HJ, {
          kind: "field",
          name: "up",
          static: !1,
          private: !1,
          access: {
            has: JJ => "up" in JJ,
            get: JJ => JJ.up,
            set: (JJ, ZJ) => {
              JJ.up = ZJ
            }
          },
          metadata: cJ
        }, ZZ, cZ), (0, eJ.h)(null, null, aJ, {
          kind: "field",
          name: "dithering",
          static: !1,
          private: !1,
          access: {
            has: JJ => "dithering" in JJ,
            get: JJ => JJ.dithering,
            set: (JJ, ZJ) => {
              JJ.dithering = ZJ
            }
          },
          metadata: cJ
        }, eZ, sZ), (0, eJ.h)(null, null, vJ, {
          kind: "field",
          name: "rawHdrOutput",
          static: !1,
          private: !1,
          access: {
            has: JJ => "rawHdrOutput" in JJ,
            get: JJ => JJ.rawHdrOutput,
            set: (JJ, ZJ) => {
              JJ.rawHdrOutput = ZJ
            }
          },
          metadata: cJ
        }, nZ, WZ), (0, eJ.h)(null, null, zJ, {
          kind: "field",
          name: "cloudiness",
          static: !1,
          private: !1,
          access: {
            has: JJ => "cloudiness" in JJ,
            get: JJ => JJ.cloudiness,
            set: (JJ, ZJ) => {
              JJ.cloudiness = ZJ
            }
          },
          metadata: cJ
        }, PZ, xZ), cJ && Object.defineProperty(JJ, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: cJ
        })
      })(), JJ._ShaderLoader = new RJ.d((() => [cJ.e(649).then((() => cJ(64938))), cJ.e(642).then((() => cJ(64945)))]), (() => [cJ.e(666).then((() => cJ(64949))), cJ.e(660).then((() => cJ(64952)))])), JJ
    })();
    (0, SJ.f)("BABYLON.SkyMaterial", jJ)
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);