export const id = 409;
export const ids = [409];
export const modules = {
  66718: (II, JI, iI) => {
    iI.d(JI, {
      d: () => mI
    });
    var pI = iI(43747),
      rI = iI(66722);
    class mI {
      constructor(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.maxDepth = iI, this.gpI = [], this._maxBlockCapacity = JI || 64, this._selectionContent = new pI.c(1024), this._creationFunc = II
      }
      update(II, JI, iI) {
        rI.e._CreateBlocks(II, JI, iI, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
      }
      TiI(II) {
        for (let JI = 0; JI < this.blocks.length; JI++) {
          this.blocks[JI].addEntry(II)
        }
      }
      PpI(II) {
        for (let JI = 0; JI < this.blocks.length; JI++) {
          this.blocks[JI].removeEntry(II)
        }
      }
      select(II, JI) {
        this._selectionContent.reset();
        for (let iI = 0; iI < this.blocks.length; iI++) {
          this.blocks[iI].select(II, this._selectionContent, JI)
        }
        return JI ? this._selectionContent.concat(this.gpI) : this._selectionContent.concatWithNoDuplicate(this.gpI), this._selectionContent
      }
      intersects(II, JI, iI) {
        this._selectionContent.reset();
        for (let pI = 0; pI < this.blocks.length; pI++) {
          this.blocks[pI].intersects(II, JI, this._selectionContent, iI)
        }
        return iI ? this._selectionContent.concat(this.gpI) : this._selectionContent.concatWithNoDuplicate(this.gpI), this._selectionContent
      }
      intersectsRay(II) {
        this._selectionContent.reset();
        for (let JI = 0; JI < this.blocks.length; JI++) {
          this.blocks[JI].intersectsRay(II, this._selectionContent)
        }
        return this._selectionContent.concatWithNoDuplicate(this.gpI), this._selectionContent
      }
    }
    mI.CreationFuncForMeshes = (II, JI) => {
      const iI = II.e_();
      !II.isBlocked && iI.boundingBox.intersectsMinMax(JI.ViI, JI.AiI) && JI.entries.push(II)
    }, mI.CreationFuncForSubMeshes = (II, JI) => {
      II.e_().boundingBox.intersectsMinMax(JI.ViI, JI.AiI) && JI.entries.push(II)
    }
  },
  66722: (II, JI, iI) => {
    iI.d(JI, {
      e: () => mI
    });
    var pI = iI(43596),
      rI = iI(43944);
    class mI {
      constructor(II, JI, iI, pI, rI, mI) {
        this.entries = [], this.wpI = new Array, this._capacity = iI, this._depth = pI, this._maxDepth = rI, this._creationFunc = mI, this._minPoint = II, this._maxPoint = JI, this.wpI.push(II.clone()), this.wpI.push(JI.clone()), this.wpI.push(II.clone()), this.wpI[2].x = JI.x, this.wpI.push(II.clone()), this.wpI[3].y = JI.y, this.wpI.push(II.clone()), this.wpI[4].z = JI.z, this.wpI.push(JI.clone()), this.wpI[5].z = II.z, this.wpI.push(JI.clone()), this.wpI[6].x = II.x, this.wpI.push(JI.clone()), this.wpI[7].y = II.y
      }
      get capacity() {
        return this._capacity
      }
      get ViI() {
        return this._minPoint
      }
      get AiI() {
        return this._maxPoint
      }
      addEntry(II) {
        if (this.blocks)
          for (let JI = 0; JI < this.blocks.length; JI++) {
            this.blocks[JI].addEntry(II)
          } else this._creationFunc(II, this), this.entries.length > this.capacity && this._depth < this._maxDepth && this.createInnerBlocks()
      }
      removeEntry(II) {
        if (this.blocks) {
          for (let JI = 0; JI < this.blocks.length; JI++) {
            this.blocks[JI].removeEntry(II)
          }
          return
        }
        const JI = this.entries.indexOf(II);
        JI > -1 && this.entries.splice(JI, 1)
      }
      addEntries(II) {
        for (let JI = 0; JI < II.length; JI++) {
          const iI = II[JI];
          this.addEntry(iI)
        }
      }
      select(II, JI, iI) {
        if (rI.d.IsInFrustum(this.wpI, II)) {
          if (this.blocks) {
            for (let pI = 0; pI < this.blocks.length; pI++) {
              this.blocks[pI].select(II, JI, iI)
            }
            return
          }
          iI ? JI.concat(this.entries) : JI.concatWithNoDuplicate(this.entries)
        }
      }
      intersects(II, JI, iI, pI) {
        if (rI.d.IntersectsSphere(this._minPoint, this._maxPoint, II, JI)) {
          if (this.blocks) {
            for (let rI = 0; rI < this.blocks.length; rI++) {
              this.blocks[rI].intersects(II, JI, iI, pI)
            }
            return
          }
          pI ? iI.concat(this.entries) : iI.concatWithNoDuplicate(this.entries)
        }
      }
      intersectsRay(II, JI) {
        if (II.intersectsBoxMinMax(this._minPoint, this._maxPoint)) {
          if (this.blocks) {
            for (let iI = 0; iI < this.blocks.length; iI++) {
              this.blocks[iI].intersectsRay(II, JI)
            }
            return
          }
          JI.concatWithNoDuplicate(this.entries)
        }
      }
      createInnerBlocks() {
        mI._CreateBlocks(this._minPoint, this._maxPoint, this.entries, this._capacity, this._depth, this._maxDepth, this, this._creationFunc), this.entries.splice(0)
      }
      static _CreateBlocks(II, JI, iI, rI, EI, gI, wI, MI) {
        wI.blocks = new Array;
        const uI = new pI.v((JI.x - II.x) / 2, (JI.y - II.y) / 2, (JI.z - II.z) / 2);
        for (let pI = 0; pI < 2; pI++)
          for (let JI = 0; JI < 2; JI++)
            for (let xI = 0; xI < 2; xI++) {
              const kI = II.add(uI.multiplyByFloats(pI, JI, xI)),
                eI = II.add(uI.multiplyByFloats(pI + 1, JI + 1, xI + 1)),
                PI = new mI(kI, eI, rI, EI + 1, gI, MI);
              PI.addEntries(iI), wI.blocks.push(PI)
            }
      }
    }
  },
  66727: (II, JI, iI) => {
    iI.d(JI, {
      c: () => uI
    });
    var pI = iI(43732),
      rI = iI(43596),
      mI = iI(44057),
      EI = iI(66677),
      gI = iI(43805),
      wI = iI(43446),
      MI = iI(66718);
    class uI {
      constructor(II) {
        this.name = gI.b.NAME_OCTREE, this.checksIsEnabled = !0, this._tempRay = new EI.y(rI.v.Zero(), new rI.v(1, 1, 1)), (II = II || wI.c.LastCreatedScene) && (this.ip = II, this.ip.getActiveMeshCandidates = () => this.getActiveMeshCandidates(), this.ip.getActiveSubMeshCandidates = II => this.getActiveSubMeshCandidates(II), this.ip.getCollidingSubMeshCandidates = (II, JI) => this.getCollidingSubMeshCandidates(II, JI), this.ip.getIntersectingSubMeshCandidates = (II, JI) => this.getIntersectingSubMeshCandidates(II, JI))
      }
      register() {
        this.ip.onMeshRemovedObservable.add((II => {
          const JI = this.ip.selectionOctree;
          if (void 0 !== JI && null !== JI) {
            const iI = JI.gpI.indexOf(II); - 1 !== iI && JI.gpI.splice(iI, 1)
          }
        })), this.ip.onMeshImportedObservable.add((II => {
          const JI = this.ip.selectionOctree;
          void 0 !== JI && null !== JI && JI.TiI(II)
        }))
      }
      getActiveMeshCandidates() {
        return this.ip.qpI?.select(this.ip.frustumPlanes) || this.ip._getDefaultMeshCandidates()
      }
      getActiveSubMeshCandidates(II) {
        if (II._submeshesOctree && II.useOctreeForRenderingSelection) {
          return II._submeshesOctree.select(this.ip.frustumPlanes)
        }
        return this.ip._getDefaultSubMeshCandidates(II)
      }
      getIntersectingSubMeshCandidates(II, JI) {
        if (II._submeshesOctree && II.useOctreeForPicking) {
          EI.y.TransformToRef(JI, II.getWorldMatrix(), this._tempRay);
          return II._submeshesOctree.intersectsRay(this._tempRay)
        }
        return this.ip._getDefaultSubMeshCandidates(II)
      }
      getCollidingSubMeshCandidates(II, JI) {
        if (II._submeshesOctree && II.useOctreeForCollisions) {
          const iI = JI._velocityWorldLength + Math.max(JI._radius.x, JI._radius.y, JI._radius.z);
          return II._submeshesOctree.intersects(JI._basePointWorld, iI)
        }
        return this.ip._getDefaultSubMeshCandidates(II)
      }
      rebuild() {}
      dispose() {}
    }
    let xI = !1;
    xI || (xI = !0, pI.h.prototype.createOrUpdateSelectionOctree = function() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2,
        iI = this._getComponent(gI.b.NAME_OCTREE);
      iI || (iI = new uI(this), this.bY(iI)), this.qpI || (this.qpI = new MI.d(MI.d.CreationFuncForMeshes, II, JI));
      const pI = this.getWorldExtends();
      return this.qpI.update(pI.min, pI.max, this.meshes), this.qpI
    }, Object.defineProperty(pI.h.prototype, "selectionOctree", {
      get: function() {
        return this.qpI
      },
      enumerable: !0,
      configurable: !0
    }), mI.e.prototype.createOrUpdateSubmeshesOctree = function() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
      const iI = this.k_();
      let pI = iI._getComponent(gI.b.NAME_OCTREE);
      pI || (pI = new uI(iI), iI.bY(pI)), this._submeshesOctree || (this._submeshesOctree = new MI.d(MI.d.CreationFuncForSubMeshes, II, JI)), this.computeWorldMatrix(!0);
      const rI = this.e_().boundingBox;
      return this._submeshesOctree.update(rI.minimumWorld, rI.maximumWorld, this.gC), this._submeshesOctree
    })
  },
  66677: (II, JI, iI) => {
    iI.d(JI, {
      d: () => AI,
      e: () => DI,
      i: () => PI,
      l: () => eI,
      n: () => FI,
      o: () => CI,
      p: () => yI,
      t: () => nI,
      x: () => cI,
      y: () => xI
    });
    var pI = iI(43605),
      rI = iI(43596),
      mI = iI(43613),
      EI = iI(43936),
      gI = iI(43773),
      wI = iI(43446),
      MI = iI(43830);
    const uI = {
      internalPickerForMesh: void 0
    };
    class xI {
      constructor(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Number.MAX_VALUE,
          rI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : pI.c;
        this.origin = II, this.direction = JI, this.length = iI, this.epsilon = rI
      }
      clone() {
        return new xI(this.origin.clone(), this.direction.clone(), this.length)
      }
      intersectsBoxMinMax(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const pI = xI._TmpVector3[0].WiI(II.x - iI, II.y - iI, II.z - iI),
          rI = xI._TmpVector3[1].WiI(JI.x + iI, JI.y + iI, JI.z + iI);
        let mI, EI, gI, wI, MI = 0,
          uI = Number.MAX_VALUE;
        if (Math.abs(this.direction.x) < 1e-7) {
          if (this.origin.x < pI.x || this.origin.x > rI.x) return !1
        } else if (mI = 1 / this.direction.x, EI = (pI.x - this.origin.x) * mI, gI = (rI.x - this.origin.x) * mI, gI === -1 / 0 && (gI = 1 / 0), EI > gI && (wI = EI, EI = gI, gI = wI), MI = Math.max(EI, MI), uI = Math.min(gI, uI), MI > uI) return !1;
        if (Math.abs(this.direction.y) < 1e-7) {
          if (this.origin.y < pI.y || this.origin.y > rI.y) return !1
        } else if (mI = 1 / this.direction.y, EI = (pI.y - this.origin.y) * mI, gI = (rI.y - this.origin.y) * mI, gI === -1 / 0 && (gI = 1 / 0), EI > gI && (wI = EI, EI = gI, gI = wI), MI = Math.max(EI, MI), uI = Math.min(gI, uI), MI > uI) return !1;
        if (Math.abs(this.direction.z) < 1e-7) {
          if (this.origin.z < pI.z || this.origin.z > rI.z) return !1
        } else if (mI = 1 / this.direction.z, EI = (pI.z - this.origin.z) * mI, gI = (rI.z - this.origin.z) * mI, gI === -1 / 0 && (gI = 1 / 0), EI > gI && (wI = EI, EI = gI, gI = wI), MI = Math.max(EI, MI), uI = Math.min(gI, uI), MI > uI) return !1;
        return !0
      }
      intersectsBox(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.intersectsBoxMinMax(II.minimum, II.maximum, JI)
      }
      intersectsSphere(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const iI = II.center.x - this.origin.x,
          pI = II.center.y - this.origin.y,
          rI = II.center.z - this.origin.z,
          mI = iI * iI + pI * pI + rI * rI,
          EI = II.radius + JI,
          gI = EI * EI;
        if (mI <= gI) return !0;
        const wI = iI * this.direction.x + pI * this.direction.y + rI * this.direction.z;
        if (wI < 0) return !1;
        return mI - wI * wI <= gI
      }
      intersectsTriangle(II, JI, iI) {
        const pI = xI._TmpVector3[0],
          mI = xI._TmpVector3[1],
          gI = xI._TmpVector3[2],
          wI = xI._TmpVector3[3],
          MI = xI._TmpVector3[4];
        JI.subtractToRef(II, pI), iI.subtractToRef(II, mI), rI.v.CrossToRef(this.direction, mI, gI);
        const uI = rI.v.Dot(pI, gI);
        if (0 === uI) return null;
        const kI = 1 / uI;
        this.origin.subtractToRef(II, wI);
        const eI = rI.v.Dot(wI, gI) * kI;
        if (eI < -this.epsilon || eI > 1 + this.epsilon) return null;
        rI.v.CrossToRef(wI, pI, MI);
        const PI = rI.v.Dot(this.direction, MI) * kI;
        if (PI < -this.epsilon || eI + PI > 1 + this.epsilon) return null;
        const DI = rI.v.Dot(mI, MI) * kI;
        return DI > this.length || DI < 0 ? null : new EI.d(1 - eI - PI, eI, DI)
      }
      intersectsPlane(II) {
        let JI;
        const iI = rI.v.Dot(II.normal, this.direction);
        if (Math.abs(iI) < 9.99999997475243e-7) return null;
        {
          const pI = rI.v.Dot(II.normal, this.origin);
          return JI = (-II.d - pI) / iI, JI < 0 ? JI < -9.99999997475243e-7 ? null : 0 : JI
        }
      }
      intersectsAxis(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        switch (II) {
          case "y": {
            const II = (this.origin.y - JI) / this.direction.y;
            return II > 0 ? null : new rI.v(this.origin.x + this.direction.x * -II, JI, this.origin.z + this.direction.z * -II)
          }
          case "x": {
            const II = (this.origin.x - JI) / this.direction.x;
            return II > 0 ? null : new rI.v(JI, this.origin.y + this.direction.y * -II, this.origin.z + this.direction.z * -II)
          }
          case "z": {
            const II = (this.origin.z - JI) / this.direction.z;
            return II > 0 ? null : new rI.v(this.origin.x + this.direction.x * -II, this.origin.y + this.direction.y * -II, JI)
          }
          default:
            return null
        }
      }
      SpI(II, JI, iI) {
        let pI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          mI = arguments.length > 4 ? arguments[4] : void 0,
          EI = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const gI = rI.p.Matrix[0];
        return II.getWorldMatrix().invertToRef(gI), this._tmpRay ? xI.TransformToRef(this, gI, this._tmpRay) : this._tmpRay = xI.Transform(this, gI), II.intersects(this._tmpRay, JI, iI, pI, mI, EI)
      }
      intersectsMeshes(II, JI, iI) {
        iI ? iI.length = 0 : iI = [];
        for (let pI = 0; pI < II.length; pI++) {
          const rI = this.SpI(II[pI], JI);
          rI.hit && iI.push(rI)
        }
        return iI.sort(this._comparePickingInfo), iI
      }
      _comparePickingInfo(II, JI) {
        return II.distance < JI.distance ? -1 : II.distance > JI.distance ? 1 : 0
      }
      intersectionSegment(II, JI, iI) {
        const pI = this.origin,
          mI = rI.p.pC[0],
          EI = rI.p.pC[1],
          gI = rI.p.pC[2],
          wI = rI.p.pC[3];
        JI.subtractToRef(II, mI), this.direction.scaleToRef(xI._Rayl, gI), pI.addToRef(gI, EI), II.subtractToRef(pI, wI);
        const MI = rI.v.Dot(mI, mI),
          uI = rI.v.Dot(mI, gI),
          kI = rI.v.Dot(gI, gI),
          eI = rI.v.Dot(mI, wI),
          PI = rI.v.Dot(gI, wI),
          DI = MI * kI - uI * uI;
        let LI, XI, HI = DI,
          qI = DI;
        DI < xI._Smallnum ? (LI = 0, HI = 1, XI = PI, qI = kI) : (LI = uI * PI - kI * eI, XI = MI * PI - uI * eI, LI < 0 ? (LI = 0, XI = PI, qI = kI) : LI > HI && (LI = HI, XI = PI + uI, qI = kI)), XI < 0 ? (XI = 0, -eI < 0 ? LI = 0 : -eI > MI ? LI = HI : (LI = -eI, HI = MI)) : XI > qI && (XI = qI, -eI + uI < 0 ? LI = 0 : -eI + uI > MI ? LI = HI : (LI = -eI + uI, HI = MI));
        const hI = Math.abs(LI) < xI._Smallnum ? 0 : LI / HI,
          ZI = Math.abs(XI) < xI._Smallnum ? 0 : XI / qI,
          KI = rI.p.pC[4];
        gI.scaleToRef(ZI, KI);
        const yI = rI.p.pC[5];
        mI.scaleToRef(hI, yI), yI.addInPlace(wI);
        const cI = rI.p.pC[6];
        yI.subtractToRef(KI, cI);
        return ZI > 0 && ZI <= this.length && cI.lengthSquared() < iI * iI ? yI.length() : -1
      }
      update(II, JI, iI, pI, mI, EI, gI) {
        if (arguments.length > 7 && void 0 !== arguments[7] && arguments[7]) {
          xI._RayDistant || (xI._RayDistant = xI.Zero()), xI._RayDistant.unprojectRayToRef(II, JI, iI, pI, rI.e.IdentityReadOnly, EI, gI);
          const wI = rI.p.Matrix[0];
          mI.invertToRef(wI), xI.TransformToRef(xI._RayDistant, wI, this)
        } else this.unprojectRayToRef(II, JI, iI, pI, mI, EI, gI);
        return this
      }
      static Zero() {
        return new xI(rI.v.Zero(), rI.v.Zero())
      }
      static CreateNew(II, JI, iI, pI, rI, mI, EI) {
        return xI.Zero().update(II, JI, iI, pI, rI, mI, EI)
      }
      static CreateNewFromTo(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rI.e.IdentityReadOnly;
        const pI = new xI(new rI.v(0, 0, 0), new rI.v(0, 0, 0));
        return xI.CreateFromToToRef(II, JI, pI, iI)
      }
      static CreateFromToToRef(II, JI, iI) {
        let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : rI.e.IdentityReadOnly;
        iI.origin.WU(II);
        const mI = JI.subtractToRef(II, iI.direction),
          EI = Math.sqrt(mI.x * mI.x + mI.y * mI.y + mI.z * mI.z);
        return iI.length = EI, iI.direction.normalize(), xI.TransformToRef(iI, pI, iI)
      }
      static Transform(II, JI) {
        const iI = new xI(new rI.v(0, 0, 0), new rI.v(0, 0, 0));
        return xI.TransformToRef(II, JI, iI), iI
      }
      static TransformToRef(II, JI, iI) {
        rI.v.TransformCoordinatesToRef(II.origin, JI, iI.origin), rI.v.TransformNormalToRef(II.direction, JI, iI.direction), iI.length = II.length, iI.epsilon = II.epsilon;
        const pI = iI.direction,
          mI = pI.length();
        if (0 !== mI && 1 !== mI) {
          const II = 1 / mI;
          pI.x *= II, pI.y *= II, pI.z *= II, iI.length *= mI
        }
        return iI
      }
      unprojectRayToRef(II, JI, iI, pI, mI, EI, gI) {
        const MI = rI.p.Matrix[0];
        mI.multiplyToRef(EI, MI), MI.multiplyToRef(gI, MI), MI.invert();
        const uI = wI.c.LastCreatedEngine,
          xI = rI.p.pC[0];
        xI.x = II / iI * 2 - 1, xI.y = -(JI / pI * 2 - 1), xI.z = uI?.KU ? 1 : uI?.isNDCHalfZRange ? 0 : -1;
        const kI = rI.p.pC[1].WiI(xI.x, xI.y, 1 - 1e-8),
          eI = rI.p.pC[2],
          PI = rI.p.pC[3];
        rI.v.TransformCoordinatesToRef(xI, MI, eI), rI.v.TransformCoordinatesToRef(kI, MI, PI), this.origin.WU(eI), PI.subtractToRef(eI, this.direction), this.direction.normalize()
      }
    }

    function kI(II, JI, iI, pI, rI) {
      let mI = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const EI = xI.Zero();
      return eI(II, JI, iI, pI, EI, rI, mI), EI
    }

    function eI(II, JI, iI, pI, mI, EI) {
      let gI = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        wI = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      const MI = II.DH();
      if (!EI && !(EI = II.activeCamera) && !(EI = II.cameraToUseForPointers)) return II;
      const uI = EI.viewport,
        xI = MI.getRenderHeight(),
        {
          x: kI,
          y: eI,
          width: PI,
          height: DI
        } = uI.toGlobal(MI.getRenderWidth(), xI),
        LI = 1 / MI.getHardwareScalingLevel();
      return JI = JI * LI - kI, iI = iI * LI - (xI - eI - DI), mI.update(JI, iI, PI, DI, pI || rI.e.IdentityReadOnly, gI ? rI.e.IdentityReadOnly : EI.getViewMatrix(), EI.getProjectionMatrix(), wI), II
    }

    function PI(II, JI, iI, pI) {
      const rI = xI.Zero();
      return DI(II, JI, iI, rI, pI), rI
    }

    function DI(II, JI, iI, pI, mI) {
      if (!gI.e) return II;
      const EI = II.DH();
      if (!mI && !(mI = II.activeCamera) && !(mI = II.cameraToUseForPointers)) throw new Error("Active camera not set");
      const wI = mI.viewport,
        MI = EI.getRenderHeight(),
        {
          x: uI,
          y: xI,
          width: kI,
          height: eI
        } = wI.toGlobal(EI.getRenderWidth(), MI),
        PI = rI.e.Identity(),
        DI = 1 / EI.getHardwareScalingLevel();
      return JI = JI * DI - uI, iI = iI * DI - (MI - xI - eI), pI.update(JI, iI, kI, eI, PI, PI, mI.getProjectionMatrix()), II
    }

    function LI(II, JI, iI, pI, rI, mI, EI, gI) {
      return XI(II, iI, pI, JI(pI, iI.enableDistantPicking), rI, mI, EI, gI)
    }

    function XI(II, JI, iI, pI, rI, mI, EI, gI) {
      const wI = JI.intersects(pI, rI, EI, mI, iI, gI);
      return wI && wI.hit ? !rI && null != II && wI.distance >= II.distance ? null : wI : null
    }

    function HI(II, JI) {
      return "InstancedLinesMesh" === II || "LinesMesh" === II ? JI.intersectionThreshold : 0
    }

    function qI(II) {
      const JI = II.getClassName();
      if ("GreasedLineMesh" === JI) return {
        rawBoundingInfo: null,
        intersectionThreshold: 0
      };
      const iI = II.rawBoundingInfo;
      return {
        rawBoundingInfo: iI,
        intersectionThreshold: iI ? HI(JI, II) : 0
      }
    }

    function hI(II, JI, iI, pI, rI) {
      const mI = II(iI, JI.enableDistantPicking);
      return mI.intersectsSphere(pI.ypI, rI) && mI.intersectsBox(pI.boundingBox, rI) ? mI : null
    }

    function ZI(II, JI, iI, pI, mI, EI) {
      let wI = null;
      const MI = !!(II.activeCameras && II.activeCameras.length > 1 && II.cameraToUseForPointers !== II.activeCamera),
        xI = II.cameraToUseForPointers || II.activeCamera,
        kI = uI.internalPickerForMesh || LI,
        eI = kI === LI;
      for (let gI = 0; gI < II.meshes.length; gI++) {
        const uI = II.meshes[gI];
        if (iI) {
          if (!iI(uI, -1)) continue
        } else if (!uI.isEnabled() || !uI.isVisible || !uI.QG) continue;
        const PI = MI && uI.isWorldMatrixCameraDependent(),
          DI = uI.computeWorldMatrix(PI, xI);
        if (uI.hasThinInstances && uI.xrI) {
          const II = kI(wI, JI, uI, DI, !0, !0, EI);
          if (II) {
            if (mI) return II;
            const {
              rawBoundingInfo: gI,
              intersectionThreshold: MI
            } = qI(uI), xI = uI._thinInstanceDataStorage.matrixData;
            if (xI) {
              const II = rI.p.Matrix[0],
                PI = rI.p.Matrix[1],
                LI = Math.min(uI.erI, xI.length >> 4);
              for (let HI = 0; HI < LI; HI++) {
                if (iI && !iI(uI, HI)) continue;
                rI.e.FromArrayToRef(xI, HI << 4, II), II.multiplyToRef(DI, PI);
                const LI = eI && gI ? hI(JI, uI, PI, gI, MI) : null;
                if (eI && gI && !LI) continue;
                const qI = eI && LI ? XI(wI, uI, PI, LI, pI, mI, EI, !0) : kI(wI, JI, uI, PI, pI, mI, EI, !0);
                if (qI && (wI = qI, wI.thinInstanceIndex = HI, pI)) return wI
              }
            }
          }
        } else {
          const II = kI(wI, JI, uI, DI, pI, mI, EI);
          if (II && (wI = II, pI)) return wI
        }
      }
      return wI || new gI.e
    }

    function KI(II, JI, iI, pI) {
      if (!gI.e) return null;
      const mI = [],
        EI = !!(II.activeCameras && II.activeCameras.length > 1 && II.cameraToUseForPointers !== II.activeCamera),
        wI = II.cameraToUseForPointers || II.activeCamera,
        MI = uI.internalPickerForMesh || LI,
        xI = MI === LI;
      for (let gI = 0; gI < II.meshes.length; gI++) {
        const uI = II.meshes[gI];
        if (iI) {
          if (!iI(uI, -1)) continue
        } else if (!uI.isEnabled() || !uI.isVisible || !uI.QG) continue;
        const kI = EI && uI.isWorldMatrixCameraDependent(),
          eI = uI.computeWorldMatrix(kI, wI);
        if (uI.hasThinInstances && uI.xrI) {
          if (MI(null, JI, uI, eI, !0, !0, pI)) {
            const {
              rawBoundingInfo: II,
              intersectionThreshold: EI
            } = qI(uI), gI = uI._thinInstanceDataStorage.matrixData;
            if (gI) {
              const wI = rI.p.Matrix[0],
                kI = rI.p.Matrix[1],
                PI = Math.min(uI.erI, gI.length >> 4);
              for (let DI = 0; DI < PI; DI++) {
                if (iI && !iI(uI, DI)) continue;
                rI.e.FromArrayToRef(gI, DI << 4, wI), wI.multiplyToRef(eI, kI);
                const PI = xI && II ? hI(JI, uI, kI, II, EI) : null;
                if (xI && II && !PI) continue;
                const LI = xI && PI ? XI(null, uI, kI, PI, !1, !1, pI, !0) : MI(null, JI, uI, kI, !1, !1, pI, !0);
                LI && (LI.thinInstanceIndex = DI, mI.push(LI))
              }
            }
          }
        } else {
          const II = MI(null, JI, uI, eI, !1, !1, pI);
          II && mI.push(II)
        }
      }
      return mI
    }

    function yI(II, JI, iI, pI, mI, EI) {
      if (!gI.e) return null;
      const wI = ZI(II, (pI => (II._tempPickingRay || (II._tempPickingRay = xI.Zero()), eI(II, JI, iI, pI, II._tempPickingRay, EI || null), II._tempPickingRay)), pI, mI, !0);
      return wI && (wI.ray = kI(II, JI, iI, rI.e.Identity(), EI || null)), wI
    }

    function cI(II, JI, iI, pI, mI, EI, gI) {
      const wI = ZI(II, ((pI, rI) => (II._tempPickingRay || (II._tempPickingRay = xI.Zero()), eI(II, JI, iI, pI, II._tempPickingRay, EI || null, !1, rI), II._tempPickingRay)), pI, mI, !1, gI);
      return wI && (wI.ray = kI(II, JI, iI, rI.e.Identity(), EI || null)), wI
    }

    function nI(II, JI, iI, pI, mI) {
      const EI = ZI(II, (iI => (II._pickWithRayInverseMatrix || (II._pickWithRayInverseMatrix = rI.e.Identity()), iI.invertToRef(II._pickWithRayInverseMatrix), II._cachedRayForTransform || (II._cachedRayForTransform = xI.Zero()), xI.TransformToRef(JI, II._pickWithRayInverseMatrix, II._cachedRayForTransform), II._cachedRayForTransform)), iI, pI, !1, mI);
      return EI && (EI.ray = JI), EI
    }

    function CI(II, JI, iI, pI, rI, mI) {
      return KI(II, (pI => kI(II, JI, iI, pI, rI || null)), pI, mI)
    }

    function FI(II, JI, iI, pI) {
      return KI(II, (iI => (II._pickWithRayInverseMatrix || (II._pickWithRayInverseMatrix = rI.e.Identity()), iI.invertToRef(II._pickWithRayInverseMatrix), II._cachedRayForTransform || (II._cachedRayForTransform = xI.Zero()), xI.TransformToRef(JI, II._pickWithRayInverseMatrix, II._cachedRayForTransform), II._cachedRayForTransform)), iI, pI)
    }

    function NI(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        pI = arguments.length > 3 ? arguments[3] : void 0,
        mI = arguments.length > 4 ? arguments[4] : void 0;
      pI || (pI = II.getWorldMatrix()), JI.length = iI, mI ? JI.origin.WU(mI) : JI.origin.WU(II.position);
      const EI = rI.p.pC[2];
      EI.set(0, 0, II._scene.useRightHandedSystem ? -1 : 1);
      const gI = rI.p.pC[3];
      return rI.v.TransformNormalToRef(EI, pI, gI), rI.v.NormalizeToRef(gI, JI.direction), JI
    }

    function AI(II, JI) {
      JI && (JI.prototype.getForwardRay = function() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 100,
          JI = arguments.length > 1 ? arguments[1] : void 0,
          iI = arguments.length > 2 ? arguments[2] : void 0;
        return NI(this, new xI(rI.v.Zero(), rI.v.Zero(), II), II, JI, iI)
      }, JI.prototype.getForwardRayToRef = function(II) {
        return NI(this, II, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100, arguments.length > 2 ? arguments[2] : void 0, arguments.length > 3 ? arguments[3] : void 0)
      }), II && (MI.d._IsPickingAvailable = !0, II.prototype.createPickingRay = function(II, JI, iI, pI) {
        return kI(this, II, JI, iI, pI, arguments.length > 4 && void 0 !== arguments[4] && arguments[4])
      })
    }
    xI._TmpVector3 = (0, mI.e)(6, rI.v.Zero), xI._RayDistant = xI.Zero(), xI._Smallnum = 1e-8, xI._Rayl = 1e9
  },
  66675: (II, JI, iI) => {
    iI.d(JI, {
      b: () => mI.y
    });
    var pI = iI(43732),
      rI = iI(43870),
      mI = iI(66677);
    let EI = !1;
    EI || (EI = !0, (0, mI.d)(pI.h, rI.c), pI.h.prototype.createPickingRayToRef = function(II, JI, iI, pI, rI) {
      let EI = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        gI = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, mI.l)(this, II, JI, iI, pI, rI, EI, gI)
    }, pI.h.prototype.createPickingRayInCameraSpace = function(II, JI, iI) {
      return (0, mI.i)(this, II, JI, iI)
    }, pI.h.prototype.createPickingRayInCameraSpaceToRef = function(II, JI, iI, pI) {
      return (0, mI.e)(this, II, JI, iI, pI)
    }, pI.h.prototype.pickWithBoundingInfo = function(II, JI, iI, pI, rI) {
      return (0, mI.p)(this, II, JI, iI, pI, rI)
    }, pI.h.prototype.Le = function(II, JI, iI, pI, rI, EI) {
      let gI = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, mI.x)(this, II, JI, iI, pI, rI, EI, gI)
    }, pI.h.prototype.pickWithRay = function(II, JI, iI, pI) {
      return (0, mI.t)(this, II, JI, iI, pI)
    }, pI.h.prototype.multiPick = function(II, JI, iI, pI, rI) {
      return (0, mI.o)(this, II, JI, iI, pI, rI)
    }, pI.h.prototype.multiPickWithRay = function(II, JI, iI) {
      return (0, mI.n)(this, II, JI, iI)
    })
  },
  66715: (II, JI, iI) => {
    iI.d(JI, {
      c: () => pI
    });
    class pI {}
    pI.AUTOSAMPLERSUFFIX = "Sampler", pI.DISABLEUA = "#define DISABLE_UNIFORMITY_ANALYSIS", pI.ALPHA_DISABLE = 0, pI.ALPHA_ADD = 1, pI.ALPHA_COMBINE = 2, pI.ALPHA_SUBTRACT = 3, pI.ALPHA_MULTIPLY = 4, pI.ALPHA_MAXIMIZED = 5, pI.ALPHA_ONEONE = 6, pI.ALPHA_PREMULTIPLIED = 7, pI.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, pI.ALPHA_INTERPOLATE = 9, pI.ALPHA_SCREENMODE = 10, pI.ALPHA_ONEONE_ONEONE = 11, pI.ALPHA_ALPHATOCOLOR = 12, pI.ALPHA_REVERSEONEMINUS = 13, pI.ALPHA_SRC_DSTONEMINUSSRCALPHA = 14, pI.ALPHA_ONEONE_ONEZERO = 15, pI.ALPHA_EXCLUSION = 16, pI.ALPHA_LAYER_ACCUMULATE = 17, pI.ALPHA_MIN = 18, pI.ALPHA_MAX = 19, pI.ALPHA_DUAL_SRC0_ADD_SRC1xDST = 20, pI.ALPHA_REPLACE_COLOR = 21, pI.ALPHA_EQUATION_ADD = 0, pI.ALPHA_EQUATION_SUBSTRACT = 1, pI.ALPHA_EQUATION_REVERSE_SUBTRACT = 2, pI.ALPHA_EQUATION_MAX = 3, pI.ALPHA_EQUATION_MIN = 4, pI.ALPHA_EQUATION_DARKEN = 5, pI.DELAYLOADSTATE_NONE = 0, pI.DELAYLOADSTATE_LOADED = 1, pI.DELAYLOADSTATE_LOADING = 2, pI.DELAYLOADSTATE_NOTLOADED = 4, pI.NEVER = 512, pI.ALWAYS = 519, pI.LESS = 513, pI.EQUAL = 514, pI.LEQUAL = 515, pI.GREATER = 516, pI.GEQUAL = 518, pI.NOTEQUAL = 517, pI.KEEP = 7680, pI.ZERO = 0, pI.REPLACE = 7681, pI.INCR = 7682, pI.DECR = 7683, pI.INVERT = 5386, pI.INCR_WRAP = 34055, pI.DECR_WRAP = 34056, pI.TEXTURE_CLAMP_ADDRESSMODE = 0, pI.TEXTURE_WRAP_ADDRESSMODE = 1, pI.TEXTURE_MIRROR_ADDRESSMODE = 2, pI.TEXTURE_REPETITION_NONE = 0, pI.TEXTURE_REPETITION_NOISE_BLEND = 1, pI.TEXTURE_REPETITION_HEX_TILING = 2, pI.TEXTURE_REPETITION_TILE_RANDOMIZATION = 3, pI.TEXTURE_REPETITION_VORONOI_BOMBING = 4, pI.TEXTURE_CREATIONFLAG_STORAGE = 1, pI.TEXTUREFORMAT_ALPHA = 0, pI.TEXTUREFORMAT_LUMINANCE = 1, pI.TEXTUREFORMAT_LUMINANCE_ALPHA = 2, pI.TEXTUREFORMAT_RGB = 4, pI.TEXTUREFORMAT_RGBA = 5, pI.TEXTUREFORMAT_RED = 6, pI.TEXTUREFORMAT_R = 6, pI.TEXTUREFORMAT_R16_UNORM = 33322, pI.TEXTUREFORMAT_RG16_UNORM = 33324, pI.TEXTUREFORMAT_RGB16_UNORM = 32852, pI.TEXTUREFORMAT_RGBA16_UNORM = 32859, pI.TEXTUREFORMAT_R16_SNORM = 36760, pI.TEXTUREFORMAT_RG16_SNORM = 36761, pI.TEXTUREFORMAT_RGB16_SNORM = 36762, pI.TEXTUREFORMAT_RGBA16_SNORM = 36763, pI.TEXTUREFORMAT_RG = 7, pI.TEXTUREFORMAT_RED_INTEGER = 8, pI.TEXTUREFORMAT_R_INTEGER = 8, pI.TEXTUREFORMAT_RG_INTEGER = 9, pI.TEXTUREFORMAT_RGB_INTEGER = 10, pI.TEXTUREFORMAT_RGBA_INTEGER = 11, pI.TEXTUREFORMAT_BGRA = 12, pI.TEXTUREFORMAT_DEPTH24_STENCIL8 = 13, pI.TEXTUREFORMAT_DEPTH32_FLOAT = 14, pI.TEXTUREFORMAT_DEPTH16 = 15, pI.TEXTUREFORMAT_DEPTH24 = 16, pI.TEXTUREFORMAT_DEPTH24UNORM_STENCIL8 = 17, pI.TEXTUREFORMAT_DEPTH32FLOAT_STENCIL8 = 18, pI.TEXTUREFORMAT_STENCIL8 = 19, pI.TEXTUREFORMAT_UNDEFINED = 4294967295, pI.TEXTUREFORMAT_COMPRESSED_RGBA_BPTC_UNORM = 36492, pI.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_BPTC_UNORM = 36493, pI.TEXTUREFORMAT_COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT = 36495, pI.TEXTUREFORMAT_COMPRESSED_RGB_BPTC_SIGNED_FLOAT = 36494, pI.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT5 = 33779, pI.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT = 35919, pI.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT3 = 33778, pI.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT = 35918, pI.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT1 = 33777, pI.TEXTUREFORMAT_COMPRESSED_RGB_S3TC_DXT1 = 33776, pI.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT = 35917, pI.TEXTUREFORMAT_COMPRESSED_SRGB_S3TC_DXT1_EXT = 35916, pI.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_4x4 = 37808, pI.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_5x4 = 37809, pI.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_5x5 = 37810, pI.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_6x5 = 37811, pI.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_6x6 = 37812, pI.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x5 = 37813, pI.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x6 = 37814, pI.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x8 = 37815, pI.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x5 = 37816, pI.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x6 = 37817, pI.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x8 = 37818, pI.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x10 = 37819, pI.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_12x10 = 37820, pI.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_12x12 = 37821, pI.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR = 37840, pI.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR = 37841, pI.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR = 37842, pI.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR = 37843, pI.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR = 37844, pI.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR = 37845, pI.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR = 37846, pI.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR = 37847, pI.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR = 37848, pI.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR = 37849, pI.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR = 37850, pI.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR = 37851, pI.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR = 37852, pI.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR = 37853, pI.TEXTUREFORMAT_COMPRESSED_RGB_ETC1_WEBGL = 36196, pI.TEXTUREFORMAT_COMPRESSED_RGB8_ETC2 = 37492, pI.TEXTUREFORMAT_COMPRESSED_SRGB8_ETC2 = 37493, pI.TEXTUREFORMAT_COMPRESSED_RGB8_PUNCHTHROUGH_ALPHA1_ETC2 = 37494, pI.TEXTUREFORMAT_COMPRESSED_SRGB8_PUNCHTHROUGH_ALPHA1_ETC2 = 37495, pI.TEXTUREFORMAT_COMPRESSED_RGBA8_ETC2_EAC = 37496, pI.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ETC2_EAC = 37497, pI.TEXTURETYPE_UNSIGNED_BYTE = 0, pI.TEXTURETYPE_UNSIGNED_INT = 0, pI.TEXTURETYPE_FLOAT = 1, pI.TEXTURETYPE_HALF_FLOAT = 2, pI.TEXTURETYPE_BYTE = 3, pI.TEXTURETYPE_SHORT = 4, pI.TEXTURETYPE_UNSIGNED_SHORT = 5, pI.TEXTURETYPE_INT = 6, pI.TEXTURETYPE_UNSIGNED_INTEGER = 7, pI.TEXTURETYPE_UNSIGNED_SHORT_4_4_4_4 = 8, pI.TEXTURETYPE_UNSIGNED_SHORT_5_5_5_1 = 9, pI.TEXTURETYPE_UNSIGNED_SHORT_5_6_5 = 10, pI.TEXTURETYPE_UNSIGNED_INT_2_10_10_10_REV = 11, pI.TEXTURETYPE_UNSIGNED_INT_24_8 = 12, pI.TEXTURETYPE_UNSIGNED_INT_10F_11F_11F_REV = 13, pI.TEXTURETYPE_UNSIGNED_INT_5_9_9_9_REV = 14, pI.TEXTURETYPE_FLOAT_32_UNSIGNED_INT_24_8_REV = 15, pI.TEXTURETYPE_UNDEFINED = 16, pI.TEXTURE_2D = 3553, pI.TEXTURE_2D_ARRAY = 35866, pI.TEXTURE_CUBE_MAP = 34067, pI.TEXTURE_CUBE_MAP_ARRAY = 3735928559, pI.TEXTURE_3D = 32879, pI.TEXTURE_NEAREST_SAMPLINGMODE = 1, pI.TEXTURE_NEAREST_NEAREST = 1, pI.TEXTURE_BILINEAR_SAMPLINGMODE = 2, pI.TEXTURE_LINEAR_LINEAR = 2, pI.TEXTURE_TRILINEAR_SAMPLINGMODE = 3, pI.TEXTURE_LINEAR_LINEAR_MIPLINEAR = 3, pI.TEXTURE_NEAREST_NEAREST_MIPNEAREST = 4, pI.TEXTURE_NEAREST_LINEAR_MIPNEAREST = 5, pI.TEXTURE_NEAREST_LINEAR_MIPLINEAR = 6, pI.TEXTURE_NEAREST_LINEAR = 7, pI.TEXTURE_NEAREST_NEAREST_MIPLINEAR = 8, pI.TEXTURE_LINEAR_NEAREST_MIPNEAREST = 9, pI.TEXTURE_LINEAR_NEAREST_MIPLINEAR = 10, pI.TEXTURE_LINEAR_LINEAR_MIPNEAREST = 11, pI.TEXTURE_LINEAR_NEAREST = 12, pI.TEXTURE_EXPLICIT_MODE = 0, pI.TEXTURE_SPHERICAL_MODE = 1, pI.TEXTURE_PLANAR_MODE = 2, pI.TEXTURE_CUBIC_MODE = 3, pI.TEXTURE_PROJECTION_MODE = 4, pI.TEXTURE_SKYBOX_MODE = 5, pI.TEXTURE_INVCUBIC_MODE = 6, pI.TEXTURE_EQUIRECTANGULAR_MODE = 7, pI.TEXTURE_FIXED_EQUIRECTANGULAR_MODE = 8, pI.TEXTURE_FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, pI.TEXTURE_FILTERING_QUALITY_OFFLINE = 4096, pI.TEXTURE_FILTERING_QUALITY_HIGH = 64, pI.TEXTURE_FILTERING_QUALITY_MEDIUM = 16, pI.TEXTURE_FILTERING_QUALITY_LOW = 8, pI.SCALEMODE_FLOOR = 1, pI.SCALEMODE_NEAREST = 2, pI.SCALEMODE_CEILING = 3, pI.MATERIAL_TextureDirtyFlag = 1, pI.MATERIAL_LightDirtyFlag = 2, pI.MATERIAL_FresnelDirtyFlag = 4, pI.MATERIAL_AttributesDirtyFlag = 8, pI.MATERIAL_MiscDirtyFlag = 16, pI.MATERIAL_PrePassDirtyFlag = 32, pI.MATERIAL_ImageProcessingDirtyFlag = 64, pI.MATERIAL_AllDirtyFlag = 127, pI.MATERIAL_TriangleFillMode = 0, pI.MATERIAL_WireFrameFillMode = 1, pI.MATERIAL_PointFillMode = 2, pI.MATERIAL_PointListDrawMode = 3, pI.MATERIAL_LineListDrawMode = 4, pI.MATERIAL_LineLoopDrawMode = 5, pI.MATERIAL_LineStripDrawMode = 6, pI.MATERIAL_TriangleStripDrawMode = 7, pI.MATERIAL_TriangleFanDrawMode = 8, pI.MATERIAL_ClockWiseSideOrientation = 0, pI.MATERIAL_CounterClockWiseSideOrientation = 1, pI.MATERIAL_DIFFUSE_MODEL_E_OREN_NAYAR = 0, pI.MATERIAL_DIFFUSE_MODEL_BURLEY = 1, pI.MATERIAL_DIFFUSE_MODEL_LAMBERT = 2, pI.MATERIAL_DIFFUSE_MODEL_LEGACY = 3, pI.MATERIAL_DIELECTRIC_SPECULAR_MODEL_GLTF = 0, pI.MATERIAL_DIELECTRIC_SPECULAR_MODEL_OPENPBR = 1, pI.MATERIAL_CONDUCTOR_SPECULAR_MODEL_GLTF = 0, pI.MATERIAL_CONDUCTOR_SPECULAR_MODEL_OPENPBR = 1, pI.ACTION_NothingTrigger = 0, pI.ACTION_OnPickTrigger = 1, pI.ACTION_OnLeftPickTrigger = 2, pI.ACTION_OnRightPickTrigger = 3, pI.ACTION_OnCenterPickTrigger = 4, pI.ACTION_OnPickDownTrigger = 5, pI.ACTION_OnDoublePickTrigger = 6, pI.ACTION_OnPickUpTrigger = 7, pI.ACTION_OnPickOutTrigger = 16, pI.ACTION_OnLongPressTrigger = 8, pI.ACTION_OnPointerOverTrigger = 9, pI.ACTION_OnPointerOutTrigger = 10, pI.ACTION_OnEveryFrameTrigger = 11, pI.ACTION_OnIntersectionEnterTrigger = 12, pI.ACTION_OnIntersectionExitTrigger = 13, pI.ACTION_OnKeyDownTrigger = 14, pI.ACTION_OnKeyUpTrigger = 15, pI.PARTICLES_BILLBOARDMODE_Y = 2, pI.PARTICLES_BILLBOARDMODE_ALL = 7, pI.PARTICLES_BILLBOARDMODE_STRETCHED = 8, pI.PARTICLES_BILLBOARDMODE_STRETCHED_LOCAL = 9, pI.MESHES_CULLINGSTRATEGY_STANDARD = 0, pI.MESHES_CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY = 1, pI.MESHES_CULLINGSTRATEGY_OPTIMISTIC_INCLUSION = 2, pI.MESHES_CULLINGSTRATEGY_OPTIMISTIC_INCLUSION_THEN_BSPHERE_ONLY = 3, pI.SCENELOADER_NO_LOGGING = 0, pI.SCENELOADER_MINIMAL_LOGGING = 1, pI.SCENELOADER_SUMMARY_LOGGING = 2, pI.SCENELOADER_DETAILED_LOGGING = 3, pI.PREPASS_IRRADIANCE_LEGACY_TEXTURE_TYPE = 0, pI.PREPASS_POSITION_TEXTURE_TYPE = 1, pI.PREPASS_VELOCITY_TEXTURE_TYPE = 2, pI.PREPASS_REFLECTIVITY_TEXTURE_TYPE = 3, pI.PREPASS_COLOR_TEXTURE_TYPE = 4, pI.PREPASS_DEPTH_TEXTURE_TYPE = 5, pI.PREPASS_NORMAL_TEXTURE_TYPE = 6, pI.PREPASS_ALBEDO_SQRT_TEXTURE_TYPE = 7, pI.PREPASS_WORLD_NORMAL_TEXTURE_TYPE = 8, pI.PREPASS_LOCAL_POSITION_TEXTURE_TYPE = 9, pI.PREPASS_SCREENSPACE_DEPTH_TEXTURE_TYPE = 10, pI.PREPASS_VELOCITY_LINEAR_TEXTURE_TYPE = 11, pI.PREPASS_ALBEDO_TEXTURE_TYPE = 12, pI.PREPASS_NORMALIZED_VIEW_DEPTH_TEXTURE_TYPE = 13, pI.PREPASS_IRRADIANCE_TEXTURE_TYPE = 14, pI.PREPASS_OBJECT_ID_TEXTURE_TYPE = 15, pI.PREPASS_MESH_BLEND_TAG_TEXTURE_TYPE = 16, pI.BUFFER_CREATIONFLAG_READ = 1, pI.BUFFER_CREATIONFLAG_WRITE = 2, pI.BUFFER_CREATIONFLAG_READWRITE = 3, pI.BUFFER_CREATIONFLAG_UNIFORM = 4, pI.BUFFER_CREATIONFLAG_VERTEX = 8, pI.BUFFER_CREATIONFLAG_INDEX = 16, pI.BUFFER_CREATIONFLAG_STORAGE = 32, pI.BUFFER_CREATIONFLAG_INDIRECT = 64, pI.RENDERPASS_MAIN = 0, pI.INPUT_ALT_KEY = 18, pI.INPUT_CTRL_KEY = 17, pI.INPUT_META_KEY1 = 91, pI.INPUT_META_KEY2 = 92, pI.INPUT_META_KEY3 = 93, pI.INPUT_SHIFT_KEY = 16, pI.SNAPSHOTRENDERING_STANDARD = 0, pI.SNAPSHOTRENDERING_FAST = 1, pI.PERSPECTIVE_CAMERA = 0, pI.ORTHOGRAPHIC_CAMERA = 1, pI.FOVMODE_VERTICAL_FIXED = 0, pI.FOVMODE_HORIZONTAL_FIXED = 1, pI.RIG_MODE_NONE = 0, pI.RIG_MODE_STEREOSCOPIC_ANAGLYPH = 10, pI.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL = 11, pI.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED = 12, pI.RIG_MODE_STEREOSCOPIC_OVERUNDER = 13, pI.RIG_MODE_STEREOSCOPIC_INTERLACED = 14, pI.RIG_MODE_VR = 20, pI.RIG_MODE_CUSTOM = 22, pI.MAX_SUPPORTED_UV_SETS = 6, pI.GL_ALPHA_EQUATION_ADD = 32774, pI.GL_ALPHA_EQUATION_MIN = 32775, pI.GL_ALPHA_EQUATION_MAX = 32776, pI.GL_ALPHA_EQUATION_SUBTRACT = 32778, pI.GL_ALPHA_EQUATION_REVERSE_SUBTRACT = 32779, pI.GL_ALPHA_FUNCTION_SRC = 768, pI.GL_ALPHA_FUNCTION_ONE_MINUS_SRC_COLOR = 769, pI.GL_ALPHA_FUNCTION_SRC_ALPHA = 770, pI.GL_ALPHA_FUNCTION_ONE_MINUS_SRC_ALPHA = 771, pI.GL_ALPHA_FUNCTION_DST_ALPHA = 772, pI.GL_ALPHA_FUNCTION_ONE_MINUS_DST_ALPHA = 773, pI.GL_ALPHA_FUNCTION_DST_COLOR = 774, pI.GL_ALPHA_FUNCTION_ONE_MINUS_DST_COLOR = 775, pI.GL_ALPHA_FUNCTION_SRC_ALPHA_SATURATED = 776, pI.GL_ALPHA_FUNCTION_CONSTANT_COLOR = 32769, pI.GL_ALPHA_FUNCTION_ONE_MINUS_CONSTANT_COLOR = 32770, pI.GL_ALPHA_FUNCTION_CONSTANT_ALPHA = 32771, pI.GL_ALPHA_FUNCTION_ONE_MINUS_CONSTANT_ALPHA = 32772, pI.GL_ALPHA_FUNCTION_SRC1_COLOR = 35065, pI.GL_ALPHA_FUNCTION_ONE_MINUS_SRC1_COLOR = 35066, pI.GL_ALPHA_FUNCTION_SRC1_ALPHA = 34185, pI.GL_ALPHA_FUNCTION_ONE_MINUS_SRC1_ALPHA = 35067, pI.SnippetUrl = "https://snippet.babylonjs.com", pI.FOGMODE_NONE = 0, pI.FOGMODE_EXP = 1, pI.FOGMODE_EXP2 = 2, pI.FOGMODE_LINEAR = 3, pI.BYTE = 5120, pI.UNSIGNED_BYTE = 5121, pI.SHORT = 5122, pI.UNSIGNED_SHORT = 5123, pI.INT = 5124, pI.UNSIGNED_INT = 5125, pI.FLOAT = 5126, pI.HALF_FLOAT = 5131, pI.PositionKind = "position", pI.NormalKind = "normal", pI.TangentKind = "tangent", pI.UVKind = "uv", pI.UV2Kind = "uv2", pI.UV3Kind = "uv3", pI.UV4Kind = "uv4", pI.UV5Kind = "uv5", pI.UV6Kind = "uv6", pI.ColorKind = "color", pI.ColorInstanceKind = "instanceColor", pI.MatricesIndicesKind = "matricesIndices", pI.MatricesWeightsKind = "matricesWeights", pI.MatricesIndicesExtraKind = "matricesIndicesExtra", pI.MatricesWeightsExtraKind = "matricesWeightsExtra", pI.ANIMATIONTYPE_FLOAT = 0, pI.ANIMATIONTYPE_VECTOR3 = 1, pI.ANIMATIONTYPE_QUATERNION = 2, pI.ANIMATIONTYPE_MATRIX = 3, pI.ANIMATIONTYPE_COLOR3 = 4, pI.ANIMATIONTYPE_COLOR4 = 7, pI.ANIMATIONTYPE_VECTOR2 = 5, pI.ANIMATIONTYPE_SIZE = 6, pI.ShadowMinZ = 0, pI.ShadowMaxZ = 1e4, pI.OUTLINELAYER_SAMPLING_TRIDIRECTIONAL = 0, pI.OUTLINELAYER_SAMPLING_OCTADIRECTIONAL = 1
  },
  66685: (II, JI, iI) => {
    iI.d(JI, {
      c: () => xI
    });
    var pI = iI(43640),
      rI = iI(43642),
      mI = iI(43596),
      EI = iI(43914),
      gI = iI(43889);
    let wI = (() => {
      var II;
      let JI, iI, wI, MI, uI = EI.e,
        xI = [];
      return II = class extends uI {
        constructor() {
          super(...arguments), this._position = (0, pI.i)(this, xI), this._needProjectionMatrixCompute = !0, this._viewMatrix = mI.e.Identity(), this._projectionMatrix = mI.e.Identity()
        }
        _setPosition(II) {
          this._position = II
        }
        get position() {
          return this._position
        }
        set position(II) {
          this._setPosition(II)
        }
        _setDirection(II) {
          this._direction = II
        }
        get direction() {
          return this._direction
        }
        set direction(II) {
          this._setDirection(II)
        }
        get shadowMinZ() {
          return this._shadowMinZ
        }
        set shadowMinZ(II) {
          this._shadowMinZ = II, this.forceProjectionMatrixCompute()
        }
        get shadowMaxZ() {
          return this._shadowMaxZ
        }
        set shadowMaxZ(II) {
          this._shadowMaxZ = II, this.forceProjectionMatrixCompute()
        }
        computeTransformedInformation() {
          return !(!this.parent || !this.parent.getWorldMatrix) && (this.transformedPosition || (this.transformedPosition = mI.v.Zero()), mI.v.TransformCoordinatesToRef(this.position, this.parent.getWorldMatrix(), this.transformedPosition), this.direction && (this.transformedDirection || (this.transformedDirection = mI.v.Zero()), mI.v.TransformNormalToRef(this.direction, this.parent.getWorldMatrix(), this.transformedDirection)), !0)
        }
        getDepthScale() {
          return 50
        }
        getShadowDirection(II) {
          return this.transformedDirection ? this.transformedDirection : this.direction
        }
        getAbsolutePosition() {
          return this.transformedPosition ? this.transformedPosition : this.position
        }
        setDirectionToTarget(II) {
          return this.direction = mI.v.Normalize(II.subtract(this.position)), this.direction
        }
        getRotation() {
          this.direction.normalize();
          const II = mI.v.Cross(this.direction, gI.d.Y),
            JI = mI.v.Cross(II, this.direction);
          return mI.v.RotationFromAxis(II, JI, this.direction)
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
          super._initCache(), this._cache.position = mI.v.Zero()
        }
        _isSynchronized() {
          return !!this._cache.position.equals(this.position)
        }
        computeWorldMatrix(II) {
          return !II && this.isSynchronized() ? (this._currentRenderId = this.k_().getRenderId(), this._worldMatrix) : (this._updateCache(), this._cache.position.WU(this.position), this._worldMatrix || (this._worldMatrix = mI.e.Identity()), mI.e.TranslationToRef(this.position.x, this.position.y, this.position.z, this._worldMatrix), this.parent && this.parent.getWorldMatrix && (this._worldMatrix.multiplyToRef(this.parent.getWorldMatrix(), this._worldMatrix), this._markSyncedWithParent()), this._worldMatrixDeterminantIsDirty = !0, this._worldMatrix)
        }
        getDepthMinZ(II) {
          return void 0 !== this.shadowMinZ ? this.shadowMinZ : II?.minZ || 0
        }
        getDepthMaxZ(II) {
          return void 0 !== this.shadowMaxZ ? this.shadowMaxZ : II?.maxZ || 1e4
        }
        setShadowProjectionMatrix(II, JI, iI) {
          return this.customProjectionMatrixBuilder ? this.customProjectionMatrixBuilder(JI, iI, II) : this._setDefaultShadowProjectionMatrix(II, JI, iI), this
        }
        _syncParentEnabledState() {
          super._syncParentEnabledState(), this.parent && this.parent.getWorldMatrix || (this.transformedPosition = null, this.transformedDirection = null)
        }
        getViewMatrix(II) {
          const JI = mI.p.pC[0];
          let iI = this.position;
          this.computeTransformedInformation() && (iI = this.transformedPosition), mI.v.NormalizeToRef(this.getShadowDirection(II), JI), 1 === Math.abs(mI.v.Dot(JI, mI.v.Up())) && (JI.z = 1e-13);
          const pI = mI.p.pC[1];
          return iI.addToRef(JI, pI), mI.e.LookAtLHToRef(iI, pI, mI.v.Up(), this._viewMatrix), this._viewMatrix
        }
        getProjectionMatrix(II, JI) {
          return this.setShadowProjectionMatrix(this._projectionMatrix, II ?? this._viewMatrix, JI ?? []), this._projectionMatrix
        }
      }, (() => {
        const mI = "function" === typeof Symbol && Symbol.metadata ? Object.create(uI[Symbol.metadata] ?? null) : void 0;
        JI = [(0, rI.J)()], iI = [(0, rI.J)()], wI = [(0, rI.L)()], MI = [(0, rI.L)()], (0, pI.g)(II, null, JI, {
          kind: "getter",
          name: "position",
          static: !1,
          private: !1,
          access: {
            has: II => "position" in II,
            get: II => II.position
          },
          metadata: mI
        }, null, xI), (0, pI.g)(II, null, iI, {
          kind: "getter",
          name: "direction",
          static: !1,
          private: !1,
          access: {
            has: II => "direction" in II,
            get: II => II.direction
          },
          metadata: mI
        }, null, xI), (0, pI.g)(II, null, wI, {
          kind: "getter",
          name: "shadowMinZ",
          static: !1,
          private: !1,
          access: {
            has: II => "shadowMinZ" in II,
            get: II => II.shadowMinZ
          },
          metadata: mI
        }, null, xI), (0, pI.g)(II, null, MI, {
          kind: "getter",
          name: "shadowMaxZ",
          static: !1,
          private: !1,
          access: {
            has: II => "shadowMaxZ" in II,
            get: II => II.shadowMaxZ
          },
          metadata: mI
        }, null, xI), mI && Object.defineProperty(II, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: mI
        })
      })(), II
    })();
    var MI = iI(43879),
      uI = iI(43627);
    let xI = (() => {
        var II;
        let JI, iI, gI, MI, uI, xI, kI, eI, PI = wI,
          DI = [],
          LI = [],
          XI = [],
          HI = [],
          qI = [],
          hI = [],
          ZI = [],
          KI = [],
          yI = [],
          cI = [],
          nI = [],
          CI = [],
          FI = [];
        return II = class extends PI {
          get shadowFrustumSize() {
            return this._shadowFrustumSize
          }
          set shadowFrustumSize(II) {
            this._shadowFrustumSize = II, this.forceProjectionMatrixCompute()
          }
          get shadowOrthoScale() {
            return this._shadowOrthoScale
          }
          set shadowOrthoScale(II) {
            this._shadowOrthoScale = II, this.forceProjectionMatrixCompute()
          }
          get orthoLeft() {
            return this._orthoLeft
          }
          set orthoLeft(II) {
            this._orthoLeft = II
          }
          get orthoRight() {
            return this._orthoRight
          }
          set orthoRight(II) {
            this._orthoRight = II
          }
          get orthoTop() {
            return this._orthoTop
          }
          set orthoTop(II) {
            this._orthoTop = II
          }
          get orthoBottom() {
            return this._orthoBottom
          }
          set orthoBottom(II) {
            this._orthoBottom = II
          }
          constructor(II, JI, iI, rI) {
            super(II, iI, rI), this._shadowFrustumSize = ((0, pI.i)(this, DI), 0), this._shadowOrthoScale = .1, this.autoUpdateExtends = (0, pI.i)(this, LI, !0), this.autoCalcShadowZBounds = ((0, pI.i)(this, XI), (0, pI.i)(this, HI, !1)), this._orthoLeft = ((0, pI.i)(this, qI), (0, pI.i)(this, hI, Number.MAX_VALUE)), this._orthoRight = ((0, pI.i)(this, ZI), (0, pI.i)(this, KI, Number.MIN_VALUE)), this._orthoTop = ((0, pI.i)(this, yI), (0, pI.i)(this, cI, Number.MIN_VALUE)), this._orthoBottom = ((0, pI.i)(this, nI), (0, pI.i)(this, CI, Number.MAX_VALUE)), (0, pI.i)(this, FI), this.position = JI.scale(-1), this.direction = JI
          }
          getClassName() {
            return "DirectionalLight"
          }
          getTypeID() {
            return EI.e.LIGHTTYPEID_DIRECTIONALLIGHT
          }
          _setDefaultShadowProjectionMatrix(II, JI, iI) {
            this.shadowFrustumSize > 0 ? this._setDefaultFixedFrustumShadowProjectionMatrix(II) : this._setDefaultAutoExtendShadowProjectionMatrix(II, JI, iI)
          }
          _setDefaultFixedFrustumShadowProjectionMatrix(II) {
            const JI = this.k_().activeCamera;
            mI.e.OrthoLHToRef(this.shadowFrustumSize, this.shadowFrustumSize, void 0 !== this.shadowMinZ ? this.shadowMinZ : JI ? JI.minZ : 0, void 0 !== this.shadowMaxZ ? this.shadowMaxZ : JI ? JI.maxZ : 1e4, II, this.k_().DH().isNDCHalfZRange)
          }
          _setDefaultAutoExtendShadowProjectionMatrix(II, JI, iI) {
            const pI = this.k_().activeCamera;
            if (this.autoUpdateExtends || this._orthoLeft === Number.MAX_VALUE) {
              const II = mI.v.Zero();
              this._orthoLeft = Number.MAX_VALUE, this._orthoRight = -Number.MAX_VALUE, this._orthoTop = -Number.MAX_VALUE, this._orthoBottom = Number.MAX_VALUE;
              let pI = Number.MAX_VALUE,
                rI = -Number.MAX_VALUE;
              for (let EI = 0; EI < iI.length; EI++) {
                const gI = iI[EI];
                if (!gI) continue;
                const wI = gI.e_().boundingBox;
                for (let iI = 0; iI < wI.vectorsWorld.length; iI++) mI.v.TransformCoordinatesToRef(wI.vectorsWorld[iI], JI, II), II.x < this._orthoLeft && (this._orthoLeft = II.x), II.y < this._orthoBottom && (this._orthoBottom = II.y), II.x > this._orthoRight && (this._orthoRight = II.x), II.y > this._orthoTop && (this._orthoTop = II.y), this.autoCalcShadowZBounds && (II.z < pI && (pI = II.z), II.z > rI && (rI = II.z))
              }
              this.autoCalcShadowZBounds && (this._shadowMinZ = pI, this._shadowMaxZ = rI)
            }
            const rI = this._orthoRight - this._orthoLeft,
              EI = this._orthoTop - this._orthoBottom,
              gI = void 0 !== this.shadowMinZ ? this.shadowMinZ : pI?.minZ || 0,
              wI = void 0 !== this.shadowMaxZ ? this.shadowMaxZ : pI?.maxZ || 1e4,
              MI = this.k_().DH().KU;
            mI.e.OrthoOffCenterLHToRef(this._orthoLeft - rI * this.shadowOrthoScale, this._orthoRight + rI * this.shadowOrthoScale, this._orthoBottom - EI * this.shadowOrthoScale, this._orthoTop + EI * this.shadowOrthoScale, MI ? wI : gI, MI ? gI : wI, II, this.k_().DH().isNDCHalfZRange)
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          transferToEffect(II, JI) {
            return this.computeTransformedInformation() ? (this._uniformBuffer.updateFloat4("vLightData", this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z, 1, JI), this) : (this._uniformBuffer.updateFloat4("vLightData", this.direction.x, this.direction.y, this.direction.z, 1, JI), this)
          }
          transferToNodeMaterialEffect(II, JI) {
            return this.computeTransformedInformation() ? (II.setFloat3(JI, this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z), this) : (II.setFloat3(JI, this.direction.x, this.direction.y, this.direction.z), this)
          }
          getDepthMinZ(II) {
            const JI = this._scene.DH();
            return !JI.KU && JI.isNDCHalfZRange ? 0 : 1
          }
          getDepthMaxZ(II) {
            const JI = this._scene.DH();
            return JI.KU && JI.isNDCHalfZRange ? 0 : 1
          }
          prepareLightSpecificDefines(II, JI) {
            II["DIRLIGHT" + JI] = !0
          }
        }, (() => {
          const mI = "function" === typeof Symbol && Symbol.metadata ? Object.create(PI[Symbol.metadata] ?? null) : void 0;
          JI = [(0, rI.L)()], iI = [(0, rI.L)()], gI = [(0, rI.L)()], MI = [(0, rI.L)()], uI = [(0, rI.L)("orthoLeft")], xI = [(0, rI.L)("orthoRight")], kI = [(0, rI.L)("orthoTop")], eI = [(0, rI.L)("orthoBottom")], (0, pI.g)(II, null, JI, {
            kind: "getter",
            name: "shadowFrustumSize",
            static: !1,
            private: !1,
            access: {
              has: II => "shadowFrustumSize" in II,
              get: II => II.shadowFrustumSize
            },
            metadata: mI
          }, null, DI), (0, pI.g)(II, null, iI, {
            kind: "getter",
            name: "shadowOrthoScale",
            static: !1,
            private: !1,
            access: {
              has: II => "shadowOrthoScale" in II,
              get: II => II.shadowOrthoScale
            },
            metadata: mI
          }, null, DI), (0, pI.g)(null, null, gI, {
            kind: "field",
            name: "autoUpdateExtends",
            static: !1,
            private: !1,
            access: {
              has: II => "autoUpdateExtends" in II,
              get: II => II.autoUpdateExtends,
              set: (II, JI) => {
                II.autoUpdateExtends = JI
              }
            },
            metadata: mI
          }, LI, XI), (0, pI.g)(null, null, MI, {
            kind: "field",
            name: "autoCalcShadowZBounds",
            static: !1,
            private: !1,
            access: {
              has: II => "autoCalcShadowZBounds" in II,
              get: II => II.autoCalcShadowZBounds,
              set: (II, JI) => {
                II.autoCalcShadowZBounds = JI
              }
            },
            metadata: mI
          }, HI, qI), (0, pI.g)(null, null, uI, {
            kind: "field",
            name: "_orthoLeft",
            static: !1,
            private: !1,
            access: {
              has: II => "_orthoLeft" in II,
              get: II => II._orthoLeft,
              set: (II, JI) => {
                II._orthoLeft = JI
              }
            },
            metadata: mI
          }, hI, ZI), (0, pI.g)(null, null, xI, {
            kind: "field",
            name: "_orthoRight",
            static: !1,
            private: !1,
            access: {
              has: II => "_orthoRight" in II,
              get: II => II._orthoRight,
              set: (II, JI) => {
                II._orthoRight = JI
              }
            },
            metadata: mI
          }, KI, yI), (0, pI.g)(null, null, kI, {
            kind: "field",
            name: "_orthoTop",
            static: !1,
            private: !1,
            access: {
              has: II => "_orthoTop" in II,
              get: II => II._orthoTop,
              set: (II, JI) => {
                II._orthoTop = JI
              }
            },
            metadata: mI
          }, cI, nI), (0, pI.g)(null, null, eI, {
            kind: "field",
            name: "_orthoBottom",
            static: !1,
            private: !1,
            access: {
              has: II => "_orthoBottom" in II,
              get: II => II._orthoBottom,
              set: (II, JI) => {
                II._orthoBottom = JI
              }
            },
            metadata: mI
          }, CI, FI), mI && Object.defineProperty(II, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: mI
          })
        })(), II
      })(),
      kI = !1;
    kI || (kI = !0, MI.c.AddNodeConstructor("Light_Type_1", ((II, JI) => () => new xI(II, mI.v.Zero(), JI))), (0, uI.g)("BABYLON.DirectionalLight", xI))
  },
  66711: (II, JI, iI) => {
    iI.d(JI, {
      b: () => rI
    });
    var pI = iI(46174);
    class rI extends pI.h {
      constructor(II, JI, iI, rI, mI) {
        let EI = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          gI = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          wI = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3,
          MI = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          uI = arguments.length > 9 ? arguments[9] : void 0,
          xI = arguments.length > 10 ? arguments[10] : void 0,
          kI = arguments.length > 11 ? arguments[11] : void 0,
          eI = arguments.length > 12 ? arguments[12] : void 0;
        super(null, mI, !EI, gI, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, uI), this.format = rI, this._engine && (this._engine._caps.textureFloatLinearFiltering || 1 !== MI || (wI = 1), this._engine._caps.textureHalfFloatLinearFiltering || 2 !== MI || (wI = 1), this._texture = this._engine.createRawTexture(II, JI, iI, rI, EI, gI, wI, null, MI, uI ?? 0, xI ?? !1, eI), this.wrapU = pI.h.CLAMP_ADDRESSMODE, this.wrapV = pI.h.CLAMP_ADDRESSMODE, this._waitingForData = !!kI && !II)
      }
      update(II) {
        this.updateMipLevel(II, 0)
      }
      updateMipLevel(II, JI) {
        this._getEngine().updateRawTexture(this._texture, II, this._texture.format, this._texture.invertY, null, this._texture.type, this._texture._useSRGBBuffer, JI), this._waitingForData = !1
      }
      clone() {
        if (!this._texture) return super.clone();
        const II = new rI(null, this.getSize().width, this.getSize().height, this.format, this.k_(), this._texture.generateMipMaps, this._invertY, this.samplingMode, this._texture.type, this._texture._creationFlags, this._useSRGBBuffer);
        return II._texture = this._texture, this._texture.incrementReferences(), II
      }
      isReady() {
        return super.isReady() && !this._waitingForData
      }
      static CreateLuminanceTexture(II, JI, iI, pI) {
        return new rI(II, JI, iI, 1, pI, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateLuminanceAlphaTexture(II, JI, iI, pI) {
        return new rI(II, JI, iI, 2, pI, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateAlphaTexture(II, JI, iI, pI) {
        return new rI(II, JI, iI, 0, pI, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateRGBTexture(II, JI, iI, pI) {
        return new rI(II, JI, iI, 4, pI, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0, arguments.length > 9 && void 0 !== arguments[9] && arguments[9])
      }
      static CreateRGBATexture(II, JI, iI, pI) {
        return new rI(II, JI, iI, 5, pI, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0, arguments.length > 9 && void 0 !== arguments[9] && arguments[9], arguments.length > 10 && void 0 !== arguments[10] && arguments[10])
      }
      static CreateRGBAStorageTexture(II, JI, iI, pI) {
        return new rI(II, JI, iI, 5, pI, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, 1, arguments.length > 8 && void 0 !== arguments[8] && arguments[8])
      }
      static CreateRTexture(II, JI, iI, mI) {
        let EI = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          gI = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          wI = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : pI.h.TRILINEAR_SAMPLINGMODE;
        return new rI(II, JI, iI, 6, mI, EI, gI, wI, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1)
      }
      static CreateRStorageTexture(II, JI, iI, mI) {
        let EI = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          gI = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          wI = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : pI.h.TRILINEAR_SAMPLINGMODE;
        return new rI(II, JI, iI, 6, mI, EI, gI, wI, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1, 1)
      }
    }
  },
  66733: (II, JI, iI) => {
    iI.d(JI, {
      d: () => pI.e
    });
    var pI = iI(44057);
    (0, pI.f)()
  },
  66694: (II, JI, iI) => {
    iI.d(JI, {
      e: () => pI.d
    });
    var pI = iI(44070);
    (0, pI.g)()
  },
  66704: (II, JI, iI) => {
    iI.d(JI, {
      e: () => rI,
      f: () => mI,
      g: () => EI,
      k: () => gI
    });
    var pI = iI(43672);
    class rI {
      constructor(II, JI, iI) {
        this.gradient = II, this.color1 = JI, this.color2 = iI
      }
      getColorToRef(II) {
        this.color2 ? pI.e.LerpToRef(this.color1, this.color2, Math.random(), II) : II.WU(this.color1)
      }
    }
    class mI {
      constructor(II, JI) {
        this.gradient = II, this.color = JI
      }
    }
    class EI {
      constructor(II, JI, iI) {
        this.gradient = II, this.factor1 = JI, this.factor2 = iI
      }
      getFactor() {
        return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
      }
    }
    class gI {
      static GetCurrentGradient(II, JI, iI) {
        if (JI[0].gradient > II) return void iI(JI[0], JI[0], 1);
        for (let rI = 0; rI < JI.length - 1; rI++) {
          const pI = JI[rI],
            mI = JI[rI + 1];
          if (II >= pI.gradient && II <= mI.gradient) {
            return void iI(pI, mI, (II - pI.gradient) / (mI.gradient - pI.gradient))
          }
        }
        const pI = JI.length - 1;
        iI(JI[pI], JI[pI], 1)
      }
    }
  },
  66713: (II, JI, iI) => {
    iI.d(JI, {
      c: () => EI
    });
    var pI = iI(43596),
      rI = iI(43620),
      mI = iI(43742);
    class EI {
      constructor() {
        this.direction1 = new pI.v(0, 1, 0), this.direction2 = new pI.v(0, 1, 0), this.minEmitBox = new pI.v(-.5, -.5, -.5), this.maxEmitBox = new pI.v(.5, .5, .5)
      }
      startDirectionFunction(II, JI, iI, mI) {
        const EI = (0, rI.s)(this.direction1.x, this.direction2.x),
          gI = (0, rI.s)(this.direction1.y, this.direction2.y),
          wI = (0, rI.s)(this.direction1.z, this.direction2.z);
        if (mI) return JI.x = EI, JI.y = gI, void(JI.z = wI);
        pI.v.TransformNormalFromFloatsToRef(EI, gI, wI, II, JI)
      }
      startPositionFunction(II, JI, iI, mI) {
        const EI = (0, rI.s)(this.minEmitBox.x, this.maxEmitBox.x),
          gI = (0, rI.s)(this.minEmitBox.y, this.maxEmitBox.y),
          wI = (0, rI.s)(this.minEmitBox.z, this.maxEmitBox.z);
        if (mI) return JI.x = EI, JI.y = gI, void(JI.z = wI);
        pI.v.TransformCoordinatesFromFloatsToRef(EI, gI, wI, II, JI)
      }
      clone() {
        const II = new EI;
        return mI.b.DeepCopy(this, II), II
      }
      applyToShader(II) {
        II.setVector3("direction1", this.direction1), II.setVector3("direction2", this.direction2), II.setVector3("minEmitBox", this.minEmitBox), II.setVector3("maxEmitBox", this.maxEmitBox)
      }
      buildUniformLayout(II) {
        II.addUniform("direction1", 3), II.addUniform("direction2", 3), II.addUniform("minEmitBox", 3), II.addUniform("maxEmitBox", 3)
      }
      getEffectDefines() {
        return "#define BOXEMITTER"
      }
      getClassName() {
        return "BoxParticleEmitter"
      }
      serialize() {
        const II = {};
        return II.type = this.getClassName(), II.direction1 = this.direction1.NiI(), II.direction2 = this.direction2.NiI(), II.minEmitBox = this.minEmitBox.NiI(), II.maxEmitBox = this.maxEmitBox.NiI(), II
      }
      parse(II) {
        pI.v.FromArrayToRef(II.direction1, 0, this.direction1), pI.v.FromArrayToRef(II.direction2, 0, this.direction2), pI.v.FromArrayToRef(II.minEmitBox, 0, this.minEmitBox), pI.v.FromArrayToRef(II.maxEmitBox, 0, this.maxEmitBox)
      }
    }
  },
  66699: (II, JI, iI) => {
    iI.d(JI, {
      c: () => RJ
    });
    var pI = iI(66704),
      rI = iI(43440),
      mI = iI(43596),
      EI = iI(43780),
      gI = iI(66711),
      wI = iI(43446),
      MI = iI(43922),
      uI = iI(43672),
      xI = iI(66713),
      kI = iI(43742),
      eI = iI(43620);
    class PI {
      constructor() {
        this.direction1 = new mI.v(0, 1, 0), this.direction2 = new mI.v(0, 1, 0)
      }
      startDirectionFunction(II, JI, iI, pI) {
        const rI = (0, eI.s)(this.direction1.x, this.direction2.x),
          EI = (0, eI.s)(this.direction1.y, this.direction2.y),
          gI = (0, eI.s)(this.direction1.z, this.direction2.z);
        pI ? JI.WiI(rI, EI, gI) : mI.v.TransformNormalFromFloatsToRef(rI, EI, gI, II, JI)
      }
      startPositionFunction(II, JI, iI, pI) {
        pI ? JI.WiI(0, 0, 0) : mI.v.TransformCoordinatesFromFloatsToRef(0, 0, 0, II, JI)
      }
      clone() {
        const II = new PI;
        return kI.b.DeepCopy(this, II), II
      }
      applyToShader(II) {
        II.setVector3("direction1", this.direction1), II.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(II) {
        II.addUniform("direction1", 3), II.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define POINTEMITTER"
      }
      getClassName() {
        return "PointParticleEmitter"
      }
      serialize() {
        const II = {};
        return II.type = this.getClassName(), II.direction1 = this.direction1.NiI(), II.direction2 = this.direction2.NiI(), II
      }
      parse(II) {
        mI.v.FromArrayToRef(II.direction1, 0, this.direction1), mI.v.FromArrayToRef(II.direction2, 0, this.direction2)
      }
    }
    class DI {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = II, this.radiusRange = JI, this.directionRandomizer = iI
      }
      startDirectionFunction(II, JI, iI, pI) {
        const rI = iI.position.subtract(II.getTranslation()).normalize(),
          EI = (0, eI.s)(0, this.directionRandomizer),
          gI = (0, eI.s)(0, this.directionRandomizer),
          wI = (0, eI.s)(0, this.directionRandomizer);
        rI.x += EI, rI.y += gI, rI.z += wI, rI.normalize(), pI ? JI.WU(rI) : mI.v.TransformNormalFromFloatsToRef(rI.x, rI.y, rI.z, II, JI)
      }
      startPositionFunction(II, JI, iI, pI) {
        const rI = this.radius - (0, eI.s)(0, this.radius * this.radiusRange),
          EI = (0, eI.s)(0, 1),
          gI = (0, eI.s)(0, 2 * Math.PI),
          wI = Math.acos(2 * EI - 1),
          MI = rI * Math.cos(gI) * Math.sin(wI),
          uI = rI * Math.cos(wI),
          xI = rI * Math.sin(gI) * Math.sin(wI);
        pI ? JI.WiI(MI, Math.abs(uI), xI) : mI.v.TransformCoordinatesFromFloatsToRef(MI, Math.abs(uI), xI, II, JI)
      }
      clone() {
        const II = new DI(this.radius, this.directionRandomizer);
        return kI.b.DeepCopy(this, II), II
      }
      applyToShader(II) {
        II.setFloat("radius", this.radius), II.setFloat("radiusRange", this.radiusRange), II.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(II) {
        II.addUniform("radius", 1), II.addUniform("radiusRange", 1), II.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define HEMISPHERICEMITTER"
      }
      getClassName() {
        return "HemisphericParticleEmitter"
      }
      serialize() {
        const II = {};
        return II.type = this.getClassName(), II.radius = this.radius, II.radiusRange = this.radiusRange, II.directionRandomizer = this.directionRandomizer, II
      }
      parse(II) {
        this.radius = II.radius, this.radiusRange = II.radiusRange, this.directionRandomizer = II.directionRandomizer
      }
    }
    class LI {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = II, this.radiusRange = JI, this.directionRandomizer = iI
      }
      startDirectionFunction(II, JI, iI, pI) {
        const rI = iI.position.subtract(II.getTranslation()).normalize(),
          EI = (0, eI.s)(0, this.directionRandomizer),
          gI = (0, eI.s)(0, this.directionRandomizer),
          wI = (0, eI.s)(0, this.directionRandomizer);
        rI.x += EI, rI.y += gI, rI.z += wI, rI.normalize(), pI ? JI.WU(rI) : mI.v.TransformNormalFromFloatsToRef(rI.x, rI.y, rI.z, II, JI)
      }
      startPositionFunction(II, JI, iI, pI) {
        const rI = this.radius - (0, eI.s)(0, this.radius * this.radiusRange),
          EI = (0, eI.s)(0, 1),
          gI = (0, eI.s)(0, 2 * Math.PI),
          wI = Math.acos(2 * EI - 1),
          MI = rI * Math.cos(gI) * Math.sin(wI),
          uI = rI * Math.cos(wI),
          xI = rI * Math.sin(gI) * Math.sin(wI);
        pI ? JI.WiI(MI, uI, xI) : mI.v.TransformCoordinatesFromFloatsToRef(MI, uI, xI, II, JI)
      }
      clone() {
        const II = new LI(this.radius, this.directionRandomizer);
        return kI.b.DeepCopy(this, II), II
      }
      applyToShader(II) {
        II.setFloat("radius", this.radius), II.setFloat("radiusRange", this.radiusRange), II.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(II) {
        II.addUniform("radius", 1), II.addUniform("radiusRange", 1), II.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define SPHEREEMITTER"
      }
      getClassName() {
        return "SphereParticleEmitter"
      }
      serialize() {
        const II = {};
        return II.type = this.getClassName(), II.radius = this.radius, II.radiusRange = this.radiusRange, II.directionRandomizer = this.directionRandomizer, II
      }
      parse(II) {
        this.radius = II.radius, this.radiusRange = II.radiusRange, this.directionRandomizer = II.directionRandomizer
      }
    }
    class XI extends LI {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new mI.v(0, 1, 0),
          iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new mI.v(0, 1, 0);
        super(II), this.direction1 = JI, this.direction2 = iI
      }
      startDirectionFunction(II, JI, iI, pI) {
        const rI = (0, eI.s)(this.direction1.x, this.direction2.x),
          EI = (0, eI.s)(this.direction1.y, this.direction2.y),
          gI = (0, eI.s)(this.direction1.z, this.direction2.z);
        pI ? JI.WiI(rI, EI, gI) : mI.v.TransformNormalFromFloatsToRef(rI, EI, gI, II, JI)
      }
      clone() {
        const II = new XI(this.radius, this.direction1, this.direction2);
        return kI.b.DeepCopy(this, II), II
      }
      applyToShader(II) {
        II.setFloat("radius", this.radius), II.setFloat("radiusRange", this.radiusRange), II.setVector3("direction1", this.direction1), II.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(II) {
        II.addUniform("radius", 1), II.addUniform("radiusRange", 1), II.addUniform("direction1", 3), II.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define SPHEREEMITTER\n#define DIRECTEDSPHEREEMITTER"
      }
      getClassName() {
        return "SphereDirectedParticleEmitter"
      }
      serialize() {
        const II = super.serialize();
        return II.direction1 = this.direction1.NiI(), II.direction2 = this.direction2.NiI(), II
      }
      parse(II) {
        super.parse(II), mI.v.FromArrayToRef(II.direction1, 0, this.direction1), mI.v.FromArrayToRef(II.direction2, 0, this.direction2)
      }
    }
    class HI {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.radius = II, this.height = JI, this.radiusRange = iI, this.directionRandomizer = pI, this._tempVector = mI.v.Zero()
      }
      startDirectionFunction(II, JI, iI, pI, rI) {
        iI.position.subtractToRef(II.getTranslation(), this._tempVector), this._tempVector.normalize(), mI.v.TransformNormalToRef(this._tempVector, rI, this._tempVector);
        const EI = (0, eI.s)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
        let gI = Math.atan2(this._tempVector.x, this._tempVector.z);
        gI += (0, eI.s)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = EI, this._tempVector.x = Math.sin(gI), this._tempVector.z = Math.cos(gI), this._tempVector.normalize(), pI ? JI.WU(this._tempVector) : mI.v.TransformNormalFromFloatsToRef(this._tempVector.x, this._tempVector.y, this._tempVector.z, II, JI)
      }
      startPositionFunction(II, JI, iI, pI) {
        const rI = (0, eI.s)(-this.height / 2, this.height / 2),
          EI = (0, eI.s)(0, 2 * Math.PI),
          gI = (0, eI.s)((1 - this.radiusRange) * (1 - this.radiusRange), 1),
          wI = Math.sqrt(gI) * this.radius,
          MI = wI * Math.cos(EI),
          uI = wI * Math.sin(EI);
        pI ? JI.WiI(MI, rI, uI) : mI.v.TransformCoordinatesFromFloatsToRef(MI, rI, uI, II, JI)
      }
      clone() {
        const II = new HI(this.radius, this.directionRandomizer);
        return kI.b.DeepCopy(this, II), II
      }
      applyToShader(II) {
        II.setFloat("radius", this.radius), II.setFloat("height", this.height), II.setFloat("radiusRange", this.radiusRange), II.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(II) {
        II.addUniform("radius", 1), II.addUniform("height", 1), II.addUniform("radiusRange", 1), II.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderParticleEmitter"
      }
      serialize() {
        const II = {};
        return II.type = this.getClassName(), II.radius = this.radius, II.height = this.height, II.radiusRange = this.radiusRange, II.directionRandomizer = this.directionRandomizer, II
      }
      parse(II) {
        this.radius = II.radius, this.height = II.height, this.radiusRange = II.radiusRange, this.directionRandomizer = II.directionRandomizer
      }
    }
    class qI extends HI {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new mI.v(0, 1, 0),
          rI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new mI.v(0, 1, 0);
        super(II, JI, iI), this.direction1 = pI, this.direction2 = rI
      }
      startDirectionFunction(II, JI, iI, pI) {
        const rI = (0, eI.s)(this.direction1.x, this.direction2.x),
          EI = (0, eI.s)(this.direction1.y, this.direction2.y),
          gI = (0, eI.s)(this.direction1.z, this.direction2.z);
        pI ? JI.WiI(rI, EI, gI) : mI.v.TransformNormalFromFloatsToRef(rI, EI, gI, II, JI)
      }
      clone() {
        const II = new qI(this.radius, this.height, this.radiusRange, this.direction1, this.direction2);
        return kI.b.DeepCopy(this, II), II
      }
      applyToShader(II) {
        II.setFloat("radius", this.radius), II.setFloat("height", this.height), II.setFloat("radiusRange", this.radiusRange), II.setVector3("direction1", this.direction1), II.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(II) {
        II.addUniform("radius", 1), II.addUniform("height", 1), II.addUniform("radiusRange", 1), II.addUniform("direction1", 3), II.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER\n#define DIRECTEDCYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderDirectedParticleEmitter"
      }
      serialize() {
        const II = super.serialize();
        return II.direction1 = this.direction1.NiI(), II.direction2 = this.direction2.NiI(), II
      }
      parse(II) {
        super.parse(II), mI.v.FromArrayToRef(II.direction1, 0, this.direction1), mI.v.FromArrayToRef(II.direction2, 0, this.direction2)
      }
    }
    class hI {
      get radius() {
        return this._radius
      }
      set radius(II) {
        this._radius = II, this._buildHeight()
      }
      get angle() {
        return this._angle
      }
      set angle(II) {
        this._angle = II, this._buildHeight()
      }
      _buildHeight() {
        0 !== this._angle ? this._height = this._radius / Math.tan(this._angle / 2) : this._height = 1
      }
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.directionRandomizer = iI, this.radiusRange = 1, this.heightRange = 1, this.emitFromSpawnPointOnly = !1, this.angle = JI, this.radius = II
      }
      startDirectionFunction(II, JI, iI, pI) {
        const rI = iI.position.subtract(II.getTranslation()).normalize(),
          EI = (0, eI.s)(0, this.directionRandomizer),
          gI = (0, eI.s)(0, this.directionRandomizer),
          wI = (0, eI.s)(0, this.directionRandomizer);
        rI.x += EI, rI.y += gI, rI.z += wI, rI.normalize(), pI ? JI.WU(rI) : mI.v.TransformNormalFromFloatsToRef(rI.x, rI.y, rI.z, II, JI)
      }
      startPositionFunction(II, JI, iI, pI) {
        const rI = (0, eI.s)(0, 2 * Math.PI);
        let EI;
        this.emitFromSpawnPointOnly ? EI = 1e-4 : (EI = (0, eI.s)(0, this.heightRange), EI = 1 - EI * EI);
        let gI = this._radius - (0, eI.s)(0, this._radius * this.radiusRange);
        gI *= EI;
        const wI = gI * Math.sin(rI),
          MI = gI * Math.cos(rI),
          uI = EI * this._height;
        if (pI) return JI.x = wI, JI.y = uI, void(JI.z = MI);
        mI.v.TransformCoordinatesFromFloatsToRef(wI, uI, MI, II, JI)
      }
      clone() {
        const II = new hI(this._radius, this._angle, this.directionRandomizer);
        return kI.b.DeepCopy(this, II), II
      }
      applyToShader(II) {
        II.setFloat2("radius", this._radius, this.radiusRange), II.setFloat("coneAngle", this._angle), II.setFloat2("height", this._height, this.heightRange), II.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(II) {
        II.addUniform("radius", 2), II.addUniform("coneAngle", 1), II.addUniform("height", 2), II.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        let II = "#define CONEEMITTER";
        return this.emitFromSpawnPointOnly && (II += "\n#define CONEEMITTERSPAWNPOINT"), II
      }
      getClassName() {
        return "ConeParticleEmitter"
      }
      serialize() {
        const II = {};
        return II.type = this.getClassName(), II.radius = this._radius, II.angle = this._angle, II.directionRandomizer = this.directionRandomizer, II.radiusRange = this.radiusRange, II.heightRange = this.heightRange, II.emitFromSpawnPointOnly = this.emitFromSpawnPointOnly, II
      }
      parse(II) {
        this.radius = II.radius, this.angle = II.angle, this.directionRandomizer = II.directionRandomizer, this.radiusRange = void 0 !== II.radiusRange ? II.radiusRange : 1, this.heightRange = void 0 !== II.heightRange ? II.heightRange : 1, this.emitFromSpawnPointOnly = void 0 !== II.emitFromSpawnPointOnly && II.emitFromSpawnPointOnly
      }
    }
    class ZI extends hI {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new mI.v(0, 1, 0),
          pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new mI.v(0, 1, 0);
        super(II, JI), this.direction1 = iI, this.direction2 = pI
      }
      startDirectionFunction(II, JI, iI, pI) {
        const rI = (0, eI.s)(this.direction1.x, this.direction2.x),
          EI = (0, eI.s)(this.direction1.y, this.direction2.y),
          gI = (0, eI.s)(this.direction1.z, this.direction2.z);
        pI ? JI.WiI(rI, EI, gI) : mI.v.TransformNormalFromFloatsToRef(rI, EI, gI, II, JI)
      }
      clone() {
        const II = new ZI(this.radius, this.angle, this.direction1, this.direction2);
        return kI.b.DeepCopy(this, II), II
      }
      applyToShader(II) {
        super.applyToShader(II), II.setVector3("direction1", this.direction1), II.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(II) {
        super.buildUniformLayout(II), II.addUniform("direction1", 3), II.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CONEEMITTER\n#define DIRECTEDCONEEMITTER"
      }
      getClassName() {
        return "ConeDirectedParticleEmitter"
      }
      serialize() {
        const II = super.serialize();
        return II.direction1 = this.direction1.NiI(), II.direction2 = this.direction2.NiI(), II
      }
      parse(II) {
        super.parse(II), mI.v.FromArrayToRef(II.direction1, 0, this.direction1), mI.v.FromArrayToRef(II.direction2, 0, this.direction2)
      }
    }
    class KI {
      get mesh() {
        return this._mesh
      }
      set mesh(II) {
        this._mesh !== II && (this._mesh = II, II ? (this._indices = II.BpI(), this._positions = II.getVerticesData(EI.l.PositionKind), this._normals = II.getVerticesData(EI.l.NormalKind)) : (this._indices = null, this._positions = null, this._normals = null))
      }
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this._indices = null, this._positions = null, this._normals = null, this._storedNormal = mI.v.Zero(), this._mesh = null, this.direction1 = new mI.v(0, 1, 0), this.direction2 = new mI.v(0, 1, 0), this.useMeshNormalsForDirection = !0, this.mesh = II
      }
      startDirectionFunction(II, JI, iI, pI) {
        if (this.useMeshNormalsForDirection && this._normals) return void mI.v.TransformNormalToRef(this._storedNormal, II, JI);
        const rI = (0, eI.s)(this.direction1.x, this.direction2.x),
          EI = (0, eI.s)(this.direction1.y, this.direction2.y),
          gI = (0, eI.s)(this.direction1.z, this.direction2.z);
        pI ? JI.WiI(rI, EI, gI) : mI.v.TransformNormalFromFloatsToRef(rI, EI, gI, II, JI)
      }
      startPositionFunction(II, JI, iI, pI) {
        if (!this._indices || !this._positions) return;
        const rI = 3 * (Math.random() * (this._indices.length / 3) | 0),
          EI = Math.random(),
          gI = Math.random() * (1 - EI),
          wI = 1 - EI - gI,
          MI = this._indices[rI],
          uI = this._indices[rI + 1],
          xI = this._indices[rI + 2],
          kI = mI.p.pC[0],
          eI = mI.p.pC[1],
          PI = mI.p.pC[2],
          DI = mI.p.pC[3];
        mI.v.FromArrayToRef(this._positions, 3 * MI, kI), mI.v.FromArrayToRef(this._positions, 3 * uI, eI), mI.v.FromArrayToRef(this._positions, 3 * xI, PI), DI.x = EI * kI.x + gI * eI.x + wI * PI.x, DI.y = EI * kI.y + gI * eI.y + wI * PI.y, DI.z = EI * kI.z + gI * eI.z + wI * PI.z, pI ? JI.WiI(DI.x, DI.y, DI.z) : mI.v.TransformCoordinatesFromFloatsToRef(DI.x, DI.y, DI.z, II, JI), this.useMeshNormalsForDirection && this._normals && (mI.v.FromArrayToRef(this._normals, 3 * MI, kI), mI.v.FromArrayToRef(this._normals, 3 * uI, eI), mI.v.FromArrayToRef(this._normals, 3 * xI, PI), this._storedNormal.x = EI * kI.x + gI * eI.x + wI * PI.x, this._storedNormal.y = EI * kI.y + gI * eI.y + wI * PI.y, this._storedNormal.z = EI * kI.z + gI * eI.z + wI * PI.z)
      }
      clone() {
        const II = new KI(this.mesh);
        return kI.b.DeepCopy(this, II), II
      }
      applyToShader(II) {
        II.setVector3("direction1", this.direction1), II.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(II) {
        II.addUniform("direction1", 3), II.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return ""
      }
      getClassName() {
        return "MeshParticleEmitter"
      }
      serialize() {
        const II = {};
        return II.type = this.getClassName(), II.direction1 = this.direction1.NiI(), II.direction2 = this.direction2.NiI(), II.meshId = this.mesh?.id, II.useMeshNormalsForDirection = this.useMeshNormalsForDirection, II
      }
      parse(II, JI) {
        mI.v.FromArrayToRef(II.direction1, 0, this.direction1), mI.v.FromArrayToRef(II.direction2, 0, this.direction2), II.meshId && JI && (this.mesh = JI.getLastMeshById(II.meshId)), this.useMeshNormalsForDirection = II.useMeshNormalsForDirection
      }
    }
    class yI {
      get targetStopDuration() {
        return this._targetStopDuration
      }
      set targetStopDuration(II) {
        this._targetStopDuration !== II && (this._targetStopDuration = II)
      }
      get isNodeGenerated() {
        return !1
      }
      get noiseTexture() {
        return this._noiseTexture
      }
      set noiseTexture(II) {
        this._noiseTexture !== II && (this._noiseTexture = II, this._reset())
      }
      get attractors() {
        return this._attractors.slice(0)
      }
      addAttractor(II) {
        this._attractors.push(II)
      }
      removeAttractor(II) {
        const JI = this._attractors.indexOf(II); - 1 !== JI && this._attractors.splice(JI, 1)
      }
      get _isAnimationSheetEnabled() {
        return this._animationSheetEnabled
      }
      set _isAnimationSheetEnabled(II) {
        this._animationSheetEnabled !== II && (this._animationSheetEnabled = II)
      }
      get isAnimationSheetEnabled() {
        return this._isAnimationSheetEnabled
      }
      set isAnimationSheetEnabled(II) {
        this._isAnimationSheetEnabled != II && (this._isAnimationSheetEnabled = II, this._reset())
      }
      get useLogarithmicDepth() {
        return this._useLogarithmicDepth
      }
      set useLogarithmicDepth(II) {
        this._useLogarithmicDepth = II && this.k_().DH().getCaps().fragmentDepthSupported
      }
      k_() {
        return this._scene
      }
      _hasTargetStopDurationDependantGradient() {
        return this._startSizeGradients && this._startSizeGradients.length > 0 || this._emitRateGradients && this._emitRateGradients.length > 0 || this._lifeTimeGradients && this._lifeTimeGradients.length > 0
      }
      _setEngineBasedOnBlendMode(II) {
        switch (II) {
          case yI.BLENDMODE_MULTIPLYADD:
            return;
          case yI.BLENDMODE_ADD:
            II = 1;
            break;
          case yI.BLENDMODE_ONEONE:
            II = 6;
            break;
          case yI.BLENDMODE_STANDARD:
            II = 2;
            break;
          case yI.BLENDMODE_MULTIPLY:
            II = 4;
            break;
          case yI.BLENDMODE_SUBTRACT:
            II = 3
        }
        this._engine.setAlphaMode(II)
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
      addEmitRateGradient(II, JI, iI) {
        return this._emitRateGradients || (this._emitRateGradients = []), this._addFactorGradient(this._emitRateGradients, II, JI, iI), this
      }
      removeEmitRateGradient(II) {
        return this._removeFactorGradient(this._emitRateGradients, II), this
      }
      get direction1() {
        return this.particleEmitterType.direction1 ? this.particleEmitterType.direction1 : mI.v.Zero()
      }
      set direction1(II) {
        this.particleEmitterType.direction1 && (this.particleEmitterType.direction1 = II)
      }
      get direction2() {
        return this.particleEmitterType.direction2 ? this.particleEmitterType.direction2 : mI.v.Zero()
      }
      set direction2(II) {
        this.particleEmitterType.direction2 && (this.particleEmitterType.direction2 = II)
      }
      get minEmitBox() {
        return this.particleEmitterType.minEmitBox ? this.particleEmitterType.minEmitBox : mI.v.Zero()
      }
      set minEmitBox(II) {
        this.particleEmitterType.minEmitBox && (this.particleEmitterType.minEmitBox = II)
      }
      get maxEmitBox() {
        return this.particleEmitterType.maxEmitBox ? this.particleEmitterType.maxEmitBox : mI.v.Zero()
      }
      set maxEmitBox(II) {
        this.particleEmitterType.maxEmitBox && (this.particleEmitterType.maxEmitBox = II)
      }
      get billboardMode() {
        return this._billboardMode
      }
      set billboardMode(II) {
        this._billboardMode !== II && (this._billboardMode = II, this._reset())
      }
      get isBillboardBased() {
        return this._isBillboardBased
      }
      set isBillboardBased(II) {
        this._isBillboardBased !== II && (this._isBillboardBased = II, this._reset())
      }
      get imageProcessingConfiguration() {
        return this._imageProcessingConfiguration
      }
      set imageProcessingConfiguration(II) {
        this._attachImageProcessingConfiguration(II)
      }
      _attachImageProcessingConfiguration(II) {
        II !== this._imageProcessingConfiguration && (!II && this._scene ? this._imageProcessingConfiguration = this._scene.imageProcessingConfiguration : this._imageProcessingConfiguration = II)
      }
      _reset() {}
      _addFactorGradient(II, JI, iI, rI) {
        const mI = new pI.g(JI, iI, rI);
        II.push(mI), II.sort(((II, JI) => II.gradient < JI.gradient ? -1 : II.gradient > JI.gradient ? 1 : 0))
      }
      _removeFactorGradient(II, JI) {
        if (!II) return;
        let iI = 0;
        for (const pI of II) {
          if (pI.gradient === JI) {
            II.splice(iI, 1);
            break
          }
          iI++
        }
      }
      _removeGradientAndTexture(II, JI, iI) {
        if (!JI) return this;
        let pI = 0;
        for (const rI of JI) {
          if (rI.gradient === II) {
            JI.splice(pI, 1);
            break
          }
          pI++
        }
        return iI && iI.dispose(), this
      }
      constructor(II) {
        this.animations = [], this.renderingGroupId = 0, this.emitter = mI.v.Zero(), this.emitRate = 10, this.manualEmitCount = -1, this.updateSpeed = .01, this._targetStopDuration = 0, this.disposeOnStop = !1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minSize = 1, this.maxSize = 1, this.minScaleX = 1, this.maxScaleX = 1, this.minScaleY = 1, this.maxScaleY = 1, this.minInitialRotation = 0, this.maxInitialRotation = 0, this.minAngularSpeed = 0, this.maxAngularSpeed = 0, this.layerMask = 268435455, this.customShader = null, this.preventAutoStart = !1, this.applyFog = !1, this._wasDispatched = !1, this._rootUrl = "", this.noiseStrength = new mI.v(10, 10, 10), this._attractors = [], this.onAnimationEnd = null, this.blendMode = yI.BLENDMODE_ONEONE, this.forceDepthWrite = !1, this.preWarmCycles = 0, this.preWarmStepOffset = 1, this.spriteCellChangeSpeed = 1, this.startSpriteCellID = 0, this.endSpriteCellID = 0, this.spriteCellWidth = 0, this.spriteCellHeight = 0, this.spriteCellLoop = !0, this.spriteRandomStartCell = !1, this.translationPivot = new mI.t(0, 0), this._animationSheetEnabled = !1, this.beginAnimationOnStart = !1, this.beginAnimationFrom = 0, this.beginAnimationTo = 60, this.beginAnimationLoop = !1, this.worldOffset = new mI.v(0, 0, 0), this._useLogarithmicDepth = !1, this.gravity = mI.v.Zero(), this._colorGradients = null, this._sizeGradients = null, this._lifeTimeGradients = null, this._angularSpeedGradients = null, this._velocityGradients = null, this._limitVelocityGradients = null, this._dragGradients = null, this._emitRateGradients = null, this._startSizeGradients = null, this._rampGradients = null, this._colorRemapGradients = null, this._alphaRemapGradients = null, this.startDelay = 0, this.limitVelocityDamping = .4, this.color1 = new uI.e(1, 1, 1, 1), this.color2 = new uI.e(1, 1, 1, 1), this.colorDead = new uI.e(0, 0, 0, 1), this.textureMask = new uI.e(1, 1, 1, 1), this._isSubEmitter = !1, this._billboardMode = 7, this._isBillboardBased = !0, this._imageProcessingConfigurationDefines = new MI.c, this.id = II, this.name = II
      }
      createPointEmitter(II, JI) {
        const iI = function(II, JI) {
          const iI = new PI;
          return iI.direction1 = II, iI.direction2 = JI, iI
        }(II, JI);
        return this.particleEmitterType = iI, iI
      }
      createHemisphericEmitter() {
        const II = function() {
          return new DI(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = II, II
      }
      createSphereEmitter() {
        const II = function() {
          return new LI(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = II, II
      }
      createDirectedSphereEmitter() {
        const II = function() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new mI.v(0, 1, 0),
            iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new mI.v(0, 1, 0);
          return new XI(II, JI, iI)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new mI.v(0, 1, 0), arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new mI.v(0, 1, 0));
        return this.particleEmitterType = II, II
      }
      createCylinderEmitter() {
        const II = function() {
          return new HI(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
        return this.particleEmitterType = II, II
      }
      createDirectedCylinderEmitter() {
        const II = function() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
            iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new mI.v(0, 1, 0),
            rI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new mI.v(0, 1, 0);
          return new qI(II, JI, iI, pI, rI)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new mI.v(0, 1, 0), arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new mI.v(0, 1, 0));
        return this.particleEmitterType = II, II
      }
      createConeEmitter() {
        const II = function() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4;
          return new hI(II, JI)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4);
        return this.particleEmitterType = II, II
      }
      createDirectedConeEmitter() {
        const II = function() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4,
            iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new mI.v(0, 1, 0),
            pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new mI.v(0, 1, 0);
          return new ZI(II, JI, iI, pI)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new mI.v(0, 1, 0), arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new mI.v(0, 1, 0));
        return this.particleEmitterType = II, II
      }
      createBoxEmitter(II, JI, iI, pI) {
        const rI = new xI.c;
        return this.particleEmitterType = rI, this.direction1 = II, this.direction2 = JI, this.minEmitBox = iI, this.maxEmitBox = pI, rI
      }
      createMeshEmitter() {
        const II = function() {
          return new KI(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null);
        return this.particleEmitterType = II, II
      }
    }
    yI.BLENDMODE_ONEONE = 0, yI.BLENDMODE_STANDARD = 1, yI.BLENDMODE_ADD = 2, yI.BLENDMODE_MULTIPLY = 3, yI.BLENDMODE_MULTIPLYADD = 4, yI.BLENDMODE_SUBTRACT = -1;
    class cI {
      constructor() {
        this.attachedSubEmitters = null, this.currentColor1 = new uI.e(0, 0, 0, 0), this.currentColor2 = new uI.e(0, 0, 0, 0), this.currentSize1 = 0, this.currentSize2 = 0, this.currentAngularSpeed1 = 0, this.currentAngularSpeed2 = 0, this.currentVelocity1 = 0, this.currentVelocity2 = 0, this.scaledDirection = mI.v.Zero(), this.currentLimitVelocity1 = 0, this.currentLimitVelocity2 = 0, this.currentDrag1 = 0, this.currentDrag2 = 0
      }
      reset() {
        this.currentColorGradient = null, this.currentSizeGradient = null, this.currentAngularSpeedGradient = null, this.currentVelocityGradient = null, this.currentLimitVelocityGradient = null, this.currentDragGradient = null, this.randomCellOffset = void 0, this.randomNoiseCoordinates1 = null, this.randomNoiseCoordinates2 = null
      }
    }
    class nI {
      constructor(II) {
        this.particleSystem = II, this.position = mI.v.Zero(), this.direction = mI.v.Zero(), this.color = new uI.e(0, 0, 0, 0), this.colorStep = new uI.e(0, 0, 0, 0), this.initialColor = new uI.e(0, 0, 0, 0), this.colorDead = new uI.e(0, 0, 0, 0), this.lifeTime = 1, this.age = 0, this.size = 0, this.scale = new mI.t(1, 1), this.angle = 0, this.angularSpeed = 0, this.cellIndex = 0, this.metadata = null, this._properties = new cI, this.id = nI._Count++, this.particleSystem.isAnimationSheetEnabled && this._updateCellInfoFromSystem()
      }
      _updateCellInfoFromSystem() {
        this.cellIndex = this.particleSystem.startSpriteCellID
      }
      updateCellIndex() {
        let II = this.age,
          JI = this.particleSystem.spriteCellChangeSpeed;
        this.particleSystem.spriteRandomStartCell && (void 0 === this._properties.randomCellOffset && (this._properties.randomCellOffset = Math.random() * this.lifeTime), 0 === JI ? (JI = 1, II = this._properties.randomCellOffset) : II += this._properties.randomCellOffset);
        const iI = this._properties.initialEndSpriteCellId - this._properties.initialStartSpriteCellId + 1;
        let pI;
        pI = this._properties.initialSpriteCellLoop ? (0, eI.e)(II * JI % this.lifeTime / this.lifeTime) : (0, eI.e)(II * JI / this.lifeTime), this.cellIndex = this._properties.initialStartSpriteCellId + pI * iI | 0
      }
      _inheritParticleInfoToSubEmitter(II) {
        if (II.particleSystem.emitter.position) {
          const JI = II.particleSystem.emitter;
          if (JI.position.WU(this.position), II.inheritDirection) {
            const II = mI.p.pC[0];
            this.direction.normalizeToRef(II), JI.setDirection(II, 0, Math.PI / 2)
          }
        } else {
          II.particleSystem.emitter.WU(this.position)
        }
        this.direction.scaleToRef(II.inheritedVelocityAmount / 2, mI.p.pC[0]), II.particleSystem._inheritedVelocityOffset.WU(mI.p.pC[0])
      }
      _inheritParticleInfoToSubEmitters() {
        if (this._properties.attachedSubEmitters && this._properties.attachedSubEmitters.length > 0)
          for (const II of this._properties.attachedSubEmitters) this._inheritParticleInfoToSubEmitter(II)
      }
      _reset() {
        this._properties.onReset && this._properties.onReset(), this.age = 0, this.id = nI._Count++, this._properties.reset(), this.metadata = null, this.cellIndex = this.particleSystem.startSpriteCellID
      }
      copyTo(II) {
        II.position.WU(this.position), this._properties.initialDirection ? II._properties.initialDirection ? II._properties.initialDirection.WU(this._properties.initialDirection) : II._properties.initialDirection = this._properties.initialDirection.clone() : II._properties.initialDirection = null, II.direction.WU(this.direction), this._properties.localPosition && (II._properties.localPosition ? II._properties.localPosition.WU(this._properties.localPosition) : II._properties.localPosition = this._properties.localPosition.clone()), II.color.WU(this.color), II.colorStep.WU(this.colorStep), II.initialColor.WU(this.initialColor), II.colorDead.WU(this.colorDead), II.lifeTime = this.lifeTime, II.age = this.age, II._properties.randomCellOffset = this._properties.randomCellOffset, II.size = this.size, II.scale.WU(this.scale), II.angle = this.angle, II.angularSpeed = this.angularSpeed, II.particleSystem = this.particleSystem, II.cellIndex = this.cellIndex, II.id = this.id, II._properties.attachedSubEmitters = this._properties.attachedSubEmitters, this._properties.currentColorGradient && (II._properties.currentColorGradient = this._properties.currentColorGradient, II._properties.currentColor1.WU(this._properties.currentColor1), II._properties.currentColor2.WU(this._properties.currentColor2)), this._properties.currentSizeGradient && (II._properties.currentSizeGradient = this._properties.currentSizeGradient, II._properties.currentSize1 = this._properties.currentSize1, II._properties.currentSize2 = this._properties.currentSize2), this._properties.currentAngularSpeedGradient && (II._properties.currentAngularSpeedGradient = this._properties.currentAngularSpeedGradient, II._properties.currentAngularSpeed1 = this._properties.currentAngularSpeed1, II._properties.currentAngularSpeed2 = this._properties.currentAngularSpeed2), this._properties.currentVelocityGradient && (II._properties.currentVelocityGradient = this._properties.currentVelocityGradient, II._properties.currentVelocity1 = this._properties.currentVelocity1, II._properties.currentVelocity2 = this._properties.currentVelocity2), this._properties.currentLimitVelocityGradient && (II._properties.currentLimitVelocityGradient = this._properties.currentLimitVelocityGradient, II._properties.currentLimitVelocity1 = this._properties.currentLimitVelocity1, II._properties.currentLimitVelocity2 = this._properties.currentLimitVelocity2), this._properties.currentDragGradient && (II._properties.currentDragGradient = this._properties.currentDragGradient, II._properties.currentDrag1 = this._properties.currentDrag1, II._properties.currentDrag2 = this._properties.currentDrag2), this.particleSystem.isAnimationSheetEnabled && (II._properties.initialStartSpriteCellId = this._properties.initialStartSpriteCellId, II._properties.initialEndSpriteCellId = this._properties.initialEndSpriteCellId, II._properties.initialSpriteCellLoop = this._properties.initialSpriteCellLoop), this.particleSystem.useRampGradients && (II.remapData && this.remapData ? II.remapData.WU(this.remapData) : II.remapData = new mI.x(0, 0, 0, 0)), this._properties.randomNoiseCoordinates1 && this._properties.randomNoiseCoordinates2 && (II._properties.randomNoiseCoordinates1 && II._properties.randomNoiseCoordinates2 ? (II._properties.randomNoiseCoordinates1.WU(this._properties.randomNoiseCoordinates1), II._properties.randomNoiseCoordinates2.WU(this._properties.randomNoiseCoordinates2)) : (II._properties.randomNoiseCoordinates1 = this._properties.randomNoiseCoordinates1.clone(), II._properties.randomNoiseCoordinates2 = this._properties.randomNoiseCoordinates2.clone())), II.metadata = this.metadata
      }
    }
    nI._Count = 0;
    var CI = iI(45239);
    class FI {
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
      constructor(II, JI, iI, pI) {
        if (this._events = new Array, this._currentFrame = 0, this._originalValue = new Array, this._originalBlendValue = null, this._offsetsCache = {}, this._highLimitsCache = {}, this._stopped = !1, this._blendingFactor = 0, this._currentValue = null, this._currentActiveTarget = null, this._directTarget = null, this._targetPath = "", this._weight = 1, this._absoluteFrameOffset = 0, this._previousElapsedTime = 0, this._yoyoDirection = 1, this._previousAbsoluteFrame = 0, this._playbackFrom = 0, this._playbackTo = 0, this._playbackFrames = 0, this._playbackProgress = 0, this._playbackSyncRoot = null, this._playbackJumped = !1, this._playbackSyncMasterPlayed = 0, this._playbackSyncMasterFrame = 0, this._targetIsArray = !1, this._coreRuntimeAnimation = null, this._animation = JI, this.Ox = II, this._scene = iI, this._host = pI, this._activeTargets = [], JI._runtimeAnimations.push(this), this._animationState = {
            key: 0,
            repeatCount: 0,
            qi: this._getCorrectLoopMode()
          }, this._animation.dataType === CI.c.ANIMATIONTYPE_MATRIX && (this._animationState.workValue = mI.e.Zero()), this._keys = this._animation.getKeys(), this._minFrame = this._keys[0].frame, this._maxFrame = this._keys[this._keys.length - 1].frame, 0 !== this._minFrame) {
          const II = {
            frame: 0,
            value: this._keys[0].value
          };
          this._keys.splice(0, 0, II)
        }
        if (this.Ox instanceof Array) {
          let II = 0;
          for (const JI of this.Ox) this._preparePath(JI, II), this._getOriginalValues(II), II++;
          this._targetIsArray = !0
        } else this._preparePath(this.Ox), this._getOriginalValues(), this._targetIsArray = !1, this._directTarget = this._activeTargets[0];
        const rI = JI.getEvents();
        if (rI && rI.length > 0)
          for (const mI of rI) this._events.push(mI._clone());
        this._enableBlending = II && II.animationPropertiesOverride ? II.animationPropertiesOverride.enableBlending : this._animation.enableBlending
      }
      _preparePath(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const iI = this._animation.targetPropertyPath;
        if (iI.length > 1) {
          let pI = II;
          for (let II = 0; II < iI.length - 1; II++) {
            const JI = iI[II];
            if (pI = pI[JI], void 0 === pI) throw new Error(`Invalid property (${JI}) in property path (${iI.join(".")})`)
          }
          this._targetPath = iI[iI.length - 1], this._activeTargets[JI] = pI
        } else this._targetPath = iI[0], this._activeTargets[JI] = II;
        if (void 0 === this._activeTargets[JI][this._targetPath]) throw new Error(`Invalid property (${this._targetPath}) in property path (${iI.join(".")})`)
      }
      get animation() {
        return this._animation
      }
      reset() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
          if (this.Ox instanceof Array) {
            let II = 0;
            for (const JI of this.Ox) void 0 !== this._originalValue[II] && this._setValue(JI, this._activeTargets[II], this._originalValue[II], -1, II), II++
          } else void 0 !== this._originalValue[0] && this._setValue(this.Ox, this._directTarget, this._originalValue[0], -1, 0);
        this._offsetsCache = {}, this._highLimitsCache = {}, this._currentFrame = 0, this._blendingFactor = 0;
        for (let II = 0; II < this._events.length; II++) this._events[II].isDone = !1
      }
      isStopped() {
        return this._stopped
      }
      dispose() {
        const II = this._animation.runtimeAnimations.indexOf(this);
        II > -1 && this._animation.runtimeAnimations.splice(II, 1)
      }
      setValue(II, JI) {
        if (this._targetIsArray)
          for (let iI = 0; iI < this.Ox.length; iI++) {
            const pI = this.Ox[iI];
            this._setValue(pI, this._activeTargets[iI], II, JI, iI)
          } else this._setValue(this.Ox, this._directTarget, II, JI, 0)
      }
      _getOriginalValues() {
        let II, JI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        const iI = this._activeTargets[JI];
        if (CI.c.InheritOriginalValueFromActiveAnimations) {
          const II = this._scene._activeAnimatables;
          for (let pI = 0; pI < II.length; pI++) {
            const rI = II[pI]._runtimeAnimations;
            for (let II = 0; II < rI.length; II++) {
              const pI = rI[II];
              if (pI !== this && pI._targetPath === this._targetPath)
                for (let II = 0; II < pI._activeTargets.length; II++)
                  if (pI._activeTargets[II] === iI && void 0 !== pI._originalValue[II]) return void(pI._originalValue[II] && pI._originalValue[II].clone ? this._originalValue[JI] = pI._originalValue[II].clone() : this._originalValue[JI] = pI._originalValue[II])
            }
          }
        }
        II = iI.getLocalMatrix && "_matrix" === this._targetPath ? iI.getLocalMatrix() : iI[this._targetPath], II && II.clone ? this._originalValue[JI] = II.clone() : this._originalValue[JI] = II
      }
      _registerTargetForLateAnimationBinding(II, JI) {
        const iI = II.target;
        this._scene._registeredForLateAnimationBindings.pushNoDuplicate(iI), iI._lateAnimationHolders || (iI._lateAnimationHolders = {}), iI._lateAnimationHolders[II.targetPath] || (iI._lateAnimationHolders[II.targetPath] = {
          totalWeight: 0,
          totalAdditiveWeight: 0,
          animations: [],
          additiveAnimations: [],
          originalValue: JI
        }), II.isAdditive ? (iI._lateAnimationHolders[II.targetPath].additiveAnimations.push(II), iI._lateAnimationHolders[II.targetPath].totalAdditiveWeight += II.weight) : (iI._lateAnimationHolders[II.targetPath].animations.push(II), iI._lateAnimationHolders[II.targetPath].totalWeight += II.weight)
      }
      _setValue(II, JI, iI, pI, rI) {
        const EI = this._scene._animationWrites,
          gI = this._scene._animationWriteCount++;
        let wI = EI[gI];
        if (wI || (wI = EI[gI] = {
            runtimeAnimation: this,
            target: II,
            weight: pI,
            additive: !1,
            blendingFactor: 1,
            we: !1
          }), wI.runtimeAnimation = this, wI.target = II, wI.weight = pI, wI.additive = this.isAdditive, wI.we = !1, this._currentActiveTarget = JI, this._weight = pI, this._enableBlending && this._blendingFactor <= 1) {
          if (!this._originalBlendValue) {
            const II = JI[this._targetPath];
            II.clone ? this._originalBlendValue = II.clone() : this._originalBlendValue = II
          }
          this._originalBlendValue.m ? CI.c.AllowMatrixDecomposeForInterpolation ? this._currentValue ? mI.e.DecomposeLerpToRef(this._originalBlendValue, iI, this._blendingFactor, this._currentValue) : this._currentValue = mI.e.DecomposeLerp(this._originalBlendValue, iI, this._blendingFactor) : this._currentValue ? mI.e.LerpToRef(this._originalBlendValue, iI, this._blendingFactor, this._currentValue) : this._currentValue = mI.e.Lerp(this._originalBlendValue, iI, this._blendingFactor) : this._currentValue = CI.c._UniversalLerp(this._originalBlendValue, iI, this._blendingFactor);
          const pI = II && II.animationPropertiesOverride ? II.animationPropertiesOverride.blendingSpeed : this._animation.blendingSpeed;
          wI.blendingFactor = this._blendingFactor, this._blendingFactor += pI
        } else wI.blendingFactor = 1, this._currentValue ? this._currentValue.WU ? this._currentValue.WU(iI) : this._currentValue = iI : this._currentValue = iI?.clone ? iI.clone() : iI; - 1 !== pI ? this._registerTargetForLateAnimationBinding(this, this._originalValue[rI]) : this._animationState.qi === CI.c.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT ? this._currentValue.addToRef ? this._currentValue.addToRef(this._originalValue[rI], JI[this._targetPath]) : JI[this._targetPath] = this._originalValue[rI] + this._currentValue : JI[this._targetPath] = this._currentValue, II.QpI && II.QpI(this._animation.targetProperty)
      }
      _getCorrectLoopMode() {
        if (this.Ox && this.Ox.animationPropertiesOverride) {
          return "MorphTarget" === this.Ox.getClassName?.() && null == this.Ox._animationPropertiesOverride ? this._animation.qi : this.Ox.animationPropertiesOverride.qi
        }
        return this._animation.qi
      }
      goToFrame(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        const iI = this._animation.getKeys();
        II < iI[0].frame ? II = iI[0].frame : II > iI[iI.length - 1].frame && (II = iI[iI.length - 1].frame);
        const pI = this._events;
        if (pI.length)
          for (let mI = 0; mI < pI.length; mI++) pI[mI].onlyOnce || (pI[mI].isDone = pI[mI].frame < II);
        this._currentFrame = II;
        const rI = this._animation._interpolate(II, this._animationState);
        this.setValue(rI, JI)
      }
      _prepareForSpeedRatioChange(II) {
        const JI = this._previousElapsedTime * (this._animation.framePerSecond * II) / 1e3;
        this._absoluteFrameOffset = this._previousAbsoluteFrame - JI
      }
      animate(II, JI, iI, pI, rI) {
        let mI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : -1;
        const EI = this._animation,
          gI = EI.targetPropertyPath;
        if (!gI || gI.length < 1) return this._stopped = !0, !1;
        let wI, MI = !0;
        const uI = this._events;
        let xI;
        if (this._coreRuntimeAnimation) xI = iI - JI, wI = this._coreRuntimeAnimation.currentFrame, this._currentFrame = wI, this._animationState.repeatCount = this._coreRuntimeAnimation._animationState.repeatCount, this._animationState.highLimitValue = this._coreRuntimeAnimation._animationState.highLimitValue, this._animationState.offsetValue = this._coreRuntimeAnimation._animationState.offsetValue, this._playbackFrom = this._coreRuntimeAnimation._playbackFrom, this._playbackTo = this._coreRuntimeAnimation._playbackTo, this._playbackFrames = this._coreRuntimeAnimation._playbackFrames, this._playbackProgress = this._coreRuntimeAnimation._playbackProgress, this._playbackJumped = this._coreRuntimeAnimation._playbackJumped, this._playbackSyncRoot = this._coreRuntimeAnimation._playbackSyncRoot;
        else {
          let mI;
          (JI < this._minFrame || JI > this._maxFrame) && (JI = this._minFrame), (iI < this._minFrame || iI > this._maxFrame) && (iI = this._maxFrame), xI = iI - JI;
          let gI = II * (EI.framePerSecond * rI) / 1e3 + this._absoluteFrameOffset,
            kI = 0,
            eI = !1;
          const PI = pI && this._animationState.qi === CI.c.ANIMATIONLOOPMODE_YOYO;
          if (PI) {
            const II = (gI - JI) / xI,
              iI = Math.sin(II * Math.PI);
            gI = Math.abs(iI) * xI + JI;
            const pI = iI >= 0 ? 1 : -1;
            this._yoyoDirection !== pI && (eI = !0), this._yoyoDirection = pI
          }
          if (this._previousElapsedTime = II, this._previousAbsoluteFrame = gI, !pI && iI >= JI && (gI >= xI && rI > 0 || gI <= 0 && rI < 0)) MI = !1, kI = EI.evaluate(iI);
          else if (!pI && JI >= iI && (gI <= xI && rI < 0 || gI >= 0 && rI > 0)) MI = !1, kI = EI.evaluate(JI);
          else if (this._animationState.qi !== CI.c.ANIMATIONLOOPMODE_CYCLE) {
            const II = iI.toString() + JI.toString();
            if (!this._offsetsCache[II]) {
              this._animationState.repeatCount = 0, this._animationState.qi = CI.c.ANIMATIONLOOPMODE_CYCLE;
              const pI = EI._interpolate(JI, this._animationState),
                rI = EI._interpolate(iI, this._animationState);
              switch (this._animationState.qi = this._getCorrectLoopMode(), EI.dataType) {
                case CI.c.ANIMATIONTYPE_FLOAT:
                  this._offsetsCache[II] = rI - pI;
                  break;
                case CI.c.ANIMATIONTYPE_QUATERNION:
                case CI.c.ANIMATIONTYPE_VECTOR3:
                case CI.c.ANIMATIONTYPE_VECTOR2:
                case CI.c.ANIMATIONTYPE_SIZE:
                case CI.c.ANIMATIONTYPE_COLOR3:
                case CI.c.ANIMATIONTYPE_COLOR4:
                  this._offsetsCache[II] = rI.subtract(pI)
              }
              this._highLimitsCache[II] = rI
            }
            kI = this._highLimitsCache[II], mI = this._offsetsCache[II]
          }
          if (void 0 === mI) switch (EI.dataType) {
            case CI.c.ANIMATIONTYPE_FLOAT:
              mI = 0;
              break;
            case CI.c.ANIMATIONTYPE_QUATERNION:
              mI = CI.k;
              break;
            case CI.c.ANIMATIONTYPE_VECTOR3:
              mI = CI.p;
              break;
            case CI.c.ANIMATIONTYPE_VECTOR2:
              mI = CI.o;
              break;
            case CI.c.ANIMATIONTYPE_SIZE:
              mI = CI.n;
              break;
            case CI.c.ANIMATIONTYPE_COLOR3:
              mI = CI.f;
              break;
            case CI.c.ANIMATIONTYPE_COLOR4:
              mI = CI.g
          }
          const DI = this._host ? this._host.syncRoot : null;
          let LI, XI = this._playbackFrames,
            HI = !1;
          if (DI) {
            const II = DI.toFrame - DI.fromFrame,
              iI = DI.masterFrame,
              pI = (iI - DI.fromFrame) / II;
            wI = JI + xI * pI;
            const rI = DI.getAnimations()[0];
            if (rI && 0 !== II) {
              const II = xI * pI,
                JI = rI._playbackTo - rI._playbackFrom;
              if (0 !== JI && rI._playbackFrom <= DI.fromFrame && rI._playbackTo >= DI.toFrame) {
                XI = xI * Math.round((rI._playbackFrames - (rI._currentFrame - rI._playbackFrom)) / JI) + II
              } else HI = (iI - this._playbackSyncMasterFrame) * (rI._playbackFrames - this._playbackSyncMasterPlayed) < 0, XI = II;
              HI = HI || rI._playbackJumped, this._playbackSyncMasterPlayed = rI._playbackFrames, this._playbackSyncMasterFrame = iI
            }
          } else wI = gI > 0 && JI > iI || gI < 0 && JI < iI ? MI && 0 !== xI ? iI + gI % xI : JI : MI && 0 !== xI ? JI + gI % xI : iI;
          if (!PI && (rI > 0 && this.currentFrame > wI || rI < 0 && this.currentFrame < wI) || PI && eI) {
            this._onLoop();
            for (let II = 0; II < uI.length; II++) uI[II].onlyOnce || (uI[II].isDone = !1);
            this._animationState.key = rI > 0 ? 0 : EI.getKeys().length - 1
          }
          if (this._currentFrame = wI, this._animationState.repeatCount = 0 === xI ? 0 : gI / xI | 0, this._animationState.highLimitValue = kI, this._animationState.offsetValue = mI, this._playbackFrom = JI, this._playbackTo = iI, this._playbackJumped = HI, this._playbackSyncRoot = DI, DI) LI = XI;
          else if (MI) LI = PI ? wI === JI && gI === iI ? xI : wI - JI : gI;
          else {
            const II = 0 !== xI ? Math.floor(this._playbackFrames / xI) : 0;
            LI = (wI === iI ? II + 1 : II) * xI
          }
          this._playbackFrames = LI, this._playbackProgress = this._animationState.qi === CI.c.ANIMATIONLOOPMODE_CONSTANT && this._animationState.repeatCount > 0 ? xI : LI
        }
        const kI = EI._interpolate(wI, this._animationState);
        if (this.setValue(kI, mI), uI.length)
          for (let eI = 0; eI < uI.length; eI++)
            if (xI >= 0 && wI >= uI[eI].frame && uI[eI].frame >= JI || xI < 0 && wI <= uI[eI].frame && uI[eI].frame <= JI) {
              const II = uI[eI];
              II.isDone || (II.onlyOnce && (uI.splice(eI, 1), eI--), II.isDone = !0, II.action(wI))
            } return MI || (this._stopped = !0), MI
      }
    }
    var NI = iI(43532);
    class AI {
      get syncRoot() {
        return this._syncRoot
      }
      get masterFrame() {
        return 0 === this._runtimeAnimations.length ? 0 : this._runtimeAnimations[0].currentFrame
      }
      get weight() {
        return this._weight
      }
      set weight(II) {
        this._weight = -1 !== II ? Math.min(Math.max(II, 0), 1) : -1
      }
      get speedRatio() {
        return this._speedRatio
      }
      set speedRatio(II) {
        for (let JI = 0; JI < this._runtimeAnimations.length; JI++) {
          this._runtimeAnimations[JI]._prepareForSpeedRatioChange(II)
        }
        this._speedRatio = II, null !== this._goToFrame && this.goToFrame(this._goToFrame)
      }
      get elapsedTime() {
        return null === this._localDelayOffset ? 0 : this._scene._animationTime - this._localDelayOffset
      }
      constructor(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 100,
          mI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          EI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          gI = arguments.length > 6 ? arguments[6] : void 0,
          wI = arguments.length > 7 ? arguments[7] : void 0,
          MI = arguments.length > 8 ? arguments[8] : void 0,
          uI = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          xI = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0;
        this.target = JI, this.fromFrame = iI, this.toFrame = pI, this.loopAnimation = mI, this.onAnimationEnd = gI, this.onAnimationLoop = MI, this.isAdditive = uI, this.playOrder = xI, this._localDelayOffset = null, this._pausedDelay = null, this._manualJumpDelay = null, this._runtimeAnimations = new Array, this.Sx = !1, this._speedRatio = 1, this._weight = -1, this._previousWeight = -1, this._syncRoot = null, this._frameToSyncFromJump = null, this._goToFrame = null, this.disposeOnEnd = !0, this.animationStarted = !1, this.onAnimationEndObservable = new rI.c, this.onAnimationLoopObservable = new rI.c, this._scene = II, wI && this.appendAnimations(JI, wI), this._speedRatio = EI, II._activeAnimatables.push(this)
      }
      syncWith(II) {
        if (this._syncRoot = II, II) {
          const II = this._scene._activeAnimatables.indexOf(this);
          II > -1 && (this._scene._activeAnimatables.splice(II, 1), this._scene._activeAnimatables.push(this))
        }
        return this
      }
      getAnimations() {
        return this._runtimeAnimations
      }
      appendAnimations(II, JI) {
        for (let iI = 0; iI < JI.length; iI++) {
          const pI = JI[iI],
            rI = new FI(II, pI, this._scene, this);
          rI._onLoop = () => {
            this.onAnimationLoopObservable.notifyObservers(this), this.onAnimationLoop && this.onAnimationLoop()
          }, this._runtimeAnimations.push(rI)
        }
      }
      getAnimationByTargetProperty(II) {
        const JI = this._runtimeAnimations;
        for (let iI = 0; iI < JI.length; iI++)
          if (JI[iI].animation.targetProperty === II) return JI[iI].animation;
        return null
      }
      getRuntimeAnimationByTargetProperty(II) {
        const JI = this._runtimeAnimations;
        for (let iI = 0; iI < JI.length; iI++)
          if (JI[iI].animation.targetProperty === II) return JI[iI];
        return null
      }
      reset() {
        const II = this._runtimeAnimations;
        for (let JI = 0; JI < II.length; JI++) II[JI].reset(!0);
        this._localDelayOffset = null, this._pausedDelay = null
      }
      enableBlending(II) {
        const JI = this._runtimeAnimations;
        for (let iI = 0; iI < JI.length; iI++) JI[iI].animation.enableBlending = !0, JI[iI].animation.blendingSpeed = II
      }
      disableBlending() {
        const II = this._runtimeAnimations;
        for (let JI = 0; JI < II.length; JI++) II[JI].animation.enableBlending = !1
      }
      goToFrame(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const iI = this._runtimeAnimations;
        if (iI[0]) {
          const JI = iI[0].animation.framePerSecond;
          this._frameToSyncFromJump = this._frameToSyncFromJump ?? iI[0].currentFrame;
          const pI = 0 === this.speedRatio ? 0 : (II - this._frameToSyncFromJump) / JI * 1e3 / this.speedRatio;
          this._manualJumpDelay = -pI
        }
        for (let pI = 0; pI < iI.length; pI++) iI[pI].goToFrame(II, JI ? this._weight : -1);
        this._goToFrame = II
      }
      get paused() {
        return this.Sx
      }
      pause() {
        this.Sx || (this.Sx = !0)
      }
      restart() {
        this.Sx = !1
      }
      _raiseOnAnimationEnd() {
        this.onAnimationEnd && this.onAnimationEnd(), this.onAnimationEndObservable.notifyObservers(this)
      }
      stop(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          pI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (II || JI) {
          const rI = this._scene._activeAnimatables.indexOf(this);
          if (rI > -1) {
            const mI = this._runtimeAnimations;
            for (let iI = mI.length - 1; iI >= 0; iI--) {
              const pI = mI[iI];
              II && pI.animation.name != II || (JI && !JI(pI.target) || (pI.dispose(), mI.splice(iI, 1)))
            }
            0 == mI.length && (iI || this._scene._activeAnimatables.splice(rI, 1), pI || this._raiseOnAnimationEnd())
          }
        } else {
          const II = this._scene._activeAnimatables.indexOf(this);
          if (II > -1) {
            iI || this._scene._activeAnimatables.splice(II, 1);
            const JI = this._runtimeAnimations;
            for (let II = 0; II < JI.length; II++) JI[II].dispose();
            this._runtimeAnimations.length = 0, pI || this._raiseOnAnimationEnd()
          }
        }
      }
      async waitAsync() {
        return await new Promise((II => {
          this.onAnimationEndObservable.add((() => {
            II(this)
          }), void 0, void 0, this, !0)
        }))
      }
      _animate(II) {
        if (this.Sx) return this.animationStarted = !1, null === this._pausedDelay && (this._pausedDelay = II), !0;
        if (null === this._localDelayOffset ? (this._localDelayOffset = II, this._pausedDelay = null) : null !== this._pausedDelay && (this._localDelayOffset += II - this._pausedDelay, this._pausedDelay = null), null !== this._manualJumpDelay && (this._localDelayOffset += this.speedRatio < 0 ? -this._manualJumpDelay : this._manualJumpDelay, this._manualJumpDelay = null, this._frameToSyncFromJump = null), this._goToFrame = null, !AI.ProcessPausedAnimatables && 0 === this._weight && 0 === this._previousWeight) return !0;
        this._previousWeight = this._weight;
        let JI = !1;
        const iI = this._runtimeAnimations;
        let pI;
        for (pI = 0; pI < iI.length; pI++) {
          const rI = iI[pI].animate(II - this._localDelayOffset, this.fromFrame, this.toFrame, this.loopAnimation, this._speedRatio, this._weight);
          JI = JI || rI
        }
        if (this.animationStarted = JI, !JI) {
          if (this.disposeOnEnd)
            for (pI = this._scene._activeAnimatables.indexOf(this), this._scene._activeAnimatables.splice(pI, 1), pI = 0; pI < iI.length; pI++) iI[pI].dispose();
          this._raiseOnAnimationEnd(), this.disposeOnEnd && (this.onAnimationEnd = null, this.onAnimationLoop = null, this.onAnimationLoopObservable.clear(), this.onAnimationEndObservable.clear())
        }
        return JI
      }
    }

    function VI(II) {
      if (0 === II.totalWeight && 0 === II.totalAdditiveWeight) return II.originalValue;
      let JI = 1;
      const iI = mI.p.pC[0],
        pI = mI.p.pC[1],
        rI = mI.p.Quaternion[0];
      let EI = 0;
      const gI = II.animations[0],
        wI = II.originalValue;
      let MI, uI = !1;
      if (II.totalWeight < 1) MI = 1 - II.totalWeight, wI.decompose(pI, rI, iI);
      else {
        if (EI = 1, JI = II.totalWeight, MI = gI.weight / JI, 1 == MI) {
          if (!II.totalAdditiveWeight) return gI.currentValue;
          uI = !0
        }
        gI.currentValue.decompose(pI, rI, iI)
      }
      if (!uI) {
        pI.scaleInPlace(MI), iI.scaleInPlace(MI), rI.scaleInPlace(MI);
        for (let gI = EI; gI < II.animations.length; gI++) {
          const EI = II.animations[gI];
          if (0 === EI.weight) continue;
          MI = EI.weight / JI;
          const wI = mI.p.pC[2],
            uI = mI.p.pC[3],
            xI = mI.p.Quaternion[1];
          EI.currentValue.decompose(uI, xI, wI), uI.scaleAndAddToRef(MI, pI), xI.scaleAndAddToRef(mI.i.Dot(rI, xI) > 0 ? MI : -MI, rI), wI.scaleAndAddToRef(MI, iI)
        }
        rI.normalize()
      }
      for (let kI = 0; kI < II.additiveAnimations.length; kI++) {
        const JI = II.additiveAnimations[kI];
        if (0 === JI.weight) continue;
        const EI = mI.p.pC[2],
          gI = mI.p.pC[3],
          wI = mI.p.Quaternion[1];
        JI.currentValue.decompose(gI, wI, EI), gI.multiplyToRef(pI, gI), mI.v.LerpToRef(pI, gI, JI.weight, pI), rI.multiplyToRef(wI, wI), mI.i.SlerpToRef(rI, wI, JI.weight, rI), EI.scaleAndAddToRef(JI.weight, iI)
      }
      const xI = gI ? gI._animationState.workValue : mI.p.Matrix[0].clone();
      return mI.e.ComposeToRef(pI, rI, iI, xI), xI
    }

    function bI(II, JI) {
      if (0 === II.totalWeight && 0 === II.totalAdditiveWeight) return JI;
      const iI = II.animations[0],
        pI = II.originalValue;
      let rI = JI;
      if (0 === II.totalWeight && II.totalAdditiveWeight > 0) rI.WU(pI);
      else if (1 === II.animations.length) {
        if (mI.i.SlerpToRef(pI, iI.currentValue, Math.min(1, II.totalWeight), rI), 0 === II.totalAdditiveWeight) return rI
      } else if (II.animations.length > 1) {
        let iI, EI, gI = 1;
        if (II.totalWeight < 1) {
          const JI = 1 - II.totalWeight;
          iI = [], EI = [], iI.push(pI), EI.push(JI)
        } else {
          if (2 === II.animations.length && (mI.i.SlerpToRef(II.animations[0].currentValue, II.animations[1].currentValue, II.animations[1].weight / II.totalWeight, JI), 0 === II.totalAdditiveWeight)) return JI;
          iI = [], EI = [], gI = II.totalWeight
        }
        for (let JI = 0; JI < II.animations.length; JI++) {
          const pI = II.animations[JI];
          iI.push(pI.currentValue), EI.push(pI.weight / gI)
        }
        let wI = 0;
        for (let II = 0; II < iI.length;) II ? (wI += EI[II], mI.i.SlerpToRef(rI, iI[II], EI[II] / wI, rI), II++) : (mI.i.SlerpToRef(iI[II], iI[II + 1], EI[II + 1] / (EI[II] + EI[II + 1]), JI), rI = JI, wI = EI[II] + EI[II + 1], II += 2)
      }
      for (let EI = 0; EI < II.additiveAnimations.length; EI++) {
        const JI = II.additiveAnimations[EI];
        0 !== JI.weight && (rI.multiplyToRef(JI.currentValue, mI.p.Quaternion[0]), mI.i.SlerpToRef(rI, mI.p.Quaternion[0], JI.weight, rI))
      }
      return rI
    }

    function WI(II, JI) {
      JI && (JI.prototype.copyAnimationRange = function(II, JI, iI) {
        let pI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          rI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        0 === this.animations.length && (this.animations.push(new CI.c(this.name, "_matrix", II.animations[0].framePerSecond, CI.c.ANIMATIONTYPE_MATRIX, 0)), this.animations[0].setKeys([]));
        const mI = II.animations[0].getRange(JI);
        if (!mI) return !1;
        const EI = mI.from,
          gI = mI.to,
          wI = II.animations[0].getKeys(),
          MI = II.length,
          uI = II.getParent(),
          xI = this.getParent(),
          kI = pI && uI && MI && this.length && MI !== this.length,
          eI = kI && xI && uI ? xI.length / uI.length : 1,
          PI = pI && !xI && rI && (1 !== rI.x || 1 !== rI.y || 1 !== rI.z),
          DI = this.animations[0].getKeys();
        let LI, XI, HI;
        for (let qI = 0, hI = wI.length; qI < hI; qI++) LI = wI[qI], LI.frame >= EI && LI.frame <= gI && (pI ? (HI = LI.value.clone(), kI ? (XI = HI.getTranslation(), HI.setTranslation(XI.scaleInPlace(eI))) : PI && rI ? (XI = HI.getTranslation(), HI.setTranslation(XI.multiplyInPlace(rI))) : HI = LI.value) : HI = LI.value, DI.push({
          frame: LI.frame + iI,
          value: HI
        }));
        return this.animations[0].createRange(JI, EI + iI, gI + iI), !0
      }), II && (II.prototype._animate = function(II) {
        const JI = this._animationWrites,
          iI = this._animationWriteCount;
        let pI = 0;
        for (let mI = this._animationStepWriteCount; mI < iI; mI++) {
          const II = JI[mI];
          II.we && -1 === II.weight || (II.we = !0, JI[mI] = JI[pI], JI[pI] = II, pI++)
        }
        for (let mI = pI; mI < iI; mI++) {
          const II = JI[mI];
          II.runtimeAnimation = null, II.target = null
        }
        if (this._animationWriteCount = pI, this._animationStepWriteCount = 0, this._animationStepEvaluated = !1, !this.animationsEnabled) return;
        const rI = NI.c.Now;
        if (!this._animationTimeLast) {
          if (this._pendingData.length > 0) return;
          this._animationTimeLast = rI
        }
        this.deltaTime = void 0 !== II ? II : this.useConstantAnimationDeltaTime ? 16 : (rI - this._animationTimeLast) * this.animationTimeScale, this._animationTimeLast = rI;
        const EI = this._activeAnimatables;
        if (0 === EI.length) return;
        this._animationTime += this.deltaTime;
        const gI = this._animationTime;
        this._animationStepEvaluated = !0;
        for (let mI = 0; mI < EI.length; mI++) {
          const II = EI[mI];
          !II._animate(gI) && II.disposeOnEnd && mI--
        }! function(II) {
          if (II._registeredForLateAnimationBindings.length) {
            for (let JI = 0; JI < II._registeredForLateAnimationBindings.length; JI++) {
              const iI = II._registeredForLateAnimationBindings.data[JI];
              for (const II in iI._lateAnimationHolders) {
                const JI = iI._lateAnimationHolders[II],
                  pI = JI.animations[0],
                  rI = JI.originalValue;
                if (void 0 === rI || null === rI) continue;
                const EI = CI.c.AllowMatrixDecomposeForInterpolation && rI.m;
                let gI = iI[II];
                if (EI) gI = VI(JI);
                else if (void 0 !== rI.w) gI = bI(JI, gI || mI.i.Identity());
                else {
                  let II = 0,
                    iI = 1;
                  const mI = pI && pI._animationState.qi === CI.c.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT;
                  if (JI.totalWeight < 1) gI = mI ? rI.clone ? rI.clone() : rI : pI && rI.scale ? rI.scale(1 - JI.totalWeight) : pI ? rI * (1 - JI.totalWeight) : rI.clone ? rI.clone() : rI;
                  else if (pI) {
                    iI = JI.totalWeight;
                    const EI = pI.weight / iI;
                    gI = 1 !== EI ? pI.currentValue.scale ? pI.currentValue.scale(EI) : pI.currentValue * EI : (JI.animations.length > 1 || JI.additiveAnimations.length > 0) && pI.currentValue.clone ? pI.currentValue.clone() : pI.currentValue, mI && (gI.addToRef ? gI.addToRef(rI, gI) : gI += rI), II = 1
                  }
                  for (let pI = II; pI < JI.animations.length; pI++) {
                    const II = JI.animations[pI],
                      rI = II.weight / iI;
                    rI && (II.currentValue.scaleAndAddToRef ? II.currentValue.scaleAndAddToRef(rI, gI) : gI += II.currentValue * rI)
                  }
                  for (let pI = 0; pI < JI.additiveAnimations.length; pI++) {
                    const II = JI.additiveAnimations[pI],
                      iI = II.weight;
                    iI && (II.currentValue.scaleAndAddToRef ? II.currentValue.scaleAndAddToRef(iI, gI) : gI += II.currentValue * iI)
                  }
                }
                iI[II] = gI
              }
              iI._lateAnimationHolders = {}
            }
            II._registeredForLateAnimationBindings.reset()
          }
        }(this), this._animationStepWriteCount = this._animationWriteCount
      }, II.prototype.sortActiveAnimatables = function() {
        this._activeAnimatables.sort(((II, JI) => II.playOrder - JI.playOrder))
      }, II.prototype.beginWeightedAnimation = function(II, JI, iI) {
        let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          rI = arguments.length > 4 ? arguments[4] : void 0,
          mI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          EI = arguments.length > 6 ? arguments[6] : void 0,
          gI = arguments.length > 7 ? arguments[7] : void 0,
          wI = arguments.length > 8 ? arguments[8] : void 0,
          MI = arguments.length > 9 ? arguments[9] : void 0,
          uI = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const xI = this.beginAnimation(II, JI, iI, rI, mI, EI, gI, !1, wI, MI, uI);
        return xI.weight = pI, xI
      }, II.prototype.beginAnimation = function(II, JI, iI, pI) {
        let rI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
          mI = arguments.length > 5 ? arguments[5] : void 0,
          EI = arguments.length > 6 ? arguments[6] : void 0,
          gI = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          wI = arguments.length > 8 ? arguments[8] : void 0,
          MI = arguments.length > 9 ? arguments[9] : void 0,
          uI = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        if (rI < 0) {
          const II = JI;
          JI = iI, iI = II, rI = -rI
        }
        JI > iI && (rI = -rI), gI && this.stopAnimation(II, void 0, wI), EI || (EI = new AI(this, II, JI, iI, pI, rI, mI, void 0, MI, uI));
        const xI = !wI || wI(II);
        if (II.animations && xI && EI.appendAnimations(II, II.animations), II.getAnimatables) {
          const uI = II.getAnimatables();
          for (let II = 0; II < uI.length; II++) this.beginAnimation(uI[II], JI, iI, pI, rI, mI, EI, gI, wI, MI)
        }
        return EI.reset(), EI
      }, II.prototype.beginHierarchyAnimation = function(II, JI, iI, pI, rI) {
        let mI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          EI = arguments.length > 6 ? arguments[6] : void 0,
          gI = arguments.length > 7 ? arguments[7] : void 0,
          wI = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          MI = arguments.length > 9 ? arguments[9] : void 0,
          uI = arguments.length > 11 && void 0 !== arguments[11] && arguments[11];
        const xI = II.getDescendants(JI),
          kI = [];
        kI.push(this.beginAnimation(II, iI, pI, rI, mI, EI, gI, wI, MI, void 0, uI));
        for (const eI of xI) kI.push(this.beginAnimation(eI, iI, pI, rI, mI, EI, gI, wI, MI, void 0, uI));
        return kI
      }, II.prototype.beginDirectAnimation = function(II, JI, iI, pI, rI) {
        let mI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1;
        if (mI < 0) {
          const II = iI;
          iI = pI, pI = II, mI = -mI
        }
        iI > pI && (mI = -mI);
        return new AI(this, II, iI, pI, rI, mI, arguments.length > 6 ? arguments[6] : void 0, JI, arguments.length > 7 ? arguments[7] : void 0, arguments.length > 8 && void 0 !== arguments[8] && arguments[8])
      }, II.prototype.beginDirectHierarchyAnimation = function(II, JI, iI, pI, rI, mI, EI, gI, wI) {
        let MI = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
        const uI = II.getDescendants(JI),
          xI = [];
        xI.push(this.beginDirectAnimation(II, iI, pI, rI, mI, EI, gI, wI, MI));
        for (const kI of uI) xI.push(this.beginDirectAnimation(kI, iI, pI, rI, mI, EI, gI, wI, MI));
        return xI
      }, II.prototype.getAnimatableByTarget = function(II) {
        for (let JI = 0; JI < this._activeAnimatables.length; JI++)
          if (this._activeAnimatables[JI].target === II) return this._activeAnimatables[JI];
        return null
      }, II.prototype.getAllAnimatablesByTarget = function(II) {
        const JI = [];
        for (let iI = 0; iI < this._activeAnimatables.length; iI++) this._activeAnimatables[iI].target === II && JI.push(this._activeAnimatables[iI]);
        return JI
      }, II.prototype.stopAnimation = function(II, JI, iI) {
        const pI = this.getAllAnimatablesByTarget(II);
        for (const rI of pI) rI.stop(JI, iI)
      }, II.prototype.stopAllAnimations = function() {
        if (this._activeAnimatables) {
          for (let II = 0; II < this._activeAnimatables.length; II++) this._activeAnimatables[II].stop(void 0, void 0, !0);
          this._activeAnimatables.length = 0
        }
        for (const II of this.animationGroups) II.stop()
      })
    }
    AI.ProcessPausedAnimatables = !1;
    var GI, jI = iI(43613),
      oI = iI(43879),
      fI = iI(43498);
    class sI extends oI.c {
      get _matrix() {
        return this._compose(), this._localMatrix
      }
      set _matrix(II) {
        (II.updateFlag !== this._localMatrix.updateFlag || this._needToCompose) && (this._needToCompose = !1, this._localMatrix.WU(II), this._markAsDirtyAndDecompose())
      }
      constructor(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          rI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          EI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          gI = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        super(II, JI.k_(), !1), this.name = II, this.children = [], this.animations = [], this._index = null, this._scalingDeterminant = 1, this._needToDecompose = !0, this._needToCompose = !1, this._linkedTransformNode = null, this._waitingTransformNodeId = null, this._waitingTransformNodeUniqueId = null, this._skeleton = JI, this._localMatrix = pI?.clone() ?? mI.e.Identity(), this._restMatrix = rI ?? this._localMatrix.clone(), this._bindMatrix = EI ?? this._localMatrix.clone(), this._index = gI, this._absoluteMatrix = new mI.e, this._absoluteBindMatrix = new mI.e, this._absoluteInverseBindMatrix = new mI.e, this._finalMatrix = new mI.e, JI.bones.push(this), this.setParent(iI, !1), this._updateAbsoluteBindMatrices()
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
      set parent(II) {
        this.setParent(II)
      }
      setParent(II) {
        let JI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (this.parent !== II) {
          if (this.parent) {
            const II = this.parent.children.indexOf(this); - 1 !== II && this.parent.children.splice(II, 1)
          }
          this._parentNode = II, this.parent && this.parent.children.push(this), JI && this._updateAbsoluteBindMatrices(), this.QpI()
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
      setRestMatrix(II) {
        this._restMatrix.WU(II)
      }
      setRestPose(II) {
        this.setRestMatrix(II)
      }
      getBindPose() {
        return this.getBindMatrix()
      }
      setBindMatrix(II) {
        this.JrI(II)
      }
      setBindPose(II) {
        this.setBindMatrix(II)
      }
      getFinalMatrix() {
        return this._finalMatrix
      }
      getWorldMatrix() {
        return this.getFinalMatrix()
      }
      returnToRest() {
        if (this._linkedTransformNode) {
          const II = mI.p.pC[0],
            JI = mI.p.Quaternion[0],
            iI = mI.p.pC[1];
          this.getRestMatrix().decompose(II, JI, iI), this._linkedTransformNode.position.WU(iI), this._linkedTransformNode.rotationQuaternion = this._linkedTransformNode.rotationQuaternion ?? mI.i.Identity(), this._linkedTransformNode.rotationQuaternion.WU(JI), this._linkedTransformNode.Gx.WU(II)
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
      linkTransformNode(II) {
        this._linkedTransformNode && this._skeleton._numBonesWithLinkedTransformNode--, this._linkedTransformNode = II, this._linkedTransformNode && this._skeleton._numBonesWithLinkedTransformNode++
      }
      getTransformNode() {
        return this._linkedTransformNode
      }
      get position() {
        return this._decompose(), this.nrI
      }
      set position(II) {
        this._decompose(), this.nrI.WU(II), this._markAsDirtyAndCompose()
      }
      get rotation() {
        return this.getRotation()
      }
      set rotation(II) {
        this.setRotation(II)
      }
      get rotationQuaternion() {
        return this._decompose(), this._localRotation
      }
      set rotationQuaternion(II) {
        this.setRotationQuaternion(II)
      }
      get Gx() {
        return this.getScale()
      }
      set Gx(II) {
        this.setScale(II)
      }
      get animationPropertiesOverride() {
        return this._skeleton.animationPropertiesOverride
      }
      _decompose() {
        this._needToDecompose && (this._needToDecompose = !1, this._localScaling || (this._localScaling = mI.v.Zero(), this._localRotation = mI.i.Zero(), this.nrI = mI.v.Zero()), this._localMatrix.decompose(this._localScaling, this._localRotation, this.nrI))
      }
      _compose() {
        this._needToCompose && (this._localScaling ? (this._needToCompose = !1, mI.e.ComposeToRef(this._localScaling, this._localRotation, this.nrI, this._localMatrix)) : this._needToCompose = !1)
      }
      JrI(II) {
        let JI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          iI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._bindMatrix.WU(II), JI && this._updateAbsoluteBindMatrices(), iI ? this._matrix = II : this.QpI()
      }
      _updateAbsoluteBindMatrices(II) {
        let JI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (II || (II = this._bindMatrix), this.parent ? II.multiplyToRef(this.parent._absoluteBindMatrix, this._absoluteBindMatrix) : this._absoluteBindMatrix.WU(II), this._absoluteBindMatrix.invertToRef(this._absoluteInverseBindMatrix), JI)
          for (let iI = 0; iI < this.children.length; iI++) this.children[iI]._updateAbsoluteBindMatrices();
        this._scalingDeterminant = this._absoluteBindMatrix.determinant() < 0 ? -1 : 1
      }
      QpI() {
        return this._currentRenderId++, this._childUpdateId++, this._skeleton._markAsDirty(), this
      }
      _markAsDirtyAndCompose() {
        this.QpI(), this._needToCompose = !0
      }
      _markAsDirtyAndDecompose() {
        this.QpI(), this._needToDecompose = !0
      }
      _updatePosition(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          iI = arguments.length > 2 ? arguments[2] : void 0,
          pI = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const rI = this.getLocalMatrix();
        if (0 == JI) pI ? (rI.addAtIndex(12, II.x), rI.addAtIndex(13, II.y), rI.addAtIndex(14, II.z)) : rI.setTranslationFromFloats(II.x, II.y, II.z);
        else {
          const JI = sI._TmpMats[0],
            EI = sI._TmpVecs[0];
          this.parent ? (JI.WU(this.parent.getAbsoluteMatrix()), iI && JI.multiplyToRef(iI.getWorldMatrix(), JI)) : mI.e.IdentityToRef(JI), pI && JI.setTranslationFromFloats(0, 0, 0), JI.invert(), mI.v.TransformCoordinatesToRef(II, JI, EI), pI ? (rI.addAtIndex(12, EI.x), rI.addAtIndex(13, EI.y), rI.addAtIndex(14, EI.z)) : rI.setTranslationFromFloats(EI.x, EI.y, EI.z)
        }
        this._markAsDirtyAndDecompose()
      }
      translate(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          iI = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(II, JI, iI, !0)
      }
      setPosition(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          iI = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(II, JI, iI, !1)
      }
      setAbsolutePosition(II, JI) {
        this.setPosition(II, 1, JI)
      }
      scale(II, JI, iI) {
        let pI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const rI = this.getLocalMatrix(),
          EI = sI._TmpMats[0];
        mI.e.ScalingToRef(II, JI, iI, EI), EI.multiplyToRef(rI, rI), EI.invert();
        for (const mI of this.children) {
          const pI = mI.getLocalMatrix();
          pI.multiplyToRef(EI, pI), pI.multiplyAtIndex(12, II), pI.multiplyAtIndex(13, JI), pI.multiplyAtIndex(14, iI), mI._markAsDirtyAndDecompose()
        }
        if (this._markAsDirtyAndDecompose(), pI)
          for (const mI of this.children) mI.scale(II, JI, iI, pI)
      }
      setScale(II) {
        this._decompose(), this._localScaling.WU(II), this._markAsDirtyAndCompose()
      }
      getScale() {
        return this._decompose(), this._localScaling
      }
      getScaleToRef(II) {
        this._decompose(), II.WU(this._localScaling)
      }
      setYawPitchRoll(II, JI, iI) {
        let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          rI = arguments.length > 4 ? arguments[4] : void 0;
        if (0 === pI) {
          const EI = sI._TmpQuat;
          return mI.i.RotationYawPitchRollToRef(II, JI, iI, EI), void this.setRotationQuaternion(EI, pI, rI)
        }
        const EI = sI._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(EI, rI)) return;
        const gI = sI._TmpMats[1];
        mI.e.RotationYawPitchRollToRef(II, JI, iI, gI), EI.multiplyToRef(gI, gI), this._rotateWithMatrix(gI, pI, rI)
      }
      rotate(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          pI = arguments.length > 3 ? arguments[3] : void 0;
        const rI = sI._TmpMats[0];
        rI.setTranslationFromFloats(0, 0, 0), mI.e.RotationAxisToRef(II, JI, rI), this._rotateWithMatrix(rI, iI, pI)
      }
      setAxisAngle(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          pI = arguments.length > 3 ? arguments[3] : void 0;
        if (0 === iI) {
          const rI = sI._TmpQuat;
          return mI.i.RotationAxisToRef(II, JI, rI), void this.setRotationQuaternion(rI, iI, pI)
        }
        const rI = sI._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(rI, pI)) return;
        const EI = sI._TmpMats[1];
        mI.e.RotationAxisToRef(II, JI, EI), rI.multiplyToRef(EI, EI), this._rotateWithMatrix(EI, iI, pI)
      }
      setRotation(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          iI = arguments.length > 2 ? arguments[2] : void 0;
        this.setYawPitchRoll(II.y, II.x, II.z, JI, iI)
      }
      setRotationQuaternion(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          iI = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === JI) return this._decompose(), this._localRotation.WU(II), void this._markAsDirtyAndCompose();
        const pI = sI._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(pI, iI)) return;
        const rI = sI._TmpMats[1];
        mI.e.FromQuaternionToRef(II, rI), pI.multiplyToRef(rI, rI), this._rotateWithMatrix(rI, JI, iI)
      }
      setRotationMatrix(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          iI = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === JI) {
          const pI = sI._TmpQuat;
          return mI.i.FromRotationMatrixToRef(II, pI), void this.setRotationQuaternion(pI, JI, iI)
        }
        const pI = sI._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(pI, iI)) return;
        const rI = sI._TmpMats[1];
        rI.WU(II), pI.multiplyToRef(II, rI), this._rotateWithMatrix(rI, JI, iI)
      }
      _rotateWithMatrix(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          iI = arguments.length > 2 ? arguments[2] : void 0;
        const pI = this.getLocalMatrix(),
          rI = pI.m[12],
          mI = pI.m[13],
          EI = pI.m[14],
          gI = this.getParent(),
          wI = sI._TmpMats[3],
          MI = sI._TmpMats[4];
        gI && 1 == JI ? (iI ? (wI.WU(iI.getWorldMatrix()), gI.getAbsoluteMatrix().multiplyToRef(wI, wI)) : wI.WU(gI.getAbsoluteMatrix()), MI.WU(wI), MI.invert(), pI.multiplyToRef(wI, pI), pI.multiplyToRef(II, pI), pI.multiplyToRef(MI, pI)) : 1 == JI && iI ? (wI.WU(iI.getWorldMatrix()), MI.WU(wI), MI.invert(), pI.multiplyToRef(wI, pI), pI.multiplyToRef(II, pI), pI.multiplyToRef(MI, pI)) : pI.multiplyToRef(II, pI), pI.setTranslationFromFloats(rI, mI, EI), this._markAsDirtyAndDecompose()
      }
      _getAbsoluteInverseMatrixUnscaledToRef(II, JI) {
        const iI = sI._TmpMats[2];
        return II.WU(this.getAbsoluteMatrix()), JI ? (II.multiplyToRef(JI.getWorldMatrix(), II), mI.e.ScalingToRef(JI.Gx.x, JI.Gx.y, JI.Gx.z, iI)) : mI.e.IdentityToRef(iI), II.invert(), !isNaN(II.m[0]) && (iI.multiplyAtIndex(0, this._scalingDeterminant), II.multiplyToRef(iI, II), !0)
      }
      wZ() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const iI = mI.v.Zero();
        return this.getPositionToRef(II, JI, iI), iI
      }
      getPositionToRef() {
        let II = arguments.length > 1 ? arguments[1] : void 0,
          JI = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) {
          const II = this.getLocalMatrix();
          JI.x = II.m[12], JI.y = II.m[13], JI.z = II.m[14]
        } else {
          const iI = sI._TmpMats[0].WU(this.getAbsoluteMatrix());
          II && iI.multiplyToRef(II.getWorldMatrix(), iI), JI.x = iI.m[12], JI.y = iI.m[13], JI.z = iI.m[14]
        }
      }
      getAbsolutePosition() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        const JI = mI.v.Zero();
        return this.getPositionToRef(1, II, JI), JI
      }
      getAbsolutePositionToRef(II, JI) {
        this.getPositionToRef(1, II, JI)
      }
      computeAbsoluteMatrices() {
        if (this._compose(), this.parent) this._localMatrix.multiplyToRef(this.parent._absoluteMatrix, this._absoluteMatrix);
        else {
          this._absoluteMatrix.WU(this._localMatrix);
          const II = this._skeleton.getPoseMatrix();
          II && this._absoluteMatrix.multiplyToRef(II, this._absoluteMatrix)
        }
        const II = this.children,
          JI = II.length;
        for (let iI = 0; iI < JI; iI++) II[iI].computeAbsoluteMatrices()
      }
      computeAbsoluteTransforms() {
        this.computeAbsoluteMatrices()
      }
      vpI(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const iI = mI.v.Zero();
        return this.getDirectionToRef(II, JI, iI), iI
      }
      getDirectionToRef(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          iI = arguments.length > 2 ? arguments[2] : void 0;
        const pI = sI._TmpMats[0].WU(this.getAbsoluteMatrix());
        JI && pI.multiplyToRef(JI.getWorldMatrix(), pI), mI.v.TransformNormalToRef(II, pI, iI), iI.normalize()
      }
      getRotation() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const iI = mI.v.Zero();
        return this.getRotationToRef(II, JI, iI), iI
      }
      getRotationToRef() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          iI = arguments.length > 2 ? arguments[2] : void 0;
        const pI = sI._TmpQuat;
        this.getRotationQuaternionToRef(II, JI, pI), pI.toEulerAnglesToRef(iI)
      }
      getRotationQuaternion() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const iI = mI.i.Identity();
        return this.getRotationQuaternionToRef(II, JI, iI), iI
      }
      getRotationQuaternionToRef() {
        let II = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          JI = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this._decompose(), JI.WU(this._localRotation);
        else {
          const iI = sI._TmpMats[0],
            pI = this.getAbsoluteMatrix();
          II ? pI.multiplyToRef(II.getWorldMatrix(), iI) : iI.WU(pI), iI.multiplyAtIndex(0, this._scalingDeterminant), iI.multiplyAtIndex(1, this._scalingDeterminant), iI.multiplyAtIndex(2, this._scalingDeterminant), iI.decompose(void 0, JI, void 0)
        }
      }
      getRotationMatrix() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          JI = arguments.length > 1 ? arguments[1] : void 0;
        const iI = mI.e.Identity();
        return this.getRotationMatrixToRef(II, JI, iI), iI
      }
      getRotationMatrixToRef() {
        let II = arguments.length > 1 ? arguments[1] : void 0,
          JI = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this.getLocalMatrix().getRotationMatrixToRef(JI);
        else {
          const iI = sI._TmpMats[0],
            pI = this.getAbsoluteMatrix();
          II ? pI.multiplyToRef(II.getWorldMatrix(), iI) : iI.WU(pI), iI.multiplyAtIndex(0, this._scalingDeterminant), iI.multiplyAtIndex(1, this._scalingDeterminant), iI.multiplyAtIndex(2, this._scalingDeterminant), iI.getRotationMatrixToRef(JI)
        }
      }
      getAbsolutePositionFromLocal(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const iI = mI.v.Zero();
        return this.getAbsolutePositionFromLocalToRef(II, JI, iI), iI
      }
      getAbsolutePositionFromLocalToRef(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          iI = arguments.length > 2 ? arguments[2] : void 0;
        const pI = sI._TmpMats[0].WU(this.getAbsoluteMatrix());
        JI && pI.multiplyToRef(JI.getWorldMatrix(), pI), mI.v.TransformCoordinatesToRef(II, pI, iI)
      }
      getLocalPositionFromAbsolute(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const iI = mI.v.Zero();
        return this.getLocalPositionFromAbsoluteToRef(II, JI, iI), iI
      }
      getLocalPositionFromAbsoluteToRef(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          iI = arguments.length > 2 ? arguments[2] : void 0;
        const pI = sI._TmpMats[0].WU(this.getAbsoluteMatrix());
        JI && pI.multiplyToRef(JI.getWorldMatrix(), pI), pI.invert(), mI.v.TransformCoordinatesToRef(II, pI, iI)
      }
      setCurrentPoseAsRest() {
        this.setRestMatrix(this.getLocalMatrix())
      }
      dispose() {
        this._linkedTransformNode = null;
        const II = this._skeleton.bones.indexOf(this);
        if (-1 !== II && this._skeleton.bones.splice(II, 1), this._parentNode && this._parentNode.children) {
          const II = this._parentNode.children,
            JI = II.indexOf(this); - 1 !== JI && II.splice(JI, 1)
        }
        super.dispose()
      }
    }
    sI._TmpVecs = (0, jI.e)(2, mI.v.Zero), sI._TmpQuat = mI.i.Identity(), sI._TmpMats = (0, jI.e)(5, mI.e.Identity), (GI = sI.prototype).copyAnimationRange ?? (GI.copyAnimationRange = (0, fI.g)("Bone", "copyAnimationRange"));
    var tI = iI(43732);
    let SI = !1;
    var TI = iI(43574),
      dI = iI(43962),
      aI = iI(43978),
      OI = iI(43970),
      YI = iI(43762);

    function RI(II, JI) {
      const iI = (0, eI.s)(0, 1);
      uI.e.LerpToRef(JI.color1, JI.color2, iI, II.color)
    }

    function QI(II, JI) {
      JI.colorDead.subtractToRef(II.color, JI._colorDiff), JI._colorDiff.scaleToRef(1 / II.lifeTime, II.colorStep)
    }

    function UI(II, JI) {
      II._properties.currentColorGradient = JI._colorGradients[0], II._properties.currentColorGradient.getColorToRef(II.color), II._properties.currentColor1.WU(II.color), JI._colorGradients.length > 1 ? JI._colorGradients[1].getColorToRef(II._properties.currentColor2) : II._properties.currentColor2.WU(II.color)
    }

    function lI(II, JI) {
      const iI = JI._colorGradients;
      pI.k.GetCurrentGradient(JI._ratio, iI, ((JI, iI, pI) => {
        JI !== II._properties.currentColorGradient && (II._properties.currentColor1.WU(II._properties.currentColor2), iI.getColorToRef(II._properties.currentColor2), II._properties.currentColorGradient = JI), uI.e.LerpToRef(II._properties.currentColor1, II._properties.currentColor2, pI, II.color), II.color.a < 0 && (II.color.a = 0)
      }))
    }

    function vI(II, JI) {
      II.colorStep.scaleToRef(JI._scaledUpdateSpeed, JI._scaledColorStep), II.color.addInPlace(JI._scaledColorStep), II.color.a < 0 && (II.color.a = 0)
    }

    function zI(II, JI) {
      pI.k.GetCurrentGradient(JI._ratio, JI._angularSpeedGradients, ((JI, iI, pI) => {
        JI !== II._properties.currentAngularSpeedGradient && (II._properties.currentAngularSpeed1 = II._properties.currentAngularSpeed2, II._properties.currentAngularSpeed2 = iI.getFactor(), II._properties.currentAngularSpeedGradient = JI), II.angularSpeed = (0, eI.l)(II._properties.currentAngularSpeed1, II._properties.currentAngularSpeed2, pI)
      }))
    }

    function BI(II, JI) {
      II.angle += II.angularSpeed * JI._scaledUpdateSpeed
    }

    function IJ(II, JI) {
      JI.particleEmitterType.startDirectionFunction(JI._emitterWorldMatrix, II.direction, II, JI.isLocal, JI._emitterInverseWorldMatrix)
    }

    function JJ(II, JI) {
      JI.startDirectionFunction(JI._emitterWorldMatrix, II.direction, II, JI.isLocal)
    }

    function iJ(II, JI) {
      II._properties.currentVelocityGradient = JI._velocityGradients[0], II._properties.currentVelocity1 = II._properties.currentVelocityGradient.getFactor(), JI._velocityGradients.length > 1 ? II._properties.currentVelocity2 = JI._velocityGradients[1].getFactor() : II._properties.currentVelocity2 = II._properties.currentVelocity1
    }

    function pJ(II, JI) {
      II._properties.currentLimitVelocityGradient = JI._limitVelocityGradients[0], II._properties.currentLimitVelocity1 = II._properties.currentLimitVelocityGradient.getFactor(), JI._limitVelocityGradients.length > 1 ? II._properties.currentLimitVelocity2 = JI._limitVelocityGradients[1].getFactor() : II._properties.currentLimitVelocity2 = II._properties.currentLimitVelocity1
    }

    function rJ(II, JI) {
      pI.k.GetCurrentGradient(JI._ratio, JI._velocityGradients, ((JI, iI, pI) => {
        JI !== II._properties.currentVelocityGradient && (II._properties.currentVelocity1 = II._properties.currentVelocity2, II._properties.currentVelocity2 = iI.getFactor(), II._properties.currentVelocityGradient = JI), II._properties.directionScale *= (0, eI.l)(II._properties.currentVelocity1, II._properties.currentVelocity2, pI)
      }))
    }

    function mJ(II, JI) {
      pI.k.GetCurrentGradient(JI._ratio, JI._limitVelocityGradients, ((iI, pI, rI) => {
        iI !== II._properties.currentLimitVelocityGradient && (II._properties.currentLimitVelocity1 = II._properties.currentLimitVelocity2, II._properties.currentLimitVelocity2 = pI.getFactor(), II._properties.currentLimitVelocityGradient = iI);
        const mI = (0, eI.l)(II._properties.currentLimitVelocity1, II._properties.currentLimitVelocity2, rI);
        II.direction.length() > mI && II.direction.scaleInPlace(JI.limitVelocityDamping)
      }))
    }

    function EJ(II) {
      II.direction.scaleToRef(II._properties.directionScale, II._properties.scaledDirection)
    }

    function gJ(II, JI) {
      JI.particleEmitterType.startPositionFunction(JI._emitterWorldMatrix, II.position, II, JI.isLocal)
    }

    function wJ(II, JI) {
      JI.startPositionFunction(JI._emitterWorldMatrix, II.position, II, JI.isLocal)
    }

    function MJ(II, JI) {
      II._properties.localPosition ? II._properties.localPosition.WU(II.position) : II._properties.localPosition = II.position.clone(), mI.v.TransformCoordinatesToRef(II._properties.localPosition, JI._emitterWorldMatrix, II.position)
    }

    function uJ(II, JI) {
      JI.isLocal && II._properties.localPosition ? (II._properties.localPosition.addInPlace(II._properties.scaledDirection), mI.v.TransformCoordinatesToRef(II._properties.localPosition, JI._emitterWorldMatrix, II.position)) : II.position.addInPlace(II._properties.scaledDirection)
    }

    function xJ(II, JI) {
      II._properties.currentDragGradient = JI._dragGradients[0], II._properties.currentDrag1 = II._properties.currentDragGradient.getFactor(), JI._dragGradients.length > 1 ? II._properties.currentDrag2 = JI._dragGradients[1].getFactor() : II._properties.currentDrag2 = II._properties.currentDrag1
    }

    function kJ(II, JI) {
      pI.k.GetCurrentGradient(JI._ratio, JI._dragGradients, ((JI, iI, pI) => {
        JI !== II._properties.currentDragGradient && (II._properties.currentDrag1 = II._properties.currentDrag2, II._properties.currentDrag2 = iI.getFactor(), II._properties.currentDragGradient = JI);
        const rI = (0, eI.l)(II._properties.currentDrag1, II._properties.currentDrag2, pI);
        II._properties.scaledDirection.scaleInPlace(1 - rI)
      }))
    }

    function eJ(II, JI) {
      II._properties.randomNoiseCoordinates1 && II._properties.randomNoiseCoordinates2 ? (II._properties.randomNoiseCoordinates1.WiI(Math.random(), Math.random(), Math.random()), II._properties.randomNoiseCoordinates2.WiI(Math.random(), Math.random(), Math.random())) : (II._properties.randomNoiseCoordinates1 = new mI.v(Math.random(), Math.random(), Math.random()), II._properties.randomNoiseCoordinates2 = new mI.v(Math.random(), Math.random(), Math.random()))
    }

    function PJ(II, JI) {
      const iI = JI._noiseTextureData,
        pI = JI._noiseTextureSize;
      if (iI && pI && II._properties.randomNoiseCoordinates1 && II._properties.randomNoiseCoordinates2) {
        const rI = JI._fetchR(II._properties.randomNoiseCoordinates1.x, II._properties.randomNoiseCoordinates1.y, pI.width, pI.height, iI),
          EI = JI._fetchR(II._properties.randomNoiseCoordinates1.z, II._properties.randomNoiseCoordinates2.x, pI.width, pI.height, iI),
          gI = JI._fetchR(II._properties.randomNoiseCoordinates2.y, II._properties.randomNoiseCoordinates2.z, pI.width, pI.height, iI),
          wI = mI.p.pC[0],
          MI = mI.p.pC[1];
        wI.WiI((2 * rI - 1) * JI.noiseStrength.x, (2 * EI - 1) * JI.noiseStrength.y, (2 * gI - 1) * JI.noiseStrength.z), wI.scaleToRef(JI._tempScaledUpdateSpeed, MI), II.direction.addInPlace(MI)
      }
    }

    function DJ(II, JI) {
      JI.gravity.scaleToRef(JI._tempScaledUpdateSpeed, JI._scaledGravity), II.direction.addInPlace(JI._scaledGravity)
    }

    function LJ(II, JI) {
      II.size = (0, eI.s)(JI.minSize, JI.maxSize), II.scale.WiI((0, eI.s)(JI.minScaleX, JI.maxScaleX), (0, eI.s)(JI.minScaleY, JI.maxScaleY))
    }

    function XJ(II, JI) {
      II._properties.currentSizeGradient = JI._sizeGradients[0], II._properties.currentSize1 = II._properties.currentSizeGradient.getFactor(), II.size = II._properties.currentSize1, JI._sizeGradients.length > 1 ? II._properties.currentSize2 = JI._sizeGradients[1].getFactor() : II._properties.currentSize2 = II._properties.currentSize1, II.scale.WiI((0, eI.s)(JI.minScaleX, JI.maxScaleX), (0, eI.s)(JI.minScaleY, JI.maxScaleY))
    }

    function HJ(II, JI) {
      const iI = JI._actualFrame / JI.targetStopDuration;
      pI.k.GetCurrentGradient(iI, JI._startSizeGradients, ((iI, pI, rI) => {
        iI !== JI._currentStartSizeGradient && (JI._currentStartSize1 = JI._currentStartSize2, JI._currentStartSize2 = pI.getFactor(), JI._currentStartSizeGradient = iI);
        const mI = (0, eI.l)(JI._currentStartSize1, JI._currentStartSize2, rI);
        II.scale.scaleInPlace(mI)
      }))
    }

    function qJ(II, JI) {
      pI.k.GetCurrentGradient(JI._ratio, JI._sizeGradients, ((JI, iI, pI) => {
        JI !== II._properties.currentSizeGradient && (II._properties.currentSize1 = II._properties.currentSize2, II._properties.currentSize2 = iI.getFactor(), II._properties.currentSizeGradient = JI), II.size = (0, eI.l)(II._properties.currentSize1, II._properties.currentSize2, pI)
      }))
    }

    function hJ(II, JI) {
      II.remapData = new mI.x(0, 1, 0, 1)
    }

    function ZJ(II, JI) {
      JI._colorRemapGradients && JI._colorRemapGradients.length > 0 && pI.k.GetCurrentGradient(JI._ratio, JI._colorRemapGradients, ((JI, iI, pI) => {
        const rI = (0, eI.l)(JI.factor1, iI.factor1, pI),
          mI = (0, eI.l)(JI.factor2, iI.factor2, pI);
        II.remapData.x = rI, II.remapData.y = mI - rI
      })), JI._alphaRemapGradients && JI._alphaRemapGradients.length > 0 && pI.k.GetCurrentGradient(JI._ratio, JI._alphaRemapGradients, ((JI, iI, pI) => {
        const rI = (0, eI.l)(JI.factor1, iI.factor1, pI),
          mI = (0, eI.l)(JI.factor2, iI.factor2, pI);
        II.remapData.z = rI, II.remapData.w = mI - rI
      }))
    }

    function KJ(II, JI) {
      const iI = (0, eI.e)(JI._actualFrame / JI.targetStopDuration);
      pI.k.GetCurrentGradient(iI, JI._lifeTimeGradients, ((JI, pI) => {
        const rI = JI,
          mI = pI,
          EI = rI.getFactor(),
          gI = mI.getFactor(),
          wI = (iI - rI.gradient) / (mI.gradient - rI.gradient);
        II.lifeTime = (0, eI.l)(EI, gI, wI)
      })), JI._emitPower = (0, eI.s)(JI.minEmitPower, JI.maxEmitPower)
    }

    function yJ(II, JI) {
      II.lifeTime = (0, eI.s)(JI.minLifeTime, JI.maxLifeTime), JI._emitPower = (0, eI.s)(JI.minEmitPower, JI.maxEmitPower)
    }

    function cJ(II, JI) {
      0 === JI._emitPower ? (II._properties.initialDirection ? II._properties.initialDirection.WU(II.direction) : II._properties.initialDirection = II.direction.clone(), II.direction.set(0, 0, 0)) : (II._properties.initialDirection = null, II.direction.scaleInPlace(JI._emitPower)), II.direction.addInPlace(JI._inheritedVelocityOffset)
    }

    function nJ(II, JI) {
      II.angularSpeed = (0, eI.s)(JI.minAngularSpeed, JI.maxAngularSpeed), II.angle = (0, eI.s)(JI.minInitialRotation, JI.maxInitialRotation)
    }

    function CJ(II, JI) {
      II._properties.currentAngularSpeedGradient = JI._angularSpeedGradients[0], II.angularSpeed = II._properties.currentAngularSpeedGradient.getFactor(), II._properties.currentAngularSpeed1 = II.angularSpeed, JI._angularSpeedGradients.length > 1 ? II._properties.currentAngularSpeed2 = JI._angularSpeedGradients[1].getFactor() : II._properties.currentAngularSpeed2 = II._properties.currentAngularSpeed1, II.angle = (0, eI.s)(JI.minInitialRotation, JI.maxInitialRotation)
    }

    function FJ(II, JI) {
      II._properties.initialStartSpriteCellId = JI.startSpriteCellID, II._properties.initialEndSpriteCellId = JI.endSpriteCellID, II._properties.initialSpriteCellLoop = JI.spriteCellLoop
    }

    function NJ(II, JI) {
      II.previousItem = JI.previousItem, II.nextItem = JI, JI.previousItem && (JI.previousItem.nextItem = II), JI.previousItem = II
    }

    function AJ(II, JI) {
      II.previousItem = JI, II.nextItem = JI.nextItem, JI.nextItem && (JI.nextItem.previousItem = II), JI.nextItem = II
    }

    function VJ(II) {
      II.previousItem && (II.previousItem.nextItem = II.nextItem), II.nextItem && (II.nextItem.previousItem = II.previousItem)
    }
    var bJ = iI(44007);
    class WJ extends yI {
      get startDirectionFunction() {
        return this._startDirectionFunction
      }
      set startDirectionFunction(II) {
        this._startDirectionFunction !== II && (this._startDirectionFunction = II, this._directionCreation.process = II ? JJ : IJ)
      }
      get startPositionFunction() {
        return this._startPositionFunction
      }
      set startPositionFunction(II) {
        this._startPositionFunction !== II && (this._startPositionFunction = II, this._positionCreation.process = II ? wJ : gJ)
      }
      set onDispose(II) {
        this._onDisposeObserver && this.y_.remove(this._onDisposeObserver), this._onDisposeObserver = this.y_.add(II)
      }
      get pB() {
        return this._isDisposed
      }
      get useRampGradients() {
        return this._useRampGradients
      }
      set useRampGradients(II) {
        this._useRampGradients !== II && (this._useRampGradients = II, this._resetEffect(), II ? (this._rampCreation = {
          process: hJ,
          previousItem: null,
          nextItem: null
        }, AJ(this._rampCreation, this._colorDeadCreation), this._gravityProcessing && (this._remapGradientProcessing = {
          process: ZJ,
          previousItem: null,
          nextItem: null
        }, AJ(this._remapGradientProcessing, this._gravityProcessing))) : (VJ(this._rampCreation), VJ(this._remapGradientProcessing)))
      }
      get isLocal() {
        return this._isLocal
      }
      set isLocal(II) {
        this._isLocal !== II && (this._isLocal = II, II ? (this._isLocalCreation = {
          process: MJ,
          previousItem: null,
          nextItem: null
        }, AJ(this._isLocalCreation, this._positionCreation)) : VJ(this._isLocalCreation))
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
      set _isAnimationSheetEnabled(II) {
        this._animationSheetEnabled !== II && (this._animationSheetEnabled = II, II ? (this._sheetCreation = {
          process: FJ,
          previousItem: null,
          nextItem: null
        }, AJ(this._sheetCreation, this._colorDeadCreation)) : VJ(this._sheetCreation), this._reset())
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
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._customWrappers[II]?.effect ?? this._customWrappers[0].effect
      }
      _getCustomDrawWrapper() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._customWrappers[II] ?? this._customWrappers[0]
      }
      setCustomEffect(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this._customWrappers[JI] = new dI.d(this._engine), this._customWrappers[JI].effect = II, this._customWrappers[JI].drawContext && (this._customWrappers[JI].drawContext.useInstancing = this._useInstancing)
      }
      get onBeforeDrawParticlesObservable() {
        return this._onBeforeDrawParticlesObservable || (this._onBeforeDrawParticlesObservable = new rI.c), this._onBeforeDrawParticlesObservable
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
      set noiseTexture(II) {
        if (this.noiseTexture !== II) {
          if (this._noiseTexture = II, !II) return VJ(this._noiseCreation), void VJ(this._noiseProcessing);
          this._noiseCreation = {
            process: eJ,
            previousItem: null,
            nextItem: null
          }, AJ(this._noiseCreation, this._colorDeadCreation), this._noiseProcessing = {
            process: PJ,
            previousItem: null,
            nextItem: null
          }, AJ(this._noiseProcessing, this._positionProcessing)
        }
      }
      constructor(II, JI, iI) {
        let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          EI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          gI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .01,
          MI = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        SI || (SI = !0, WI(tI.h, sI)), (0, TI.c)(), super(II), this._emitterInverseWorldMatrix = mI.e.Identity(), this._startDirectionFunction = null, this._startPositionFunction = null, this._inheritedVelocityOffset = new mI.v, this.y_ = new rI.c, this.onStoppedObservable = new rI.c, this.onStartedObservable = new rI.c, this._noiseTextureSize = null, this._noiseTextureData = null, this._particles = new Array, this._stockParticles = new Array, this._newPartsExcess = 0, this._vertexBuffers = {}, this._renderPassObserver = null, this._scaledColorStep = new uI.e(0, 0, 0, 0), this._colorDiff = new uI.e(0, 0, 0, 0), this._scaledGravity = mI.v.Zero(), this._currentRenderId = -1, this._useInstancing = !1, this._useFixedCapacityForSnapshot = !1, this._fixedCapacityHighWaterMark = 0, this._isDisposed = !1, this._started = !1, this._stopped = !1, this._actualFrame = 0, this._currentEmitRate1 = 0, this._currentEmitRate2 = 0, this._currentStartSize1 = 0, this._currentStartSize2 = 0, this.updateInAnimate = !0, this._rawTextureWidth = 256, this._useRampGradients = !1, this._updateQueueStart = null, this._startSizeCreation = null, this._createQueueStart = null, this._isLocal = !1, this.isGPU = !1, this._shaderLanguage = 0, this._onBeforeDrawParticlesObservable = null, this._emitFromParticle = II => {}, this.recycleParticle = II => {
          const JI = this._particles.pop();
          JI !== II && JI.copyTo(II), JI.metadata = null, this._stockParticles.push(JI)
        }, this._createParticle = () => {
          let II;
          return 0 !== this._stockParticles.length ? (II = this._stockParticles.pop(), II._reset()) : II = new nI(this), this._prepareParticle(II), II
        }, this.paused = !1, this._shadersLoaded = !1, this._capacity = JI, this._epsilon = gI, iI && "Scene" !== iI.getClassName() ? (this._engine = iI, this.defaultProjectionMatrix = mI.e.PerspectiveFovLH(.8, 1, .1, 100, this._engine.isNDCHalfZRange)) : (this._scene = iI || wI.c.LastCreatedScene, this._engine = this._scene.DH(), this.uniqueId = this._scene.getUniqueId(), this.layerMask = this._scene.defaultRenderableLayerMask, this._scene.uC.push(this)), this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._initShaderSourceAsync(), this._lifeTimeCreation = {
          process: yJ,
          previousItem: null,
          nextItem: null
        }, this._positionCreation = {
          process: gJ,
          previousItem: null,
          nextItem: null
        }, AJ(this._positionCreation, this._lifeTimeCreation), this._directionCreation = {
          process: IJ,
          previousItem: null,
          nextItem: null
        }, AJ(this._directionCreation, this._positionCreation), this._emitPowerCreation = {
          process: cJ,
          previousItem: null,
          nextItem: null
        }, AJ(this._emitPowerCreation, this._directionCreation), this._sizeCreation = {
          process: LJ,
          previousItem: null,
          nextItem: null
        }, AJ(this._sizeCreation, this._emitPowerCreation), this._angleCreation = {
          process: nJ,
          previousItem: null,
          nextItem: null
        }, AJ(this._angleCreation, this._sizeCreation), this._colorCreation = {
          process: RI,
          previousItem: null,
          nextItem: null
        }, AJ(this._colorCreation, this._angleCreation), this._colorDeadCreation = {
          process: QI,
          previousItem: null,
          nextItem: null
        }, AJ(this._colorDeadCreation, this._colorCreation), this._createQueueStart = this._lifeTimeCreation, MI || (this._colorProcessing = {
          process: vI,
          previousItem: null,
          nextItem: null
        }, this._angularSpeedProcessing = {
          process: BI,
          previousItem: null,
          nextItem: null
        }, AJ(this._angularSpeedProcessing, this._colorProcessing), this._directionProcessing = {
          process: EJ,
          previousItem: null,
          nextItem: null
        }, AJ(this._directionProcessing, this._angularSpeedProcessing), this._positionProcessing = {
          process: uJ,
          previousItem: null,
          nextItem: null
        }, AJ(this._positionProcessing, this._directionProcessing), this._gravityProcessing = {
          process: DJ,
          previousItem: null,
          nextItem: null
        }, AJ(this._gravityProcessing, this._positionProcessing), this._updateQueueStart = this._colorProcessing), this._isAnimationSheetEnabled = EI, this._attachImageProcessingConfiguration(null), this._customWrappers = {
          0: new dI.d(this._engine)
        }, this._customWrappers[0].effect = pI, this._drawWrappers = [], this._useInstancing = this._engine.getCaps().instancedArrays, this._createIndexBuffer(), this._createVertexBuffers(), this.particleEmitterType = new xI.c, this.updateFunction = II => {
          this.noiseTexture && (this._noiseTextureSize = this.noiseTexture.getSize(), this.noiseTexture.getContent()?.then((II => {
            this._noiseTextureData = II
          })));
          const JI = II === this._particles;
          for (let iI = 0; iI < II.length; iI++) {
            const pI = II[iI];
            this._tempScaledUpdateSpeed = this._scaledUpdateSpeed;
            const rI = pI.age;
            if (pI.age += this._tempScaledUpdateSpeed, pI.age > pI.lifeTime) {
              const II = pI.age - rI,
                JI = pI.lifeTime - rI;
              this._tempScaledUpdateSpeed = JI * this._tempScaledUpdateSpeed / II, pI.age = pI.lifeTime
            }
            this._ratio = pI.age / pI.lifeTime, pI._properties.directionScale = this._tempScaledUpdateSpeed;
            let mI = this._updateQueueStart;
            for (; mI;) mI.process(pI, this), mI = mI.nextItem;
            if (this._isAnimationSheetEnabled && !MI && pI.updateCellIndex(), pI._inheritParticleInfoToSubEmitters(), pI.age >= pI.lifeTime) {
              if (this._emitFromParticle(pI), pI._properties.attachedSubEmitters) {
                for (const II of pI._properties.attachedSubEmitters) II.particleSystem.disposeOnStop = !0, II.particleSystem.stop();
                pI._properties.attachedSubEmitters = null
              }
              this.recycleParticle(pI), JI && iI--
            } else;
          }
        }
      }
      serialize(II) {
        throw new Error("Method not implemented.")
      }
      clone(II, JI) {
        throw new Error("Method not implemented.")
      }
      _syncLifeTimeCreation() {
        this.targetStopDuration && this._lifeTimeGradients && this._lifeTimeGradients.length > 0 ? this._lifeTimeCreation.process = KJ : this._lifeTimeCreation.process = yJ
      }
      _syncStartSizeCreation() {
        this._startSizeGradients && this._startSizeGradients[0] && this.targetStopDuration ? this._startSizeCreation || (this._startSizeCreation = {
          process: HJ,
          previousItem: null,
          nextItem: null
        }, AJ(this._startSizeCreation, this._sizeCreation)) : this._startSizeCreation && (VJ(this._startSizeCreation), this._startSizeCreation = null)
      }
      get targetStopDuration() {
        return this._targetStopDuration
      }
      set targetStopDuration(II) {
        this.targetStopDuration !== II && (this._targetStopDuration = II, this._syncLifeTimeCreation(), this._syncStartSizeCreation())
      }
      addLifeTimeGradient(II, JI, iI) {
        return this._lifeTimeGradients || (this._lifeTimeGradients = []), this._addFactorGradient(this._lifeTimeGradients, II, JI, iI), this._syncLifeTimeCreation(), this
      }
      removeLifeTimeGradient(II) {
        return this._removeFactorGradient(this._lifeTimeGradients, II), this._syncLifeTimeCreation(), this
      }
      addSizeGradient(II, JI, iI) {
        return this._sizeGradients || (this._sizeGradients = []), 0 === this._sizeGradients.length && (this._sizeCreation.process = XJ, this._sizeGradientProcessing = {
          process: qJ,
          previousItem: null,
          nextItem: null
        }, NJ(this._sizeGradientProcessing, this._gravityProcessing)), this._addFactorGradient(this._sizeGradients, II, JI, iI), this
      }
      removeSizeGradient(II) {
        return this._removeFactorGradient(this._sizeGradients, II), 0 === this._sizeGradients?.length && (VJ(this._sizeGradientProcessing), this._sizeCreation.process = LJ), this
      }
      addColorRemapGradient(II, JI, iI) {
        return this._colorRemapGradients || (this._colorRemapGradients = []), this._addFactorGradient(this._colorRemapGradients, II, JI, iI), this
      }
      removeColorRemapGradient(II) {
        return this._removeFactorGradient(this._colorRemapGradients, II), this
      }
      addAlphaRemapGradient(II, JI, iI) {
        return this._alphaRemapGradients || (this._alphaRemapGradients = []), this._addFactorGradient(this._alphaRemapGradients, II, JI, iI), this
      }
      removeAlphaRemapGradient(II) {
        return this._removeFactorGradient(this._alphaRemapGradients, II), this
      }
      addAngularSpeedGradient(II, JI, iI) {
        return this._angularSpeedGradients || (this._angularSpeedGradients = []), 0 === this._angularSpeedGradients.length && (this._angleCreation.process = CJ, this._angularSpeedGradientProcessing = {
          process: zI,
          previousItem: null,
          nextItem: null
        }, NJ(this._angularSpeedGradientProcessing, this._angularSpeedProcessing)), this._addFactorGradient(this._angularSpeedGradients, II, JI, iI), this
      }
      removeAngularSpeedGradient(II) {
        return this._removeFactorGradient(this._angularSpeedGradients, II), 0 === this._angularSpeedGradients?.length && (this._angleCreation.process = nJ, VJ(this._angularSpeedGradientProcessing)), this
      }
      addVelocityGradient(II, JI, iI) {
        return this._velocityGradients || (this._velocityGradients = []), 0 === this._velocityGradients.length && (this._velocityCreation = {
          process: iJ,
          previousItem: null,
          nextItem: null
        }, AJ(this._velocityCreation, this._angleCreation), this._velocityGradientProcessing = {
          process: rJ,
          previousItem: null,
          nextItem: null
        }, NJ(this._velocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._velocityGradients, II, JI, iI), this
      }
      removeVelocityGradient(II) {
        return this._removeFactorGradient(this._velocityGradients, II), 0 === this._velocityGradients?.length && (VJ(this._velocityCreation), VJ(this._velocityGradientProcessing)), this
      }
      addLimitVelocityGradient(II, JI, iI) {
        return this._limitVelocityGradients || (this._limitVelocityGradients = []), 0 === this._limitVelocityGradients.length && (this._limitVelocityCreation = {
          process: pJ,
          previousItem: null,
          nextItem: null
        }, AJ(this._limitVelocityCreation, this._angleCreation), this._limitVelocityGradientProcessing = {
          process: mJ,
          previousItem: null,
          nextItem: null
        }, AJ(this._limitVelocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._limitVelocityGradients, II, JI, iI), this
      }
      removeLimitVelocityGradient(II) {
        return this._removeFactorGradient(this._limitVelocityGradients, II), 0 === this._limitVelocityGradients?.length && (VJ(this._limitVelocityCreation), VJ(this._limitVelocityGradientProcessing)), this
      }
      addDragGradient(II, JI, iI) {
        return this._dragGradients || (this._dragGradients = []), 0 === this._dragGradients.length && (this._dragCreation = {
          process: xJ,
          previousItem: null,
          nextItem: null
        }, NJ(this._dragCreation, this._colorDeadCreation), this._dragGradientProcessing = {
          process: kJ,
          previousItem: null,
          nextItem: null
        }, NJ(this._dragGradientProcessing, this._positionProcessing)), this._addFactorGradient(this._dragGradients, II, JI, iI), this
      }
      removeDragGradient(II) {
        return this._removeFactorGradient(this._dragGradients, II), 0 === this._dragGradients?.length && (VJ(this._dragCreation), VJ(this._dragGradientProcessing)), this
      }
      addStartSizeGradient(II, JI, iI) {
        return this._startSizeGradients || (this._startSizeGradients = []), this._addFactorGradient(this._startSizeGradients, II, JI, iI), this._syncStartSizeCreation(), this
      }
      removeStartSizeGradient(II) {
        return this._removeFactorGradient(this._startSizeGradients, II), this._syncStartSizeCreation(), this
      }
      _createRampGradientTexture() {
        if (!this._rampGradients || !this._rampGradients.length || this._rampGradientsTexture || !this._scene) return;
        const II = new Uint8Array(4 * this._rawTextureWidth),
          JI = uI.h.Color3[0];
        for (let iI = 0; iI < this._rawTextureWidth; iI++) {
          const rI = iI / this._rawTextureWidth;
          pI.k.GetCurrentGradient(rI, this._rampGradients, ((pI, rI, mI) => {
            uI.b.LerpToRef(pI.color, rI.color, mI, JI), II[4 * iI] = 255 * JI.r, II[4 * iI + 1] = 255 * JI.g, II[4 * iI + 2] = 255 * JI.b, II[4 * iI + 3] = 255
          }))
        }
        this._rampGradientsTexture = gI.b.CreateRGBATexture(II, this._rawTextureWidth, 1, this._scene, !1, !1, 1)
      }
      getRampGradients() {
        return this._rampGradients
      }
      forceRefreshGradients() {
        this._syncRampGradientTexture()
      }
      _syncRampGradientTexture() {
        this._rampGradients && (this._rampGradients.sort(((II, JI) => II.gradient < JI.gradient ? -1 : II.gradient > JI.gradient ? 1 : 0)), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._createRampGradientTexture())
      }
      addRampGradient(II, JI) {
        this._rampGradients || (this._rampGradients = []);
        const iI = new pI.f(II, JI);
        return this._rampGradients.push(iI), this._syncRampGradientTexture(), this
      }
      removeRampGradient(II) {
        return this._removeGradientAndTexture(II, this._rampGradients, this._rampGradientsTexture), this._rampGradientsTexture = null, this._rampGradients && this._rampGradients.length > 0 && this._createRampGradientTexture(), this
      }
      addColorGradient(II, JI, iI) {
        this._colorGradients || (this._colorGradients = []), 0 === this._colorGradients.length && (this._colorCreation.process = UI, this._colorProcessing.process = lI);
        const rI = new pI.e(II, JI, iI);
        return this._colorGradients.push(rI), this._colorGradients.sort(((II, JI) => II.gradient < JI.gradient ? -1 : II.gradient > JI.gradient ? 1 : 0)), this
      }
      removeColorGradient(II) {
        if (!this._colorGradients) return this;
        let JI = 0;
        for (const iI of this._colorGradients) {
          if (iI.gradient === II) {
            this._colorGradients.splice(JI, 1);
            break
          }
          JI++
        }
        return 0 === this._colorGradients.length && (this._colorCreation.process = RI, this._colorProcessing.process = vI), this
      }
      resetDrawCache() {
        if (this._drawWrappers) {
          for (const II of this._drawWrappers)
            if (II)
              for (const JI of II) JI?.dispose();
          this._drawWrappers = []
        }
      }
      _fetchR(II, JI, iI, pI, rI) {
        return rI[4 * (((II = .5 * Math.abs(II) + .5) * iI % iI | 0) + ((JI = .5 * Math.abs(JI) + .5) * pI % pI | 0) * iI)] / 255
      }
      _reset() {
        this._resetEffect()
      }
      _resetEffect() {
        this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayObject = null), this._createVertexBuffers()
      }
      _createVertexBuffers() {
        this._vertexBufferSize = this._useInstancing ? 10 : 12, this._isAnimationSheetEnabled && (this._vertexBufferSize += 1), this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexBufferSize += 3), this._useRampGradients && (this._vertexBufferSize += 4);
        const II = this._engine,
          JI = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
        this._vertexData = new Float32Array(this._capacity * JI), this._vertexBuffer = new EI.e(II, this._vertexData, !0, JI);
        let iI = 0;
        const pI = this._vertexBuffer.createVertexBuffer(EI.l.PositionKind, iI, 3, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[EI.l.PositionKind] = pI, iI += 3;
        const rI = this._vertexBuffer.createVertexBuffer(EI.l.ColorKind, iI, 4, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[EI.l.ColorKind] = rI, iI += 4;
        const mI = this._vertexBuffer.createVertexBuffer("angle", iI, 1, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.angle = mI, iI += 1;
        const gI = this._vertexBuffer.createVertexBuffer("size", iI, 2, this._vertexBufferSize, this._useInstancing);
        if (this._vertexBuffers.size = gI, iI += 2, this._isAnimationSheetEnabled) {
          const II = this._vertexBuffer.createVertexBuffer("cellIndex", iI, 1, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.cellIndex = II, iI += 1
        }
        if (!this._isBillboardBased || 8 === this.billboardMode || 9 === this.billboardMode) {
          const II = this._vertexBuffer.createVertexBuffer("direction", iI, 3, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.direction = II, iI += 3
        }
        if (this._useRampGradients) {
          const II = this._vertexBuffer.createVertexBuffer("remapData", iI, 4, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.remapData = II, iI += 4
        }
        let wI;
        if (this._useInstancing) {
          const JI = new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]);
          this._spriteBuffer = new EI.e(II, JI, !1, 2), wI = this._spriteBuffer.createVertexBuffer("offset", 0, 2)
        } else wI = this._vertexBuffer.createVertexBuffer("offset", iI, 2, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.offset = wI, this.resetDrawCache()
      }
      _createIndexBuffer() {
        if (this._useInstancing) return void(this._linesIndexBufferUseInstancing = this._engine.createIndexBuffer(new Uint32Array([0, 1, 1, 3, 3, 2, 2, 0, 0, 3])));
        const II = [],
          JI = [];
        let iI = 0;
        for (let pI = 0; pI < this._capacity; pI++) II.push(iI), II.push(iI + 1), II.push(iI + 2), II.push(iI), II.push(iI + 2), II.push(iI + 3), JI.push(iI, iI + 1, iI + 1, iI + 2, iI + 2, iI + 3, iI + 3, iI, iI, iI + 3), iI += 4;
        this._indexBuffer = this._engine.createIndexBuffer(II), this._linesIndexBuffer = this._engine.createIndexBuffer(JI)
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
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
        if (!this.targetStopDuration && this._hasTargetStopDurationDependantGradient()) throw "Particle system started with a targetStopDuration dependant gradient (eg. startSizeGradients) but no targetStopDuration set";
        if (II) return this.startDelay = II, void setTimeout((() => {
          this.start(0)
        }), II);
        if (this._started = !0, this._stopped = !1, this._actualFrame = 0, this._preStart(), this._emitRateGradients && (this._emitRateGradients.length > 0 && (this._currentEmitRateGradient = this._emitRateGradients[0], this._currentEmitRate1 = this._currentEmitRateGradient.getFactor(), this._currentEmitRate2 = this._currentEmitRate1), this._emitRateGradients.length > 1 && (this._currentEmitRate2 = this._emitRateGradients[1].getFactor())), this._startSizeGradients && (this._startSizeGradients.length > 0 && (this._currentStartSizeGradient = this._startSizeGradients[0], this._currentStartSize1 = this._currentStartSizeGradient.getFactor(), this._currentStartSize2 = this._currentStartSize1), this._startSizeGradients.length > 1 && (this._currentStartSize2 = this._startSizeGradients[1].getFactor())), this.preWarmCycles) {
          -1 !== this.emitter?.getClassName().indexOf("Mesh") && this.emitter.computeWorldMatrix(!0), this._scene?.updateTransformMatrix();
          const II = this.noiseTexture;
          if (II && II.onGeneratedObservable) II.onGeneratedObservable.addOnce((() => {
            setTimeout((() => {
              for (let JI = 0; JI < this.preWarmCycles; JI++) this.animate(!0), II.render()
            }))
          }));
          else
            for (let JI = 0; JI < this.preWarmCycles; JI++) this.animate(!0)
        }
        this.beginAnimationOnStart && this.animations && this.animations.length > 0 && this._scene && this._scene.beginAnimation(this, this.beginAnimationFrom, this.beginAnimationTo, this.beginAnimationLoop), this.onStartedObservable.notifyObservers(this)
      }
      stop() {
        let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._stopped || (this.onStoppedObservable.notifyObservers(this), this._stopped = !0, this._postStop(II))
      }
      _postStop(II) {}
      reset() {
        this._stockParticles.length = 0, this._particles.length = 0
      }
      _appendParticleVertex(II, JI, iI, pI) {
        let rI = II * this._vertexBufferSize;
        const EI = mI.p.pC[0].WU(this._scene?.floatingOriginOffset || mI.v.ZeroReadOnly);
        if (this._vertexData[rI++] = JI.position.x + this.worldOffset.x - EI.x, this._vertexData[rI++] = JI.position.y + this.worldOffset.y - EI.y, this._vertexData[rI++] = JI.position.z + this.worldOffset.z - EI.z, this._vertexData[rI++] = JI.color.r, this._vertexData[rI++] = JI.color.g, this._vertexData[rI++] = JI.color.b, this._vertexData[rI++] = JI.color.a, this._vertexData[rI++] = JI.angle, this._vertexData[rI++] = JI.scale.x * JI.size, this._vertexData[rI++] = JI.scale.y * JI.size, this._isAnimationSheetEnabled && (this._vertexData[rI++] = JI.cellIndex), this._isBillboardBased) 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexData[rI++] = JI.direction.x, this._vertexData[rI++] = JI.direction.y, this._vertexData[rI++] = JI.direction.z);
        else if (JI._properties.initialDirection) {
          let II = JI._properties.initialDirection;
          this.isLocal && (mI.v.TransformNormalToRef(II, this._emitterWorldMatrix, mI.p.pC[0]), II = mI.p.pC[0]), 0 === II.x && 0 === II.z && (II.x = .001), this._vertexData[rI++] = II.x, this._vertexData[rI++] = II.y, this._vertexData[rI++] = II.z
        } else {
          let II = JI.direction;
          this.isLocal && (mI.v.TransformNormalToRef(II, this._emitterWorldMatrix, mI.p.pC[0]), II = mI.p.pC[0]), 0 === II.x && 0 === II.z && (II.x = .001), this._vertexData[rI++] = II.x, this._vertexData[rI++] = II.y, this._vertexData[rI++] = II.z
        }
        this._useRampGradients && JI.remapData && (this._vertexData[rI++] = JI.remapData.x, this._vertexData[rI++] = JI.remapData.y, this._vertexData[rI++] = JI.remapData.z, this._vertexData[rI++] = JI.remapData.w), this._useInstancing || (this._isAnimationSheetEnabled && (0 === iI ? iI = this._epsilon : 1 === iI && (iI = 1 - this._epsilon), 0 === pI ? pI = this._epsilon : 1 === pI && (pI = 1 - this._epsilon)), this._vertexData[rI++] = iI, this._vertexData[rI] = pI)
      }
      _prepareParticle(II) {}
      _createNewOnes(II) {
        let JI;
        for (let iI = 0; iI < II && this._particles.length !== this._capacity; iI++) {
          JI = this._createParticle(), this._particles.push(JI);
          let II = this._createQueueStart;
          for (; II;) II.process(JI, this), II = II.nextItem;
          JI._inheritParticleInfoToSubEmitters()
        }
      }
      _update(II) {
        if (this._alive = this._particles.length > 0, this.emitter.position) {
          const II = this.emitter;
          this._emitterWorldMatrix = II.getWorldMatrix()
        } else {
          const II = this.emitter;
          this._emitterWorldMatrix = mI.e.Translation(II.x, II.y, II.z)
        }
        this._emitterWorldMatrix.invertToRef(this._emitterInverseWorldMatrix), this.updateFunction(this._particles), this._createNewOnes(II)
      }
      static _GetAttributeNamesOrOptions() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          iI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const pI = [EI.l.PositionKind, EI.l.ColorKind, "angle", "offset", "size"];
        return II && pI.push("cellIndex"), JI || pI.push("direction"), iI && pI.push("remapData"), pI
      }
      static _GetEffectCreationOptions() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          iI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const pI = ["invView", "view", "projection", "textureMask", "translationPivot", "eyePosition"];
        return (0, aI.d)(pI), II && pI.push("particlesInfos"), JI && pI.push("logarithmicDepthConstant"), iI && (pI.push("vFogInfos"), pI.push("vFogColor")), pI
      }
      fillDefines(II, JI) {
        let iI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._scene && ((0, aI.l)(this, this._scene, II), this.applyFog && this._scene.fogEnabled && 0 !== this._scene.fogMode && II.push("#define FOG")), this._isAnimationSheetEnabled && II.push("#define ANIMATESHEET"), this.useLogarithmicDepth && II.push("#define LOGARITHMICDEPTH"), JI === yI.BLENDMODE_MULTIPLY && II.push("#define BLENDMULTIPLYMODE"), this.isLocal && II.push("#define LOCAL"), this._useRampGradients && II.push("#define RAMPGRADIENT"), this._isBillboardBased) switch (II.push("#define BILLBOARD"), this.billboardMode) {
          case 2:
            II.push("#define BILLBOARDY");
            break;
          case 8:
          case 9:
            II.push("#define BILLBOARDSTRETCHED"), 9 === this.billboardMode && II.push("#define BILLBOARDSTRETCHED_LOCAL");
            break;
          case 7:
            II.push("#define BILLBOARDMODE_ALL")
        }
        iI && this._imageProcessingConfiguration && (this._imageProcessingConfiguration.prepareDefines(this._imageProcessingConfigurationDefines), II.push(this._imageProcessingConfigurationDefines.toString()))
      }
      fillUniformsAttributesAndSamplerNames(II, JI, iI) {
        JI.push(...WJ._GetAttributeNamesOrOptions(this._isAnimationSheetEnabled, this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode, this._useRampGradients)), II.push(...WJ._GetEffectCreationOptions(this._isAnimationSheetEnabled, this.useLogarithmicDepth, this.applyFog)), iI.push("diffuseSampler", "rampSampler"), this._imageProcessingConfiguration && ((0, YI.d)(II, this._imageProcessingConfigurationDefines), (0, YI.b)(iI, this._imageProcessingConfigurationDefines))
      }
      _getWrapper(II) {
        var JI;
        const iI = this._getCustomDrawWrapper(II);
        if (iI?.effect) return iI;
        const pI = [];
        this.fillDefines(pI, II);
        const mI = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          EI = bJ.b._PrepareStringDefines(mI, pI),
          gI = EI ? bJ.b.GetConfiguration(mI) : void 0;
        let wI = this._drawWrappers[mI];
        wI || (wI = this._drawWrappers[mI] = [], 0 === mI || this._renderPassObserver || (this._renderPassObserver = ((JI = this._engine)._onReleaseRenderPassObservable ?? (JI._onReleaseRenderPassObservable = new rI.c)).add((II => {
          const JI = this._drawWrappers[II];
          if (JI) {
            for (const II of JI) II?.dispose();
            delete this._drawWrappers[II]
          }
        }))));
        let MI = wI[II];
        MI || (MI = new dI.d(this._engine), MI.drawContext && (MI.drawContext.useInstancing = this._useInstancing), wI[II] = MI);
        const uI = pI.join("\n");
        if (MI.defines !== uI) {
          const II = [],
            JI = [],
            iI = [];
          this.fillUniformsAttributesAndSamplerNames(JI, II, iI), EI && (JI.push("cameraInfo", "objectId", "meshBlendTag", "geometryZeroAlphaDiscard"), this.isLocal && void 0 !== gI?.defines.PREPASS_LOCAL_POSITION_INDEX && JI.push("inverseEmitterWM", "geometryWorldOffset")), MI.setEffect(this._engine.createEffect("particles", {
            attributes: II,
            uniformsNames: JI,
            samplers: iI,
            defines: uI,
            shaderLanguage: this._shaderLanguage,
            multiTarget: EI,
            indexParameters: EI ? {
              buffersCount: gI?._mrtCount ?? 0
            } : void 0
          }, this._engine), uI)
        }
        return MI
      }
      _bindGeometryRendering(II) {
        const JI = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          iI = bJ.b.GetConfiguration(JI);
        if (!iI?._defines) return;
        II.setFloat("objectId", 0), II.setInt("meshBlendTag", 0);
        const pI = this._scene?.activeCamera;
        if (II.setFloat2("cameraInfo", pI?.minZ ?? 0, pI?.maxZ ?? 1), this.isLocal && void 0 !== iI.defines.PREPASS_LOCAL_POSITION_INDEX) {
          II.setMatrix("inverseEmitterWM", this._emitterInverseWorldMatrix);
          const JI = this.worldOffset.subtractToRef(this._scene?.floatingOriginOffset || mI.v.ZeroReadOnly, mI.p.pC[0]);
          II.setVector3("geometryWorldOffset", JI)
        }
      }
      animate() {
        let II, JI = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._started && !this.paused) {
          if (!JI && this._scene) {
            if (!this.isReady()) return;
            if (this._currentRenderId === this._scene.getFrameId()) return;
            this._currentRenderId = this._scene.getFrameId()
          }
          if (this._scaledUpdateSpeed = this.updateSpeed * (JI ? this.preWarmStepOffset : this._scene?.getAnimationRatio() || 1), this.manualEmitCount > -1) II = this.manualEmitCount, this._newPartsExcess = 0, this.manualEmitCount = 0;
          else {
            const JI = this._calculateEmitRate();
            II = JI * this._scaledUpdateSpeed | 0, this._newPartsExcess += JI * this._scaledUpdateSpeed - II
          }
          if (this._newPartsExcess > 1 && (II += this._newPartsExcess | 0, this._newPartsExcess -= this._newPartsExcess | 0), this._alive = !1, this._stopped ? II = 0 : (this._actualFrame += this._scaledUpdateSpeed, this.targetStopDuration && this._actualFrame >= this.targetStopDuration && this.stop()), this._update(II), this._stopped && (this._alive || (this._started = !1, this.onAnimationEnd && this.onAnimationEnd(), this.disposeOnStop && this._scene && this._scene._toBeDisposed.push(this))), !JI) {
            let II = 0;
            for (let JI = 0; JI < this._particles.length; JI++) {
              const iI = this._particles[JI];
              this._appendParticleVertices(II, iI), II += this._useInstancing ? 1 : 4
            }
            if (this._vertexBuffer)
              if (this._useFixedCapacityForSnapshot) {
                const II = this._vertexBufferSize * (this._useInstancing ? 1 : 4),
                  JI = this._particles.length;
                JI < this._fixedCapacityHighWaterMark && this._vertexData.fill(0, JI * II, this._fixedCapacityHighWaterMark * II), this._fixedCapacityHighWaterMark = JI, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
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
        const II = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
        this._vertexData.fill(0, 0, this._fixedCapacityHighWaterMark * II), this._fixedCapacityHighWaterMark = 0, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
      }
      _calculateEmitRate() {
        let II = this.emitRate;
        if (this._emitRateGradients && this._emitRateGradients.length > 0 && this.targetStopDuration) {
          const JI = this._actualFrame / this.targetStopDuration;
          pI.k.GetCurrentGradient(JI, this._emitRateGradients, ((JI, iI, pI) => {
            JI !== this._currentEmitRateGradient && (this._currentEmitRate1 = this._currentEmitRate2, this._currentEmitRate2 = iI.getFactor(), this._currentEmitRateGradient = JI), II = (0, eI.l)(this._currentEmitRate1, this._currentEmitRate2, pI)
          }))
        }
        return II
      }
      _appendParticleVertices(II, JI) {
        this._appendParticleVertex(II++, JI, 0, 0), this._useInstancing || (this._appendParticleVertex(II++, JI, 1, 0), this._appendParticleVertex(II++, JI, 1, 1), this._appendParticleVertex(II, JI, 0, 1))
      }
      rebuild() {
        this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._createIndexBuffer(), this._spriteBuffer?._rebuild(), this._createVertexBuffers(), this.resetDrawCache()
      }
      async _initShaderSourceAsync() {
        this._engine.isWebGPU && !WJ.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([iI.e(405).then((() => iI(69229))), iI.e(400).then((() => iI(69234)))])) : await Promise.all([iI.e(395).then((() => iI(69242))), Promise.all([iI.e(390), iI.e(727)]).then((() => iI(69248)))]), this._shadersLoaded = !0
      }
      isReady() {
        if (!this._shadersLoaded) return !1;
        if (!this.emitter || this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady() || !this.particleTexture || !this.particleTexture.isReady()) return !1;
        if (this.blendMode !== yI.BLENDMODE_MULTIPLYADD) {
          if (!this._getWrapper(this.blendMode).effect.isReady()) return !1
        } else {
          if (!this._getWrapper(yI.BLENDMODE_MULTIPLY).effect.isReady()) return !1;
          if (!this._getWrapper(yI.BLENDMODE_ADD).effect.isReady()) return !1
        }
        return !0
      }
      _render(II) {
        const JI = this._getWrapper(II),
          iI = JI.effect,
          pI = this._engine;
        pI.enableEffect(JI);
        const rI = this.defaultViewMatrix ?? this._scene.getViewMatrix();
        iI.setTexture("diffuseSampler", this.particleTexture), iI.setMatrix("view", rI);
        const EI = this.defaultProjectionMatrix ?? this._scene.getProjectionMatrix();
        if (iI.setMatrix("projection", EI), this._isAnimationSheetEnabled && this.particleTexture) {
          const II = this.particleTexture.getBaseSize();
          iI.setFloat3("particlesInfos", this.spriteCellWidth / II.width, this.spriteCellHeight / II.height, this.spriteCellWidth / II.width)
        }
        if (iI.setVector2("translationPivot", this.translationPivot), iI.setFloat4("textureMask", this.textureMask.r, this.textureMask.g, this.textureMask.b, this.textureMask.a), this._isBillboardBased && this._scene) {
          const II = this._scene.activeCamera;
          iI.setVector3("eyePosition", II.globalPosition)
        }
        this._rampGradientsTexture && (this._rampGradients && this._rampGradients.length || (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), iI.setTexture("rampSampler", this._rampGradientsTexture));
        const gI = iI.defines;
        this._scene && ((0, aI.h)(iI, this, this._scene), this.applyFog && (0, OI.h)(this._scene, void 0, iI)), gI.indexOf("#define BILLBOARDMODE_ALL") >= 0 && (rI.invertToRef(mI.p.Matrix[0]), iI.setMatrix("invView", mI.p.Matrix[0])), iI._multiTarget && this._bindGeometryRendering(iI), void 0 !== this._vertexArrayObject ? this._scene?.forceWireframe ? pI.bindBuffers(this._vertexBuffers, this._linesIndexBufferUseInstancing, iI) : (this._vertexArrayObject || (this._vertexArrayObject = this._engine.recordVertexArrayObject(this._vertexBuffers, this._indexBuffer, iI)), this._engine.bindVertexArrayObject(this._vertexArrayObject, this._indexBuffer)) : this._indexBuffer ? pI.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBuffer : this._indexBuffer, iI) : pI.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBufferUseInstancing : null, iI), this.useLogarithmicDepth && this._scene && (0, OI.n)(gI, iI, this._scene), this._imageProcessingConfiguration && !this._imageProcessingConfiguration.applyByPostProcess && this._imageProcessingConfiguration.bind(iI), this._setEngineBasedOnBlendMode(II), iI._multiTarget && bJ.b._BindZeroAlphaDiscard(pI, iI);
        let wI = !1;
        try {
          bJ.b._BindAttachmentsForEffect(pI, iI) && (this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.notifyObservers(iI), this._useInstancing ? this._scene?.forceWireframe ? pI.drawElementsType(6, 0, 10, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : pI.drawArraysType(7, 0, 4, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : this._scene?.forceWireframe ? pI.drawElementsType(1, 0, 10 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)) : pI.drawElementsType(0, 0, 6 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)), wI = !0)
        } finally {
          bJ.b._RestoreAttachments(pI)
        }
        return wI ? this._particles.length : 0
      }
      render() {
        if (!this.isReady() || !this._particles.length && !this._useFixedCapacityForSnapshot) return 0;
        const II = this._engine;
        let JI;
        return II.setState && (II.setState(!1), this.forceDepthWrite && II.setDepthWrite(!0)), JI = this.blendMode === yI.BLENDMODE_MULTIPLYADD ? this._render(yI.BLENDMODE_MULTIPLY) + this._render(yI.BLENDMODE_ADD) : this._render(this.blendMode), this._engine.unbindInstanceAttributes(), this._engine.setAlphaMode(0), JI
      }
      _onDispose() {}
      dispose() {
        let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          iI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this._engine._onReleaseRenderPassObservable?.remove(this._renderPassObserver), this._renderPassObserver = null, this.resetDrawCache(), this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._indexBuffer && (this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null), this._linesIndexBuffer && (this._engine._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null), this._linesIndexBufferUseInstancing && (this._engine._releaseBuffer(this._linesIndexBufferUseInstancing), this._linesIndexBufferUseInstancing = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayObject = null), II && this.particleTexture && (this.particleTexture.dispose(), this.particleTexture = null), II && this.noiseTexture && (this.noiseTexture.dispose(), this.noiseTexture = null), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._onDispose(JI, iI), this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.clear(), this._scene) {
          const II = this._scene.uC.indexOf(this);
          II > -1 && this._scene.uC.splice(II, 1), this._scene._activeParticleSystems.dispose()
        }
        this.y_.notifyObservers(this), this.y_.clear(), this.onStoppedObservable.clear(), this.onStartedObservable.clear(), this.reset(), this._isDisposed = !0
      }
    }
    WJ.ForceGLSL = !1;
    var GJ, jJ = iI(43627);
    ! function(II) {
      II[II.ATTACHED = 0] = "ATTACHED", II[II.END = 1] = "END"
    }(GJ || (GJ = {}));
    class oJ {
      constructor(II) {
        if (this.particleSystem = II, this.type = 1, this.inheritDirection = !1, this.inheritedVelocityAmount = 0, !II.emitter || !II.emitter.dispose) {
          const JI = (0, jJ.e)("BABYLON.AbstractMesh");
          II.emitter = new JI("SubemitterSystemEmitter", II.k_()), II._disposeEmitterOnDispose = !0
        }
      }
      clone() {
        let II = this.particleSystem.emitter;
        if (II) {
          if (II instanceof mI.v) II = II.clone();
          else if (-1 !== II.getClassName().indexOf("Mesh")) {
            II = new((0, jJ.e)("BABYLON.Mesh"))("", II.k_()), II.isVisible = !1
          }
        } else II = new mI.v;
        const JI = new oJ(this.particleSystem.clone(this.particleSystem.name, II));
        return JI.particleSystem.name += "Clone", JI.type = this.type, JI.inheritDirection = this.inheritDirection, JI.inheritedVelocityAmount = this.inheritedVelocityAmount, JI.particleSystem._disposeEmitterOnDispose = !0, JI.particleSystem.disposeOnStop = !0, JI
      }
      serialize() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const JI = {};
        return JI.type = this.type, JI.inheritDirection = this.inheritDirection, JI.inheritedVelocityAmount = this.inheritedVelocityAmount, JI.particleSystem = this.particleSystem.serialize(II), JI
      }
      static _ParseParticleSystem(II, JI, iI) {
        throw (0, fI.j)("ParseParticle")
      }
      static Parse(II, JI, iI) {
        const pI = II.particleSystem,
          rI = new oJ(oJ._ParseParticleSystem(pI, JI, iI, !0));
        return rI.type = II.type, rI.inheritDirection = II.inheritDirection, rI.inheritedVelocityAmount = II.inheritedVelocityAmount, rI.particleSystem._isSubEmitter = !0, rI
      }
      dispose() {
        this.particleSystem.dispose()
      }
    }
    var fJ = iI(43520),
      sJ = iI(43662);
    const tJ = () => {};
    class SJ {
      constructor() {
        this.particlePositionGenerator = tJ, this.particleDestinationGenerator = tJ, this.particleDirectionGenerator = tJ
      }
      startDirectionFunction(II, JI, iI, pI) {
        const rI = mI.p.pC[0];
        if (this.particleDirectionGenerator && this.particleDirectionGenerator !== tJ) this.particleDirectionGenerator(-1, iI, rI);
        else if (this.particleDestinationGenerator && this.particleDestinationGenerator !== tJ) {
          this.particleDestinationGenerator(-1, iI, rI);
          const II = mI.p.pC[1];
          rI.subtractToRef(iI.position, II), II.scaleToRef(1 / iI.lifeTime, rI)
        } else rI.set(0, 0, 0);
        pI ? JI.WU(rI) : mI.v.TransformNormalToRef(rI, II, JI)
      }
      startPositionFunction(II, JI, iI, pI) {
        const rI = mI.p.pC[0];
        this.particlePositionGenerator && this.particlePositionGenerator !== tJ ? this.particlePositionGenerator(-1, iI, rI) : rI.set(0, 0, 0), pI ? JI.WU(rI) : mI.v.TransformCoordinatesToRef(rI, II, JI)
      }
      clone() {
        const II = new SJ;
        return kI.b.DeepCopy(this, II), II
      }
      applyToShader(II) {}
      buildUniformLayout(II) {}
      getEffectDefines() {
        return "#define CUSTOMEMITTER"
      }
      getClassName() {
        return "CustomParticleEmitter"
      }
      serialize() {
        const II = {};
        return II.type = this.getClassName(), II.particlePositionGenerator = this.particlePositionGenerator, II.particleDestinationGenerator = this.particleDestinationGenerator, II
      }
      parse(II) {
        II.particlePositionGenerator && (this.particlePositionGenerator = II.particlePositionGenerator), II.particleDestinationGenerator && (this.particleDestinationGenerator = II.particleDestinationGenerator)
      }
    }
    const TJ = mI.v.Zero(),
      dJ = mI.v.Zero(),
      aJ = mI.v.Zero();
    class OJ {
      constructor() {
        this.strength = 0, this.position = mI.v.Zero()
      }
      _processParticle(II, JI) {
        this.position.subtractToRef(II.position, TJ);
        const iI = TJ.lengthSquared() + 1;
        TJ.normalize().scaleToRef(this.strength / iI, dJ), dJ.scaleToRef(JI._tempScaledUpdateSpeed, aJ), II.direction.addInPlace(aJ)
      }
      serialize() {
        return {
          position: this.position.NiI(),
          strength: this.strength
        }
      }
    }
    const YJ = ["level", "hasAlpha", "getAlphaFromRGB", "gammaSpace", "coordinatesIndex", "coordinatesMode", "wrapU", "wrapV", "wrapR", "anisotropicFilteringLevel", "uOffset", "vOffset", "uScale", "vScale", "uAng", "vAng", "wAng", "uRotationCenter", "vRotationCenter", "wRotationCenter"];
    class RJ extends WJ {
      constructor() {
        super(...arguments), this._disposeEmitterOnDispose = !1, this.doNotSerialize = !1, this.canStart = () => !0, this._flowMap = null, this._flowMapUpdate = null, this._source = null, this._blockReference = 0, this.flowMapStrength = 1, this._attractorUpdate = null, this.metadata = null, this._emitFromParticle = II => {
          if (!this._subEmitters || 0 === this._subEmitters.length) return;
          const JI = Math.floor(Math.random() * this._subEmitters.length);
          for (const iI of this._subEmitters[JI])
            if (1 === iI.type) {
              const JI = iI.clone();
              II._inheritParticleInfoToSubEmitter(JI), JI.particleSystem._rootParticleSystem = this, this.activeSubSystems.push(JI.particleSystem), JI.particleSystem.start()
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
      set flowMap(II) {
        this._flowMap !== II && (this._flowMap = II, this._flowMapUpdate && (VJ(this._flowMapUpdate), this._flowMapUpdate = null), II && (this._flowMapUpdate = {
          process: II => {
            const JI = this.k_()?.getTransformMatrix();
            this._flowMap._processParticle(II, this.flowMapStrength * this._tempScaledUpdateSpeed, JI)
          },
          previousItem: null,
          nextItem: null
        }, AJ(this._flowMapUpdate, this._directionProcessing)))
      }
      addAttractor(II) {
        super.addAttractor(II), 1 === this._attractors.length && (this._attractorUpdate = {
          process: II => {
            for (const JI of this._attractors) JI._processParticle(II, this)
          },
          previousItem: null,
          nextItem: null
        }, AJ(this._attractorUpdate, this._directionProcessing))
      }
      removeAttractor(II) {
        super.removeAttractor(II), 0 === this._attractors.length && this._attractorUpdate && VJ(this._attractorUpdate)
      }
      start() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
        this.canStart() && super.start(II)
      }
      _prepareSubEmitterInternalArray() {
        if (this._subEmitters = new Array, this.subEmitters)
          for (const II of this.subEmitters) II instanceof RJ ? this._subEmitters.push([new oJ(II)]) : II instanceof oJ ? this._subEmitters.push([II]) : II instanceof Array && this._subEmitters.push(II)
      }
      _stopSubEmitters() {
        if (this.activeSubSystems) {
          for (const II of this.activeSubSystems) II.stop(!0);
          this.activeSubSystems = []
        }
      }
      _removeFromRoot() {
        if (!this._rootParticleSystem) return;
        const II = this._rootParticleSystem.activeSubSystems.indexOf(this); - 1 !== II && this._rootParticleSystem.activeSubSystems.splice(II, 1), this._rootParticleSystem = null
      }
      _preStart() {
        this._prepareSubEmitterInternalArray(), this._subEmitters && 0 != this._subEmitters.length && (this.activeSubSystems = [])
      }
      _postStop(II) {
        II && this._stopSubEmitters()
      }
      _prepareParticle(II) {
        if (this._subEmitters && this._subEmitters.length > 0) {
          const JI = this._subEmitters[Math.floor(Math.random() * this._subEmitters.length)];
          II._properties.attachedSubEmitters = [];
          for (const iI of JI)
            if (0 === iI.type) {
              const JI = iI.clone();
              II._properties.attachedSubEmitters.push(JI), JI.particleSystem.start()
            }
        }
      }
      _onDispose() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._removeFromRoot(), this.subEmitters && !this._subEmitters && this._prepareSubEmitterInternalArray(), II && this.particles)
          for (const iI of this.particles)
            if (iI._properties.attachedSubEmitters)
              for (let II = iI._properties.attachedSubEmitters.length - 1; II >= 0; II -= 1) iI._properties.attachedSubEmitters[II].dispose();
        if (JI && this.activeSubSystems)
          for (let iI = this.activeSubSystems.length - 1; iI >= 0; iI -= 1) this.activeSubSystems[iI].dispose();
        if (this._subEmitters && this._subEmitters.length) {
          for (let II = 0; II < this._subEmitters.length; II++)
            for (const JI of this._subEmitters[II]) JI.dispose();
          this._subEmitters = [], this.subEmitters = []
        }
        this._disposeEmitterOnDispose && this.emitter && this.emitter.dispose && this.emitter.dispose(!0)
      }
      static _Parse(II, JI, iI, pI) {
        let rI;
        rI = iI instanceof fJ.d ? null : iI;
        const EI = (0, jJ.e)("BABYLON.Texture");
        if (EI && rI)
          if (II.texture) JI.particleTexture = EI.Parse(II.texture, rI, pI);
          else if (II.textureName) {
          const iI = II.textureSettings;
          if (JI.particleTexture = new EI(pI + II.textureName, rI, !1, void 0 === II.invertY || II.invertY, iI ? iI.samplingMode : void 0), JI.particleTexture.name = II.textureName, iI) {
            const II = JI.particleTexture;
            for (const JI of YJ) void 0 !== iI[JI] && (II[JI] = iI[JI])
          }
        }
        if (II.emitterId || 0 === II.emitterId || void 0 !== II.emitter ? (II.emitterId || 0 === II.emitterId) && rI ? (JI.emitter = rI.getLastMeshById(II.emitterId), JI.emitter || (JI.emitter = mI.v.Zero())) : JI.emitter = mI.v.FromArray(II.emitter) : JI.emitter = mI.v.Zero(), JI.isLocal = !!II.isLocal, void 0 !== II.renderingGroupId && (JI.renderingGroupId = II.renderingGroupId), void 0 !== II.isBillboardBased && (JI.isBillboardBased = II.isBillboardBased), void 0 !== II.billboardMode && (JI.billboardMode = II.billboardMode), void 0 !== II.useLogarithmicDepth && (JI.useLogarithmicDepth = II.useLogarithmicDepth), II.animations) {
          for (let iI = 0; iI < II.animations.length; iI++) {
            const pI = II.animations[iI],
              rI = (0, jJ.e)("BABYLON.Animation");
            rI && JI.animations.push(rI.Parse(pI))
          }
          JI.beginAnimationOnStart = II.beginAnimationOnStart, JI.beginAnimationFrom = II.beginAnimationFrom, JI.beginAnimationTo = II.beginAnimationTo, JI.beginAnimationLoop = II.beginAnimationLoop
        }
        if (II.autoAnimate && rI && rI.beginAnimation(JI, II.autoAnimateFrom, II.autoAnimateTo, II.autoAnimateLoop, II.autoAnimateSpeed || 1), JI.startDelay = 0 | II.startDelay, JI.minAngularSpeed = II.minAngularSpeed, JI.maxAngularSpeed = II.maxAngularSpeed, JI.minSize = II.minSize, JI.maxSize = II.maxSize, II.minScaleX && (JI.minScaleX = II.minScaleX, JI.maxScaleX = II.maxScaleX, JI.minScaleY = II.minScaleY, JI.maxScaleY = II.maxScaleY), void 0 !== II.preWarmCycles && (JI.preWarmCycles = II.preWarmCycles, JI.preWarmStepOffset = II.preWarmStepOffset), void 0 !== II.minInitialRotation && (JI.minInitialRotation = II.minInitialRotation, JI.maxInitialRotation = II.maxInitialRotation), JI.minLifeTime = II.minLifeTime, JI.maxLifeTime = II.maxLifeTime, JI.minEmitPower = II.minEmitPower, JI.maxEmitPower = II.maxEmitPower, JI.emitRate = II.emitRate, JI.gravity = mI.v.FromArray(II.gravity), II.noiseStrength && (JI.noiseStrength = mI.v.FromArray(II.noiseStrength)), JI.color1 = uI.e.FromArray(II.color1), JI.color2 = uI.e.FromArray(II.color2), JI.colorDead = uI.e.FromArray(II.colorDead), JI.updateSpeed = II.updateSpeed, JI.targetStopDuration = II.targetStopDuration, JI.blendMode = II.blendMode, II.colorGradients)
          for (const mI of II.colorGradients) JI.addColorGradient(mI.gradient, uI.e.FromArray(mI.color1), mI.color2 ? uI.e.FromArray(mI.color2) : void 0);
        if (II.rampGradients) {
          for (const iI of II.rampGradients) JI.addRampGradient(iI.gradient, uI.b.FromArray(iI.color));
          JI.useRampGradients = II.useRampGradients
        }
        if (II.colorRemapGradients)
          for (const mI of II.colorRemapGradients) JI.addColorRemapGradient(mI.gradient, void 0 !== mI.factor1 ? mI.factor1 : mI.factor, mI.factor2);
        if (II.alphaRemapGradients)
          for (const mI of II.alphaRemapGradients) JI.addAlphaRemapGradient(mI.gradient, void 0 !== mI.factor1 ? mI.factor1 : mI.factor, mI.factor2);
        if (II.sizeGradients)
          for (const mI of II.sizeGradients) JI.addSizeGradient(mI.gradient, void 0 !== mI.factor1 ? mI.factor1 : mI.factor, mI.factor2);
        if (II.angularSpeedGradients)
          for (const mI of II.angularSpeedGradients) JI.addAngularSpeedGradient(mI.gradient, void 0 !== mI.factor1 ? mI.factor1 : mI.factor, mI.factor2);
        if (II.velocityGradients)
          for (const mI of II.velocityGradients) JI.addVelocityGradient(mI.gradient, void 0 !== mI.factor1 ? mI.factor1 : mI.factor, mI.factor2);
        if (II.dragGradients)
          for (const mI of II.dragGradients) JI.addDragGradient(mI.gradient, void 0 !== mI.factor1 ? mI.factor1 : mI.factor, mI.factor2);
        if (II.emitRateGradients)
          for (const mI of II.emitRateGradients) JI.addEmitRateGradient(mI.gradient, void 0 !== mI.factor1 ? mI.factor1 : mI.factor, mI.factor2);
        if (II.startSizeGradients)
          for (const mI of II.startSizeGradients) JI.addStartSizeGradient(mI.gradient, void 0 !== mI.factor1 ? mI.factor1 : mI.factor, mI.factor2);
        if (II.lifeTimeGradients)
          for (const mI of II.lifeTimeGradients) JI.addLifeTimeGradient(mI.gradient, void 0 !== mI.factor1 ? mI.factor1 : mI.factor, mI.factor2);
        if (II.limitVelocityGradients) {
          for (const iI of II.limitVelocityGradients) JI.addLimitVelocityGradient(iI.gradient, void 0 !== iI.factor1 ? iI.factor1 : iI.factor, iI.factor2);
          JI.limitVelocityDamping = II.limitVelocityDamping
        }
        if (II.noiseTexture && rI) {
          const iI = (0, jJ.e)("BABYLON.ProceduralTexture");
          JI.noiseTexture = iI.Parse(II.noiseTexture, rI, pI)
        }
        let gI;
        if (II.particleEmitterType) {
          switch (II.particleEmitterType.type) {
            case "SphereParticleEmitter":
              gI = new LI;
              break;
            case "SphereDirectedParticleEmitter":
              gI = new XI;
              break;
            case "ConeEmitter":
            case "ConeParticleEmitter":
              gI = new hI;
              break;
            case "ConeDirectedParticleEmitter":
              gI = new ZI;
              break;
            case "CylinderParticleEmitter":
              gI = new HI;
              break;
            case "CylinderDirectedParticleEmitter":
              gI = new qI;
              break;
            case "HemisphericParticleEmitter":
              gI = new DI;
              break;
            case "PointParticleEmitter":
              gI = new PI;
              break;
            case "MeshParticleEmitter":
              gI = new KI;
              break;
            case "CustomParticleEmitter":
              gI = new SJ;
              break;
            default:
              gI = new xI.c
          }
          gI.parse(II.particleEmitterType, rI)
        } else gI = new xI.c, gI.parse(II, rI);
        JI.particleEmitterType = gI, JI.startSpriteCellID = II.startSpriteCellID, JI.endSpriteCellID = II.endSpriteCellID, JI.spriteCellLoop = II.spriteCellLoop ?? !0, JI.spriteCellWidth = II.spriteCellWidth, JI.spriteCellHeight = II.spriteCellHeight, JI.spriteCellChangeSpeed = II.spriteCellChangeSpeed, JI.spriteRandomStartCell = II.spriteRandomStartCell, JI.disposeOnStop = II.disposeOnStop ?? !1, JI.manualEmitCount = II.manualEmitCount ?? -1
      }
      static Parse(II, JI, iI) {
        let pI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          rI = arguments.length > 4 ? arguments[4] : void 0;
        const EI = II.name;
        let gI, wI, MI = null,
          xI = null;
        if (JI instanceof fJ.d ? gI = JI : (wI = JI, gI = wI.DH()), II.customShader && (0, fI.c)(gI.createEffectForParticles)) {
          xI = II.customShader;
          const JI = xI.shaderOptions.defines.length > 0 ? xI.shaderOptions.defines.join("\n") : "";
          MI = gI.createEffectForParticles(xI.shaderPath.fragmentElement, xI.shaderOptions.uniforms, xI.shaderOptions.samplers, JI)
        }
        const kI = new RJ(EI, rI || II.capacity, JI, MI, II.isAnimationSheetEnabled);
        if (kI.customShader = xI, kI._rootUrl = iI, II.id && (kI.id = II.id), II.subEmitters) {
          kI.subEmitters = [];
          for (const pI of II.subEmitters) {
            const II = [];
            for (const rI of pI) II.push(oJ.Parse(rI, JI, iI));
            kI.subEmitters.push(II)
          }
        }
        if (II.attractors)
          for (const uI of II.attractors) {
            const II = new OJ;
            II.position = mI.v.FromArray(uI.position), II.strength = uI.strength, kI.addAttractor(II)
          }
        return RJ._Parse(II, kI, JI, iI), II.textureMask && (kI.textureMask = uI.e.FromArray(II.textureMask)), II.worldOffset && (kI.worldOffset = mI.v.FromArray(II.worldOffset)), II.preventAutoStart && (kI.preventAutoStart = II.preventAutoStart), II.metadata && (kI.metadata = II.metadata), pI || kI.preventAutoStart || kI.start(), kI
      }
      serialize() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const JI = {};
        if (RJ._Serialize(JI, this, II), JI.textureMask = this.textureMask.NiI(), JI.customShader = this.customShader, JI.preventAutoStart = this.preventAutoStart, JI.worldOffset = this.worldOffset.NiI(), this.metadata && (JI.metadata = this.metadata), this.subEmitters) {
          JI.subEmitters = [], this._subEmitters || this._prepareSubEmitterInternalArray();
          for (const iI of this._subEmitters) {
            const pI = [];
            for (const JI of iI) JI.particleSystem.doNotSerialize || pI.push(JI.serialize(II));
            JI.subEmitters.push(pI)
          }
        }
        if (this._attractors && this._attractors.length) {
          JI.attractors = [];
          for (const II of this._attractors) JI.attractors.push(II.serialize())
        }
        return JI
      }
      static _Serialize(II, JI, iI) {
        if (II.name = JI.name, II.id = JI.id, II.capacity = JI.getCapacity(), II.disposeOnStop = JI.disposeOnStop, II.manualEmitCount = JI.manualEmitCount, JI.emitter.position) {
          const iI = JI.emitter;
          II.emitterId = iI.id
        } else {
          const iI = JI.emitter;
          II.emitter = iI.NiI()
        }
        if (JI.particleEmitterType && (II.particleEmitterType = JI.particleEmitterType.serialize()), JI.particleTexture)
          if (iI) II.texture = JI.particleTexture.serialize();
          else {
            const iI = JI.particleTexture;
            II.textureName = JI.particleTexture.name, II.invertY = !!iI._invertY;
            const pI = {};
            for (const II of YJ) pI[II] = iI[II];
            pI.samplingMode = iI.samplingMode, II.textureSettings = pI
          } II.isLocal = JI.isLocal, sJ.c.AppendSerializedAnimations(JI, II), II.beginAnimationOnStart = JI.beginAnimationOnStart, II.beginAnimationFrom = JI.beginAnimationFrom, II.beginAnimationTo = JI.beginAnimationTo, II.beginAnimationLoop = JI.beginAnimationLoop, II.startDelay = JI.startDelay, II.renderingGroupId = JI.renderingGroupId, II.isBillboardBased = JI.isBillboardBased, II.billboardMode = JI.billboardMode, II.minAngularSpeed = JI.minAngularSpeed, II.maxAngularSpeed = JI.maxAngularSpeed, II.minSize = JI.minSize, II.maxSize = JI.maxSize, II.minScaleX = JI.minScaleX, II.maxScaleX = JI.maxScaleX, II.minScaleY = JI.minScaleY, II.maxScaleY = JI.maxScaleY, II.minEmitPower = JI.minEmitPower, II.maxEmitPower = JI.maxEmitPower, II.minLifeTime = JI.minLifeTime, II.maxLifeTime = JI.maxLifeTime, II.emitRate = JI.emitRate, II.gravity = JI.gravity.NiI(), II.noiseStrength = JI.noiseStrength.NiI(), II.color1 = JI.color1.NiI(), II.color2 = JI.color2.NiI(), II.colorDead = JI.colorDead.NiI(), II.updateSpeed = JI.updateSpeed, II.targetStopDuration = JI.targetStopDuration, II.blendMode = JI.blendMode, II.preWarmCycles = JI.preWarmCycles, II.preWarmStepOffset = JI.preWarmStepOffset, II.minInitialRotation = JI.minInitialRotation, II.maxInitialRotation = JI.maxInitialRotation, II.startSpriteCellID = JI.startSpriteCellID, II.spriteCellLoop = JI.spriteCellLoop, II.endSpriteCellID = JI.endSpriteCellID, II.spriteCellChangeSpeed = JI.spriteCellChangeSpeed, II.spriteCellWidth = JI.spriteCellWidth, II.spriteCellHeight = JI.spriteCellHeight, II.spriteRandomStartCell = JI.spriteRandomStartCell, II.isAnimationSheetEnabled = JI.isAnimationSheetEnabled, II.useLogarithmicDepth = JI.useLogarithmicDepth;
        const pI = JI.getColorGradients();
        if (pI) {
          II.colorGradients = [];
          for (const JI of pI) {
            const iI = {
              gradient: JI.gradient,
              color1: JI.color1.NiI()
            };
            JI.color2 ? iI.color2 = JI.color2.NiI() : iI.color2 = JI.color1.NiI(), II.colorGradients.push(iI)
          }
        }
        const rI = JI.getRampGradients();
        if (rI) {
          II.rampGradients = [];
          for (const JI of rI) {
            const iI = {
              gradient: JI.gradient,
              color: JI.color.NiI()
            };
            II.rampGradients.push(iI)
          }
          II.useRampGradients = JI.useRampGradients
        }
        const mI = JI.getColorRemapGradients();
        if (mI) {
          II.colorRemapGradients = [];
          for (const JI of mI) {
            const iI = {
              gradient: JI.gradient,
              factor1: JI.factor1
            };
            void 0 !== JI.factor2 ? iI.factor2 = JI.factor2 : iI.factor2 = JI.factor1, II.colorRemapGradients.push(iI)
          }
        }
        const EI = JI.getAlphaRemapGradients();
        if (EI) {
          II.alphaRemapGradients = [];
          for (const JI of EI) {
            const iI = {
              gradient: JI.gradient,
              factor1: JI.factor1
            };
            void 0 !== JI.factor2 ? iI.factor2 = JI.factor2 : iI.factor2 = JI.factor1, II.alphaRemapGradients.push(iI)
          }
        }
        const gI = JI.getSizeGradients();
        if (gI) {
          II.sizeGradients = [];
          for (const JI of gI) {
            const iI = {
              gradient: JI.gradient,
              factor1: JI.factor1
            };
            void 0 !== JI.factor2 ? iI.factor2 = JI.factor2 : iI.factor2 = JI.factor1, II.sizeGradients.push(iI)
          }
        }
        const wI = JI.getAngularSpeedGradients();
        if (wI) {
          II.angularSpeedGradients = [];
          for (const JI of wI) {
            const iI = {
              gradient: JI.gradient,
              factor1: JI.factor1
            };
            void 0 !== JI.factor2 ? iI.factor2 = JI.factor2 : iI.factor2 = JI.factor1, II.angularSpeedGradients.push(iI)
          }
        }
        const MI = JI.getVelocityGradients();
        if (MI) {
          II.velocityGradients = [];
          for (const JI of MI) {
            const iI = {
              gradient: JI.gradient,
              factor1: JI.factor1
            };
            void 0 !== JI.factor2 ? iI.factor2 = JI.factor2 : iI.factor2 = JI.factor1, II.velocityGradients.push(iI)
          }
        }
        const uI = JI.getDragGradients();
        if (uI) {
          II.dragGradients = [];
          for (const JI of uI) {
            const iI = {
              gradient: JI.gradient,
              factor1: JI.factor1
            };
            void 0 !== JI.factor2 ? iI.factor2 = JI.factor2 : iI.factor2 = JI.factor1, II.dragGradients.push(iI)
          }
        }
        const xI = JI.getEmitRateGradients();
        if (xI) {
          II.emitRateGradients = [];
          for (const JI of xI) {
            const iI = {
              gradient: JI.gradient,
              factor1: JI.factor1
            };
            void 0 !== JI.factor2 ? iI.factor2 = JI.factor2 : iI.factor2 = JI.factor1, II.emitRateGradients.push(iI)
          }
        }
        const kI = JI.getStartSizeGradients();
        if (kI) {
          II.startSizeGradients = [];
          for (const JI of kI) {
            const iI = {
              gradient: JI.gradient,
              factor1: JI.factor1
            };
            void 0 !== JI.factor2 ? iI.factor2 = JI.factor2 : iI.factor2 = JI.factor1, II.startSizeGradients.push(iI)
          }
        }
        const eI = JI.getLifeTimeGradients();
        if (eI) {
          II.lifeTimeGradients = [];
          for (const JI of eI) {
            const iI = {
              gradient: JI.gradient,
              factor1: JI.factor1
            };
            void 0 !== JI.factor2 ? iI.factor2 = JI.factor2 : iI.factor2 = JI.factor1, II.lifeTimeGradients.push(iI)
          }
        }
        const PI = JI.getLimitVelocityGradients();
        if (PI) {
          II.limitVelocityGradients = [];
          for (const JI of PI) {
            const iI = {
              gradient: JI.gradient,
              factor1: JI.factor1
            };
            void 0 !== JI.factor2 ? iI.factor2 = JI.factor2 : iI.factor2 = JI.factor1, II.limitVelocityGradients.push(iI)
          }
          II.limitVelocityDamping = JI.limitVelocityDamping
        }
        JI.noiseTexture && (II.noiseTexture = JI.noiseTexture.serialize())
      }
      clone(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const pI = {
          ...this._customWrappers
        };
        let rI = null;
        const mI = this._engine;
        if ((0, fI.c)(mI.createEffectForParticles) && null != this.customShader) {
          rI = this.customShader;
          const II = rI.shaderOptions.defines.length > 0 ? rI.shaderOptions.defines.join("\n") : "",
            JI = mI.createEffectForParticles(rI.shaderPath.fragmentElement, rI.shaderOptions.uniforms, rI.shaderOptions.samplers, II);
          pI[0] ? pI[0].effect = JI : this.setCustomEffect(JI, 0)
        }
        const EI = this.serialize(iI),
          gI = !1 === iI && this.particleTexture ? this.particleTexture.clone() : null;
        gI && (EI.textureName = void 0);
        const wI = RJ.Parse(EI, this._scene || this._engine, this._rootUrl);
        return wI.name = II, wI.customShader = rI, wI._customWrappers = pI, gI && (wI.particleTexture = gI), void 0 === JI && (JI = this.emitter), this.noiseTexture && (wI.noiseTexture = this.noiseTexture.clone()), wI.emitter = JI, this.preventAutoStart || wI.start(), wI
      }
    }
    RJ.BILLBOARDMODE_Y = 2, RJ.BILLBOARDMODE_ALL = 7, RJ.BILLBOARDMODE_STRETCHED = 8, RJ.BILLBOARDMODE_STRETCHED_LOCAL = 9;
    let QJ = !1;
    QJ || (QJ = !0, oJ._ParseParticleSystem = RJ.Parse)
  },
  66740: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      SkyMaterial: () => qI,
      _MaxColorValueForRenderTarget: () => HI
    });
    var pI = iI(43640),
      rI = iI(43642),
      mI = iI(43662),
      EI = iI(44021),
      gI = iI(43928),
      wI = iI(43987),
      MI = iI(66715),
      uI = iI(46204),
      xI = iI(43726),
      kI = iI(43627),
      eI = iI(44002),
      PI = iI(43991),
      DI = iI(43978),
      LI = iI(43970);
    class XI extends gI.e {
      constructor() {
        super(), this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.VERTEXCOLOR = !1, this.VERTEXALPHA = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.SKIPFINALCOLORCLAMP = !1, this.DITHER = !1, this.LOGARITHMICDEPTH = !1, this.SKY_RAW_HDR_OUTPUT = !1, this.rebuild()
      }
    }

    function HI(II) {
      switch (II) {
        case MI.c.TEXTURETYPE_HALF_FLOAT:
          return 65504;
        case MI.c.TEXTURETYPE_FLOAT:
          return 3e38;
        default:
          return 1
      }
    }
    let qI = (() => {
      var II;
      let JI, gI, MI, kI, qI, hI, ZI, KI, yI, cI, nI, CI, FI, NI, AI, VI = wI.e,
        bI = [],
        WI = [],
        GI = [],
        jI = [],
        oI = [],
        fI = [],
        sI = [],
        tI = [],
        SI = [],
        TI = [],
        dI = [],
        aI = [],
        OI = [],
        YI = [],
        RI = [],
        QI = [],
        UI = [],
        lI = [],
        vI = [],
        zI = [],
        BI = [],
        IJ = [],
        JJ = [],
        iJ = [],
        pJ = [],
        rJ = [],
        mJ = [],
        EJ = [],
        gJ = [],
        wJ = [];
      return II = class extends VI {
        constructor(II, JI) {
          super(II, JI, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.luminance = (0, pI.i)(this, bI, 1), this.turbidity = ((0, pI.i)(this, WI), (0, pI.i)(this, GI, 10)), this.rayleigh = ((0, pI.i)(this, jI), (0, pI.i)(this, oI, 2)), this.mieCoefficient = ((0, pI.i)(this, fI), (0, pI.i)(this, sI, .005)), this.mieDirectionalG = ((0, pI.i)(this, tI), (0, pI.i)(this, SI, .8)), this.distance = ((0, pI.i)(this, TI), (0, pI.i)(this, dI, 500)), this.inclination = ((0, pI.i)(this, aI), (0, pI.i)(this, OI, .49)), this.azimuth = ((0, pI.i)(this, YI), (0, pI.i)(this, RI, .25)), this.sunPosition = ((0, pI.i)(this, QI), (0, pI.i)(this, UI, new EI.j(0, 100, 0))), this.useSunPosition = ((0, pI.i)(this, lI), (0, pI.i)(this, vI, !1)), this.cameraOffset = ((0, pI.i)(this, zI), (0, pI.i)(this, BI, EI.j.Zero())), this.up = ((0, pI.i)(this, IJ), (0, pI.i)(this, JJ, EI.j.Up())), this.dithering = ((0, pI.i)(this, iJ), (0, pI.i)(this, pJ, !1)), this.rawHdrOutput = ((0, pI.i)(this, rJ), (0, pI.i)(this, mJ, !1)), this.cloudiness = ((0, pI.i)(this, EJ), (0, pI.i)(this, gJ, 0)), this._cameraPosition = ((0, pI.i)(this, wJ), EI.j.Zero()), this._skyOrientation = new EI.e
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
        isReadyForSubMesh(JI, iI) {
          const pI = iI._drawWrapper;
          if (this.isFrozen && pI.effect && pI._wasPreviouslyReady) return !0;
          iI.materialDefines || (iI.materialDefines = new XI);
          const rI = iI.materialDefines,
            mI = this.k_();
          if (this._isReadyForSubMesh(iI)) return !0;
          if ((0, LI.cb)(JI, mI, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, !1, rI, void 0, void 0, void 0, this._isVertexOutputInvariant), (0, LI.O)(JI, rI, !0, !1), rI.IMAGEPROCESSINGPOSTPROCESS !== mI.imageProcessingConfiguration.applyByPostProcess && rI.markAsMiscDirty(), rI.DITHER !== this.dithering && rI.markAsMiscDirty(), rI.SKY_RAW_HDR_OUTPUT !== this.rawHdrOutput && rI.markAsMiscDirty(), rI.isDirty) {
            rI.markAsProcessed(), mI.resetCachedMaterial();
            const JI = new PI.c;
            rI.FOG && JI.addFallback(1, "FOG"), rI.IMAGEPROCESSINGPOSTPROCESS = mI.imageProcessingConfiguration.applyByPostProcess, rI.DITHER = this.dithering, rI.SKY_RAW_HDR_OUTPUT = this.rawHdrOutput;
            const pI = [uI.d.PositionKind];
            rI.VERTEXCOLOR && pI.push(uI.d.ColorKind);
            const EI = "sky",
              gI = ["world", "viewProjection", "view", "vFogInfos", "vFogColor", "logarithmicDepthConstant", "pointSize", "luminance", "turbidity", "rayleigh", "mieCoefficient", "mieDirectionalG", "sunPosition", "cameraPosition", "cameraOffset", "up", "cloudiness", "maxColorValue"];
            (0, DI.d)(gI);
            const wI = rI.toString();
            iI.setEffect(mI.DH().createEffect(EI, {
              attributes: pI,
              uniformsNames: gI,
              uniformBuffersNames: [],
              samplers: [],
              defines: wI,
              fallbacks: JI,
              onCompiled: this.onCompiled,
              onError: this.onError,
              shaderLanguage: this._shaderLanguage,
              extraInitializationsAsync: II._ShaderLoader.getLoadCallback(this._shaderLanguage)
            }, mI.DH()), rI, this._materialContext)
          }
          return !(!iI.effect || !iI.effect.isReady()) && (rI._renderId = mI.getRenderId(), pI._wasPreviouslyReady = !0, !0)
        }
        bindForSubMesh(II, JI, iI) {
          const pI = this.k_(),
            rI = iI.materialDefines;
          if (!rI) return;
          const mI = iI.effect;
          if (!mI) return;
          this._activeEffect = mI, this.bindOnlyWorldMatrix(II), this._activeEffect.setMatrix("viewProjection", pI.getTransformMatrix()), this._mustRebind(pI, mI, iI) && ((0, DI.h)(mI, this, pI), this.pointsCloud && this._activeEffect.setFloat("pointSize", this.pointSize), this._useLogarithmicDepth && (0, LI.n)(rI, mI, pI)), pI.fogEnabled && JI.applyFog && pI.fogMode !== xI.e.FOGMODE_NONE && this._activeEffect.setMatrix("view", pI.getViewMatrix()), (0, LI.h)(pI, JI, this._activeEffect, this.rawHdrOutput);
          const gI = pI.activeCamera;
          if (gI) {
            const II = gI.getWorldMatrix();
            this._cameraPosition.x = II.m[12], this._cameraPosition.y = II.m[13], this._cameraPosition.z = II.m[14], this._activeEffect.setVector3("cameraPosition", EI.h.pC[0].WU(this._cameraPosition).LpI(pI.floatingOriginOffset))
          }
          if (this._activeEffect.setVector3("cameraOffset", this.cameraOffset), this._activeEffect.setVector3("up", this.up), (this.rawHdrOutput || this.luminance > 0) && this._activeEffect.setFloat("luminance", this.luminance), this._activeEffect.setFloat("turbidity", this.turbidity), this._activeEffect.setFloat("rayleigh", this.rayleigh), this._activeEffect.setFloat("mieCoefficient", this.mieCoefficient), this._activeEffect.setFloat("mieDirectionalG", this.mieDirectionalG), this._activeEffect.setFloat("cloudiness", this.cloudiness), this.rawHdrOutput) {
            const II = pI.DH()._currentRenderTarget;
            this._activeEffect.setFloat("maxColorValue", HI(II?.texture?.type))
          }
          if (!this.useSunPosition) {
            const II = Math.PI * (this.inclination - .5),
              JI = 2 * Math.PI * (this.azimuth - .5);
            this.sunPosition.x = this.distance * Math.cos(JI) * Math.cos(II), this.sunPosition.y = this.distance * Math.sin(-II), this.sunPosition.z = this.distance * Math.sin(JI) * Math.cos(II), EI.e.FromUnitVectorsToRef(EI.j.UpReadOnly, this.up, this._skyOrientation), this.sunPosition.rotateByQuaternionToRef(this._skyOrientation, this.sunPosition)
          }
          this._activeEffect.setVector3("sunPosition", this.sunPosition), this._afterBind(JI, this._activeEffect, iI)
        }
        getAnimatables() {
          return []
        }
        dispose(II) {
          super.dispose(II)
        }
        clone(JI) {
          return mI.c.Clone((() => new II(JI, this.k_())), this)
        }
        serialize() {
          const II = super.serialize();
          return II.customType = "BABYLON.SkyMaterial", II
        }
        getClassName() {
          return "SkyMaterial"
        }
        static Parse(JI, iI, pI) {
          return mI.c.Parse((() => new II(JI.name, iI)), JI, iI, pI)
        }
      }, (() => {
        const iI = "function" === typeof Symbol && Symbol.metadata ? Object.create(VI[Symbol.metadata] ?? null) : void 0;
        JI = [(0, rI.L)()], gI = [(0, rI.L)()], MI = [(0, rI.L)()], kI = [(0, rI.L)()], qI = [(0, rI.L)()], hI = [(0, rI.L)()], ZI = [(0, rI.L)()], KI = [(0, rI.L)()], yI = [(0, rI.J)()], cI = [(0, rI.L)()], nI = [(0, rI.J)()], CI = [(0, rI.J)()], FI = [(0, rI.L)()], NI = [(0, rI.L)()], AI = [(0, rI.L)()], (0, pI.g)(null, null, JI, {
          kind: "field",
          name: "luminance",
          static: !1,
          private: !1,
          access: {
            has: II => "luminance" in II,
            get: II => II.luminance,
            set: (II, JI) => {
              II.luminance = JI
            }
          },
          metadata: iI
        }, bI, WI), (0, pI.g)(null, null, gI, {
          kind: "field",
          name: "turbidity",
          static: !1,
          private: !1,
          access: {
            has: II => "turbidity" in II,
            get: II => II.turbidity,
            set: (II, JI) => {
              II.turbidity = JI
            }
          },
          metadata: iI
        }, GI, jI), (0, pI.g)(null, null, MI, {
          kind: "field",
          name: "rayleigh",
          static: !1,
          private: !1,
          access: {
            has: II => "rayleigh" in II,
            get: II => II.rayleigh,
            set: (II, JI) => {
              II.rayleigh = JI
            }
          },
          metadata: iI
        }, oI, fI), (0, pI.g)(null, null, kI, {
          kind: "field",
          name: "mieCoefficient",
          static: !1,
          private: !1,
          access: {
            has: II => "mieCoefficient" in II,
            get: II => II.mieCoefficient,
            set: (II, JI) => {
              II.mieCoefficient = JI
            }
          },
          metadata: iI
        }, sI, tI), (0, pI.g)(null, null, qI, {
          kind: "field",
          name: "mieDirectionalG",
          static: !1,
          private: !1,
          access: {
            has: II => "mieDirectionalG" in II,
            get: II => II.mieDirectionalG,
            set: (II, JI) => {
              II.mieDirectionalG = JI
            }
          },
          metadata: iI
        }, SI, TI), (0, pI.g)(null, null, hI, {
          kind: "field",
          name: "distance",
          static: !1,
          private: !1,
          access: {
            has: II => "distance" in II,
            get: II => II.distance,
            set: (II, JI) => {
              II.distance = JI
            }
          },
          metadata: iI
        }, dI, aI), (0, pI.g)(null, null, ZI, {
          kind: "field",
          name: "inclination",
          static: !1,
          private: !1,
          access: {
            has: II => "inclination" in II,
            get: II => II.inclination,
            set: (II, JI) => {
              II.inclination = JI
            }
          },
          metadata: iI
        }, OI, YI), (0, pI.g)(null, null, KI, {
          kind: "field",
          name: "azimuth",
          static: !1,
          private: !1,
          access: {
            has: II => "azimuth" in II,
            get: II => II.azimuth,
            set: (II, JI) => {
              II.azimuth = JI
            }
          },
          metadata: iI
        }, RI, QI), (0, pI.g)(null, null, yI, {
          kind: "field",
          name: "sunPosition",
          static: !1,
          private: !1,
          access: {
            has: II => "sunPosition" in II,
            get: II => II.sunPosition,
            set: (II, JI) => {
              II.sunPosition = JI
            }
          },
          metadata: iI
        }, UI, lI), (0, pI.g)(null, null, cI, {
          kind: "field",
          name: "useSunPosition",
          static: !1,
          private: !1,
          access: {
            has: II => "useSunPosition" in II,
            get: II => II.useSunPosition,
            set: (II, JI) => {
              II.useSunPosition = JI
            }
          },
          metadata: iI
        }, vI, zI), (0, pI.g)(null, null, nI, {
          kind: "field",
          name: "cameraOffset",
          static: !1,
          private: !1,
          access: {
            has: II => "cameraOffset" in II,
            get: II => II.cameraOffset,
            set: (II, JI) => {
              II.cameraOffset = JI
            }
          },
          metadata: iI
        }, BI, IJ), (0, pI.g)(null, null, CI, {
          kind: "field",
          name: "up",
          static: !1,
          private: !1,
          access: {
            has: II => "up" in II,
            get: II => II.up,
            set: (II, JI) => {
              II.up = JI
            }
          },
          metadata: iI
        }, JJ, iJ), (0, pI.g)(null, null, FI, {
          kind: "field",
          name: "dithering",
          static: !1,
          private: !1,
          access: {
            has: II => "dithering" in II,
            get: II => II.dithering,
            set: (II, JI) => {
              II.dithering = JI
            }
          },
          metadata: iI
        }, pJ, rJ), (0, pI.g)(null, null, NI, {
          kind: "field",
          name: "rawHdrOutput",
          static: !1,
          private: !1,
          access: {
            has: II => "rawHdrOutput" in II,
            get: II => II.rawHdrOutput,
            set: (II, JI) => {
              II.rawHdrOutput = JI
            }
          },
          metadata: iI
        }, mJ, EJ), (0, pI.g)(null, null, AI, {
          kind: "field",
          name: "cloudiness",
          static: !1,
          private: !1,
          access: {
            has: II => "cloudiness" in II,
            get: II => II.cloudiness,
            set: (II, JI) => {
              II.cloudiness = JI
            }
          },
          metadata: iI
        }, gJ, wJ), iI && Object.defineProperty(II, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: iI
        })
      })(), II._ShaderLoader = new eI.b((() => [iI.e(396).then((() => iI(69251))), iI.e(391).then((() => iI(69258)))]), (() => [iI.e(406).then((() => iI(69262))), iI.e(401).then((() => iI(69267)))])), II
    })();
    (0, kI.g)("BABYLON.SkyMaterial", qI)
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);