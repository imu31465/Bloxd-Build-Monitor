export const id = 303;
export const ids = [303];
export const modules = {
  56508: (II, RI, sI) => {
    sI.d(RI, {
      d: () => TI
    });
    var WI = sI(43738),
      QI = sI(56512);
    class TI {
      constructor(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.maxDepth = sI, this.WOI = [], this._maxBlockCapacity = RI || 64, this._selectionContent = new WI.d(1024), this._creationFunc = II
      }
      update(II, RI, sI) {
        QI.b._CreateBlocks(II, RI, sI, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
      }
      MeI(II) {
        for (let RI = 0; RI < this.blocks.length; RI++) {
          this.blocks[RI].addEntry(II)
        }
      }
      lG(II) {
        for (let RI = 0; RI < this.blocks.length; RI++) {
          this.blocks[RI].removeEntry(II)
        }
      }
      select(II, RI) {
        this._selectionContent.reset();
        for (let sI = 0; sI < this.blocks.length; sI++) {
          this.blocks[sI].select(II, this._selectionContent, RI)
        }
        return RI ? this._selectionContent.concat(this.WOI) : this._selectionContent.concatWithNoDuplicate(this.WOI), this._selectionContent
      }
      intersects(II, RI, sI) {
        this._selectionContent.reset();
        for (let WI = 0; WI < this.blocks.length; WI++) {
          this.blocks[WI].intersects(II, RI, this._selectionContent, sI)
        }
        return sI ? this._selectionContent.concat(this.WOI) : this._selectionContent.concatWithNoDuplicate(this.WOI), this._selectionContent
      }
      intersectsRay(II) {
        this._selectionContent.reset();
        for (let RI = 0; RI < this.blocks.length; RI++) {
          this.blocks[RI].intersectsRay(II, this._selectionContent)
        }
        return this._selectionContent.concatWithNoDuplicate(this.WOI), this._selectionContent
      }
    }
    TI.CreationFuncForMeshes = (II, RI) => {
      const sI = II.kN();
      !II.isBlocked && sI.boundingBox.intersectsMinMax(RI.aMI, RI.NMI) && RI.entries.push(II)
    }, TI.CreationFuncForSubMeshes = (II, RI) => {
      II.kN().boundingBox.intersectsMinMax(RI.aMI, RI.NMI) && RI.entries.push(II)
    }
  },
  56512: (II, RI, sI) => {
    sI.d(RI, {
      b: () => TI
    });
    var WI = sI(40244),
      QI = sI(43954);
    class TI {
      constructor(II, RI, sI, WI, QI, TI) {
        this.entries = [], this.QOI = new Array, this._capacity = sI, this._depth = WI, this._maxDepth = QI, this._creationFunc = TI, this._minPoint = II, this._maxPoint = RI, this.QOI.push(II.clone()), this.QOI.push(RI.clone()), this.QOI.push(II.clone()), this.QOI[2].x = RI.x, this.QOI.push(II.clone()), this.QOI[3].y = RI.y, this.QOI.push(II.clone()), this.QOI[4].z = RI.z, this.QOI.push(RI.clone()), this.QOI[5].z = II.z, this.QOI.push(RI.clone()), this.QOI[6].x = II.x, this.QOI.push(RI.clone()), this.QOI[7].y = II.y
      }
      get capacity() {
        return this._capacity
      }
      get aMI() {
        return this._minPoint
      }
      get NMI() {
        return this._maxPoint
      }
      addEntry(II) {
        if (this.blocks)
          for (let RI = 0; RI < this.blocks.length; RI++) {
            this.blocks[RI].addEntry(II)
          } else this._creationFunc(II, this), this.entries.length > this.capacity && this._depth < this._maxDepth && this.createInnerBlocks()
      }
      removeEntry(II) {
        if (this.blocks) {
          for (let RI = 0; RI < this.blocks.length; RI++) {
            this.blocks[RI].removeEntry(II)
          }
          return
        }
        const RI = this.entries.indexOf(II);
        RI > -1 && this.entries.splice(RI, 1)
      }
      addEntries(II) {
        for (let RI = 0; RI < II.length; RI++) {
          const sI = II[RI];
          this.addEntry(sI)
        }
      }
      select(II, RI, sI) {
        if (QI.d.IsInFrustum(this.QOI, II)) {
          if (this.blocks) {
            for (let WI = 0; WI < this.blocks.length; WI++) {
              this.blocks[WI].select(II, RI, sI)
            }
            return
          }
          sI ? RI.concat(this.entries) : RI.concatWithNoDuplicate(this.entries)
        }
      }
      intersects(II, RI, sI, WI) {
        if (QI.d.IntersectsSphere(this._minPoint, this._maxPoint, II, RI)) {
          if (this.blocks) {
            for (let QI = 0; QI < this.blocks.length; QI++) {
              this.blocks[QI].intersects(II, RI, sI, WI)
            }
            return
          }
          WI ? sI.concat(this.entries) : sI.concatWithNoDuplicate(this.entries)
        }
      }
      intersectsRay(II, RI) {
        if (II.intersectsBoxMinMax(this._minPoint, this._maxPoint)) {
          if (this.blocks) {
            for (let sI = 0; sI < this.blocks.length; sI++) {
              this.blocks[sI].intersectsRay(II, RI)
            }
            return
          }
          RI.concatWithNoDuplicate(this.entries)
        }
      }
      createInnerBlocks() {
        TI._CreateBlocks(this._minPoint, this._maxPoint, this.entries, this._capacity, this._depth, this._maxDepth, this, this._creationFunc), this.entries.splice(0)
      }
      static _CreateBlocks(II, RI, sI, QI, eI, gI, MI, OI) {
        MI.blocks = new Array;
        const lI = new WI.n((RI.x - II.x) / 2, (RI.y - II.y) / 2, (RI.z - II.z) / 2);
        for (let WI = 0; WI < 2; WI++)
          for (let RI = 0; RI < 2; RI++)
            for (let AI = 0; AI < 2; AI++) {
              const cI = II.add(lI.multiplyByFloats(WI, RI, AI)),
                zI = II.add(lI.multiplyByFloats(WI + 1, RI + 1, AI + 1)),
                JI = new TI(cI, zI, QI, eI + 1, gI, OI);
              JI.addEntries(sI), MI.blocks.push(JI)
            }
      }
    }
  },
  56521: (II, RI, sI) => {
    sI.d(RI, {
      e: () => lI
    });
    var WI = sI(43714),
      QI = sI(40244),
      TI = sI(44083),
      eI = sI(56462),
      gI = sI(43805),
      MI = sI(40261),
      OI = sI(56508);
    class lI {
      constructor(II) {
        this.name = gI.e.NAME_OCTREE, this.checksIsEnabled = !0, this._tempRay = new eI.A(QI.n.Zero(), new QI.n(1, 1, 1)), (II = II || MI.e.LastCreatedScene) && (this.Uq = II, this.Uq.getActiveMeshCandidates = () => this.getActiveMeshCandidates(), this.Uq.getActiveSubMeshCandidates = II => this.getActiveSubMeshCandidates(II), this.Uq.getCollidingSubMeshCandidates = (II, RI) => this.getCollidingSubMeshCandidates(II, RI), this.Uq.getIntersectingSubMeshCandidates = (II, RI) => this.getIntersectingSubMeshCandidates(II, RI))
      }
      register() {
        this.Uq.onMeshRemovedObservable.add((II => {
          const RI = this.Uq.selectionOctree;
          if (void 0 !== RI && null !== RI) {
            const sI = RI.WOI.indexOf(II); - 1 !== sI && RI.WOI.splice(sI, 1)
          }
        })), this.Uq.onMeshImportedObservable.add((II => {
          const RI = this.Uq.selectionOctree;
          void 0 !== RI && null !== RI && RI.MeI(II)
        }))
      }
      getActiveMeshCandidates() {
        return this.Uq.lOI?.select(this.Uq.frustumPlanes) || this.Uq._getDefaultMeshCandidates()
      }
      getActiveSubMeshCandidates(II) {
        if (II._submeshesOctree && II.useOctreeForRenderingSelection) {
          return II._submeshesOctree.select(this.Uq.frustumPlanes)
        }
        return this.Uq._getDefaultSubMeshCandidates(II)
      }
      getIntersectingSubMeshCandidates(II, RI) {
        if (II._submeshesOctree && II.useOctreeForPicking) {
          eI.A.TransformToRef(RI, II.getWorldMatrix(), this._tempRay);
          return II._submeshesOctree.intersectsRay(this._tempRay)
        }
        return this.Uq._getDefaultSubMeshCandidates(II)
      }
      getCollidingSubMeshCandidates(II, RI) {
        if (II._submeshesOctree && II.useOctreeForCollisions) {
          const sI = RI._velocityWorldLength + Math.max(RI._radius.x, RI._radius.y, RI._radius.z);
          return II._submeshesOctree.intersects(RI._basePointWorld, sI)
        }
        return this.Uq._getDefaultSubMeshCandidates(II)
      }
      rebuild() {}
      dispose() {}
    }
    let AI = !1;
    AI || (AI = !0, WI.g.prototype.createOrUpdateSelectionOctree = function() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2,
        sI = this._getComponent(gI.e.NAME_OCTREE);
      sI || (sI = new lI(this), this.fTI(sI)), this.lOI || (this.lOI = new OI.d(OI.d.CreationFuncForMeshes, II, RI));
      const WI = this.getWorldExtends();
      return this.lOI.update(WI.min, WI.max, this.meshes), this.lOI
    }, Object.defineProperty(WI.g.prototype, "selectionOctree", {
      get: function() {
        return this.lOI
      },
      enumerable: !0,
      configurable: !0
    }), TI.b.prototype.createOrUpdateSubmeshesOctree = function() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
      const sI = this.rU();
      let WI = sI._getComponent(gI.e.NAME_OCTREE);
      WI || (WI = new lI(sI), sI.fTI(WI)), this._submeshesOctree || (this._submeshesOctree = new OI.d(OI.d.CreationFuncForSubMeshes, II, RI)), this.computeWorldMatrix(!0);
      const QI = this.kN().boundingBox;
      return this._submeshesOctree.update(QI.minimumWorld, QI.maximumWorld, this.HZ), this._submeshesOctree
    })
  },
  56462: (II, RI, sI) => {
    sI.d(RI, {
      A: () => AI,
      e: () => jI,
      f: () => qI,
      g: () => JI,
      i: () => zI,
      m: () => rI,
      q: () => KI,
      r: () => HI,
      v: () => vI,
      x: () => pI
    });
    var WI = sI(40249),
      QI = sI(40244),
      TI = sI(40251),
      eI = sI(43944),
      gI = sI(43769),
      MI = sI(40261),
      OI = sI(43828);
    const lI = {
      internalPickerForMesh: void 0
    };
    class AI {
      constructor(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Number.MAX_VALUE,
          QI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : WI.c;
        this.origin = II, this.direction = RI, this.length = sI, this.epsilon = QI
      }
      clone() {
        return new AI(this.origin.clone(), this.direction.clone(), this.length)
      }
      intersectsBoxMinMax(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const WI = AI._TmpVector3[0].GsI(II.x - sI, II.y - sI, II.z - sI),
          QI = AI._TmpVector3[1].GsI(RI.x + sI, RI.y + sI, RI.z + sI);
        let TI, eI, gI, MI, OI = 0,
          lI = Number.MAX_VALUE;
        if (Math.abs(this.direction.x) < 1e-7) {
          if (this.origin.x < WI.x || this.origin.x > QI.x) return !1
        } else if (TI = 1 / this.direction.x, eI = (WI.x - this.origin.x) * TI, gI = (QI.x - this.origin.x) * TI, gI === -1 / 0 && (gI = 1 / 0), eI > gI && (MI = eI, eI = gI, gI = MI), OI = Math.max(eI, OI), lI = Math.min(gI, lI), OI > lI) return !1;
        if (Math.abs(this.direction.y) < 1e-7) {
          if (this.origin.y < WI.y || this.origin.y > QI.y) return !1
        } else if (TI = 1 / this.direction.y, eI = (WI.y - this.origin.y) * TI, gI = (QI.y - this.origin.y) * TI, gI === -1 / 0 && (gI = 1 / 0), eI > gI && (MI = eI, eI = gI, gI = MI), OI = Math.max(eI, OI), lI = Math.min(gI, lI), OI > lI) return !1;
        if (Math.abs(this.direction.z) < 1e-7) {
          if (this.origin.z < WI.z || this.origin.z > QI.z) return !1
        } else if (TI = 1 / this.direction.z, eI = (WI.z - this.origin.z) * TI, gI = (QI.z - this.origin.z) * TI, gI === -1 / 0 && (gI = 1 / 0), eI > gI && (MI = eI, eI = gI, gI = MI), OI = Math.max(eI, OI), lI = Math.min(gI, lI), OI > lI) return !1;
        return !0
      }
      intersectsBox(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.intersectsBoxMinMax(II.minimum, II.maximum, RI)
      }
      intersectsSphere(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const sI = II.center.x - this.origin.x,
          WI = II.center.y - this.origin.y,
          QI = II.center.z - this.origin.z,
          TI = sI * sI + WI * WI + QI * QI,
          eI = II.radius + RI,
          gI = eI * eI;
        if (TI <= gI) return !0;
        const MI = sI * this.direction.x + WI * this.direction.y + QI * this.direction.z;
        if (MI < 0) return !1;
        return TI - MI * MI <= gI
      }
      intersectsTriangle(II, RI, sI) {
        const WI = AI._TmpVector3[0],
          TI = AI._TmpVector3[1],
          gI = AI._TmpVector3[2],
          MI = AI._TmpVector3[3],
          OI = AI._TmpVector3[4];
        RI.subtractToRef(II, WI), sI.subtractToRef(II, TI), QI.n.CrossToRef(this.direction, TI, gI);
        const lI = QI.n.Dot(WI, gI);
        if (0 === lI) return null;
        const cI = 1 / lI;
        this.origin.subtractToRef(II, MI);
        const zI = QI.n.Dot(MI, gI) * cI;
        if (zI < -this.epsilon || zI > 1 + this.epsilon) return null;
        QI.n.CrossToRef(MI, WI, OI);
        const JI = QI.n.Dot(this.direction, OI) * cI;
        if (JI < -this.epsilon || zI + JI > 1 + this.epsilon) return null;
        const qI = QI.n.Dot(TI, OI) * cI;
        return qI > this.length || qI < 0 ? null : new eI.e(1 - zI - JI, zI, qI)
      }
      intersectsPlane(II) {
        let RI;
        const sI = QI.n.Dot(II.normal, this.direction);
        if (Math.abs(sI) < 9.99999997475243e-7) return null;
        {
          const WI = QI.n.Dot(II.normal, this.origin);
          return RI = (-II.d - WI) / sI, RI < 0 ? RI < -9.99999997475243e-7 ? null : 0 : RI
        }
      }
      intersectsAxis(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        switch (II) {
          case "y": {
            const II = (this.origin.y - RI) / this.direction.y;
            return II > 0 ? null : new QI.n(this.origin.x + this.direction.x * -II, RI, this.origin.z + this.direction.z * -II)
          }
          case "x": {
            const II = (this.origin.x - RI) / this.direction.x;
            return II > 0 ? null : new QI.n(RI, this.origin.y + this.direction.y * -II, this.origin.z + this.direction.z * -II)
          }
          case "z": {
            const II = (this.origin.z - RI) / this.direction.z;
            return II > 0 ? null : new QI.n(this.origin.x + this.direction.x * -II, this.origin.y + this.direction.y * -II, RI)
          }
          default:
            return null
        }
      }
      jOI(II, RI, sI) {
        let WI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          TI = arguments.length > 4 ? arguments[4] : void 0,
          eI = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const gI = QI.i.Matrix[0];
        return II.getWorldMatrix().invertToRef(gI), this._tmpRay ? AI.TransformToRef(this, gI, this._tmpRay) : this._tmpRay = AI.Transform(this, gI), II.intersects(this._tmpRay, RI, sI, WI, TI, eI)
      }
      intersectsMeshes(II, RI, sI) {
        sI ? sI.length = 0 : sI = [];
        for (let WI = 0; WI < II.length; WI++) {
          const QI = this.jOI(II[WI], RI);
          QI.hit && sI.push(QI)
        }
        return sI.sort(this._comparePickingInfo), sI
      }
      _comparePickingInfo(II, RI) {
        return II.distance < RI.distance ? -1 : II.distance > RI.distance ? 1 : 0
      }
      intersectionSegment(II, RI, sI) {
        const WI = this.origin,
          TI = QI.i.VJ[0],
          eI = QI.i.VJ[1],
          gI = QI.i.VJ[2],
          MI = QI.i.VJ[3];
        RI.subtractToRef(II, TI), this.direction.scaleToRef(AI._Rayl, gI), WI.addToRef(gI, eI), II.subtractToRef(WI, MI);
        const OI = QI.n.Dot(TI, TI),
          lI = QI.n.Dot(TI, gI),
          cI = QI.n.Dot(gI, gI),
          zI = QI.n.Dot(TI, MI),
          JI = QI.n.Dot(gI, MI),
          qI = OI * cI - lI * lI;
        let XI, wI, EI = qI,
          kI = qI;
        qI < AI._Smallnum ? (XI = 0, EI = 1, wI = JI, kI = cI) : (XI = lI * JI - cI * zI, wI = OI * JI - lI * zI, XI < 0 ? (XI = 0, wI = JI, kI = cI) : XI > EI && (XI = EI, wI = JI + lI, kI = cI)), wI < 0 ? (wI = 0, -zI < 0 ? XI = 0 : -zI > OI ? XI = EI : (XI = -zI, EI = OI)) : wI > kI && (wI = kI, -zI + lI < 0 ? XI = 0 : -zI + lI > OI ? XI = EI : (XI = -zI + lI, EI = OI));
        const bI = Math.abs(XI) < AI._Smallnum ? 0 : XI / EI,
          xI = Math.abs(wI) < AI._Smallnum ? 0 : wI / kI,
          SI = QI.i.VJ[4];
        gI.scaleToRef(xI, SI);
        const HI = QI.i.VJ[5];
        TI.scaleToRef(bI, HI), HI.addInPlace(MI);
        const pI = QI.i.VJ[6];
        HI.subtractToRef(SI, pI);
        return xI > 0 && xI <= this.length && pI.lengthSquared() < sI * sI ? HI.length() : -1
      }
      update(II, RI, sI, WI, TI, eI, gI) {
        if (arguments.length > 7 && void 0 !== arguments[7] && arguments[7]) {
          AI._RayDistant || (AI._RayDistant = AI.Zero()), AI._RayDistant.unprojectRayToRef(II, RI, sI, WI, QI.c.IdentityReadOnly, eI, gI);
          const MI = QI.i.Matrix[0];
          TI.invertToRef(MI), AI.TransformToRef(AI._RayDistant, MI, this)
        } else this.unprojectRayToRef(II, RI, sI, WI, TI, eI, gI);
        return this
      }
      static Zero() {
        return new AI(QI.n.Zero(), QI.n.Zero())
      }
      static CreateNew(II, RI, sI, WI, QI, TI, eI) {
        return AI.Zero().update(II, RI, sI, WI, QI, TI, eI)
      }
      static CreateNewFromTo(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : QI.c.IdentityReadOnly;
        const WI = new AI(new QI.n(0, 0, 0), new QI.n(0, 0, 0));
        return AI.CreateFromToToRef(II, RI, WI, sI)
      }
      static CreateFromToToRef(II, RI, sI) {
        let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : QI.c.IdentityReadOnly;
        sI.origin.VV(II);
        const TI = RI.subtractToRef(II, sI.direction),
          eI = Math.sqrt(TI.x * TI.x + TI.y * TI.y + TI.z * TI.z);
        return sI.length = eI, sI.direction.normalize(), AI.TransformToRef(sI, WI, sI)
      }
      static Transform(II, RI) {
        const sI = new AI(new QI.n(0, 0, 0), new QI.n(0, 0, 0));
        return AI.TransformToRef(II, RI, sI), sI
      }
      static TransformToRef(II, RI, sI) {
        QI.n.TransformCoordinatesToRef(II.origin, RI, sI.origin), QI.n.TransformNormalToRef(II.direction, RI, sI.direction), sI.length = II.length, sI.epsilon = II.epsilon;
        const WI = sI.direction,
          TI = WI.length();
        if (0 !== TI && 1 !== TI) {
          const II = 1 / TI;
          WI.x *= II, WI.y *= II, WI.z *= II, sI.length *= TI
        }
        return sI
      }
      unprojectRayToRef(II, RI, sI, WI, TI, eI, gI) {
        const OI = QI.i.Matrix[0];
        TI.multiplyToRef(eI, OI), OI.multiplyToRef(gI, OI), OI.invert();
        const lI = MI.e.LastCreatedEngine,
          AI = QI.i.VJ[0];
        AI.x = II / sI * 2 - 1, AI.y = -(RI / WI * 2 - 1), AI.z = lI?.OeI ? 1 : lI?.isNDCHalfZRange ? 0 : -1;
        const cI = QI.i.VJ[1].GsI(AI.x, AI.y, 1 - 1e-8),
          zI = QI.i.VJ[2],
          JI = QI.i.VJ[3];
        QI.n.TransformCoordinatesToRef(AI, OI, zI), QI.n.TransformCoordinatesToRef(cI, OI, JI), this.origin.VV(zI), JI.subtractToRef(zI, this.direction), this.direction.normalize()
      }
    }

    function cI(II, RI, sI, WI, QI) {
      let TI = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const eI = AI.Zero();
      return zI(II, RI, sI, WI, eI, QI, TI), eI
    }

    function zI(II, RI, sI, WI, TI, eI) {
      let gI = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        MI = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      const OI = II.iJ();
      if (!eI && !(eI = II.activeCamera) && !(eI = II.cameraToUseForPointers)) return II;
      const lI = eI.viewport,
        AI = OI.getRenderHeight(),
        {
          x: cI,
          y: zI,
          width: JI,
          height: qI
        } = lI.toGlobal(OI.getRenderWidth(), AI),
        XI = 1 / OI.getHardwareScalingLevel();
      return RI = RI * XI - cI, sI = sI * XI - (AI - zI - qI), TI.update(RI, sI, JI, qI, WI || QI.c.IdentityReadOnly, gI ? QI.c.IdentityReadOnly : eI.getViewMatrix(), eI.getProjectionMatrix(), MI), II
    }

    function JI(II, RI, sI, WI) {
      const QI = AI.Zero();
      return qI(II, RI, sI, QI, WI), QI
    }

    function qI(II, RI, sI, WI, TI) {
      if (!gI.c) return II;
      const eI = II.iJ();
      if (!TI && !(TI = II.activeCamera) && !(TI = II.cameraToUseForPointers)) throw new Error("Active camera not set");
      const MI = TI.viewport,
        OI = eI.getRenderHeight(),
        {
          x: lI,
          y: AI,
          width: cI,
          height: zI
        } = MI.toGlobal(eI.getRenderWidth(), OI),
        JI = QI.c.Identity(),
        qI = 1 / eI.getHardwareScalingLevel();
      return RI = RI * qI - lI, sI = sI * qI - (OI - AI - zI), WI.update(RI, sI, cI, zI, JI, JI, TI.getProjectionMatrix()), II
    }

    function XI(II, RI, sI, WI, QI, TI, eI, gI) {
      return wI(II, sI, WI, RI(WI, sI.enableDistantPicking), QI, TI, eI, gI)
    }

    function wI(II, RI, sI, WI, QI, TI, eI, gI) {
      const MI = RI.intersects(WI, QI, eI, TI, sI, gI);
      return MI && MI.hit ? !QI && null != II && MI.distance >= II.distance ? null : MI : null
    }

    function EI(II, RI) {
      return "InstancedLinesMesh" === II || "LinesMesh" === II ? RI.intersectionThreshold : 0
    }

    function kI(II) {
      const RI = II.getClassName();
      if ("GreasedLineMesh" === RI) return {
        rawBoundingInfo: null,
        intersectionThreshold: 0
      };
      const sI = II.rawBoundingInfo;
      return {
        rawBoundingInfo: sI,
        intersectionThreshold: sI ? EI(RI, II) : 0
      }
    }

    function bI(II, RI, sI, WI, QI) {
      const TI = II(sI, RI.enableDistantPicking);
      return TI.intersectsSphere(WI.zOI, QI) && TI.intersectsBox(WI.boundingBox, QI) ? TI : null
    }

    function xI(II, RI, sI, WI, TI, eI) {
      let MI = null;
      const OI = !!(II.activeCameras && II.activeCameras.length > 1 && II.cameraToUseForPointers !== II.activeCamera),
        AI = II.cameraToUseForPointers || II.activeCamera,
        cI = lI.internalPickerForMesh || XI,
        zI = cI === XI;
      for (let gI = 0; gI < II.meshes.length; gI++) {
        const lI = II.meshes[gI];
        if (sI) {
          if (!sI(lI, -1)) continue
        } else if (!lI.isEnabled() || !lI.isVisible || !lI.uq) continue;
        const JI = OI && lI.isWorldMatrixCameraDependent(),
          qI = lI.computeWorldMatrix(JI, AI);
        if (lI.hasThinInstances && lI.xQI) {
          const II = cI(MI, RI, lI, qI, !0, !0, eI);
          if (II) {
            if (TI) return II;
            const {
              rawBoundingInfo: gI,
              intersectionThreshold: OI
            } = kI(lI), AI = lI._thinInstanceDataStorage.matrixData;
            if (AI) {
              const II = QI.i.Matrix[0],
                JI = QI.i.Matrix[1],
                XI = Math.min(lI.SsI, AI.length >> 4);
              for (let EI = 0; EI < XI; EI++) {
                if (sI && !sI(lI, EI)) continue;
                QI.c.FromArrayToRef(AI, EI << 4, II), II.multiplyToRef(qI, JI);
                const XI = zI && gI ? bI(RI, lI, JI, gI, OI) : null;
                if (zI && gI && !XI) continue;
                const kI = zI && XI ? wI(MI, lI, JI, XI, WI, TI, eI, !0) : cI(MI, RI, lI, JI, WI, TI, eI, !0);
                if (kI && (MI = kI, MI.thinInstanceIndex = EI, WI)) return MI
              }
            }
          }
        } else {
          const II = cI(MI, RI, lI, qI, WI, TI, eI);
          if (II && (MI = II, WI)) return MI
        }
      }
      return MI || new gI.c
    }

    function SI(II, RI, sI, WI) {
      if (!gI.c) return null;
      const TI = [],
        eI = !!(II.activeCameras && II.activeCameras.length > 1 && II.cameraToUseForPointers !== II.activeCamera),
        MI = II.cameraToUseForPointers || II.activeCamera,
        OI = lI.internalPickerForMesh || XI,
        AI = OI === XI;
      for (let gI = 0; gI < II.meshes.length; gI++) {
        const lI = II.meshes[gI];
        if (sI) {
          if (!sI(lI, -1)) continue
        } else if (!lI.isEnabled() || !lI.isVisible || !lI.uq) continue;
        const cI = eI && lI.isWorldMatrixCameraDependent(),
          zI = lI.computeWorldMatrix(cI, MI);
        if (lI.hasThinInstances && lI.xQI) {
          if (OI(null, RI, lI, zI, !0, !0, WI)) {
            const {
              rawBoundingInfo: II,
              intersectionThreshold: eI
            } = kI(lI), gI = lI._thinInstanceDataStorage.matrixData;
            if (gI) {
              const MI = QI.i.Matrix[0],
                cI = QI.i.Matrix[1],
                JI = Math.min(lI.SsI, gI.length >> 4);
              for (let qI = 0; qI < JI; qI++) {
                if (sI && !sI(lI, qI)) continue;
                QI.c.FromArrayToRef(gI, qI << 4, MI), MI.multiplyToRef(zI, cI);
                const JI = AI && II ? bI(RI, lI, cI, II, eI) : null;
                if (AI && II && !JI) continue;
                const XI = AI && JI ? wI(null, lI, cI, JI, !1, !1, WI, !0) : OI(null, RI, lI, cI, !1, !1, WI, !0);
                XI && (XI.thinInstanceIndex = qI, TI.push(XI))
              }
            }
          }
        } else {
          const II = OI(null, RI, lI, zI, !1, !1, WI);
          II && TI.push(II)
        }
      }
      return TI
    }

    function HI(II, RI, sI, WI, TI, eI) {
      if (!gI.c) return null;
      const MI = xI(II, (WI => (II._tempPickingRay || (II._tempPickingRay = AI.Zero()), zI(II, RI, sI, WI, II._tempPickingRay, eI || null), II._tempPickingRay)), WI, TI, !0);
      return MI && (MI.ray = cI(II, RI, sI, QI.c.Identity(), eI || null)), MI
    }

    function pI(II, RI, sI, WI, TI, eI, gI) {
      const MI = xI(II, ((WI, QI) => (II._tempPickingRay || (II._tempPickingRay = AI.Zero()), zI(II, RI, sI, WI, II._tempPickingRay, eI || null, !1, QI), II._tempPickingRay)), WI, TI, !1, gI);
      return MI && (MI.ray = cI(II, RI, sI, QI.c.Identity(), eI || null)), MI
    }

    function vI(II, RI, sI, WI, TI) {
      const eI = xI(II, (sI => (II._pickWithRayInverseMatrix || (II._pickWithRayInverseMatrix = QI.c.Identity()), sI.invertToRef(II._pickWithRayInverseMatrix), II._cachedRayForTransform || (II._cachedRayForTransform = AI.Zero()), AI.TransformToRef(RI, II._pickWithRayInverseMatrix, II._cachedRayForTransform), II._cachedRayForTransform)), sI, WI, !1, TI);
      return eI && (eI.ray = RI), eI
    }

    function KI(II, RI, sI, WI, QI, TI) {
      return SI(II, (WI => cI(II, RI, sI, WI, QI || null)), WI, TI)
    }

    function rI(II, RI, sI, WI) {
      return SI(II, (sI => (II._pickWithRayInverseMatrix || (II._pickWithRayInverseMatrix = QI.c.Identity()), sI.invertToRef(II._pickWithRayInverseMatrix), II._cachedRayForTransform || (II._cachedRayForTransform = AI.Zero()), AI.TransformToRef(RI, II._pickWithRayInverseMatrix, II._cachedRayForTransform), II._cachedRayForTransform)), sI, WI)
    }

    function dI(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        WI = arguments.length > 3 ? arguments[3] : void 0,
        TI = arguments.length > 4 ? arguments[4] : void 0;
      WI || (WI = II.getWorldMatrix()), RI.length = sI, TI ? RI.origin.VV(TI) : RI.origin.VV(II.position);
      const eI = QI.i.VJ[2];
      eI.set(0, 0, II._scene.useRightHandedSystem ? -1 : 1);
      const gI = QI.i.VJ[3];
      return QI.n.TransformNormalToRef(eI, WI, gI), QI.n.NormalizeToRef(gI, RI.direction), RI
    }

    function jI(II, RI) {
      RI && (RI.prototype.getForwardRay = function() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 100,
          RI = arguments.length > 1 ? arguments[1] : void 0,
          sI = arguments.length > 2 ? arguments[2] : void 0;
        return dI(this, new AI(QI.n.Zero(), QI.n.Zero(), II), II, RI, sI)
      }, RI.prototype.getForwardRayToRef = function(II) {
        return dI(this, II, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100, arguments.length > 2 ? arguments[2] : void 0, arguments.length > 3 ? arguments[3] : void 0)
      }), II && (OI.d._IsPickingAvailable = !0, II.prototype.createPickingRay = function(II, RI, sI, WI) {
        return cI(this, II, RI, sI, WI, arguments.length > 4 && void 0 !== arguments[4] && arguments[4])
      })
    }
    AI._TmpVector3 = (0, TI.c)(6, QI.n.Zero), AI._RayDistant = AI.Zero(), AI._Smallnum = 1e-8, AI._Rayl = 1e9
  },
  56458: (II, RI, sI) => {
    sI.d(RI, {
      b: () => TI.A
    });
    var WI = sI(43714),
      QI = sI(43853),
      TI = sI(56462);
    let eI = !1;
    eI || (eI = !0, (0, TI.e)(WI.g, QI.d), WI.g.prototype.createPickingRayToRef = function(II, RI, sI, WI, QI) {
      let eI = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        gI = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, TI.i)(this, II, RI, sI, WI, QI, eI, gI)
    }, WI.g.prototype.createPickingRayInCameraSpace = function(II, RI, sI) {
      return (0, TI.g)(this, II, RI, sI)
    }, WI.g.prototype.createPickingRayInCameraSpaceToRef = function(II, RI, sI, WI) {
      return (0, TI.f)(this, II, RI, sI, WI)
    }, WI.g.prototype.pickWithBoundingInfo = function(II, RI, sI, WI, QI) {
      return (0, TI.r)(this, II, RI, sI, WI, QI)
    }, WI.g.prototype.qz = function(II, RI, sI, WI, QI, eI) {
      let gI = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, TI.x)(this, II, RI, sI, WI, QI, eI, gI)
    }, WI.g.prototype.pickWithRay = function(II, RI, sI, WI) {
      return (0, TI.v)(this, II, RI, sI, WI)
    }, WI.g.prototype.multiPick = function(II, RI, sI, WI, QI) {
      return (0, TI.q)(this, II, RI, sI, WI, QI)
    }, WI.g.prototype.multiPickWithRay = function(II, RI, sI) {
      return (0, TI.m)(this, II, RI, sI)
    })
  },
  56465: (II, RI, sI) => {
    sI.d(RI, {
      d: () => lI
    });
    var WI = sI(43623),
      QI = sI(43626),
      TI = sI(40244),
      eI = sI(43897),
      gI = sI(56468),
      MI = sI(43859),
      OI = sI(40277);
    let lI = (() => {
        var II;
        let RI, sI, MI, OI, lI, AI, cI, zI, JI = gI.d,
          qI = [],
          XI = [],
          wI = [],
          EI = [],
          kI = [],
          bI = [],
          xI = [],
          SI = [],
          HI = [],
          pI = [],
          vI = [],
          KI = [],
          rI = [];
        return II = class extends JI {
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
          constructor(II, RI, sI, QI) {
            super(II, sI, QI), this._shadowFrustumSize = ((0, WI.l)(this, qI), 0), this._shadowOrthoScale = .1, this.autoUpdateExtends = (0, WI.l)(this, XI, !0), this.autoCalcShadowZBounds = ((0, WI.l)(this, wI), (0, WI.l)(this, EI, !1)), this._orthoLeft = ((0, WI.l)(this, kI), (0, WI.l)(this, bI, Number.MAX_VALUE)), this._orthoRight = ((0, WI.l)(this, xI), (0, WI.l)(this, SI, Number.MIN_VALUE)), this._orthoTop = ((0, WI.l)(this, HI), (0, WI.l)(this, pI, Number.MIN_VALUE)), this._orthoBottom = ((0, WI.l)(this, vI), (0, WI.l)(this, KI, Number.MAX_VALUE)), (0, WI.l)(this, rI), this.position = RI.scale(-1), this.direction = RI
          }
          getClassName() {
            return "DirectionalLight"
          }
          getTypeID() {
            return eI.d.LIGHTTYPEID_DIRECTIONALLIGHT
          }
          _setDefaultShadowProjectionMatrix(II, RI, sI) {
            this.shadowFrustumSize > 0 ? this._setDefaultFixedFrustumShadowProjectionMatrix(II) : this._setDefaultAutoExtendShadowProjectionMatrix(II, RI, sI)
          }
          _setDefaultFixedFrustumShadowProjectionMatrix(II) {
            const RI = this.rU().activeCamera;
            TI.c.OrthoLHToRef(this.shadowFrustumSize, this.shadowFrustumSize, void 0 !== this.shadowMinZ ? this.shadowMinZ : RI ? RI.minZ : 0, void 0 !== this.shadowMaxZ ? this.shadowMaxZ : RI ? RI.maxZ : 1e4, II, this.rU().iJ().isNDCHalfZRange)
          }
          _setDefaultAutoExtendShadowProjectionMatrix(II, RI, sI) {
            const WI = this.rU().activeCamera;
            if (this.autoUpdateExtends || this._orthoLeft === Number.MAX_VALUE) {
              const II = TI.n.Zero();
              this._orthoLeft = Number.MAX_VALUE, this._orthoRight = -Number.MAX_VALUE, this._orthoTop = -Number.MAX_VALUE, this._orthoBottom = Number.MAX_VALUE;
              let WI = Number.MAX_VALUE,
                QI = -Number.MAX_VALUE;
              for (let eI = 0; eI < sI.length; eI++) {
                const gI = sI[eI];
                if (!gI) continue;
                const MI = gI.kN().boundingBox;
                for (let sI = 0; sI < MI.vectorsWorld.length; sI++) TI.n.TransformCoordinatesToRef(MI.vectorsWorld[sI], RI, II), II.x < this._orthoLeft && (this._orthoLeft = II.x), II.y < this._orthoBottom && (this._orthoBottom = II.y), II.x > this._orthoRight && (this._orthoRight = II.x), II.y > this._orthoTop && (this._orthoTop = II.y), this.autoCalcShadowZBounds && (II.z < WI && (WI = II.z), II.z > QI && (QI = II.z))
              }
              this.autoCalcShadowZBounds && (this._shadowMinZ = WI, this._shadowMaxZ = QI)
            }
            const QI = this._orthoRight - this._orthoLeft,
              eI = this._orthoTop - this._orthoBottom,
              gI = void 0 !== this.shadowMinZ ? this.shadowMinZ : WI?.minZ || 0,
              MI = void 0 !== this.shadowMaxZ ? this.shadowMaxZ : WI?.maxZ || 1e4,
              OI = this.rU().iJ().OeI;
            TI.c.OrthoOffCenterLHToRef(this._orthoLeft - QI * this.shadowOrthoScale, this._orthoRight + QI * this.shadowOrthoScale, this._orthoBottom - eI * this.shadowOrthoScale, this._orthoTop + eI * this.shadowOrthoScale, OI ? MI : gI, OI ? gI : MI, II, this.rU().iJ().isNDCHalfZRange)
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          transferToEffect(II, RI) {
            return this.computeTransformedInformation() ? (this._uniformBuffer.updateFloat4("vLightData", this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z, 1, RI), this) : (this._uniformBuffer.updateFloat4("vLightData", this.direction.x, this.direction.y, this.direction.z, 1, RI), this)
          }
          transferToNodeMaterialEffect(II, RI) {
            return this.computeTransformedInformation() ? (II.setFloat3(RI, this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z), this) : (II.setFloat3(RI, this.direction.x, this.direction.y, this.direction.z), this)
          }
          getDepthMinZ(II) {
            const RI = this._scene.iJ();
            return !RI.OeI && RI.isNDCHalfZRange ? 0 : 1
          }
          getDepthMaxZ(II) {
            const RI = this._scene.iJ();
            return RI.OeI && RI.isNDCHalfZRange ? 0 : 1
          }
          prepareLightSpecificDefines(II, RI) {
            II["DIRLIGHT" + RI] = !0
          }
        }, (() => {
          const TI = "function" === typeof Symbol && Symbol.metadata ? Object.create(JI[Symbol.metadata] ?? null) : void 0;
          RI = [(0, QI.D)()], sI = [(0, QI.D)()], MI = [(0, QI.D)()], OI = [(0, QI.D)()], lI = [(0, QI.D)("orthoLeft")], AI = [(0, QI.D)("orthoRight")], cI = [(0, QI.D)("orthoTop")], zI = [(0, QI.D)("orthoBottom")], (0, WI.k)(II, null, RI, {
            kind: "getter",
            name: "shadowFrustumSize",
            static: !1,
            private: !1,
            access: {
              has: II => "shadowFrustumSize" in II,
              get: II => II.shadowFrustumSize
            },
            metadata: TI
          }, null, qI), (0, WI.k)(II, null, sI, {
            kind: "getter",
            name: "shadowOrthoScale",
            static: !1,
            private: !1,
            access: {
              has: II => "shadowOrthoScale" in II,
              get: II => II.shadowOrthoScale
            },
            metadata: TI
          }, null, qI), (0, WI.k)(null, null, MI, {
            kind: "field",
            name: "autoUpdateExtends",
            static: !1,
            private: !1,
            access: {
              has: II => "autoUpdateExtends" in II,
              get: II => II.autoUpdateExtends,
              set: (II, RI) => {
                II.autoUpdateExtends = RI
              }
            },
            metadata: TI
          }, XI, wI), (0, WI.k)(null, null, OI, {
            kind: "field",
            name: "autoCalcShadowZBounds",
            static: !1,
            private: !1,
            access: {
              has: II => "autoCalcShadowZBounds" in II,
              get: II => II.autoCalcShadowZBounds,
              set: (II, RI) => {
                II.autoCalcShadowZBounds = RI
              }
            },
            metadata: TI
          }, EI, kI), (0, WI.k)(null, null, lI, {
            kind: "field",
            name: "_orthoLeft",
            static: !1,
            private: !1,
            access: {
              has: II => "_orthoLeft" in II,
              get: II => II._orthoLeft,
              set: (II, RI) => {
                II._orthoLeft = RI
              }
            },
            metadata: TI
          }, bI, xI), (0, WI.k)(null, null, AI, {
            kind: "field",
            name: "_orthoRight",
            static: !1,
            private: !1,
            access: {
              has: II => "_orthoRight" in II,
              get: II => II._orthoRight,
              set: (II, RI) => {
                II._orthoRight = RI
              }
            },
            metadata: TI
          }, SI, HI), (0, WI.k)(null, null, cI, {
            kind: "field",
            name: "_orthoTop",
            static: !1,
            private: !1,
            access: {
              has: II => "_orthoTop" in II,
              get: II => II._orthoTop,
              set: (II, RI) => {
                II._orthoTop = RI
              }
            },
            metadata: TI
          }, pI, vI), (0, WI.k)(null, null, zI, {
            kind: "field",
            name: "_orthoBottom",
            static: !1,
            private: !1,
            access: {
              has: II => "_orthoBottom" in II,
              get: II => II._orthoBottom,
              set: (II, RI) => {
                II._orthoBottom = RI
              }
            },
            metadata: TI
          }, KI, rI), TI && Object.defineProperty(II, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: TI
          })
        })(), II
      })(),
      AI = !1;
    AI || (AI = !0, MI.d.AddNodeConstructor("Light_Type_1", ((II, RI) => () => new lI(II, TI.n.Zero(), RI))), (0, OI.e)("BABYLON.DirectionalLight", lI))
  },
  41938: (II, RI, sI) => {
    sI.d(RI, {
      d: () => QI,
      f: () => TI,
      g: () => eI,
      k: () => gI
    });
    var WI = sI(40354);
    class QI {
      constructor(II, RI, sI) {
        this.gradient = II, this.color1 = RI, this.color2 = sI
      }
      getColorToRef(II) {
        this.color2 ? WI.f.LerpToRef(this.color1, this.color2, Math.random(), II) : II.VV(this.color1)
      }
    }
    class TI {
      constructor(II, RI) {
        this.gradient = II, this.color = RI
      }
    }
    class eI {
      constructor(II, RI, sI) {
        this.gradient = II, this.factor1 = RI, this.factor2 = sI
      }
      getFactor() {
        return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
      }
    }
    class gI {
      static GetCurrentGradient(II, RI, sI) {
        if (RI[0].gradient > II) return void sI(RI[0], RI[0], 1);
        for (let QI = 0; QI < RI.length - 1; QI++) {
          const WI = RI[QI],
            TI = RI[QI + 1];
          if (II >= WI.gradient && II <= TI.gradient) {
            return void sI(WI, TI, (II - WI.gradient) / (TI.gradient - WI.gradient))
          }
        }
        const WI = RI.length - 1;
        sI(RI[WI], RI[WI], 1)
      }
    }
  },
  41942: (II, RI, sI) => {
    sI.d(RI, {
      e: () => eI
    });
    var WI = sI(40244),
      QI = sI(40271),
      TI = sI(41901);
    class eI {
      constructor() {
        this.direction1 = new WI.n(0, 1, 0), this.direction2 = new WI.n(0, 1, 0), this.minEmitBox = new WI.n(-.5, -.5, -.5), this.maxEmitBox = new WI.n(.5, .5, .5)
      }
      startDirectionFunction(II, RI, sI, TI) {
        const eI = (0, QI.RandomRange)(this.direction1.x, this.direction2.x),
          gI = (0, QI.RandomRange)(this.direction1.y, this.direction2.y),
          MI = (0, QI.RandomRange)(this.direction1.z, this.direction2.z);
        if (TI) return RI.x = eI, RI.y = gI, void(RI.z = MI);
        WI.n.TransformNormalFromFloatsToRef(eI, gI, MI, II, RI)
      }
      startPositionFunction(II, RI, sI, TI) {
        const eI = (0, QI.RandomRange)(this.minEmitBox.x, this.maxEmitBox.x),
          gI = (0, QI.RandomRange)(this.minEmitBox.y, this.maxEmitBox.y),
          MI = (0, QI.RandomRange)(this.minEmitBox.z, this.maxEmitBox.z);
        if (TI) return RI.x = eI, RI.y = gI, void(RI.z = MI);
        WI.n.TransformCoordinatesFromFloatsToRef(eI, gI, MI, II, RI)
      }
      clone() {
        const II = new eI;
        return TI.c.DeepCopy(this, II), II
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
        return II.type = this.getClassName(), II.direction1 = this.direction1.AeI(), II.direction2 = this.direction2.AeI(), II.minEmitBox = this.minEmitBox.AeI(), II.maxEmitBox = this.maxEmitBox.AeI(), II
      }
      parse(II) {
        WI.n.FromArrayToRef(II.direction1, 0, this.direction1), WI.n.FromArrayToRef(II.direction2, 0, this.direction2), WI.n.FromArrayToRef(II.minEmitBox, 0, this.minEmitBox), WI.n.FromArrayToRef(II.maxEmitBox, 0, this.maxEmitBox)
      }
    }
  },
  41896: (II, RI, sI) => {
    sI.d(RI, {
      c: () => gI,
      d: () => eI
    });
    var WI = sI(40244),
      QI = sI(40271),
      TI = sI(41901);
    class eI {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          QI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.radius = II, this.height = RI, this.radiusRange = sI, this.directionRandomizer = QI, this._tempVector = WI.n.Zero()
      }
      startDirectionFunction(II, RI, sI, TI, eI) {
        sI.position.subtractToRef(II.getTranslation(), this._tempVector), this._tempVector.normalize(), WI.n.TransformNormalToRef(this._tempVector, eI, this._tempVector);
        const gI = (0, QI.RandomRange)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
        let MI = Math.atan2(this._tempVector.x, this._tempVector.z);
        MI += (0, QI.RandomRange)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = gI, this._tempVector.x = Math.sin(MI), this._tempVector.z = Math.cos(MI), this._tempVector.normalize(), TI ? RI.VV(this._tempVector) : WI.n.TransformNormalFromFloatsToRef(this._tempVector.x, this._tempVector.y, this._tempVector.z, II, RI)
      }
      startPositionFunction(II, RI, sI, TI) {
        const eI = (0, QI.RandomRange)(-this.height / 2, this.height / 2),
          gI = (0, QI.RandomRange)(0, 2 * Math.PI),
          MI = (0, QI.RandomRange)((1 - this.radiusRange) * (1 - this.radiusRange), 1),
          OI = Math.sqrt(MI) * this.radius,
          lI = OI * Math.cos(gI),
          AI = OI * Math.sin(gI);
        TI ? RI.GsI(lI, eI, AI) : WI.n.TransformCoordinatesFromFloatsToRef(lI, eI, AI, II, RI)
      }
      clone() {
        const II = new eI(this.radius, this.directionRandomizer);
        return TI.c.DeepCopy(this, II), II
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
    class gI extends eI {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          QI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new WI.n(0, 1, 0),
          TI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new WI.n(0, 1, 0);
        super(II, RI, sI), this.direction1 = QI, this.direction2 = TI
      }
      startDirectionFunction(II, RI, sI, TI) {
        const eI = (0, QI.RandomRange)(this.direction1.x, this.direction2.x),
          gI = (0, QI.RandomRange)(this.direction1.y, this.direction2.y),
          MI = (0, QI.RandomRange)(this.direction1.z, this.direction2.z);
        TI ? RI.GsI(eI, gI, MI) : WI.n.TransformNormalFromFloatsToRef(eI, gI, MI, II, RI)
      }
      clone() {
        const II = new gI(this.radius, this.height, this.radiusRange, this.direction1, this.direction2);
        return TI.c.DeepCopy(this, II), II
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
        return II.direction1 = this.direction1.AeI(), II.direction2 = this.direction2.AeI(), II
      }
      parse(II) {
        super.parse(II), WI.n.FromArrayToRef(II.direction1, 0, this.direction1), WI.n.FromArrayToRef(II.direction2, 0, this.direction2)
      }
    }
  },
  56474: (II, RI, sI) => {
    sI.d(RI, {
      d: () => GR
    });
    var WI = sI(41938),
      QI = sI(40266),
      TI = sI(40244),
      eI = sI(43774),
      gI = sI(56480),
      MI = sI(40261),
      OI = sI(43921),
      lI = sI(40354),
      AI = sI(41942),
      cI = sI(41901),
      zI = sI(40271);
    class JI {
      constructor() {
        this.direction1 = new TI.n(0, 1, 0), this.direction2 = new TI.n(0, 1, 0)
      }
      startDirectionFunction(II, RI, sI, WI) {
        const QI = (0, zI.RandomRange)(this.direction1.x, this.direction2.x),
          eI = (0, zI.RandomRange)(this.direction1.y, this.direction2.y),
          gI = (0, zI.RandomRange)(this.direction1.z, this.direction2.z);
        WI ? RI.GsI(QI, eI, gI) : TI.n.TransformNormalFromFloatsToRef(QI, eI, gI, II, RI)
      }
      startPositionFunction(II, RI, sI, WI) {
        WI ? RI.GsI(0, 0, 0) : TI.n.TransformCoordinatesFromFloatsToRef(0, 0, 0, II, RI)
      }
      clone() {
        const II = new JI;
        return cI.c.DeepCopy(this, II), II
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
        return II.type = this.getClassName(), II.direction1 = this.direction1.AeI(), II.direction2 = this.direction2.AeI(), II
      }
      parse(II) {
        TI.n.FromArrayToRef(II.direction1, 0, this.direction1), TI.n.FromArrayToRef(II.direction2, 0, this.direction2)
      }
    }
    class qI {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = II, this.radiusRange = RI, this.directionRandomizer = sI
      }
      startDirectionFunction(II, RI, sI, WI) {
        const QI = sI.position.subtract(II.getTranslation()).normalize(),
          eI = (0, zI.RandomRange)(0, this.directionRandomizer),
          gI = (0, zI.RandomRange)(0, this.directionRandomizer),
          MI = (0, zI.RandomRange)(0, this.directionRandomizer);
        QI.x += eI, QI.y += gI, QI.z += MI, QI.normalize(), WI ? RI.VV(QI) : TI.n.TransformNormalFromFloatsToRef(QI.x, QI.y, QI.z, II, RI)
      }
      startPositionFunction(II, RI, sI, WI) {
        const QI = this.radius - (0, zI.RandomRange)(0, this.radius * this.radiusRange),
          eI = (0, zI.RandomRange)(0, 1),
          gI = (0, zI.RandomRange)(0, 2 * Math.PI),
          MI = Math.acos(2 * eI - 1),
          OI = QI * Math.cos(gI) * Math.sin(MI),
          lI = QI * Math.cos(MI),
          AI = QI * Math.sin(gI) * Math.sin(MI);
        WI ? RI.GsI(OI, Math.abs(lI), AI) : TI.n.TransformCoordinatesFromFloatsToRef(OI, Math.abs(lI), AI, II, RI)
      }
      clone() {
        const II = new qI(this.radius, this.directionRandomizer);
        return cI.c.DeepCopy(this, II), II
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
    class XI {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = II, this.radiusRange = RI, this.directionRandomizer = sI
      }
      startDirectionFunction(II, RI, sI, WI) {
        const QI = sI.position.subtract(II.getTranslation()).normalize(),
          eI = (0, zI.RandomRange)(0, this.directionRandomizer),
          gI = (0, zI.RandomRange)(0, this.directionRandomizer),
          MI = (0, zI.RandomRange)(0, this.directionRandomizer);
        QI.x += eI, QI.y += gI, QI.z += MI, QI.normalize(), WI ? RI.VV(QI) : TI.n.TransformNormalFromFloatsToRef(QI.x, QI.y, QI.z, II, RI)
      }
      startPositionFunction(II, RI, sI, WI) {
        const QI = this.radius - (0, zI.RandomRange)(0, this.radius * this.radiusRange),
          eI = (0, zI.RandomRange)(0, 1),
          gI = (0, zI.RandomRange)(0, 2 * Math.PI),
          MI = Math.acos(2 * eI - 1),
          OI = QI * Math.cos(gI) * Math.sin(MI),
          lI = QI * Math.cos(MI),
          AI = QI * Math.sin(gI) * Math.sin(MI);
        WI ? RI.GsI(OI, lI, AI) : TI.n.TransformCoordinatesFromFloatsToRef(OI, lI, AI, II, RI)
      }
      clone() {
        const II = new XI(this.radius, this.directionRandomizer);
        return cI.c.DeepCopy(this, II), II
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
    class wI extends XI {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new TI.n(0, 1, 0),
          sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new TI.n(0, 1, 0);
        super(II), this.direction1 = RI, this.direction2 = sI
      }
      startDirectionFunction(II, RI, sI, WI) {
        const QI = (0, zI.RandomRange)(this.direction1.x, this.direction2.x),
          eI = (0, zI.RandomRange)(this.direction1.y, this.direction2.y),
          gI = (0, zI.RandomRange)(this.direction1.z, this.direction2.z);
        WI ? RI.GsI(QI, eI, gI) : TI.n.TransformNormalFromFloatsToRef(QI, eI, gI, II, RI)
      }
      clone() {
        const II = new wI(this.radius, this.direction1, this.direction2);
        return cI.c.DeepCopy(this, II), II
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
        return II.direction1 = this.direction1.AeI(), II.direction2 = this.direction2.AeI(), II
      }
      parse(II) {
        super.parse(II), TI.n.FromArrayToRef(II.direction1, 0, this.direction1), TI.n.FromArrayToRef(II.direction2, 0, this.direction2)
      }
    }
    var EI = sI(41896);
    class kI {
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
          RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.directionRandomizer = sI, this.radiusRange = 1, this.heightRange = 1, this.emitFromSpawnPointOnly = !1, this.angle = RI, this.radius = II
      }
      startDirectionFunction(II, RI, sI, WI) {
        const QI = sI.position.subtract(II.getTranslation()).normalize(),
          eI = (0, zI.RandomRange)(0, this.directionRandomizer),
          gI = (0, zI.RandomRange)(0, this.directionRandomizer),
          MI = (0, zI.RandomRange)(0, this.directionRandomizer);
        QI.x += eI, QI.y += gI, QI.z += MI, QI.normalize(), WI ? RI.VV(QI) : TI.n.TransformNormalFromFloatsToRef(QI.x, QI.y, QI.z, II, RI)
      }
      startPositionFunction(II, RI, sI, WI) {
        const QI = (0, zI.RandomRange)(0, 2 * Math.PI);
        let eI;
        this.emitFromSpawnPointOnly ? eI = 1e-4 : (eI = (0, zI.RandomRange)(0, this.heightRange), eI = 1 - eI * eI);
        let gI = this._radius - (0, zI.RandomRange)(0, this._radius * this.radiusRange);
        gI *= eI;
        const MI = gI * Math.sin(QI),
          OI = gI * Math.cos(QI),
          lI = eI * this._height;
        if (WI) return RI.x = MI, RI.y = lI, void(RI.z = OI);
        TI.n.TransformCoordinatesFromFloatsToRef(MI, lI, OI, II, RI)
      }
      clone() {
        const II = new kI(this._radius, this._angle, this.directionRandomizer);
        return cI.c.DeepCopy(this, II), II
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
    class bI extends kI {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new TI.n(0, 1, 0),
          WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new TI.n(0, 1, 0);
        super(II, RI), this.direction1 = sI, this.direction2 = WI
      }
      startDirectionFunction(II, RI, sI, WI) {
        const QI = (0, zI.RandomRange)(this.direction1.x, this.direction2.x),
          eI = (0, zI.RandomRange)(this.direction1.y, this.direction2.y),
          gI = (0, zI.RandomRange)(this.direction1.z, this.direction2.z);
        WI ? RI.GsI(QI, eI, gI) : TI.n.TransformNormalFromFloatsToRef(QI, eI, gI, II, RI)
      }
      clone() {
        const II = new bI(this.radius, this.angle, this.direction1, this.direction2);
        return cI.c.DeepCopy(this, II), II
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
        return II.direction1 = this.direction1.AeI(), II.direction2 = this.direction2.AeI(), II
      }
      parse(II) {
        super.parse(II), TI.n.FromArrayToRef(II.direction1, 0, this.direction1), TI.n.FromArrayToRef(II.direction2, 0, this.direction2)
      }
    }
    class xI {
      get mesh() {
        return this._mesh
      }
      set mesh(II) {
        this._mesh !== II && (this._mesh = II, II ? (this._indices = II.ceI(), this._positions = II.getVerticesData(eI.i.PositionKind), this._normals = II.getVerticesData(eI.i.NormalKind)) : (this._indices = null, this._positions = null, this._normals = null))
      }
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this._indices = null, this._positions = null, this._normals = null, this._storedNormal = TI.n.Zero(), this._mesh = null, this.direction1 = new TI.n(0, 1, 0), this.direction2 = new TI.n(0, 1, 0), this.useMeshNormalsForDirection = !0, this.mesh = II
      }
      startDirectionFunction(II, RI, sI, WI) {
        if (this.useMeshNormalsForDirection && this._normals) return void TI.n.TransformNormalToRef(this._storedNormal, II, RI);
        const QI = (0, zI.RandomRange)(this.direction1.x, this.direction2.x),
          eI = (0, zI.RandomRange)(this.direction1.y, this.direction2.y),
          gI = (0, zI.RandomRange)(this.direction1.z, this.direction2.z);
        WI ? RI.GsI(QI, eI, gI) : TI.n.TransformNormalFromFloatsToRef(QI, eI, gI, II, RI)
      }
      startPositionFunction(II, RI, sI, WI) {
        if (!this._indices || !this._positions) return;
        const QI = 3 * (Math.random() * (this._indices.length / 3) | 0),
          eI = Math.random(),
          gI = Math.random() * (1 - eI),
          MI = 1 - eI - gI,
          OI = this._indices[QI],
          lI = this._indices[QI + 1],
          AI = this._indices[QI + 2],
          cI = TI.i.VJ[0],
          zI = TI.i.VJ[1],
          JI = TI.i.VJ[2],
          qI = TI.i.VJ[3];
        TI.n.FromArrayToRef(this._positions, 3 * OI, cI), TI.n.FromArrayToRef(this._positions, 3 * lI, zI), TI.n.FromArrayToRef(this._positions, 3 * AI, JI), qI.x = eI * cI.x + gI * zI.x + MI * JI.x, qI.y = eI * cI.y + gI * zI.y + MI * JI.y, qI.z = eI * cI.z + gI * zI.z + MI * JI.z, WI ? RI.GsI(qI.x, qI.y, qI.z) : TI.n.TransformCoordinatesFromFloatsToRef(qI.x, qI.y, qI.z, II, RI), this.useMeshNormalsForDirection && this._normals && (TI.n.FromArrayToRef(this._normals, 3 * OI, cI), TI.n.FromArrayToRef(this._normals, 3 * lI, zI), TI.n.FromArrayToRef(this._normals, 3 * AI, JI), this._storedNormal.x = eI * cI.x + gI * zI.x + MI * JI.x, this._storedNormal.y = eI * cI.y + gI * zI.y + MI * JI.y, this._storedNormal.z = eI * cI.z + gI * zI.z + MI * JI.z)
      }
      clone() {
        const II = new xI(this.mesh);
        return cI.c.DeepCopy(this, II), II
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
        return II.type = this.getClassName(), II.direction1 = this.direction1.AeI(), II.direction2 = this.direction2.AeI(), II.meshId = this.mesh?.id, II.useMeshNormalsForDirection = this.useMeshNormalsForDirection, II
      }
      parse(II, RI) {
        TI.n.FromArrayToRef(II.direction1, 0, this.direction1), TI.n.FromArrayToRef(II.direction2, 0, this.direction2), II.meshId && RI && (this.mesh = RI.getLastMeshById(II.meshId)), this.useMeshNormalsForDirection = II.useMeshNormalsForDirection
      }
    }
    class SI {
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
        const RI = this._attractors.indexOf(II); - 1 !== RI && this._attractors.splice(RI, 1)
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
        this._useLogarithmicDepth = II && this.rU().iJ().getCaps().fragmentDepthSupported
      }
      rU() {
        return this._scene
      }
      _hasTargetStopDurationDependantGradient() {
        return this._startSizeGradients && this._startSizeGradients.length > 0 || this._emitRateGradients && this._emitRateGradients.length > 0 || this._lifeTimeGradients && this._lifeTimeGradients.length > 0
      }
      _setEngineBasedOnBlendMode(II) {
        switch (II) {
          case SI.BLENDMODE_MULTIPLYADD:
            return;
          case SI.BLENDMODE_ADD:
            II = 1;
            break;
          case SI.BLENDMODE_ONEONE:
            II = 6;
            break;
          case SI.BLENDMODE_STANDARD:
            II = 2;
            break;
          case SI.BLENDMODE_MULTIPLY:
            II = 4;
            break;
          case SI.BLENDMODE_SUBTRACT:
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
      addEmitRateGradient(II, RI, sI) {
        return this._emitRateGradients || (this._emitRateGradients = []), this._addFactorGradient(this._emitRateGradients, II, RI, sI), this
      }
      removeEmitRateGradient(II) {
        return this._removeFactorGradient(this._emitRateGradients, II), this
      }
      get direction1() {
        return this.particleEmitterType.direction1 ? this.particleEmitterType.direction1 : TI.n.Zero()
      }
      set direction1(II) {
        this.particleEmitterType.direction1 && (this.particleEmitterType.direction1 = II)
      }
      get direction2() {
        return this.particleEmitterType.direction2 ? this.particleEmitterType.direction2 : TI.n.Zero()
      }
      set direction2(II) {
        this.particleEmitterType.direction2 && (this.particleEmitterType.direction2 = II)
      }
      get minEmitBox() {
        return this.particleEmitterType.minEmitBox ? this.particleEmitterType.minEmitBox : TI.n.Zero()
      }
      set minEmitBox(II) {
        this.particleEmitterType.minEmitBox && (this.particleEmitterType.minEmitBox = II)
      }
      get maxEmitBox() {
        return this.particleEmitterType.maxEmitBox ? this.particleEmitterType.maxEmitBox : TI.n.Zero()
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
      _addFactorGradient(II, RI, sI, QI) {
        const TI = new WI.g(RI, sI, QI);
        II.push(TI), II.sort(((II, RI) => II.gradient < RI.gradient ? -1 : II.gradient > RI.gradient ? 1 : 0))
      }
      _removeFactorGradient(II, RI) {
        if (!II) return;
        let sI = 0;
        for (const WI of II) {
          if (WI.gradient === RI) {
            II.splice(sI, 1);
            break
          }
          sI++
        }
      }
      _removeGradientAndTexture(II, RI, sI) {
        if (!RI) return this;
        let WI = 0;
        for (const QI of RI) {
          if (QI.gradient === II) {
            RI.splice(WI, 1);
            break
          }
          WI++
        }
        return sI && sI.dispose(), this
      }
      constructor(II) {
        this.animations = [], this.renderingGroupId = 0, this.emitter = TI.n.Zero(), this.emitRate = 10, this.manualEmitCount = -1, this.updateSpeed = .01, this._targetStopDuration = 0, this.disposeOnStop = !1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minSize = 1, this.maxSize = 1, this.minScaleX = 1, this.maxScaleX = 1, this.minScaleY = 1, this.maxScaleY = 1, this.minInitialRotation = 0, this.maxInitialRotation = 0, this.minAngularSpeed = 0, this.maxAngularSpeed = 0, this.layerMask = 268435455, this.customShader = null, this.preventAutoStart = !1, this.applyFog = !1, this._wasDispatched = !1, this._rootUrl = "", this.noiseStrength = new TI.n(10, 10, 10), this._attractors = [], this.onAnimationEnd = null, this.blendMode = SI.BLENDMODE_ONEONE, this.forceDepthWrite = !1, this.preWarmCycles = 0, this.preWarmStepOffset = 1, this.spriteCellChangeSpeed = 1, this.startSpriteCellID = 0, this.endSpriteCellID = 0, this.spriteCellWidth = 0, this.spriteCellHeight = 0, this.spriteCellLoop = !0, this.spriteRandomStartCell = !1, this.translationPivot = new TI.j(0, 0), this._animationSheetEnabled = !1, this.beginAnimationOnStart = !1, this.beginAnimationFrom = 0, this.beginAnimationTo = 60, this.beginAnimationLoop = !1, this.worldOffset = new TI.n(0, 0, 0), this._useLogarithmicDepth = !1, this.gravity = TI.n.Zero(), this._colorGradients = null, this._sizeGradients = null, this._lifeTimeGradients = null, this._angularSpeedGradients = null, this._velocityGradients = null, this._limitVelocityGradients = null, this._dragGradients = null, this._emitRateGradients = null, this._startSizeGradients = null, this._rampGradients = null, this._colorRemapGradients = null, this._alphaRemapGradients = null, this.startDelay = 0, this.limitVelocityDamping = .4, this.color1 = new lI.f(1, 1, 1, 1), this.color2 = new lI.f(1, 1, 1, 1), this.colorDead = new lI.f(0, 0, 0, 1), this.textureMask = new lI.f(1, 1, 1, 1), this._isSubEmitter = !1, this._billboardMode = 7, this._isBillboardBased = !0, this._imageProcessingConfigurationDefines = new OI.e, this.id = II, this.name = II
      }
      createPointEmitter(II, RI) {
        const sI = function(II, RI) {
          const sI = new JI;
          return sI.direction1 = II, sI.direction2 = RI, sI
        }(II, RI);
        return this.particleEmitterType = sI, sI
      }
      createHemisphericEmitter() {
        const II = function() {
          return new qI(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = II, II
      }
      createSphereEmitter() {
        const II = function() {
          return new XI(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = II, II
      }
      createDirectedSphereEmitter() {
        const II = function() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new TI.n(0, 1, 0),
            sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new TI.n(0, 1, 0);
          return new wI(II, RI, sI)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new TI.n(0, 1, 0), arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new TI.n(0, 1, 0));
        return this.particleEmitterType = II, II
      }
      createCylinderEmitter() {
        const II = function() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
            sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
          return new EI.d(II, RI, sI, WI)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
        return this.particleEmitterType = II, II
      }
      createDirectedCylinderEmitter() {
        const II = function() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
            sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new TI.n(0, 1, 0),
            QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new TI.n(0, 1, 0);
          return new EI.c(II, RI, sI, WI, QI)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new TI.n(0, 1, 0), arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new TI.n(0, 1, 0));
        return this.particleEmitterType = II, II
      }
      createConeEmitter() {
        const II = function() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4;
          return new kI(II, RI)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4);
        return this.particleEmitterType = II, II
      }
      createDirectedConeEmitter() {
        const II = function() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4,
            sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new TI.n(0, 1, 0),
            WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new TI.n(0, 1, 0);
          return new bI(II, RI, sI, WI)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new TI.n(0, 1, 0), arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new TI.n(0, 1, 0));
        return this.particleEmitterType = II, II
      }
      createBoxEmitter(II, RI, sI, WI) {
        const QI = new AI.e;
        return this.particleEmitterType = QI, this.direction1 = II, this.direction2 = RI, this.minEmitBox = sI, this.maxEmitBox = WI, QI
      }
      createMeshEmitter() {
        const II = function() {
          return new xI(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null);
        return this.particleEmitterType = II, II
      }
    }
    SI.BLENDMODE_ONEONE = 0, SI.BLENDMODE_STANDARD = 1, SI.BLENDMODE_ADD = 2, SI.BLENDMODE_MULTIPLY = 3, SI.BLENDMODE_MULTIPLYADD = 4, SI.BLENDMODE_SUBTRACT = -1;
    class HI {
      constructor() {
        this.attachedSubEmitters = null, this.currentColor1 = new lI.f(0, 0, 0, 0), this.currentColor2 = new lI.f(0, 0, 0, 0), this.currentSize1 = 0, this.currentSize2 = 0, this.currentAngularSpeed1 = 0, this.currentAngularSpeed2 = 0, this.currentVelocity1 = 0, this.currentVelocity2 = 0, this.scaledDirection = TI.n.Zero(), this.currentLimitVelocity1 = 0, this.currentLimitVelocity2 = 0, this.currentDrag1 = 0, this.currentDrag2 = 0
      }
      reset() {
        this.currentColorGradient = null, this.currentSizeGradient = null, this.currentAngularSpeedGradient = null, this.currentVelocityGradient = null, this.currentLimitVelocityGradient = null, this.currentDragGradient = null, this.randomCellOffset = void 0, this.randomNoiseCoordinates1 = null, this.randomNoiseCoordinates2 = null
      }
    }
    class pI {
      constructor(II) {
        this.particleSystem = II, this.position = TI.n.Zero(), this.direction = TI.n.Zero(), this.color = new lI.f(0, 0, 0, 0), this.colorStep = new lI.f(0, 0, 0, 0), this.initialColor = new lI.f(0, 0, 0, 0), this.colorDead = new lI.f(0, 0, 0, 0), this.lifeTime = 1, this.age = 0, this.size = 0, this.scale = new TI.j(1, 1), this.angle = 0, this.angularSpeed = 0, this.cellIndex = 0, this.metadata = null, this._properties = new HI, this.id = pI._Count++, this.particleSystem.isAnimationSheetEnabled && this._updateCellInfoFromSystem()
      }
      _updateCellInfoFromSystem() {
        this.cellIndex = this.particleSystem.startSpriteCellID
      }
      updateCellIndex() {
        let II = this.age,
          RI = this.particleSystem.spriteCellChangeSpeed;
        this.particleSystem.spriteRandomStartCell && (void 0 === this._properties.randomCellOffset && (this._properties.randomCellOffset = Math.random() * this.lifeTime), 0 === RI ? (RI = 1, II = this._properties.randomCellOffset) : II += this._properties.randomCellOffset);
        const sI = this._properties.initialEndSpriteCellId - this._properties.initialStartSpriteCellId + 1;
        let WI;
        WI = this._properties.initialSpriteCellLoop ? (0, zI.Clamp)(II * RI % this.lifeTime / this.lifeTime) : (0, zI.Clamp)(II * RI / this.lifeTime), this.cellIndex = this._properties.initialStartSpriteCellId + WI * sI | 0
      }
      _inheritParticleInfoToSubEmitter(II) {
        if (II.particleSystem.emitter.position) {
          const RI = II.particleSystem.emitter;
          if (RI.position.VV(this.position), II.inheritDirection) {
            const II = TI.i.VJ[0];
            this.direction.normalizeToRef(II), RI.setDirection(II, 0, Math.PI / 2)
          }
        } else {
          II.particleSystem.emitter.VV(this.position)
        }
        this.direction.scaleToRef(II.inheritedVelocityAmount / 2, TI.i.VJ[0]), II.particleSystem._inheritedVelocityOffset.VV(TI.i.VJ[0])
      }
      _inheritParticleInfoToSubEmitters() {
        if (this._properties.attachedSubEmitters && this._properties.attachedSubEmitters.length > 0)
          for (const II of this._properties.attachedSubEmitters) this._inheritParticleInfoToSubEmitter(II)
      }
      _reset() {
        this._properties.onReset && this._properties.onReset(), this.age = 0, this.id = pI._Count++, this._properties.reset(), this.metadata = null, this.cellIndex = this.particleSystem.startSpriteCellID
      }
      copyTo(II) {
        II.position.VV(this.position), this._properties.initialDirection ? II._properties.initialDirection ? II._properties.initialDirection.VV(this._properties.initialDirection) : II._properties.initialDirection = this._properties.initialDirection.clone() : II._properties.initialDirection = null, II.direction.VV(this.direction), this._properties.localPosition && (II._properties.localPosition ? II._properties.localPosition.VV(this._properties.localPosition) : II._properties.localPosition = this._properties.localPosition.clone()), II.color.VV(this.color), II.colorStep.VV(this.colorStep), II.initialColor.VV(this.initialColor), II.colorDead.VV(this.colorDead), II.lifeTime = this.lifeTime, II.age = this.age, II._properties.randomCellOffset = this._properties.randomCellOffset, II.size = this.size, II.scale.VV(this.scale), II.angle = this.angle, II.angularSpeed = this.angularSpeed, II.particleSystem = this.particleSystem, II.cellIndex = this.cellIndex, II.id = this.id, II._properties.attachedSubEmitters = this._properties.attachedSubEmitters, this._properties.currentColorGradient && (II._properties.currentColorGradient = this._properties.currentColorGradient, II._properties.currentColor1.VV(this._properties.currentColor1), II._properties.currentColor2.VV(this._properties.currentColor2)), this._properties.currentSizeGradient && (II._properties.currentSizeGradient = this._properties.currentSizeGradient, II._properties.currentSize1 = this._properties.currentSize1, II._properties.currentSize2 = this._properties.currentSize2), this._properties.currentAngularSpeedGradient && (II._properties.currentAngularSpeedGradient = this._properties.currentAngularSpeedGradient, II._properties.currentAngularSpeed1 = this._properties.currentAngularSpeed1, II._properties.currentAngularSpeed2 = this._properties.currentAngularSpeed2), this._properties.currentVelocityGradient && (II._properties.currentVelocityGradient = this._properties.currentVelocityGradient, II._properties.currentVelocity1 = this._properties.currentVelocity1, II._properties.currentVelocity2 = this._properties.currentVelocity2), this._properties.currentLimitVelocityGradient && (II._properties.currentLimitVelocityGradient = this._properties.currentLimitVelocityGradient, II._properties.currentLimitVelocity1 = this._properties.currentLimitVelocity1, II._properties.currentLimitVelocity2 = this._properties.currentLimitVelocity2), this._properties.currentDragGradient && (II._properties.currentDragGradient = this._properties.currentDragGradient, II._properties.currentDrag1 = this._properties.currentDrag1, II._properties.currentDrag2 = this._properties.currentDrag2), this.particleSystem.isAnimationSheetEnabled && (II._properties.initialStartSpriteCellId = this._properties.initialStartSpriteCellId, II._properties.initialEndSpriteCellId = this._properties.initialEndSpriteCellId, II._properties.initialSpriteCellLoop = this._properties.initialSpriteCellLoop), this.particleSystem.useRampGradients && (II.remapData && this.remapData ? II.remapData.VV(this.remapData) : II.remapData = new TI.r(0, 0, 0, 0)), this._properties.randomNoiseCoordinates1 && this._properties.randomNoiseCoordinates2 && (II._properties.randomNoiseCoordinates1 && II._properties.randomNoiseCoordinates2 ? (II._properties.randomNoiseCoordinates1.VV(this._properties.randomNoiseCoordinates1), II._properties.randomNoiseCoordinates2.VV(this._properties.randomNoiseCoordinates2)) : (II._properties.randomNoiseCoordinates1 = this._properties.randomNoiseCoordinates1.clone(), II._properties.randomNoiseCoordinates2 = this._properties.randomNoiseCoordinates2.clone())), II.metadata = this.metadata
      }
    }
    pI._Count = 0;
    var vI = sI(44704);
    class KI {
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
      constructor(II, RI, sI, WI) {
        if (this._events = new Array, this._currentFrame = 0, this._originalValue = new Array, this._originalBlendValue = null, this._offsetsCache = {}, this._highLimitsCache = {}, this._stopped = !1, this._blendingFactor = 0, this._currentValue = null, this._currentActiveTarget = null, this._directTarget = null, this._targetPath = "", this._weight = 1, this._absoluteFrameOffset = 0, this._previousElapsedTime = 0, this._yoyoDirection = 1, this._previousAbsoluteFrame = 0, this._playbackFrom = 0, this._playbackTo = 0, this._playbackFrames = 0, this._playbackProgress = 0, this._playbackSyncRoot = null, this._playbackJumped = !1, this._playbackSyncMasterPlayed = 0, this._playbackSyncMasterFrame = 0, this._targetIsArray = !1, this._coreRuntimeAnimation = null, this._animation = RI, this.ZA = II, this._scene = sI, this._host = WI, this._activeTargets = [], RI._runtimeAnimations.push(this), this._animationState = {
            key: 0,
            repeatCount: 0,
            iI: this._getCorrectLoopMode()
          }, this._animation.dataType === vI.d.ANIMATIONTYPE_MATRIX && (this._animationState.workValue = TI.c.Zero()), this._keys = this._animation.getKeys(), this._minFrame = this._keys[0].frame, this._maxFrame = this._keys[this._keys.length - 1].frame, 0 !== this._minFrame) {
          const II = {
            frame: 0,
            value: this._keys[0].value
          };
          this._keys.splice(0, 0, II)
        }
        if (this.ZA instanceof Array) {
          let II = 0;
          for (const RI of this.ZA) this._preparePath(RI, II), this._getOriginalValues(II), II++;
          this._targetIsArray = !0
        } else this._preparePath(this.ZA), this._getOriginalValues(), this._targetIsArray = !1, this._directTarget = this._activeTargets[0];
        const QI = RI.getEvents();
        if (QI && QI.length > 0)
          for (const TI of QI) this._events.push(TI._clone());
        this._enableBlending = II && II.animationPropertiesOverride ? II.animationPropertiesOverride.enableBlending : this._animation.enableBlending
      }
      _preparePath(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const sI = this._animation.targetPropertyPath;
        if (sI.length > 1) {
          let WI = II;
          for (let II = 0; II < sI.length - 1; II++) {
            const RI = sI[II];
            if (WI = WI[RI], void 0 === WI) throw new Error(`Invalid property (${RI}) in property path (${sI.join(".")})`)
          }
          this._targetPath = sI[sI.length - 1], this._activeTargets[RI] = WI
        } else this._targetPath = sI[0], this._activeTargets[RI] = II;
        if (void 0 === this._activeTargets[RI][this._targetPath]) throw new Error(`Invalid property (${this._targetPath}) in property path (${sI.join(".")})`)
      }
      get animation() {
        return this._animation
      }
      reset() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
          if (this.ZA instanceof Array) {
            let II = 0;
            for (const RI of this.ZA) void 0 !== this._originalValue[II] && this._setValue(RI, this._activeTargets[II], this._originalValue[II], -1, II), II++
          } else void 0 !== this._originalValue[0] && this._setValue(this.ZA, this._directTarget, this._originalValue[0], -1, 0);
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
      setValue(II, RI) {
        if (this._targetIsArray)
          for (let sI = 0; sI < this.ZA.length; sI++) {
            const WI = this.ZA[sI];
            this._setValue(WI, this._activeTargets[sI], II, RI, sI)
          } else this._setValue(this.ZA, this._directTarget, II, RI, 0)
      }
      _getOriginalValues() {
        let II, RI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        const sI = this._activeTargets[RI];
        if (vI.d.InheritOriginalValueFromActiveAnimations) {
          const II = this._scene._activeAnimatables;
          for (let WI = 0; WI < II.length; WI++) {
            const QI = II[WI]._runtimeAnimations;
            for (let II = 0; II < QI.length; II++) {
              const WI = QI[II];
              if (WI !== this && WI._targetPath === this._targetPath)
                for (let II = 0; II < WI._activeTargets.length; II++)
                  if (WI._activeTargets[II] === sI && void 0 !== WI._originalValue[II]) return void(WI._originalValue[II] && WI._originalValue[II].clone ? this._originalValue[RI] = WI._originalValue[II].clone() : this._originalValue[RI] = WI._originalValue[II])
            }
          }
        }
        II = sI.getLocalMatrix && "_matrix" === this._targetPath ? sI.getLocalMatrix() : sI[this._targetPath], II && II.clone ? this._originalValue[RI] = II.clone() : this._originalValue[RI] = II
      }
      _registerTargetForLateAnimationBinding(II, RI) {
        const sI = II.target;
        this._scene._registeredForLateAnimationBindings.pushNoDuplicate(sI), sI._lateAnimationHolders || (sI._lateAnimationHolders = {}), sI._lateAnimationHolders[II.targetPath] || (sI._lateAnimationHolders[II.targetPath] = {
          totalWeight: 0,
          totalAdditiveWeight: 0,
          animations: [],
          additiveAnimations: [],
          originalValue: RI
        }), II.isAdditive ? (sI._lateAnimationHolders[II.targetPath].additiveAnimations.push(II), sI._lateAnimationHolders[II.targetPath].totalAdditiveWeight += II.weight) : (sI._lateAnimationHolders[II.targetPath].animations.push(II), sI._lateAnimationHolders[II.targetPath].totalWeight += II.weight)
      }
      _setValue(II, RI, sI, WI, QI) {
        const eI = this._scene._animationWrites,
          gI = this._scene._animationWriteCount++;
        let MI = eI[gI];
        if (MI || (MI = eI[gI] = {
            runtimeAnimation: this,
            target: II,
            weight: WI,
            additive: !1,
            blendingFactor: 1,
            XX: !1
          }), MI.runtimeAnimation = this, MI.target = II, MI.weight = WI, MI.additive = this.isAdditive, MI.XX = !1, this._currentActiveTarget = RI, this._weight = WI, this._enableBlending && this._blendingFactor <= 1) {
          if (!this._originalBlendValue) {
            const II = RI[this._targetPath];
            II.clone ? this._originalBlendValue = II.clone() : this._originalBlendValue = II
          }
          this._originalBlendValue.m ? vI.d.AllowMatrixDecomposeForInterpolation ? this._currentValue ? TI.c.DecomposeLerpToRef(this._originalBlendValue, sI, this._blendingFactor, this._currentValue) : this._currentValue = TI.c.DecomposeLerp(this._originalBlendValue, sI, this._blendingFactor) : this._currentValue ? TI.c.LerpToRef(this._originalBlendValue, sI, this._blendingFactor, this._currentValue) : this._currentValue = TI.c.Lerp(this._originalBlendValue, sI, this._blendingFactor) : this._currentValue = vI.d._UniversalLerp(this._originalBlendValue, sI, this._blendingFactor);
          const WI = II && II.animationPropertiesOverride ? II.animationPropertiesOverride.blendingSpeed : this._animation.blendingSpeed;
          MI.blendingFactor = this._blendingFactor, this._blendingFactor += WI
        } else MI.blendingFactor = 1, this._currentValue ? this._currentValue.VV ? this._currentValue.VV(sI) : this._currentValue = sI : this._currentValue = sI?.clone ? sI.clone() : sI; - 1 !== WI ? this._registerTargetForLateAnimationBinding(this, this._originalValue[QI]) : this._animationState.iI === vI.d.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT ? this._currentValue.addToRef ? this._currentValue.addToRef(this._originalValue[QI], RI[this._targetPath]) : RI[this._targetPath] = this._originalValue[QI] + this._currentValue : RI[this._targetPath] = this._currentValue, II.ZQI && II.ZQI(this._animation.targetProperty)
      }
      _getCorrectLoopMode() {
        if (this.ZA && this.ZA.animationPropertiesOverride) {
          return "MorphTarget" === this.ZA.getClassName?.() && null == this.ZA._animationPropertiesOverride ? this._animation.iI : this.ZA.animationPropertiesOverride.iI
        }
        return this._animation.iI
      }
      goToFrame(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        const sI = this._animation.getKeys();
        II < sI[0].frame ? II = sI[0].frame : II > sI[sI.length - 1].frame && (II = sI[sI.length - 1].frame);
        const WI = this._events;
        if (WI.length)
          for (let TI = 0; TI < WI.length; TI++) WI[TI].onlyOnce || (WI[TI].isDone = WI[TI].frame < II);
        this._currentFrame = II;
        const QI = this._animation._interpolate(II, this._animationState);
        this.setValue(QI, RI)
      }
      _prepareForSpeedRatioChange(II) {
        const RI = this._previousElapsedTime * (this._animation.framePerSecond * II) / 1e3;
        this._absoluteFrameOffset = this._previousAbsoluteFrame - RI
      }
      animate(II, RI, sI, WI, QI) {
        let TI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : -1;
        const eI = this._animation,
          gI = eI.targetPropertyPath;
        if (!gI || gI.length < 1) return this._stopped = !0, !1;
        let MI, OI = !0;
        const lI = this._events;
        let AI;
        if (this._coreRuntimeAnimation) AI = sI - RI, MI = this._coreRuntimeAnimation.currentFrame, this._currentFrame = MI, this._animationState.repeatCount = this._coreRuntimeAnimation._animationState.repeatCount, this._animationState.highLimitValue = this._coreRuntimeAnimation._animationState.highLimitValue, this._animationState.offsetValue = this._coreRuntimeAnimation._animationState.offsetValue, this._playbackFrom = this._coreRuntimeAnimation._playbackFrom, this._playbackTo = this._coreRuntimeAnimation._playbackTo, this._playbackFrames = this._coreRuntimeAnimation._playbackFrames, this._playbackProgress = this._coreRuntimeAnimation._playbackProgress, this._playbackJumped = this._coreRuntimeAnimation._playbackJumped, this._playbackSyncRoot = this._coreRuntimeAnimation._playbackSyncRoot;
        else {
          let TI;
          (RI < this._minFrame || RI > this._maxFrame) && (RI = this._minFrame), (sI < this._minFrame || sI > this._maxFrame) && (sI = this._maxFrame), AI = sI - RI;
          let gI = II * (eI.framePerSecond * QI) / 1e3 + this._absoluteFrameOffset,
            cI = 0,
            zI = !1;
          const JI = WI && this._animationState.iI === vI.d.ANIMATIONLOOPMODE_YOYO;
          if (JI) {
            const II = (gI - RI) / AI,
              sI = Math.sin(II * Math.PI);
            gI = Math.abs(sI) * AI + RI;
            const WI = sI >= 0 ? 1 : -1;
            this._yoyoDirection !== WI && (zI = !0), this._yoyoDirection = WI
          }
          if (this._previousElapsedTime = II, this._previousAbsoluteFrame = gI, !WI && sI >= RI && (gI >= AI && QI > 0 || gI <= 0 && QI < 0)) OI = !1, cI = eI.evaluate(sI);
          else if (!WI && RI >= sI && (gI <= AI && QI < 0 || gI >= 0 && QI > 0)) OI = !1, cI = eI.evaluate(RI);
          else if (this._animationState.iI !== vI.d.ANIMATIONLOOPMODE_CYCLE) {
            const II = sI.toString() + RI.toString();
            if (!this._offsetsCache[II]) {
              this._animationState.repeatCount = 0, this._animationState.iI = vI.d.ANIMATIONLOOPMODE_CYCLE;
              const WI = eI._interpolate(RI, this._animationState),
                QI = eI._interpolate(sI, this._animationState);
              switch (this._animationState.iI = this._getCorrectLoopMode(), eI.dataType) {
                case vI.d.ANIMATIONTYPE_FLOAT:
                  this._offsetsCache[II] = QI - WI;
                  break;
                case vI.d.ANIMATIONTYPE_QUATERNION:
                case vI.d.ANIMATIONTYPE_VECTOR3:
                case vI.d.ANIMATIONTYPE_VECTOR2:
                case vI.d.ANIMATIONTYPE_SIZE:
                case vI.d.ANIMATIONTYPE_COLOR3:
                case vI.d.ANIMATIONTYPE_COLOR4:
                  this._offsetsCache[II] = QI.subtract(WI)
              }
              this._highLimitsCache[II] = QI
            }
            cI = this._highLimitsCache[II], TI = this._offsetsCache[II]
          }
          if (void 0 === TI) switch (eI.dataType) {
            case vI.d.ANIMATIONTYPE_FLOAT:
              TI = 0;
              break;
            case vI.d.ANIMATIONTYPE_QUATERNION:
              TI = vI.m;
              break;
            case vI.d.ANIMATIONTYPE_VECTOR3:
              TI = vI.r;
              break;
            case vI.d.ANIMATIONTYPE_VECTOR2:
              TI = vI.q;
              break;
            case vI.d.ANIMATIONTYPE_SIZE:
              TI = vI.o;
              break;
            case vI.d.ANIMATIONTYPE_COLOR3:
              TI = vI.i;
              break;
            case vI.d.ANIMATIONTYPE_COLOR4:
              TI = vI.k
          }
          const qI = this._host ? this._host.syncRoot : null;
          let XI, wI = this._playbackFrames,
            EI = !1;
          if (qI) {
            const II = qI.toFrame - qI.fromFrame,
              sI = qI.masterFrame,
              WI = (sI - qI.fromFrame) / II;
            MI = RI + AI * WI;
            const QI = qI.getAnimations()[0];
            if (QI && 0 !== II) {
              const II = AI * WI,
                RI = QI._playbackTo - QI._playbackFrom;
              if (0 !== RI && QI._playbackFrom <= qI.fromFrame && QI._playbackTo >= qI.toFrame) {
                wI = AI * Math.round((QI._playbackFrames - (QI._currentFrame - QI._playbackFrom)) / RI) + II
              } else EI = (sI - this._playbackSyncMasterFrame) * (QI._playbackFrames - this._playbackSyncMasterPlayed) < 0, wI = II;
              EI = EI || QI._playbackJumped, this._playbackSyncMasterPlayed = QI._playbackFrames, this._playbackSyncMasterFrame = sI
            }
          } else MI = gI > 0 && RI > sI || gI < 0 && RI < sI ? OI && 0 !== AI ? sI + gI % AI : RI : OI && 0 !== AI ? RI + gI % AI : sI;
          if (!JI && (QI > 0 && this.currentFrame > MI || QI < 0 && this.currentFrame < MI) || JI && zI) {
            this._onLoop();
            for (let II = 0; II < lI.length; II++) lI[II].onlyOnce || (lI[II].isDone = !1);
            this._animationState.key = QI > 0 ? 0 : eI.getKeys().length - 1
          }
          if (this._currentFrame = MI, this._animationState.repeatCount = 0 === AI ? 0 : gI / AI | 0, this._animationState.highLimitValue = cI, this._animationState.offsetValue = TI, this._playbackFrom = RI, this._playbackTo = sI, this._playbackJumped = EI, this._playbackSyncRoot = qI, qI) XI = wI;
          else if (OI) XI = JI ? MI === RI && gI === sI ? AI : MI - RI : gI;
          else {
            const II = 0 !== AI ? Math.floor(this._playbackFrames / AI) : 0;
            XI = (MI === sI ? II + 1 : II) * AI
          }
          this._playbackFrames = XI, this._playbackProgress = this._animationState.iI === vI.d.ANIMATIONLOOPMODE_CONSTANT && this._animationState.repeatCount > 0 ? AI : XI
        }
        const cI = eI._interpolate(MI, this._animationState);
        if (this.setValue(cI, TI), lI.length)
          for (let zI = 0; zI < lI.length; zI++)
            if (AI >= 0 && MI >= lI[zI].frame && lI[zI].frame >= RI || AI < 0 && MI <= lI[zI].frame && lI[zI].frame <= RI) {
              const II = lI[zI];
              II.isDone || (II.onlyOnce && (lI.splice(zI, 1), zI--), II.isDone = !0, II.action(MI))
            } return OI || (this._stopped = !0), OI
      }
    }
    var rI = sI(43529);
    class dI {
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
        for (let RI = 0; RI < this._runtimeAnimations.length; RI++) {
          this._runtimeAnimations[RI]._prepareForSpeedRatioChange(II)
        }
        this._speedRatio = II, null !== this._goToFrame && this.goToFrame(this._goToFrame)
      }
      get elapsedTime() {
        return null === this._localDelayOffset ? 0 : this._scene._animationTime - this._localDelayOffset
      }
      constructor(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 100,
          TI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          eI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          gI = arguments.length > 6 ? arguments[6] : void 0,
          MI = arguments.length > 7 ? arguments[7] : void 0,
          OI = arguments.length > 8 ? arguments[8] : void 0,
          lI = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          AI = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0;
        this.target = RI, this.fromFrame = sI, this.toFrame = WI, this.loopAnimation = TI, this.onAnimationEnd = gI, this.onAnimationLoop = OI, this.isAdditive = lI, this.playOrder = AI, this._localDelayOffset = null, this._pausedDelay = null, this._manualJumpDelay = null, this._runtimeAnimations = new Array, this.jA = !1, this._speedRatio = 1, this._weight = -1, this._previousWeight = -1, this._syncRoot = null, this._frameToSyncFromJump = null, this._goToFrame = null, this.disposeOnEnd = !0, this.animationStarted = !1, this.onAnimationEndObservable = new QI.d, this.onAnimationLoopObservable = new QI.d, this._scene = II, MI && this.appendAnimations(RI, MI), this._speedRatio = eI, II._activeAnimatables.push(this)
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
      appendAnimations(II, RI) {
        for (let sI = 0; sI < RI.length; sI++) {
          const WI = RI[sI],
            QI = new KI(II, WI, this._scene, this);
          QI._onLoop = () => {
            this.onAnimationLoopObservable.notifyObservers(this), this.onAnimationLoop && this.onAnimationLoop()
          }, this._runtimeAnimations.push(QI)
        }
      }
      getAnimationByTargetProperty(II) {
        const RI = this._runtimeAnimations;
        for (let sI = 0; sI < RI.length; sI++)
          if (RI[sI].animation.targetProperty === II) return RI[sI].animation;
        return null
      }
      getRuntimeAnimationByTargetProperty(II) {
        const RI = this._runtimeAnimations;
        for (let sI = 0; sI < RI.length; sI++)
          if (RI[sI].animation.targetProperty === II) return RI[sI];
        return null
      }
      reset() {
        const II = this._runtimeAnimations;
        for (let RI = 0; RI < II.length; RI++) II[RI].reset(!0);
        this._localDelayOffset = null, this._pausedDelay = null
      }
      enableBlending(II) {
        const RI = this._runtimeAnimations;
        for (let sI = 0; sI < RI.length; sI++) RI[sI].animation.enableBlending = !0, RI[sI].animation.blendingSpeed = II
      }
      disableBlending() {
        const II = this._runtimeAnimations;
        for (let RI = 0; RI < II.length; RI++) II[RI].animation.enableBlending = !1
      }
      goToFrame(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const sI = this._runtimeAnimations;
        if (sI[0]) {
          const RI = sI[0].animation.framePerSecond;
          this._frameToSyncFromJump = this._frameToSyncFromJump ?? sI[0].currentFrame;
          const WI = 0 === this.speedRatio ? 0 : (II - this._frameToSyncFromJump) / RI * 1e3 / this.speedRatio;
          this._manualJumpDelay = -WI
        }
        for (let WI = 0; WI < sI.length; WI++) sI[WI].goToFrame(II, RI ? this._weight : -1);
        this._goToFrame = II
      }
      get paused() {
        return this.jA
      }
      pause() {
        this.jA || (this.jA = !0)
      }
      restart() {
        this.jA = !1
      }
      _raiseOnAnimationEnd() {
        this.onAnimationEnd && this.onAnimationEnd(), this.onAnimationEndObservable.notifyObservers(this)
      }
      stop(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          WI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (II || RI) {
          const QI = this._scene._activeAnimatables.indexOf(this);
          if (QI > -1) {
            const TI = this._runtimeAnimations;
            for (let sI = TI.length - 1; sI >= 0; sI--) {
              const WI = TI[sI];
              II && WI.animation.name != II || (RI && !RI(WI.target) || (WI.dispose(), TI.splice(sI, 1)))
            }
            0 == TI.length && (sI || this._scene._activeAnimatables.splice(QI, 1), WI || this._raiseOnAnimationEnd())
          }
        } else {
          const II = this._scene._activeAnimatables.indexOf(this);
          if (II > -1) {
            sI || this._scene._activeAnimatables.splice(II, 1);
            const RI = this._runtimeAnimations;
            for (let II = 0; II < RI.length; II++) RI[II].dispose();
            this._runtimeAnimations.length = 0, WI || this._raiseOnAnimationEnd()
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
        if (this.jA) return this.animationStarted = !1, null === this._pausedDelay && (this._pausedDelay = II), !0;
        if (null === this._localDelayOffset ? (this._localDelayOffset = II, this._pausedDelay = null) : null !== this._pausedDelay && (this._localDelayOffset += II - this._pausedDelay, this._pausedDelay = null), null !== this._manualJumpDelay && (this._localDelayOffset += this.speedRatio < 0 ? -this._manualJumpDelay : this._manualJumpDelay, this._manualJumpDelay = null, this._frameToSyncFromJump = null), this._goToFrame = null, !dI.ProcessPausedAnimatables && 0 === this._weight && 0 === this._previousWeight) return !0;
        this._previousWeight = this._weight;
        let RI = !1;
        const sI = this._runtimeAnimations;
        let WI;
        for (WI = 0; WI < sI.length; WI++) {
          const QI = sI[WI].animate(II - this._localDelayOffset, this.fromFrame, this.toFrame, this.loopAnimation, this._speedRatio, this._weight);
          RI = RI || QI
        }
        if (this.animationStarted = RI, !RI) {
          if (this.disposeOnEnd)
            for (WI = this._scene._activeAnimatables.indexOf(this), this._scene._activeAnimatables.splice(WI, 1), WI = 0; WI < sI.length; WI++) sI[WI].dispose();
          this._raiseOnAnimationEnd(), this.disposeOnEnd && (this.onAnimationEnd = null, this.onAnimationLoop = null, this.onAnimationLoopObservable.clear(), this.onAnimationEndObservable.clear())
        }
        return RI
      }
    }

    function jI(II) {
      if (0 === II.totalWeight && 0 === II.totalAdditiveWeight) return II.originalValue;
      let RI = 1;
      const sI = TI.i.VJ[0],
        WI = TI.i.VJ[1],
        QI = TI.i.Quaternion[0];
      let eI = 0;
      const gI = II.animations[0],
        MI = II.originalValue;
      let OI, lI = !1;
      if (II.totalWeight < 1) OI = 1 - II.totalWeight, MI.decompose(WI, QI, sI);
      else {
        if (eI = 1, RI = II.totalWeight, OI = gI.weight / RI, 1 == OI) {
          if (!II.totalAdditiveWeight) return gI.currentValue;
          lI = !0
        }
        gI.currentValue.decompose(WI, QI, sI)
      }
      if (!lI) {
        WI.scaleInPlace(OI), sI.scaleInPlace(OI), QI.scaleInPlace(OI);
        for (let gI = eI; gI < II.animations.length; gI++) {
          const eI = II.animations[gI];
          if (0 === eI.weight) continue;
          OI = eI.weight / RI;
          const MI = TI.i.VJ[2],
            lI = TI.i.VJ[3],
            AI = TI.i.Quaternion[1];
          eI.currentValue.decompose(lI, AI, MI), lI.scaleAndAddToRef(OI, WI), AI.scaleAndAddToRef(TI.d.Dot(QI, AI) > 0 ? OI : -OI, QI), MI.scaleAndAddToRef(OI, sI)
        }
        QI.normalize()
      }
      for (let cI = 0; cI < II.additiveAnimations.length; cI++) {
        const RI = II.additiveAnimations[cI];
        if (0 === RI.weight) continue;
        const eI = TI.i.VJ[2],
          gI = TI.i.VJ[3],
          MI = TI.i.Quaternion[1];
        RI.currentValue.decompose(gI, MI, eI), gI.multiplyToRef(WI, gI), TI.n.LerpToRef(WI, gI, RI.weight, WI), QI.multiplyToRef(MI, MI), TI.d.SlerpToRef(QI, MI, RI.weight, QI), eI.scaleAndAddToRef(RI.weight, sI)
      }
      const AI = gI ? gI._animationState.workValue : TI.i.Matrix[0].clone();
      return TI.c.ComposeToRef(WI, QI, sI, AI), AI
    }

    function nI(II, RI) {
      if (0 === II.totalWeight && 0 === II.totalAdditiveWeight) return RI;
      const sI = II.animations[0],
        WI = II.originalValue;
      let QI = RI;
      if (0 === II.totalWeight && II.totalAdditiveWeight > 0) QI.VV(WI);
      else if (1 === II.animations.length) {
        if (TI.d.SlerpToRef(WI, sI.currentValue, Math.min(1, II.totalWeight), QI), 0 === II.totalAdditiveWeight) return QI
      } else if (II.animations.length > 1) {
        let sI, eI, gI = 1;
        if (II.totalWeight < 1) {
          const RI = 1 - II.totalWeight;
          sI = [], eI = [], sI.push(WI), eI.push(RI)
        } else {
          if (2 === II.animations.length && (TI.d.SlerpToRef(II.animations[0].currentValue, II.animations[1].currentValue, II.animations[1].weight / II.totalWeight, RI), 0 === II.totalAdditiveWeight)) return RI;
          sI = [], eI = [], gI = II.totalWeight
        }
        for (let RI = 0; RI < II.animations.length; RI++) {
          const WI = II.animations[RI];
          sI.push(WI.currentValue), eI.push(WI.weight / gI)
        }
        let MI = 0;
        for (let II = 0; II < sI.length;) II ? (MI += eI[II], TI.d.SlerpToRef(QI, sI[II], eI[II] / MI, QI), II++) : (TI.d.SlerpToRef(sI[II], sI[II + 1], eI[II + 1] / (eI[II] + eI[II + 1]), RI), QI = RI, MI = eI[II] + eI[II + 1], II += 2)
      }
      for (let eI = 0; eI < II.additiveAnimations.length; eI++) {
        const RI = II.additiveAnimations[eI];
        0 !== RI.weight && (QI.multiplyToRef(RI.currentValue, TI.i.Quaternion[0]), TI.d.SlerpToRef(QI, TI.i.Quaternion[0], RI.weight, QI))
      }
      return QI
    }

    function ZI(II, RI) {
      RI && (RI.prototype.copyAnimationRange = function(II, RI, sI) {
        let WI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        0 === this.animations.length && (this.animations.push(new vI.d(this.name, "_matrix", II.animations[0].framePerSecond, vI.d.ANIMATIONTYPE_MATRIX, 0)), this.animations[0].setKeys([]));
        const TI = II.animations[0].getRange(RI);
        if (!TI) return !1;
        const eI = TI.from,
          gI = TI.to,
          MI = II.animations[0].getKeys(),
          OI = II.length,
          lI = II.getParent(),
          AI = this.getParent(),
          cI = WI && lI && OI && this.length && OI !== this.length,
          zI = cI && AI && lI ? AI.length / lI.length : 1,
          JI = WI && !AI && QI && (1 !== QI.x || 1 !== QI.y || 1 !== QI.z),
          qI = this.animations[0].getKeys();
        let XI, wI, EI;
        for (let kI = 0, bI = MI.length; kI < bI; kI++) XI = MI[kI], XI.frame >= eI && XI.frame <= gI && (WI ? (EI = XI.value.clone(), cI ? (wI = EI.getTranslation(), EI.setTranslation(wI.scaleInPlace(zI))) : JI && QI ? (wI = EI.getTranslation(), EI.setTranslation(wI.multiplyInPlace(QI))) : EI = XI.value) : EI = XI.value, qI.push({
          frame: XI.frame + sI,
          value: EI
        }));
        return this.animations[0].createRange(RI, eI + sI, gI + sI), !0
      }), II && (II.prototype._animate = function(II) {
        const RI = this._animationWrites,
          sI = this._animationWriteCount;
        let WI = 0;
        for (let TI = this._animationStepWriteCount; TI < sI; TI++) {
          const II = RI[TI];
          II.XX && -1 === II.weight || (II.XX = !0, RI[TI] = RI[WI], RI[WI] = II, WI++)
        }
        for (let TI = WI; TI < sI; TI++) {
          const II = RI[TI];
          II.runtimeAnimation = null, II.target = null
        }
        if (this._animationWriteCount = WI, this._animationStepWriteCount = 0, this._animationStepEvaluated = !1, !this.animationsEnabled) return;
        const QI = rI.d.Now;
        if (!this._animationTimeLast) {
          if (this._pendingData.length > 0) return;
          this._animationTimeLast = QI
        }
        this.deltaTime = void 0 !== II ? II : this.useConstantAnimationDeltaTime ? 16 : (QI - this._animationTimeLast) * this.animationTimeScale, this._animationTimeLast = QI;
        const eI = this._activeAnimatables;
        if (0 === eI.length) return;
        this._animationTime += this.deltaTime;
        const gI = this._animationTime;
        this._animationStepEvaluated = !0;
        for (let TI = 0; TI < eI.length; TI++) {
          const II = eI[TI];
          !II._animate(gI) && II.disposeOnEnd && TI--
        }! function(II) {
          if (II._registeredForLateAnimationBindings.length) {
            for (let RI = 0; RI < II._registeredForLateAnimationBindings.length; RI++) {
              const sI = II._registeredForLateAnimationBindings.data[RI];
              for (const II in sI._lateAnimationHolders) {
                const RI = sI._lateAnimationHolders[II],
                  WI = RI.animations[0],
                  QI = RI.originalValue;
                if (void 0 === QI || null === QI) continue;
                const eI = vI.d.AllowMatrixDecomposeForInterpolation && QI.m;
                let gI = sI[II];
                if (eI) gI = jI(RI);
                else if (void 0 !== QI.w) gI = nI(RI, gI || TI.d.Identity());
                else {
                  let II = 0,
                    sI = 1;
                  const TI = WI && WI._animationState.iI === vI.d.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT;
                  if (RI.totalWeight < 1) gI = TI ? QI.clone ? QI.clone() : QI : WI && QI.scale ? QI.scale(1 - RI.totalWeight) : WI ? QI * (1 - RI.totalWeight) : QI.clone ? QI.clone() : QI;
                  else if (WI) {
                    sI = RI.totalWeight;
                    const eI = WI.weight / sI;
                    gI = 1 !== eI ? WI.currentValue.scale ? WI.currentValue.scale(eI) : WI.currentValue * eI : (RI.animations.length > 1 || RI.additiveAnimations.length > 0) && WI.currentValue.clone ? WI.currentValue.clone() : WI.currentValue, TI && (gI.addToRef ? gI.addToRef(QI, gI) : gI += QI), II = 1
                  }
                  for (let WI = II; WI < RI.animations.length; WI++) {
                    const II = RI.animations[WI],
                      QI = II.weight / sI;
                    QI && (II.currentValue.scaleAndAddToRef ? II.currentValue.scaleAndAddToRef(QI, gI) : gI += II.currentValue * QI)
                  }
                  for (let WI = 0; WI < RI.additiveAnimations.length; WI++) {
                    const II = RI.additiveAnimations[WI],
                      sI = II.weight;
                    sI && (II.currentValue.scaleAndAddToRef ? II.currentValue.scaleAndAddToRef(sI, gI) : gI += II.currentValue * sI)
                  }
                }
                sI[II] = gI
              }
              sI._lateAnimationHolders = {}
            }
            II._registeredForLateAnimationBindings.reset()
          }
        }(this), this._animationStepWriteCount = this._animationWriteCount
      }, II.prototype.sortActiveAnimatables = function() {
        this._activeAnimatables.sort(((II, RI) => II.playOrder - RI.playOrder))
      }, II.prototype.beginWeightedAnimation = function(II, RI, sI) {
        let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          QI = arguments.length > 4 ? arguments[4] : void 0,
          TI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          eI = arguments.length > 6 ? arguments[6] : void 0,
          gI = arguments.length > 7 ? arguments[7] : void 0,
          MI = arguments.length > 8 ? arguments[8] : void 0,
          OI = arguments.length > 9 ? arguments[9] : void 0,
          lI = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const AI = this.beginAnimation(II, RI, sI, QI, TI, eI, gI, !1, MI, OI, lI);
        return AI.weight = WI, AI
      }, II.prototype.beginAnimation = function(II, RI, sI, WI) {
        let QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
          TI = arguments.length > 5 ? arguments[5] : void 0,
          eI = arguments.length > 6 ? arguments[6] : void 0,
          gI = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          MI = arguments.length > 8 ? arguments[8] : void 0,
          OI = arguments.length > 9 ? arguments[9] : void 0,
          lI = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        if (QI < 0) {
          const II = RI;
          RI = sI, sI = II, QI = -QI
        }
        RI > sI && (QI = -QI), gI && this.stopAnimation(II, void 0, MI), eI || (eI = new dI(this, II, RI, sI, WI, QI, TI, void 0, OI, lI));
        const AI = !MI || MI(II);
        if (II.animations && AI && eI.appendAnimations(II, II.animations), II.getAnimatables) {
          const lI = II.getAnimatables();
          for (let II = 0; II < lI.length; II++) this.beginAnimation(lI[II], RI, sI, WI, QI, TI, eI, gI, MI, OI)
        }
        return eI.reset(), eI
      }, II.prototype.beginHierarchyAnimation = function(II, RI, sI, WI, QI) {
        let TI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          eI = arguments.length > 6 ? arguments[6] : void 0,
          gI = arguments.length > 7 ? arguments[7] : void 0,
          MI = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          OI = arguments.length > 9 ? arguments[9] : void 0,
          lI = arguments.length > 11 && void 0 !== arguments[11] && arguments[11];
        const AI = II.getDescendants(RI),
          cI = [];
        cI.push(this.beginAnimation(II, sI, WI, QI, TI, eI, gI, MI, OI, void 0, lI));
        for (const zI of AI) cI.push(this.beginAnimation(zI, sI, WI, QI, TI, eI, gI, MI, OI, void 0, lI));
        return cI
      }, II.prototype.beginDirectAnimation = function(II, RI, sI, WI, QI) {
        let TI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1;
        if (TI < 0) {
          const II = sI;
          sI = WI, WI = II, TI = -TI
        }
        sI > WI && (TI = -TI);
        return new dI(this, II, sI, WI, QI, TI, arguments.length > 6 ? arguments[6] : void 0, RI, arguments.length > 7 ? arguments[7] : void 0, arguments.length > 8 && void 0 !== arguments[8] && arguments[8])
      }, II.prototype.beginDirectHierarchyAnimation = function(II, RI, sI, WI, QI, TI, eI, gI, MI) {
        let OI = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
        const lI = II.getDescendants(RI),
          AI = [];
        AI.push(this.beginDirectAnimation(II, sI, WI, QI, TI, eI, gI, MI, OI));
        for (const cI of lI) AI.push(this.beginDirectAnimation(cI, sI, WI, QI, TI, eI, gI, MI, OI));
        return AI
      }, II.prototype.getAnimatableByTarget = function(II) {
        for (let RI = 0; RI < this._activeAnimatables.length; RI++)
          if (this._activeAnimatables[RI].target === II) return this._activeAnimatables[RI];
        return null
      }, II.prototype.getAllAnimatablesByTarget = function(II) {
        const RI = [];
        for (let sI = 0; sI < this._activeAnimatables.length; sI++) this._activeAnimatables[sI].target === II && RI.push(this._activeAnimatables[sI]);
        return RI
      }, II.prototype.stopAnimation = function(II, RI, sI) {
        const WI = this.getAllAnimatablesByTarget(II);
        for (const QI of WI) QI.stop(RI, sI)
      }, II.prototype.stopAllAnimations = function() {
        if (this._activeAnimatables) {
          for (let II = 0; II < this._activeAnimatables.length; II++) this._activeAnimatables[II].stop(void 0, void 0, !0);
          this._activeAnimatables.length = 0
        }
        for (const II of this.animationGroups) II.stop()
      })
    }
    dI.ProcessPausedAnimatables = !1;
    var LI, CI = sI(40251),
      FI = sI(43859),
      iI = sI(43516);
    class mI extends FI.d {
      get _matrix() {
        return this._compose(), this._localMatrix
      }
      set _matrix(II) {
        (II.updateFlag !== this._localMatrix.updateFlag || this._needToCompose) && (this._needToCompose = !1, this._localMatrix.VV(II), this._markAsDirtyAndDecompose())
      }
      constructor(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          eI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          gI = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        super(II, RI.rU(), !1), this.name = II, this.children = [], this.animations = [], this._index = null, this._scalingDeterminant = 1, this._needToDecompose = !0, this._needToCompose = !1, this._linkedTransformNode = null, this._waitingTransformNodeId = null, this._waitingTransformNodeUniqueId = null, this._skeleton = RI, this._localMatrix = WI?.clone() ?? TI.c.Identity(), this._restMatrix = QI ?? this._localMatrix.clone(), this._bindMatrix = eI ?? this._localMatrix.clone(), this._index = gI, this._absoluteMatrix = new TI.c, this._absoluteBindMatrix = new TI.c, this._absoluteInverseBindMatrix = new TI.c, this._finalMatrix = new TI.c, RI.bones.push(this), this.setParent(sI, !1), this._updateAbsoluteBindMatrices()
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
        let RI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (this.parent !== II) {
          if (this.parent) {
            const II = this.parent.children.indexOf(this); - 1 !== II && this.parent.children.splice(II, 1)
          }
          this._parentNode = II, this.parent && this.parent.children.push(this), RI && this._updateAbsoluteBindMatrices(), this.ZQI()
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
        this._restMatrix.VV(II)
      }
      setRestPose(II) {
        this.setRestMatrix(II)
      }
      getBindPose() {
        return this.getBindMatrix()
      }
      setBindMatrix(II) {
        this.nsI(II)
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
          const II = TI.i.VJ[0],
            RI = TI.i.Quaternion[0],
            sI = TI.i.VJ[1];
          this.getRestMatrix().decompose(II, RI, sI), this._linkedTransformNode.position.VV(sI), this._linkedTransformNode.rotationQuaternion = this._linkedTransformNode.rotationQuaternion ?? TI.d.Identity(), this._linkedTransformNode.rotationQuaternion.VV(RI), this._linkedTransformNode.KA.VV(II)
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
        return this._decompose(), this.uWI
      }
      set position(II) {
        this._decompose(), this.uWI.VV(II), this._markAsDirtyAndCompose()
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
      get KA() {
        return this.getScale()
      }
      set KA(II) {
        this.setScale(II)
      }
      get animationPropertiesOverride() {
        return this._skeleton.animationPropertiesOverride
      }
      _decompose() {
        this._needToDecompose && (this._needToDecompose = !1, this._localScaling || (this._localScaling = TI.n.Zero(), this._localRotation = TI.d.Zero(), this.uWI = TI.n.Zero()), this._localMatrix.decompose(this._localScaling, this._localRotation, this.uWI))
      }
      _compose() {
        this._needToCompose && (this._localScaling ? (this._needToCompose = !1, TI.c.ComposeToRef(this._localScaling, this._localRotation, this.uWI, this._localMatrix)) : this._needToCompose = !1)
      }
      nsI(II) {
        let RI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          sI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._bindMatrix.VV(II), RI && this._updateAbsoluteBindMatrices(), sI ? this._matrix = II : this.ZQI()
      }
      _updateAbsoluteBindMatrices(II) {
        let RI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (II || (II = this._bindMatrix), this.parent ? II.multiplyToRef(this.parent._absoluteBindMatrix, this._absoluteBindMatrix) : this._absoluteBindMatrix.VV(II), this._absoluteBindMatrix.invertToRef(this._absoluteInverseBindMatrix), RI)
          for (let sI = 0; sI < this.children.length; sI++) this.children[sI]._updateAbsoluteBindMatrices();
        this._scalingDeterminant = this._absoluteBindMatrix.determinant() < 0 ? -1 : 1
      }
      ZQI() {
        return this._currentRenderId++, this._childUpdateId++, this._skeleton._markAsDirty(), this
      }
      _markAsDirtyAndCompose() {
        this.ZQI(), this._needToCompose = !0
      }
      _markAsDirtyAndDecompose() {
        this.ZQI(), this._needToDecompose = !0
      }
      _updatePosition(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          sI = arguments.length > 2 ? arguments[2] : void 0,
          WI = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const QI = this.getLocalMatrix();
        if (0 == RI) WI ? (QI.addAtIndex(12, II.x), QI.addAtIndex(13, II.y), QI.addAtIndex(14, II.z)) : QI.setTranslationFromFloats(II.x, II.y, II.z);
        else {
          const RI = mI._TmpMats[0],
            eI = mI._TmpVecs[0];
          this.parent ? (RI.VV(this.parent.getAbsoluteMatrix()), sI && RI.multiplyToRef(sI.getWorldMatrix(), RI)) : TI.c.IdentityToRef(RI), WI && RI.setTranslationFromFloats(0, 0, 0), RI.invert(), TI.n.TransformCoordinatesToRef(II, RI, eI), WI ? (QI.addAtIndex(12, eI.x), QI.addAtIndex(13, eI.y), QI.addAtIndex(14, eI.z)) : QI.setTranslationFromFloats(eI.x, eI.y, eI.z)
        }
        this._markAsDirtyAndDecompose()
      }
      translate(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          sI = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(II, RI, sI, !0)
      }
      setPosition(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          sI = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(II, RI, sI, !1)
      }
      setAbsolutePosition(II, RI) {
        this.setPosition(II, 1, RI)
      }
      scale(II, RI, sI) {
        let WI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const QI = this.getLocalMatrix(),
          eI = mI._TmpMats[0];
        TI.c.ScalingToRef(II, RI, sI, eI), eI.multiplyToRef(QI, QI), eI.invert();
        for (const TI of this.children) {
          const WI = TI.getLocalMatrix();
          WI.multiplyToRef(eI, WI), WI.multiplyAtIndex(12, II), WI.multiplyAtIndex(13, RI), WI.multiplyAtIndex(14, sI), TI._markAsDirtyAndDecompose()
        }
        if (this._markAsDirtyAndDecompose(), WI)
          for (const TI of this.children) TI.scale(II, RI, sI, WI)
      }
      setScale(II) {
        this._decompose(), this._localScaling.VV(II), this._markAsDirtyAndCompose()
      }
      getScale() {
        return this._decompose(), this._localScaling
      }
      getScaleToRef(II) {
        this._decompose(), II.VV(this._localScaling)
      }
      setYawPitchRoll(II, RI, sI) {
        let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          QI = arguments.length > 4 ? arguments[4] : void 0;
        if (0 === WI) {
          const eI = mI._TmpQuat;
          return TI.d.RotationYawPitchRollToRef(II, RI, sI, eI), void this.setRotationQuaternion(eI, WI, QI)
        }
        const eI = mI._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(eI, QI)) return;
        const gI = mI._TmpMats[1];
        TI.c.RotationYawPitchRollToRef(II, RI, sI, gI), eI.multiplyToRef(gI, gI), this._rotateWithMatrix(gI, WI, QI)
      }
      rotate(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          WI = arguments.length > 3 ? arguments[3] : void 0;
        const QI = mI._TmpMats[0];
        QI.setTranslationFromFloats(0, 0, 0), TI.c.RotationAxisToRef(II, RI, QI), this._rotateWithMatrix(QI, sI, WI)
      }
      setAxisAngle(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          WI = arguments.length > 3 ? arguments[3] : void 0;
        if (0 === sI) {
          const QI = mI._TmpQuat;
          return TI.d.RotationAxisToRef(II, RI, QI), void this.setRotationQuaternion(QI, sI, WI)
        }
        const QI = mI._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(QI, WI)) return;
        const eI = mI._TmpMats[1];
        TI.c.RotationAxisToRef(II, RI, eI), QI.multiplyToRef(eI, eI), this._rotateWithMatrix(eI, sI, WI)
      }
      setRotation(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          sI = arguments.length > 2 ? arguments[2] : void 0;
        this.setYawPitchRoll(II.y, II.x, II.z, RI, sI)
      }
      setRotationQuaternion(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          sI = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === RI) return this._decompose(), this._localRotation.VV(II), void this._markAsDirtyAndCompose();
        const WI = mI._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(WI, sI)) return;
        const QI = mI._TmpMats[1];
        TI.c.FromQuaternionToRef(II, QI), WI.multiplyToRef(QI, QI), this._rotateWithMatrix(QI, RI, sI)
      }
      setRotationMatrix(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          sI = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === RI) {
          const WI = mI._TmpQuat;
          return TI.d.FromRotationMatrixToRef(II, WI), void this.setRotationQuaternion(WI, RI, sI)
        }
        const WI = mI._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(WI, sI)) return;
        const QI = mI._TmpMats[1];
        QI.VV(II), WI.multiplyToRef(II, QI), this._rotateWithMatrix(QI, RI, sI)
      }
      _rotateWithMatrix(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          sI = arguments.length > 2 ? arguments[2] : void 0;
        const WI = this.getLocalMatrix(),
          QI = WI.m[12],
          TI = WI.m[13],
          eI = WI.m[14],
          gI = this.getParent(),
          MI = mI._TmpMats[3],
          OI = mI._TmpMats[4];
        gI && 1 == RI ? (sI ? (MI.VV(sI.getWorldMatrix()), gI.getAbsoluteMatrix().multiplyToRef(MI, MI)) : MI.VV(gI.getAbsoluteMatrix()), OI.VV(MI), OI.invert(), WI.multiplyToRef(MI, WI), WI.multiplyToRef(II, WI), WI.multiplyToRef(OI, WI)) : 1 == RI && sI ? (MI.VV(sI.getWorldMatrix()), OI.VV(MI), OI.invert(), WI.multiplyToRef(MI, WI), WI.multiplyToRef(II, WI), WI.multiplyToRef(OI, WI)) : WI.multiplyToRef(II, WI), WI.setTranslationFromFloats(QI, TI, eI), this._markAsDirtyAndDecompose()
      }
      _getAbsoluteInverseMatrixUnscaledToRef(II, RI) {
        const sI = mI._TmpMats[2];
        return II.VV(this.getAbsoluteMatrix()), RI ? (II.multiplyToRef(RI.getWorldMatrix(), II), TI.c.ScalingToRef(RI.KA.x, RI.KA.y, RI.KA.z, sI)) : TI.c.IdentityToRef(sI), II.invert(), !isNaN(II.m[0]) && (sI.multiplyAtIndex(0, this._scalingDeterminant), II.multiplyToRef(sI, II), !0)
      }
      Fk() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const sI = TI.n.Zero();
        return this.getPositionToRef(II, RI, sI), sI
      }
      getPositionToRef() {
        let II = arguments.length > 1 ? arguments[1] : void 0,
          RI = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) {
          const II = this.getLocalMatrix();
          RI.x = II.m[12], RI.y = II.m[13], RI.z = II.m[14]
        } else {
          const sI = mI._TmpMats[0].VV(this.getAbsoluteMatrix());
          II && sI.multiplyToRef(II.getWorldMatrix(), sI), RI.x = sI.m[12], RI.y = sI.m[13], RI.z = sI.m[14]
        }
      }
      getAbsolutePosition() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        const RI = TI.n.Zero();
        return this.getPositionToRef(1, II, RI), RI
      }
      getAbsolutePositionToRef(II, RI) {
        this.getPositionToRef(1, II, RI)
      }
      computeAbsoluteMatrices() {
        if (this._compose(), this.parent) this._localMatrix.multiplyToRef(this.parent._absoluteMatrix, this._absoluteMatrix);
        else {
          this._absoluteMatrix.VV(this._localMatrix);
          const II = this._skeleton.getPoseMatrix();
          II && this._absoluteMatrix.multiplyToRef(II, this._absoluteMatrix)
        }
        const II = this.children,
          RI = II.length;
        for (let sI = 0; sI < RI; sI++) II[sI].computeAbsoluteMatrices()
      }
      computeAbsoluteTransforms() {
        this.computeAbsoluteMatrices()
      }
      oII(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const sI = TI.n.Zero();
        return this.getDirectionToRef(II, RI, sI), sI
      }
      getDirectionToRef(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          sI = arguments.length > 2 ? arguments[2] : void 0;
        const WI = mI._TmpMats[0].VV(this.getAbsoluteMatrix());
        RI && WI.multiplyToRef(RI.getWorldMatrix(), WI), TI.n.TransformNormalToRef(II, WI, sI), sI.normalize()
      }
      getRotation() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const sI = TI.n.Zero();
        return this.getRotationToRef(II, RI, sI), sI
      }
      getRotationToRef() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          sI = arguments.length > 2 ? arguments[2] : void 0;
        const WI = mI._TmpQuat;
        this.getRotationQuaternionToRef(II, RI, WI), WI.toEulerAnglesToRef(sI)
      }
      getRotationQuaternion() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const sI = TI.d.Identity();
        return this.getRotationQuaternionToRef(II, RI, sI), sI
      }
      getRotationQuaternionToRef() {
        let II = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          RI = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this._decompose(), RI.VV(this._localRotation);
        else {
          const sI = mI._TmpMats[0],
            WI = this.getAbsoluteMatrix();
          II ? WI.multiplyToRef(II.getWorldMatrix(), sI) : sI.VV(WI), sI.multiplyAtIndex(0, this._scalingDeterminant), sI.multiplyAtIndex(1, this._scalingDeterminant), sI.multiplyAtIndex(2, this._scalingDeterminant), sI.decompose(void 0, RI, void 0)
        }
      }
      getRotationMatrix() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RI = arguments.length > 1 ? arguments[1] : void 0;
        const sI = TI.c.Identity();
        return this.getRotationMatrixToRef(II, RI, sI), sI
      }
      getRotationMatrixToRef() {
        let II = arguments.length > 1 ? arguments[1] : void 0,
          RI = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this.getLocalMatrix().getRotationMatrixToRef(RI);
        else {
          const sI = mI._TmpMats[0],
            WI = this.getAbsoluteMatrix();
          II ? WI.multiplyToRef(II.getWorldMatrix(), sI) : sI.VV(WI), sI.multiplyAtIndex(0, this._scalingDeterminant), sI.multiplyAtIndex(1, this._scalingDeterminant), sI.multiplyAtIndex(2, this._scalingDeterminant), sI.getRotationMatrixToRef(RI)
        }
      }
      getAbsolutePositionFromLocal(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const sI = TI.n.Zero();
        return this.getAbsolutePositionFromLocalToRef(II, RI, sI), sI
      }
      getAbsolutePositionFromLocalToRef(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          sI = arguments.length > 2 ? arguments[2] : void 0;
        const WI = mI._TmpMats[0].VV(this.getAbsoluteMatrix());
        RI && WI.multiplyToRef(RI.getWorldMatrix(), WI), TI.n.TransformCoordinatesToRef(II, WI, sI)
      }
      getLocalPositionFromAbsolute(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const sI = TI.n.Zero();
        return this.getLocalPositionFromAbsoluteToRef(II, RI, sI), sI
      }
      getLocalPositionFromAbsoluteToRef(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          sI = arguments.length > 2 ? arguments[2] : void 0;
        const WI = mI._TmpMats[0].VV(this.getAbsoluteMatrix());
        RI && WI.multiplyToRef(RI.getWorldMatrix(), WI), WI.invert(), TI.n.TransformCoordinatesToRef(II, WI, sI)
      }
      setCurrentPoseAsRest() {
        this.setRestMatrix(this.getLocalMatrix())
      }
      dispose() {
        this._linkedTransformNode = null;
        const II = this._skeleton.bones.indexOf(this);
        if (-1 !== II && this._skeleton.bones.splice(II, 1), this._parentNode && this._parentNode.children) {
          const II = this._parentNode.children,
            RI = II.indexOf(this); - 1 !== RI && II.splice(RI, 1)
        }
        super.dispose()
      }
    }
    mI._TmpVecs = (0, CI.c)(2, TI.n.Zero), mI._TmpQuat = TI.d.Identity(), mI._TmpMats = (0, CI.c)(5, TI.c.Identity), (LI = mI.prototype).copyAnimationRange ?? (LI.copyAnimationRange = (0, iI.h)("Bone", "copyAnimationRange"));
    var VI = sI(43714);
    let DI = !1;
    var BI = sI(43581),
      tI = sI(43965),
      fI = sI(43982),
      YI = sI(43974),
      UI = sI(43761);

    function GI(II, RI) {
      const sI = (0, zI.RandomRange)(0, 1);
      lI.f.LerpToRef(RI.color1, RI.color2, sI, II.color)
    }

    function uI(II, RI) {
      RI.colorDead.subtractToRef(II.color, RI._colorDiff), RI._colorDiff.scaleToRef(1 / II.lifeTime, II.colorStep)
    }

    function NI(II, RI) {
      II._properties.currentColorGradient = RI._colorGradients[0], II._properties.currentColorGradient.getColorToRef(II.color), II._properties.currentColor1.VV(II.color), RI._colorGradients.length > 1 ? RI._colorGradients[1].getColorToRef(II._properties.currentColor2) : II._properties.currentColor2.VV(II.color)
    }

    function aI(II, RI) {
      const sI = RI._colorGradients;
      WI.k.GetCurrentGradient(RI._ratio, sI, ((RI, sI, WI) => {
        RI !== II._properties.currentColorGradient && (II._properties.currentColor1.VV(II._properties.currentColor2), sI.getColorToRef(II._properties.currentColor2), II._properties.currentColorGradient = RI), lI.f.LerpToRef(II._properties.currentColor1, II._properties.currentColor2, WI, II.color), II.color.a < 0 && (II.color.a = 0)
      }))
    }

    function oI(II, RI) {
      II.colorStep.scaleToRef(RI._scaledUpdateSpeed, RI._scaledColorStep), II.color.addInPlace(RI._scaledColorStep), II.color.a < 0 && (II.color.a = 0)
    }

    function PI(II, RI) {
      WI.k.GetCurrentGradient(RI._ratio, RI._angularSpeedGradients, ((RI, sI, WI) => {
        RI !== II._properties.currentAngularSpeedGradient && (II._properties.currentAngularSpeed1 = II._properties.currentAngularSpeed2, II._properties.currentAngularSpeed2 = sI.getFactor(), II._properties.currentAngularSpeedGradient = RI), II.angularSpeed = (0, zI.Lerp)(II._properties.currentAngularSpeed1, II._properties.currentAngularSpeed2, WI)
      }))
    }

    function yI(II, RI) {
      II.angle += II.angularSpeed * RI._scaledUpdateSpeed
    }

    function hI(II, RI) {
      RI.particleEmitterType.startDirectionFunction(RI._emitterWorldMatrix, II.direction, II, RI.isLocal, RI._emitterInverseWorldMatrix)
    }

    function IR(II, RI) {
      RI.startDirectionFunction(RI._emitterWorldMatrix, II.direction, II, RI.isLocal)
    }

    function RR(II, RI) {
      II._properties.currentVelocityGradient = RI._velocityGradients[0], II._properties.currentVelocity1 = II._properties.currentVelocityGradient.getFactor(), RI._velocityGradients.length > 1 ? II._properties.currentVelocity2 = RI._velocityGradients[1].getFactor() : II._properties.currentVelocity2 = II._properties.currentVelocity1
    }

    function sR(II, RI) {
      II._properties.currentLimitVelocityGradient = RI._limitVelocityGradients[0], II._properties.currentLimitVelocity1 = II._properties.currentLimitVelocityGradient.getFactor(), RI._limitVelocityGradients.length > 1 ? II._properties.currentLimitVelocity2 = RI._limitVelocityGradients[1].getFactor() : II._properties.currentLimitVelocity2 = II._properties.currentLimitVelocity1
    }

    function WR(II, RI) {
      WI.k.GetCurrentGradient(RI._ratio, RI._velocityGradients, ((RI, sI, WI) => {
        RI !== II._properties.currentVelocityGradient && (II._properties.currentVelocity1 = II._properties.currentVelocity2, II._properties.currentVelocity2 = sI.getFactor(), II._properties.currentVelocityGradient = RI), II._properties.directionScale *= (0, zI.Lerp)(II._properties.currentVelocity1, II._properties.currentVelocity2, WI)
      }))
    }

    function QR(II, RI) {
      WI.k.GetCurrentGradient(RI._ratio, RI._limitVelocityGradients, ((sI, WI, QI) => {
        sI !== II._properties.currentLimitVelocityGradient && (II._properties.currentLimitVelocity1 = II._properties.currentLimitVelocity2, II._properties.currentLimitVelocity2 = WI.getFactor(), II._properties.currentLimitVelocityGradient = sI);
        const TI = (0, zI.Lerp)(II._properties.currentLimitVelocity1, II._properties.currentLimitVelocity2, QI);
        II.direction.length() > TI && II.direction.scaleInPlace(RI.limitVelocityDamping)
      }))
    }

    function TR(II) {
      II.direction.scaleToRef(II._properties.directionScale, II._properties.scaledDirection)
    }

    function eR(II, RI) {
      RI.particleEmitterType.startPositionFunction(RI._emitterWorldMatrix, II.position, II, RI.isLocal)
    }

    function gR(II, RI) {
      RI.startPositionFunction(RI._emitterWorldMatrix, II.position, II, RI.isLocal)
    }

    function MR(II, RI) {
      II._properties.localPosition ? II._properties.localPosition.VV(II.position) : II._properties.localPosition = II.position.clone(), TI.n.TransformCoordinatesToRef(II._properties.localPosition, RI._emitterWorldMatrix, II.position)
    }

    function OR(II, RI) {
      RI.isLocal && II._properties.localPosition ? (II._properties.localPosition.addInPlace(II._properties.scaledDirection), TI.n.TransformCoordinatesToRef(II._properties.localPosition, RI._emitterWorldMatrix, II.position)) : II.position.addInPlace(II._properties.scaledDirection)
    }

    function lR(II, RI) {
      II._properties.currentDragGradient = RI._dragGradients[0], II._properties.currentDrag1 = II._properties.currentDragGradient.getFactor(), RI._dragGradients.length > 1 ? II._properties.currentDrag2 = RI._dragGradients[1].getFactor() : II._properties.currentDrag2 = II._properties.currentDrag1
    }

    function AR(II, RI) {
      WI.k.GetCurrentGradient(RI._ratio, RI._dragGradients, ((RI, sI, WI) => {
        RI !== II._properties.currentDragGradient && (II._properties.currentDrag1 = II._properties.currentDrag2, II._properties.currentDrag2 = sI.getFactor(), II._properties.currentDragGradient = RI);
        const QI = (0, zI.Lerp)(II._properties.currentDrag1, II._properties.currentDrag2, WI);
        II._properties.scaledDirection.scaleInPlace(1 - QI)
      }))
    }

    function cR(II, RI) {
      II._properties.randomNoiseCoordinates1 && II._properties.randomNoiseCoordinates2 ? (II._properties.randomNoiseCoordinates1.GsI(Math.random(), Math.random(), Math.random()), II._properties.randomNoiseCoordinates2.GsI(Math.random(), Math.random(), Math.random())) : (II._properties.randomNoiseCoordinates1 = new TI.n(Math.random(), Math.random(), Math.random()), II._properties.randomNoiseCoordinates2 = new TI.n(Math.random(), Math.random(), Math.random()))
    }

    function zR(II, RI) {
      const sI = RI._noiseTextureData,
        WI = RI._noiseTextureSize;
      if (sI && WI && II._properties.randomNoiseCoordinates1 && II._properties.randomNoiseCoordinates2) {
        const QI = RI._fetchR(II._properties.randomNoiseCoordinates1.x, II._properties.randomNoiseCoordinates1.y, WI.width, WI.height, sI),
          eI = RI._fetchR(II._properties.randomNoiseCoordinates1.z, II._properties.randomNoiseCoordinates2.x, WI.width, WI.height, sI),
          gI = RI._fetchR(II._properties.randomNoiseCoordinates2.y, II._properties.randomNoiseCoordinates2.z, WI.width, WI.height, sI),
          MI = TI.i.VJ[0],
          OI = TI.i.VJ[1];
        MI.GsI((2 * QI - 1) * RI.noiseStrength.x, (2 * eI - 1) * RI.noiseStrength.y, (2 * gI - 1) * RI.noiseStrength.z), MI.scaleToRef(RI._tempScaledUpdateSpeed, OI), II.direction.addInPlace(OI)
      }
    }

    function JR(II, RI) {
      RI.gravity.scaleToRef(RI._tempScaledUpdateSpeed, RI._scaledGravity), II.direction.addInPlace(RI._scaledGravity)
    }

    function qR(II, RI) {
      II.size = (0, zI.RandomRange)(RI.minSize, RI.maxSize), II.scale.GsI((0, zI.RandomRange)(RI.minScaleX, RI.maxScaleX), (0, zI.RandomRange)(RI.minScaleY, RI.maxScaleY))
    }

    function XR(II, RI) {
      II._properties.currentSizeGradient = RI._sizeGradients[0], II._properties.currentSize1 = II._properties.currentSizeGradient.getFactor(), II.size = II._properties.currentSize1, RI._sizeGradients.length > 1 ? II._properties.currentSize2 = RI._sizeGradients[1].getFactor() : II._properties.currentSize2 = II._properties.currentSize1, II.scale.GsI((0, zI.RandomRange)(RI.minScaleX, RI.maxScaleX), (0, zI.RandomRange)(RI.minScaleY, RI.maxScaleY))
    }

    function wR(II, RI) {
      const sI = RI._actualFrame / RI.targetStopDuration;
      WI.k.GetCurrentGradient(sI, RI._startSizeGradients, ((sI, WI, QI) => {
        sI !== RI._currentStartSizeGradient && (RI._currentStartSize1 = RI._currentStartSize2, RI._currentStartSize2 = WI.getFactor(), RI._currentStartSizeGradient = sI);
        const TI = (0, zI.Lerp)(RI._currentStartSize1, RI._currentStartSize2, QI);
        II.scale.scaleInPlace(TI)
      }))
    }

    function ER(II, RI) {
      WI.k.GetCurrentGradient(RI._ratio, RI._sizeGradients, ((RI, sI, WI) => {
        RI !== II._properties.currentSizeGradient && (II._properties.currentSize1 = II._properties.currentSize2, II._properties.currentSize2 = sI.getFactor(), II._properties.currentSizeGradient = RI), II.size = (0, zI.Lerp)(II._properties.currentSize1, II._properties.currentSize2, WI)
      }))
    }

    function kR(II, RI) {
      II.remapData = new TI.r(0, 1, 0, 1)
    }

    function bR(II, RI) {
      RI._colorRemapGradients && RI._colorRemapGradients.length > 0 && WI.k.GetCurrentGradient(RI._ratio, RI._colorRemapGradients, ((RI, sI, WI) => {
        const QI = (0, zI.Lerp)(RI.factor1, sI.factor1, WI),
          TI = (0, zI.Lerp)(RI.factor2, sI.factor2, WI);
        II.remapData.x = QI, II.remapData.y = TI - QI
      })), RI._alphaRemapGradients && RI._alphaRemapGradients.length > 0 && WI.k.GetCurrentGradient(RI._ratio, RI._alphaRemapGradients, ((RI, sI, WI) => {
        const QI = (0, zI.Lerp)(RI.factor1, sI.factor1, WI),
          TI = (0, zI.Lerp)(RI.factor2, sI.factor2, WI);
        II.remapData.z = QI, II.remapData.w = TI - QI
      }))
    }

    function xR(II, RI) {
      const sI = (0, zI.Clamp)(RI._actualFrame / RI.targetStopDuration);
      WI.k.GetCurrentGradient(sI, RI._lifeTimeGradients, ((RI, WI) => {
        const QI = RI,
          TI = WI,
          eI = QI.getFactor(),
          gI = TI.getFactor(),
          MI = (sI - QI.gradient) / (TI.gradient - QI.gradient);
        II.lifeTime = (0, zI.Lerp)(eI, gI, MI)
      })), RI._emitPower = (0, zI.RandomRange)(RI.minEmitPower, RI.maxEmitPower)
    }

    function SR(II, RI) {
      II.lifeTime = (0, zI.RandomRange)(RI.minLifeTime, RI.maxLifeTime), RI._emitPower = (0, zI.RandomRange)(RI.minEmitPower, RI.maxEmitPower)
    }

    function HR(II, RI) {
      0 === RI._emitPower ? (II._properties.initialDirection ? II._properties.initialDirection.VV(II.direction) : II._properties.initialDirection = II.direction.clone(), II.direction.set(0, 0, 0)) : (II._properties.initialDirection = null, II.direction.scaleInPlace(RI._emitPower)), II.direction.addInPlace(RI._inheritedVelocityOffset)
    }

    function pR(II, RI) {
      II.angularSpeed = (0, zI.RandomRange)(RI.minAngularSpeed, RI.maxAngularSpeed), II.angle = (0, zI.RandomRange)(RI.minInitialRotation, RI.maxInitialRotation)
    }

    function vR(II, RI) {
      II._properties.currentAngularSpeedGradient = RI._angularSpeedGradients[0], II.angularSpeed = II._properties.currentAngularSpeedGradient.getFactor(), II._properties.currentAngularSpeed1 = II.angularSpeed, RI._angularSpeedGradients.length > 1 ? II._properties.currentAngularSpeed2 = RI._angularSpeedGradients[1].getFactor() : II._properties.currentAngularSpeed2 = II._properties.currentAngularSpeed1, II.angle = (0, zI.RandomRange)(RI.minInitialRotation, RI.maxInitialRotation)
    }

    function KR(II, RI) {
      II._properties.initialStartSpriteCellId = RI.startSpriteCellID, II._properties.initialEndSpriteCellId = RI.endSpriteCellID, II._properties.initialSpriteCellLoop = RI.spriteCellLoop
    }

    function rR(II, RI) {
      II.previousItem = RI.previousItem, II.nextItem = RI, RI.previousItem && (RI.previousItem.nextItem = II), RI.previousItem = II
    }

    function dR(II, RI) {
      II.previousItem = RI, II.nextItem = RI.nextItem, RI.nextItem && (RI.nextItem.previousItem = II), RI.nextItem = II
    }

    function jR(II) {
      II.previousItem && (II.previousItem.nextItem = II.nextItem), II.nextItem && (II.nextItem.previousItem = II.previousItem)
    }
    var nR = sI(44025);
    class ZR extends SI {
      get startDirectionFunction() {
        return this._startDirectionFunction
      }
      set startDirectionFunction(II) {
        this._startDirectionFunction !== II && (this._startDirectionFunction = II, this._directionCreation.process = II ? IR : hI)
      }
      get startPositionFunction() {
        return this._startPositionFunction
      }
      set startPositionFunction(II) {
        this._startPositionFunction !== II && (this._startPositionFunction = II, this._positionCreation.process = II ? gR : eR)
      }
      set onDispose(II) {
        this._onDisposeObserver && this.aU.remove(this._onDisposeObserver), this._onDisposeObserver = this.aU.add(II)
      }
      get rC() {
        return this._isDisposed
      }
      get useRampGradients() {
        return this._useRampGradients
      }
      set useRampGradients(II) {
        this._useRampGradients !== II && (this._useRampGradients = II, this._resetEffect(), II ? (this._rampCreation = {
          process: kR,
          previousItem: null,
          nextItem: null
        }, dR(this._rampCreation, this._colorDeadCreation), this._gravityProcessing && (this._remapGradientProcessing = {
          process: bR,
          previousItem: null,
          nextItem: null
        }, dR(this._remapGradientProcessing, this._gravityProcessing))) : (jR(this._rampCreation), jR(this._remapGradientProcessing)))
      }
      get isLocal() {
        return this._isLocal
      }
      set isLocal(II) {
        this._isLocal !== II && (this._isLocal = II, II ? (this._isLocalCreation = {
          process: MR,
          previousItem: null,
          nextItem: null
        }, dR(this._isLocalCreation, this._positionCreation)) : jR(this._isLocalCreation))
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
          process: KR,
          previousItem: null,
          nextItem: null
        }, dR(this._sheetCreation, this._colorDeadCreation)) : jR(this._sheetCreation), this._reset())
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
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this._customWrappers[RI] = new tI.e(this._engine), this._customWrappers[RI].effect = II, this._customWrappers[RI].drawContext && (this._customWrappers[RI].drawContext.useInstancing = this._useInstancing)
      }
      get onBeforeDrawParticlesObservable() {
        return this._onBeforeDrawParticlesObservable || (this._onBeforeDrawParticlesObservable = new QI.d), this._onBeforeDrawParticlesObservable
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
          if (this._noiseTexture = II, !II) return jR(this._noiseCreation), void jR(this._noiseProcessing);
          this._noiseCreation = {
            process: cR,
            previousItem: null,
            nextItem: null
          }, dR(this._noiseCreation, this._colorDeadCreation), this._noiseProcessing = {
            process: zR,
            previousItem: null,
            nextItem: null
          }, dR(this._noiseProcessing, this._positionProcessing)
        }
      }
      constructor(II, RI, sI) {
        let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          eI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          gI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .01,
          OI = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        DI || (DI = !0, ZI(VI.g, mI)), (0, BI.d)(), super(II), this._emitterInverseWorldMatrix = TI.c.Identity(), this._startDirectionFunction = null, this._startPositionFunction = null, this._inheritedVelocityOffset = new TI.n, this.aU = new QI.d, this.onStoppedObservable = new QI.d, this.onStartedObservable = new QI.d, this._noiseTextureSize = null, this._noiseTextureData = null, this._particles = new Array, this._stockParticles = new Array, this._newPartsExcess = 0, this._vertexBuffers = {}, this._renderPassObserver = null, this._scaledColorStep = new lI.f(0, 0, 0, 0), this._colorDiff = new lI.f(0, 0, 0, 0), this._scaledGravity = TI.n.Zero(), this._currentRenderId = -1, this._useInstancing = !1, this._useFixedCapacityForSnapshot = !1, this._fixedCapacityHighWaterMark = 0, this._isDisposed = !1, this._started = !1, this._stopped = !1, this._actualFrame = 0, this._currentEmitRate1 = 0, this._currentEmitRate2 = 0, this._currentStartSize1 = 0, this._currentStartSize2 = 0, this.updateInAnimate = !0, this._rawTextureWidth = 256, this._useRampGradients = !1, this._updateQueueStart = null, this._startSizeCreation = null, this._createQueueStart = null, this._isLocal = !1, this.isGPU = !1, this._shaderLanguage = 0, this._onBeforeDrawParticlesObservable = null, this._emitFromParticle = II => {}, this.recycleParticle = II => {
          const RI = this._particles.pop();
          RI !== II && RI.copyTo(II), RI.metadata = null, this._stockParticles.push(RI)
        }, this._createParticle = () => {
          let II;
          return 0 !== this._stockParticles.length ? (II = this._stockParticles.pop(), II._reset()) : II = new pI(this), this._prepareParticle(II), II
        }, this.paused = !1, this._shadersLoaded = !1, this._capacity = RI, this._epsilon = gI, sI && "Scene" !== sI.getClassName() ? (this._engine = sI, this.defaultProjectionMatrix = TI.c.PerspectiveFovLH(.8, 1, .1, 100, this._engine.isNDCHalfZRange)) : (this._scene = sI || MI.e.LastCreatedScene, this._engine = this._scene.iJ(), this.uniqueId = this._scene.getUniqueId(), this.layerMask = this._scene.defaultRenderableLayerMask, this._scene.uZ.push(this)), this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._initShaderSourceAsync(), this._lifeTimeCreation = {
          process: SR,
          previousItem: null,
          nextItem: null
        }, this._positionCreation = {
          process: eR,
          previousItem: null,
          nextItem: null
        }, dR(this._positionCreation, this._lifeTimeCreation), this._directionCreation = {
          process: hI,
          previousItem: null,
          nextItem: null
        }, dR(this._directionCreation, this._positionCreation), this._emitPowerCreation = {
          process: HR,
          previousItem: null,
          nextItem: null
        }, dR(this._emitPowerCreation, this._directionCreation), this._sizeCreation = {
          process: qR,
          previousItem: null,
          nextItem: null
        }, dR(this._sizeCreation, this._emitPowerCreation), this._angleCreation = {
          process: pR,
          previousItem: null,
          nextItem: null
        }, dR(this._angleCreation, this._sizeCreation), this._colorCreation = {
          process: GI,
          previousItem: null,
          nextItem: null
        }, dR(this._colorCreation, this._angleCreation), this._colorDeadCreation = {
          process: uI,
          previousItem: null,
          nextItem: null
        }, dR(this._colorDeadCreation, this._colorCreation), this._createQueueStart = this._lifeTimeCreation, OI || (this._colorProcessing = {
          process: oI,
          previousItem: null,
          nextItem: null
        }, this._angularSpeedProcessing = {
          process: yI,
          previousItem: null,
          nextItem: null
        }, dR(this._angularSpeedProcessing, this._colorProcessing), this._directionProcessing = {
          process: TR,
          previousItem: null,
          nextItem: null
        }, dR(this._directionProcessing, this._angularSpeedProcessing), this._positionProcessing = {
          process: OR,
          previousItem: null,
          nextItem: null
        }, dR(this._positionProcessing, this._directionProcessing), this._gravityProcessing = {
          process: JR,
          previousItem: null,
          nextItem: null
        }, dR(this._gravityProcessing, this._positionProcessing), this._updateQueueStart = this._colorProcessing), this._isAnimationSheetEnabled = eI, this._attachImageProcessingConfiguration(null), this._customWrappers = {
          0: new tI.e(this._engine)
        }, this._customWrappers[0].effect = WI, this._drawWrappers = [], this._useInstancing = this._engine.getCaps().instancedArrays, this._createIndexBuffer(), this._createVertexBuffers(), this.particleEmitterType = new AI.e, this.updateFunction = II => {
          this.noiseTexture && (this._noiseTextureSize = this.noiseTexture.getSize(), this.noiseTexture.getContent()?.then((II => {
            this._noiseTextureData = II
          })));
          const RI = II === this._particles;
          for (let sI = 0; sI < II.length; sI++) {
            const WI = II[sI];
            this._tempScaledUpdateSpeed = this._scaledUpdateSpeed;
            const QI = WI.age;
            if (WI.age += this._tempScaledUpdateSpeed, WI.age > WI.lifeTime) {
              const II = WI.age - QI,
                RI = WI.lifeTime - QI;
              this._tempScaledUpdateSpeed = RI * this._tempScaledUpdateSpeed / II, WI.age = WI.lifeTime
            }
            this._ratio = WI.age / WI.lifeTime, WI._properties.directionScale = this._tempScaledUpdateSpeed;
            let TI = this._updateQueueStart;
            for (; TI;) TI.process(WI, this), TI = TI.nextItem;
            if (this._isAnimationSheetEnabled && !OI && WI.updateCellIndex(), WI._inheritParticleInfoToSubEmitters(), WI.age >= WI.lifeTime) {
              if (this._emitFromParticle(WI), WI._properties.attachedSubEmitters) {
                for (const II of WI._properties.attachedSubEmitters) II.particleSystem.disposeOnStop = !0, II.particleSystem.stop();
                WI._properties.attachedSubEmitters = null
              }
              this.recycleParticle(WI), RI && sI--
            } else;
          }
        }
      }
      serialize(II) {
        throw new Error("Method not implemented.")
      }
      clone(II, RI) {
        throw new Error("Method not implemented.")
      }
      _syncLifeTimeCreation() {
        this.targetStopDuration && this._lifeTimeGradients && this._lifeTimeGradients.length > 0 ? this._lifeTimeCreation.process = xR : this._lifeTimeCreation.process = SR
      }
      _syncStartSizeCreation() {
        this._startSizeGradients && this._startSizeGradients[0] && this.targetStopDuration ? this._startSizeCreation || (this._startSizeCreation = {
          process: wR,
          previousItem: null,
          nextItem: null
        }, dR(this._startSizeCreation, this._sizeCreation)) : this._startSizeCreation && (jR(this._startSizeCreation), this._startSizeCreation = null)
      }
      get targetStopDuration() {
        return this._targetStopDuration
      }
      set targetStopDuration(II) {
        this.targetStopDuration !== II && (this._targetStopDuration = II, this._syncLifeTimeCreation(), this._syncStartSizeCreation())
      }
      addLifeTimeGradient(II, RI, sI) {
        return this._lifeTimeGradients || (this._lifeTimeGradients = []), this._addFactorGradient(this._lifeTimeGradients, II, RI, sI), this._syncLifeTimeCreation(), this
      }
      removeLifeTimeGradient(II) {
        return this._removeFactorGradient(this._lifeTimeGradients, II), this._syncLifeTimeCreation(), this
      }
      addSizeGradient(II, RI, sI) {
        return this._sizeGradients || (this._sizeGradients = []), 0 === this._sizeGradients.length && (this._sizeCreation.process = XR, this._sizeGradientProcessing = {
          process: ER,
          previousItem: null,
          nextItem: null
        }, rR(this._sizeGradientProcessing, this._gravityProcessing)), this._addFactorGradient(this._sizeGradients, II, RI, sI), this
      }
      removeSizeGradient(II) {
        return this._removeFactorGradient(this._sizeGradients, II), 0 === this._sizeGradients?.length && (jR(this._sizeGradientProcessing), this._sizeCreation.process = qR), this
      }
      addColorRemapGradient(II, RI, sI) {
        return this._colorRemapGradients || (this._colorRemapGradients = []), this._addFactorGradient(this._colorRemapGradients, II, RI, sI), this
      }
      removeColorRemapGradient(II) {
        return this._removeFactorGradient(this._colorRemapGradients, II), this
      }
      addAlphaRemapGradient(II, RI, sI) {
        return this._alphaRemapGradients || (this._alphaRemapGradients = []), this._addFactorGradient(this._alphaRemapGradients, II, RI, sI), this
      }
      removeAlphaRemapGradient(II) {
        return this._removeFactorGradient(this._alphaRemapGradients, II), this
      }
      addAngularSpeedGradient(II, RI, sI) {
        return this._angularSpeedGradients || (this._angularSpeedGradients = []), 0 === this._angularSpeedGradients.length && (this._angleCreation.process = vR, this._angularSpeedGradientProcessing = {
          process: PI,
          previousItem: null,
          nextItem: null
        }, rR(this._angularSpeedGradientProcessing, this._angularSpeedProcessing)), this._addFactorGradient(this._angularSpeedGradients, II, RI, sI), this
      }
      removeAngularSpeedGradient(II) {
        return this._removeFactorGradient(this._angularSpeedGradients, II), 0 === this._angularSpeedGradients?.length && (this._angleCreation.process = pR, jR(this._angularSpeedGradientProcessing)), this
      }
      addVelocityGradient(II, RI, sI) {
        return this._velocityGradients || (this._velocityGradients = []), 0 === this._velocityGradients.length && (this._velocityCreation = {
          process: RR,
          previousItem: null,
          nextItem: null
        }, dR(this._velocityCreation, this._angleCreation), this._velocityGradientProcessing = {
          process: WR,
          previousItem: null,
          nextItem: null
        }, rR(this._velocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._velocityGradients, II, RI, sI), this
      }
      removeVelocityGradient(II) {
        return this._removeFactorGradient(this._velocityGradients, II), 0 === this._velocityGradients?.length && (jR(this._velocityCreation), jR(this._velocityGradientProcessing)), this
      }
      addLimitVelocityGradient(II, RI, sI) {
        return this._limitVelocityGradients || (this._limitVelocityGradients = []), 0 === this._limitVelocityGradients.length && (this._limitVelocityCreation = {
          process: sR,
          previousItem: null,
          nextItem: null
        }, dR(this._limitVelocityCreation, this._angleCreation), this._limitVelocityGradientProcessing = {
          process: QR,
          previousItem: null,
          nextItem: null
        }, dR(this._limitVelocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._limitVelocityGradients, II, RI, sI), this
      }
      removeLimitVelocityGradient(II) {
        return this._removeFactorGradient(this._limitVelocityGradients, II), 0 === this._limitVelocityGradients?.length && (jR(this._limitVelocityCreation), jR(this._limitVelocityGradientProcessing)), this
      }
      addDragGradient(II, RI, sI) {
        return this._dragGradients || (this._dragGradients = []), 0 === this._dragGradients.length && (this._dragCreation = {
          process: lR,
          previousItem: null,
          nextItem: null
        }, rR(this._dragCreation, this._colorDeadCreation), this._dragGradientProcessing = {
          process: AR,
          previousItem: null,
          nextItem: null
        }, rR(this._dragGradientProcessing, this._positionProcessing)), this._addFactorGradient(this._dragGradients, II, RI, sI), this
      }
      removeDragGradient(II) {
        return this._removeFactorGradient(this._dragGradients, II), 0 === this._dragGradients?.length && (jR(this._dragCreation), jR(this._dragGradientProcessing)), this
      }
      addStartSizeGradient(II, RI, sI) {
        return this._startSizeGradients || (this._startSizeGradients = []), this._addFactorGradient(this._startSizeGradients, II, RI, sI), this._syncStartSizeCreation(), this
      }
      removeStartSizeGradient(II) {
        return this._removeFactorGradient(this._startSizeGradients, II), this._syncStartSizeCreation(), this
      }
      _createRampGradientTexture() {
        if (!this._rampGradients || !this._rampGradients.length || this._rampGradientsTexture || !this._scene) return;
        const II = new Uint8Array(4 * this._rawTextureWidth),
          RI = lI.k.Color3[0];
        for (let sI = 0; sI < this._rawTextureWidth; sI++) {
          const QI = sI / this._rawTextureWidth;
          WI.k.GetCurrentGradient(QI, this._rampGradients, ((WI, QI, TI) => {
            lI.e.LerpToRef(WI.color, QI.color, TI, RI), II[4 * sI] = 255 * RI.r, II[4 * sI + 1] = 255 * RI.g, II[4 * sI + 2] = 255 * RI.b, II[4 * sI + 3] = 255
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
        this._rampGradients && (this._rampGradients.sort(((II, RI) => II.gradient < RI.gradient ? -1 : II.gradient > RI.gradient ? 1 : 0)), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._createRampGradientTexture())
      }
      addRampGradient(II, RI) {
        this._rampGradients || (this._rampGradients = []);
        const sI = new WI.f(II, RI);
        return this._rampGradients.push(sI), this._syncRampGradientTexture(), this
      }
      removeRampGradient(II) {
        return this._removeGradientAndTexture(II, this._rampGradients, this._rampGradientsTexture), this._rampGradientsTexture = null, this._rampGradients && this._rampGradients.length > 0 && this._createRampGradientTexture(), this
      }
      addColorGradient(II, RI, sI) {
        this._colorGradients || (this._colorGradients = []), 0 === this._colorGradients.length && (this._colorCreation.process = NI, this._colorProcessing.process = aI);
        const QI = new WI.d(II, RI, sI);
        return this._colorGradients.push(QI), this._colorGradients.sort(((II, RI) => II.gradient < RI.gradient ? -1 : II.gradient > RI.gradient ? 1 : 0)), this
      }
      removeColorGradient(II) {
        if (!this._colorGradients) return this;
        let RI = 0;
        for (const sI of this._colorGradients) {
          if (sI.gradient === II) {
            this._colorGradients.splice(RI, 1);
            break
          }
          RI++
        }
        return 0 === this._colorGradients.length && (this._colorCreation.process = GI, this._colorProcessing.process = oI), this
      }
      resetDrawCache() {
        if (this._drawWrappers) {
          for (const II of this._drawWrappers)
            if (II)
              for (const RI of II) RI?.dispose();
          this._drawWrappers = []
        }
      }
      _fetchR(II, RI, sI, WI, QI) {
        return QI[4 * (((II = .5 * Math.abs(II) + .5) * sI % sI | 0) + ((RI = .5 * Math.abs(RI) + .5) * WI % WI | 0) * sI)] / 255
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
          RI = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
        this._vertexData = new Float32Array(this._capacity * RI), this._vertexBuffer = new eI.c(II, this._vertexData, !0, RI);
        let sI = 0;
        const WI = this._vertexBuffer.createVertexBuffer(eI.i.PositionKind, sI, 3, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[eI.i.PositionKind] = WI, sI += 3;
        const QI = this._vertexBuffer.createVertexBuffer(eI.i.ColorKind, sI, 4, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[eI.i.ColorKind] = QI, sI += 4;
        const TI = this._vertexBuffer.createVertexBuffer("angle", sI, 1, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.angle = TI, sI += 1;
        const gI = this._vertexBuffer.createVertexBuffer("size", sI, 2, this._vertexBufferSize, this._useInstancing);
        if (this._vertexBuffers.size = gI, sI += 2, this._isAnimationSheetEnabled) {
          const II = this._vertexBuffer.createVertexBuffer("cellIndex", sI, 1, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.cellIndex = II, sI += 1
        }
        if (!this._isBillboardBased || 8 === this.billboardMode || 9 === this.billboardMode) {
          const II = this._vertexBuffer.createVertexBuffer("direction", sI, 3, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.direction = II, sI += 3
        }
        if (this._useRampGradients) {
          const II = this._vertexBuffer.createVertexBuffer("remapData", sI, 4, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.remapData = II, sI += 4
        }
        let MI;
        if (this._useInstancing) {
          const RI = new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]);
          this._spriteBuffer = new eI.c(II, RI, !1, 2), MI = this._spriteBuffer.createVertexBuffer("offset", 0, 2)
        } else MI = this._vertexBuffer.createVertexBuffer("offset", sI, 2, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.offset = MI, this.resetDrawCache()
      }
      _createIndexBuffer() {
        if (this._useInstancing) return void(this._linesIndexBufferUseInstancing = this._engine.createIndexBuffer(new Uint32Array([0, 1, 1, 3, 3, 2, 2, 0, 0, 3])));
        const II = [],
          RI = [];
        let sI = 0;
        for (let WI = 0; WI < this._capacity; WI++) II.push(sI), II.push(sI + 1), II.push(sI + 2), II.push(sI), II.push(sI + 2), II.push(sI + 3), RI.push(sI, sI + 1, sI + 1, sI + 2, sI + 2, sI + 3, sI + 3, sI, sI, sI + 3), sI += 4;
        this._indexBuffer = this._engine.createIndexBuffer(II), this._linesIndexBuffer = this._engine.createIndexBuffer(RI)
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
              for (let RI = 0; RI < this.preWarmCycles; RI++) this.animate(!0), II.render()
            }))
          }));
          else
            for (let RI = 0; RI < this.preWarmCycles; RI++) this.animate(!0)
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
      _appendParticleVertex(II, RI, sI, WI) {
        let QI = II * this._vertexBufferSize;
        const eI = TI.i.VJ[0].VV(this._scene?.floatingOriginOffset || TI.n.ZeroReadOnly);
        if (this._vertexData[QI++] = RI.position.x + this.worldOffset.x - eI.x, this._vertexData[QI++] = RI.position.y + this.worldOffset.y - eI.y, this._vertexData[QI++] = RI.position.z + this.worldOffset.z - eI.z, this._vertexData[QI++] = RI.color.r, this._vertexData[QI++] = RI.color.g, this._vertexData[QI++] = RI.color.b, this._vertexData[QI++] = RI.color.a, this._vertexData[QI++] = RI.angle, this._vertexData[QI++] = RI.scale.x * RI.size, this._vertexData[QI++] = RI.scale.y * RI.size, this._isAnimationSheetEnabled && (this._vertexData[QI++] = RI.cellIndex), this._isBillboardBased) 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexData[QI++] = RI.direction.x, this._vertexData[QI++] = RI.direction.y, this._vertexData[QI++] = RI.direction.z);
        else if (RI._properties.initialDirection) {
          let II = RI._properties.initialDirection;
          this.isLocal && (TI.n.TransformNormalToRef(II, this._emitterWorldMatrix, TI.i.VJ[0]), II = TI.i.VJ[0]), 0 === II.x && 0 === II.z && (II.x = .001), this._vertexData[QI++] = II.x, this._vertexData[QI++] = II.y, this._vertexData[QI++] = II.z
        } else {
          let II = RI.direction;
          this.isLocal && (TI.n.TransformNormalToRef(II, this._emitterWorldMatrix, TI.i.VJ[0]), II = TI.i.VJ[0]), 0 === II.x && 0 === II.z && (II.x = .001), this._vertexData[QI++] = II.x, this._vertexData[QI++] = II.y, this._vertexData[QI++] = II.z
        }
        this._useRampGradients && RI.remapData && (this._vertexData[QI++] = RI.remapData.x, this._vertexData[QI++] = RI.remapData.y, this._vertexData[QI++] = RI.remapData.z, this._vertexData[QI++] = RI.remapData.w), this._useInstancing || (this._isAnimationSheetEnabled && (0 === sI ? sI = this._epsilon : 1 === sI && (sI = 1 - this._epsilon), 0 === WI ? WI = this._epsilon : 1 === WI && (WI = 1 - this._epsilon)), this._vertexData[QI++] = sI, this._vertexData[QI] = WI)
      }
      _prepareParticle(II) {}
      _createNewOnes(II) {
        let RI;
        for (let sI = 0; sI < II && this._particles.length !== this._capacity; sI++) {
          RI = this._createParticle(), this._particles.push(RI);
          let II = this._createQueueStart;
          for (; II;) II.process(RI, this), II = II.nextItem;
          RI._inheritParticleInfoToSubEmitters()
        }
      }
      _update(II) {
        if (this._alive = this._particles.length > 0, this.emitter.position) {
          const II = this.emitter;
          this._emitterWorldMatrix = II.getWorldMatrix()
        } else {
          const II = this.emitter;
          this._emitterWorldMatrix = TI.c.Translation(II.x, II.y, II.z)
        }
        this._emitterWorldMatrix.invertToRef(this._emitterInverseWorldMatrix), this.updateFunction(this._particles), this._createNewOnes(II)
      }
      static _GetAttributeNamesOrOptions() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const WI = [eI.i.PositionKind, eI.i.ColorKind, "angle", "offset", "size"];
        return II && WI.push("cellIndex"), RI || WI.push("direction"), sI && WI.push("remapData"), WI
      }
      static _GetEffectCreationOptions() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const WI = ["invView", "view", "projection", "textureMask", "translationPivot", "eyePosition"];
        return (0, fI.d)(WI), II && WI.push("particlesInfos"), RI && WI.push("logarithmicDepthConstant"), sI && (WI.push("vFogInfos"), WI.push("vFogColor")), WI
      }
      fillDefines(II, RI) {
        let sI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._scene && ((0, fI.m)(this, this._scene, II), this.applyFog && this._scene.fogEnabled && 0 !== this._scene.fogMode && II.push("#define FOG")), this._isAnimationSheetEnabled && II.push("#define ANIMATESHEET"), this.useLogarithmicDepth && II.push("#define LOGARITHMICDEPTH"), RI === SI.BLENDMODE_MULTIPLY && II.push("#define BLENDMULTIPLYMODE"), this.isLocal && II.push("#define LOCAL"), this._useRampGradients && II.push("#define RAMPGRADIENT"), this._isBillboardBased) switch (II.push("#define BILLBOARD"), this.billboardMode) {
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
        sI && this._imageProcessingConfiguration && (this._imageProcessingConfiguration.prepareDefines(this._imageProcessingConfigurationDefines), II.push(this._imageProcessingConfigurationDefines.toString()))
      }
      fillUniformsAttributesAndSamplerNames(II, RI, sI) {
        RI.push(...ZR._GetAttributeNamesOrOptions(this._isAnimationSheetEnabled, this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode, this._useRampGradients)), II.push(...ZR._GetEffectCreationOptions(this._isAnimationSheetEnabled, this.useLogarithmicDepth, this.applyFog)), sI.push("diffuseSampler", "rampSampler"), this._imageProcessingConfiguration && ((0, UI.d)(II, this._imageProcessingConfigurationDefines), (0, UI.b)(sI, this._imageProcessingConfigurationDefines))
      }
      _getWrapper(II) {
        var RI;
        const sI = this._getCustomDrawWrapper(II);
        if (sI?.effect) return sI;
        const WI = [];
        this.fillDefines(WI, II);
        const TI = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          eI = nR.c._PrepareStringDefines(TI, WI),
          gI = eI ? nR.c.GetConfiguration(TI) : void 0;
        let MI = this._drawWrappers[TI];
        MI || (MI = this._drawWrappers[TI] = [], 0 === TI || this._renderPassObserver || (this._renderPassObserver = ((RI = this._engine)._onReleaseRenderPassObservable ?? (RI._onReleaseRenderPassObservable = new QI.d)).add((II => {
          const RI = this._drawWrappers[II];
          if (RI) {
            for (const II of RI) II?.dispose();
            delete this._drawWrappers[II]
          }
        }))));
        let OI = MI[II];
        OI || (OI = new tI.e(this._engine), OI.drawContext && (OI.drawContext.useInstancing = this._useInstancing), MI[II] = OI);
        const lI = WI.join("\n");
        if (OI.defines !== lI) {
          const II = [],
            RI = [],
            sI = [];
          this.fillUniformsAttributesAndSamplerNames(RI, II, sI), eI && (RI.push("cameraInfo", "objectId", "meshBlendTag", "geometryZeroAlphaDiscard"), this.isLocal && void 0 !== gI?.defines.PREPASS_LOCAL_POSITION_INDEX && RI.push("inverseEmitterWM", "geometryWorldOffset")), OI.setEffect(this._engine.createEffect("particles", {
            attributes: II,
            uniformsNames: RI,
            samplers: sI,
            defines: lI,
            shaderLanguage: this._shaderLanguage,
            multiTarget: eI,
            indexParameters: eI ? {
              buffersCount: gI?._mrtCount ?? 0
            } : void 0
          }, this._engine), lI)
        }
        return OI
      }
      _bindGeometryRendering(II) {
        const RI = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          sI = nR.c.GetConfiguration(RI);
        if (!sI?._defines) return;
        II.setFloat("objectId", 0), II.setInt("meshBlendTag", 0);
        const WI = this._scene?.activeCamera;
        if (II.setFloat2("cameraInfo", WI?.minZ ?? 0, WI?.maxZ ?? 1), this.isLocal && void 0 !== sI.defines.PREPASS_LOCAL_POSITION_INDEX) {
          II.setMatrix("inverseEmitterWM", this._emitterInverseWorldMatrix);
          const RI = this.worldOffset.subtractToRef(this._scene?.floatingOriginOffset || TI.n.ZeroReadOnly, TI.i.VJ[0]);
          II.setVector3("geometryWorldOffset", RI)
        }
      }
      animate() {
        let II, RI = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._started && !this.paused) {
          if (!RI && this._scene) {
            if (!this.isReady()) return;
            if (this._currentRenderId === this._scene.getFrameId()) return;
            this._currentRenderId = this._scene.getFrameId()
          }
          if (this._scaledUpdateSpeed = this.updateSpeed * (RI ? this.preWarmStepOffset : this._scene?.getAnimationRatio() || 1), this.manualEmitCount > -1) II = this.manualEmitCount, this._newPartsExcess = 0, this.manualEmitCount = 0;
          else {
            const RI = this._calculateEmitRate();
            II = RI * this._scaledUpdateSpeed | 0, this._newPartsExcess += RI * this._scaledUpdateSpeed - II
          }
          if (this._newPartsExcess > 1 && (II += this._newPartsExcess | 0, this._newPartsExcess -= this._newPartsExcess | 0), this._alive = !1, this._stopped ? II = 0 : (this._actualFrame += this._scaledUpdateSpeed, this.targetStopDuration && this._actualFrame >= this.targetStopDuration && this.stop()), this._update(II), this._stopped && (this._alive || (this._started = !1, this.onAnimationEnd && this.onAnimationEnd(), this.disposeOnStop && this._scene && this._scene._toBeDisposed.push(this))), !RI) {
            let II = 0;
            for (let RI = 0; RI < this._particles.length; RI++) {
              const sI = this._particles[RI];
              this._appendParticleVertices(II, sI), II += this._useInstancing ? 1 : 4
            }
            if (this._vertexBuffer)
              if (this._useFixedCapacityForSnapshot) {
                const II = this._vertexBufferSize * (this._useInstancing ? 1 : 4),
                  RI = this._particles.length;
                RI < this._fixedCapacityHighWaterMark && this._vertexData.fill(0, RI * II, this._fixedCapacityHighWaterMark * II), this._fixedCapacityHighWaterMark = RI, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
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
          const RI = this._actualFrame / this.targetStopDuration;
          WI.k.GetCurrentGradient(RI, this._emitRateGradients, ((RI, sI, WI) => {
            RI !== this._currentEmitRateGradient && (this._currentEmitRate1 = this._currentEmitRate2, this._currentEmitRate2 = sI.getFactor(), this._currentEmitRateGradient = RI), II = (0, zI.Lerp)(this._currentEmitRate1, this._currentEmitRate2, WI)
          }))
        }
        return II
      }
      _appendParticleVertices(II, RI) {
        this._appendParticleVertex(II++, RI, 0, 0), this._useInstancing || (this._appendParticleVertex(II++, RI, 1, 0), this._appendParticleVertex(II++, RI, 1, 1), this._appendParticleVertex(II, RI, 0, 1))
      }
      rebuild() {
        this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._createIndexBuffer(), this._spriteBuffer?._rebuild(), this._createVertexBuffers(), this.resetDrawCache()
      }
      async _initShaderSourceAsync() {
        this._engine.isWebGPU && !ZR.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([sI.e(699).then((() => sI(67121))), sI.e(693).then((() => sI(67129)))])) : await Promise.all([sI.e(682).then((() => sI(67131))), Promise.all([sI.e(675), sI.e(709)]).then((() => sI(67140)))]), this._shadersLoaded = !0
      }
      isReady() {
        if (!this._shadersLoaded) return !1;
        if (!this.emitter || this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady() || !this.particleTexture || !this.particleTexture.isReady()) return !1;
        if (this.blendMode !== SI.BLENDMODE_MULTIPLYADD) {
          if (!this._getWrapper(this.blendMode).effect.isReady()) return !1
        } else {
          if (!this._getWrapper(SI.BLENDMODE_MULTIPLY).effect.isReady()) return !1;
          if (!this._getWrapper(SI.BLENDMODE_ADD).effect.isReady()) return !1
        }
        return !0
      }
      _render(II) {
        const RI = this._getWrapper(II),
          sI = RI.effect,
          WI = this._engine;
        WI.enableEffect(RI);
        const QI = this.defaultViewMatrix ?? this._scene.getViewMatrix();
        sI.setTexture("diffuseSampler", this.particleTexture), sI.setMatrix("view", QI);
        const eI = this.defaultProjectionMatrix ?? this._scene.getProjectionMatrix();
        if (sI.setMatrix("projection", eI), this._isAnimationSheetEnabled && this.particleTexture) {
          const II = this.particleTexture.getBaseSize();
          sI.setFloat3("particlesInfos", this.spriteCellWidth / II.width, this.spriteCellHeight / II.height, this.spriteCellWidth / II.width)
        }
        if (sI.setVector2("translationPivot", this.translationPivot), sI.setFloat4("textureMask", this.textureMask.r, this.textureMask.g, this.textureMask.b, this.textureMask.a), this._isBillboardBased && this._scene) {
          const II = this._scene.activeCamera;
          sI.setVector3("eyePosition", II.globalPosition)
        }
        this._rampGradientsTexture && (this._rampGradients && this._rampGradients.length || (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), sI.setTexture("rampSampler", this._rampGradientsTexture));
        const gI = sI.defines;
        this._scene && ((0, fI.h)(sI, this, this._scene), this.applyFog && (0, YI.g)(this._scene, void 0, sI)), gI.indexOf("#define BILLBOARDMODE_ALL") >= 0 && (QI.invertToRef(TI.i.Matrix[0]), sI.setMatrix("invView", TI.i.Matrix[0])), sI._multiTarget && this._bindGeometryRendering(sI), void 0 !== this._vertexArrayObject ? this._scene?.forceWireframe ? WI.bindBuffers(this._vertexBuffers, this._linesIndexBufferUseInstancing, sI) : (this._vertexArrayObject || (this._vertexArrayObject = this._engine.recordVertexArrayObject(this._vertexBuffers, this._indexBuffer, sI)), this._engine.bindVertexArrayObject(this._vertexArrayObject, this._indexBuffer)) : this._indexBuffer ? WI.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBuffer : this._indexBuffer, sI) : WI.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBufferUseInstancing : null, sI), this.useLogarithmicDepth && this._scene && (0, YI.p)(gI, sI, this._scene), this._imageProcessingConfiguration && !this._imageProcessingConfiguration.applyByPostProcess && this._imageProcessingConfiguration.bind(sI), this._setEngineBasedOnBlendMode(II), sI._multiTarget && nR.c._BindZeroAlphaDiscard(WI, sI);
        let MI = !1;
        try {
          nR.c._BindAttachmentsForEffect(WI, sI) && (this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.notifyObservers(sI), this._useInstancing ? this._scene?.forceWireframe ? WI.drawElementsType(6, 0, 10, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : WI.drawArraysType(7, 0, 4, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : this._scene?.forceWireframe ? WI.drawElementsType(1, 0, 10 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)) : WI.drawElementsType(0, 0, 6 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)), MI = !0)
        } finally {
          nR.c._RestoreAttachments(WI)
        }
        return MI ? this._particles.length : 0
      }
      render() {
        if (!this.isReady() || !this._particles.length && !this._useFixedCapacityForSnapshot) return 0;
        const II = this._engine;
        let RI;
        return II.setState && (II.setState(!1), this.forceDepthWrite && II.setDepthWrite(!0)), RI = this.blendMode === SI.BLENDMODE_MULTIPLYADD ? this._render(SI.BLENDMODE_MULTIPLY) + this._render(SI.BLENDMODE_ADD) : this._render(this.blendMode), this._engine.unbindInstanceAttributes(), this._engine.setAlphaMode(0), RI
      }
      _onDispose() {}
      dispose() {
        let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this._engine._onReleaseRenderPassObservable?.remove(this._renderPassObserver), this._renderPassObserver = null, this.resetDrawCache(), this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._indexBuffer && (this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null), this._linesIndexBuffer && (this._engine._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null), this._linesIndexBufferUseInstancing && (this._engine._releaseBuffer(this._linesIndexBufferUseInstancing), this._linesIndexBufferUseInstancing = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayObject = null), II && this.particleTexture && (this.particleTexture.dispose(), this.particleTexture = null), II && this.noiseTexture && (this.noiseTexture.dispose(), this.noiseTexture = null), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._onDispose(RI, sI), this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.clear(), this._scene) {
          const II = this._scene.uZ.indexOf(this);
          II > -1 && this._scene.uZ.splice(II, 1), this._scene._activeParticleSystems.dispose()
        }
        this.aU.notifyObservers(this), this.aU.clear(), this.onStoppedObservable.clear(), this.onStartedObservable.clear(), this.reset(), this._isDisposed = !0
      }
    }
    ZR.ForceGLSL = !1;
    var LR, CR = sI(40277);
    ! function(II) {
      II[II.ATTACHED = 0] = "ATTACHED", II[II.END = 1] = "END"
    }(LR || (LR = {}));
    class FR {
      constructor(II) {
        if (this.particleSystem = II, this.type = 1, this.inheritDirection = !1, this.inheritedVelocityAmount = 0, !II.emitter || !II.emitter.dispose) {
          const RI = (0, CR.c)("BABYLON.AbstractMesh");
          II.emitter = new RI("SubemitterSystemEmitter", II.rU()), II._disposeEmitterOnDispose = !0
        }
      }
      clone() {
        let II = this.particleSystem.emitter;
        if (II) {
          if (II instanceof TI.n) II = II.clone();
          else if (-1 !== II.getClassName().indexOf("Mesh")) {
            II = new((0, CR.c)("BABYLON.Mesh"))("", II.rU()), II.isVisible = !1
          }
        } else II = new TI.n;
        const RI = new FR(this.particleSystem.clone(this.particleSystem.name, II));
        return RI.particleSystem.name += "Clone", RI.type = this.type, RI.inheritDirection = this.inheritDirection, RI.inheritedVelocityAmount = this.inheritedVelocityAmount, RI.particleSystem._disposeEmitterOnDispose = !0, RI.particleSystem.disposeOnStop = !0, RI
      }
      serialize() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const RI = {};
        return RI.type = this.type, RI.inheritDirection = this.inheritDirection, RI.inheritedVelocityAmount = this.inheritedVelocityAmount, RI.particleSystem = this.particleSystem.serialize(II), RI
      }
      static _ParseParticleSystem(II, RI, sI) {
        throw (0, iI.l)("ParseParticle")
      }
      static Parse(II, RI, sI) {
        const WI = II.particleSystem,
          QI = new FR(FR._ParseParticleSystem(WI, RI, sI, !0));
        return QI.type = II.type, QI.inheritDirection = II.inheritDirection, QI.inheritedVelocityAmount = II.inheritedVelocityAmount, QI.particleSystem._isSubEmitter = !0, QI
      }
      dispose() {
        this.particleSystem.dispose()
      }
    }
    var iR = sI(43527),
      mR = sI(43645);
    const VR = () => {};
    class DR {
      constructor() {
        this.particlePositionGenerator = VR, this.particleDestinationGenerator = VR, this.particleDirectionGenerator = VR
      }
      startDirectionFunction(II, RI, sI, WI) {
        const QI = TI.i.VJ[0];
        if (this.particleDirectionGenerator && this.particleDirectionGenerator !== VR) this.particleDirectionGenerator(-1, sI, QI);
        else if (this.particleDestinationGenerator && this.particleDestinationGenerator !== VR) {
          this.particleDestinationGenerator(-1, sI, QI);
          const II = TI.i.VJ[1];
          QI.subtractToRef(sI.position, II), II.scaleToRef(1 / sI.lifeTime, QI)
        } else QI.set(0, 0, 0);
        WI ? RI.VV(QI) : TI.n.TransformNormalToRef(QI, II, RI)
      }
      startPositionFunction(II, RI, sI, WI) {
        const QI = TI.i.VJ[0];
        this.particlePositionGenerator && this.particlePositionGenerator !== VR ? this.particlePositionGenerator(-1, sI, QI) : QI.set(0, 0, 0), WI ? RI.VV(QI) : TI.n.TransformCoordinatesToRef(QI, II, RI)
      }
      clone() {
        const II = new DR;
        return cI.c.DeepCopy(this, II), II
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
    const BR = TI.n.Zero(),
      tR = TI.n.Zero(),
      fR = TI.n.Zero();
    class YR {
      constructor() {
        this.strength = 0, this.position = TI.n.Zero()
      }
      _processParticle(II, RI) {
        this.position.subtractToRef(II.position, BR);
        const sI = BR.lengthSquared() + 1;
        BR.normalize().scaleToRef(this.strength / sI, tR), tR.scaleToRef(RI._tempScaledUpdateSpeed, fR), II.direction.addInPlace(fR)
      }
      serialize() {
        return {
          position: this.position.AeI(),
          strength: this.strength
        }
      }
    }
    const UR = ["level", "hasAlpha", "getAlphaFromRGB", "gammaSpace", "coordinatesIndex", "coordinatesMode", "wrapU", "wrapV", "wrapR", "anisotropicFilteringLevel", "uOffset", "vOffset", "uScale", "vScale", "uAng", "vAng", "wAng", "uRotationCenter", "vRotationCenter", "wRotationCenter"];
    class GR extends ZR {
      constructor() {
        super(...arguments), this._disposeEmitterOnDispose = !1, this.doNotSerialize = !1, this.canStart = () => !0, this._flowMap = null, this._flowMapUpdate = null, this._source = null, this._blockReference = 0, this.flowMapStrength = 1, this._attractorUpdate = null, this.metadata = null, this._emitFromParticle = II => {
          if (!this._subEmitters || 0 === this._subEmitters.length) return;
          const RI = Math.floor(Math.random() * this._subEmitters.length);
          for (const sI of this._subEmitters[RI])
            if (1 === sI.type) {
              const RI = sI.clone();
              II._inheritParticleInfoToSubEmitter(RI), RI.particleSystem._rootParticleSystem = this, this.activeSubSystems.push(RI.particleSystem), RI.particleSystem.start()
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
        this._flowMap !== II && (this._flowMap = II, this._flowMapUpdate && (jR(this._flowMapUpdate), this._flowMapUpdate = null), II && (this._flowMapUpdate = {
          process: II => {
            const RI = this.rU()?.getTransformMatrix();
            this._flowMap._processParticle(II, this.flowMapStrength * this._tempScaledUpdateSpeed, RI)
          },
          previousItem: null,
          nextItem: null
        }, dR(this._flowMapUpdate, this._directionProcessing)))
      }
      addAttractor(II) {
        super.addAttractor(II), 1 === this._attractors.length && (this._attractorUpdate = {
          process: II => {
            for (const RI of this._attractors) RI._processParticle(II, this)
          },
          previousItem: null,
          nextItem: null
        }, dR(this._attractorUpdate, this._directionProcessing))
      }
      removeAttractor(II) {
        super.removeAttractor(II), 0 === this._attractors.length && this._attractorUpdate && jR(this._attractorUpdate)
      }
      start() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
        this.canStart() && super.start(II)
      }
      _prepareSubEmitterInternalArray() {
        if (this._subEmitters = new Array, this.subEmitters)
          for (const II of this.subEmitters) II instanceof GR ? this._subEmitters.push([new FR(II)]) : II instanceof FR ? this._subEmitters.push([II]) : II instanceof Array && this._subEmitters.push(II)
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
          const RI = this._subEmitters[Math.floor(Math.random() * this._subEmitters.length)];
          II._properties.attachedSubEmitters = [];
          for (const sI of RI)
            if (0 === sI.type) {
              const RI = sI.clone();
              II._properties.attachedSubEmitters.push(RI), RI.particleSystem.start()
            }
        }
      }
      _onDispose() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._removeFromRoot(), this.subEmitters && !this._subEmitters && this._prepareSubEmitterInternalArray(), II && this.particles)
          for (const sI of this.particles)
            if (sI._properties.attachedSubEmitters)
              for (let II = sI._properties.attachedSubEmitters.length - 1; II >= 0; II -= 1) sI._properties.attachedSubEmitters[II].dispose();
        if (RI && this.activeSubSystems)
          for (let sI = this.activeSubSystems.length - 1; sI >= 0; sI -= 1) this.activeSubSystems[sI].dispose();
        if (this._subEmitters && this._subEmitters.length) {
          for (let II = 0; II < this._subEmitters.length; II++)
            for (const RI of this._subEmitters[II]) RI.dispose();
          this._subEmitters = [], this.subEmitters = []
        }
        this._disposeEmitterOnDispose && this.emitter && this.emitter.dispose && this.emitter.dispose(!0)
      }
      static _Parse(II, RI, sI, WI) {
        let QI;
        QI = sI instanceof iR.e ? null : sI;
        const eI = (0, CR.c)("BABYLON.Texture");
        if (eI && QI)
          if (II.texture) RI.particleTexture = eI.Parse(II.texture, QI, WI);
          else if (II.textureName) {
          const sI = II.textureSettings;
          if (RI.particleTexture = new eI(WI + II.textureName, QI, !1, void 0 === II.invertY || II.invertY, sI ? sI.samplingMode : void 0), RI.particleTexture.name = II.textureName, sI) {
            const II = RI.particleTexture;
            for (const RI of UR) void 0 !== sI[RI] && (II[RI] = sI[RI])
          }
        }
        if (II.emitterId || 0 === II.emitterId || void 0 !== II.emitter ? (II.emitterId || 0 === II.emitterId) && QI ? (RI.emitter = QI.getLastMeshById(II.emitterId), RI.emitter || (RI.emitter = TI.n.Zero())) : RI.emitter = TI.n.FromArray(II.emitter) : RI.emitter = TI.n.Zero(), RI.isLocal = !!II.isLocal, void 0 !== II.renderingGroupId && (RI.renderingGroupId = II.renderingGroupId), void 0 !== II.isBillboardBased && (RI.isBillboardBased = II.isBillboardBased), void 0 !== II.billboardMode && (RI.billboardMode = II.billboardMode), void 0 !== II.useLogarithmicDepth && (RI.useLogarithmicDepth = II.useLogarithmicDepth), II.animations) {
          for (let sI = 0; sI < II.animations.length; sI++) {
            const WI = II.animations[sI],
              QI = (0, CR.c)("BABYLON.Animation");
            QI && RI.animations.push(QI.Parse(WI))
          }
          RI.beginAnimationOnStart = II.beginAnimationOnStart, RI.beginAnimationFrom = II.beginAnimationFrom, RI.beginAnimationTo = II.beginAnimationTo, RI.beginAnimationLoop = II.beginAnimationLoop
        }
        if (II.autoAnimate && QI && QI.beginAnimation(RI, II.autoAnimateFrom, II.autoAnimateTo, II.autoAnimateLoop, II.autoAnimateSpeed || 1), RI.startDelay = 0 | II.startDelay, RI.minAngularSpeed = II.minAngularSpeed, RI.maxAngularSpeed = II.maxAngularSpeed, RI.minSize = II.minSize, RI.maxSize = II.maxSize, II.minScaleX && (RI.minScaleX = II.minScaleX, RI.maxScaleX = II.maxScaleX, RI.minScaleY = II.minScaleY, RI.maxScaleY = II.maxScaleY), void 0 !== II.preWarmCycles && (RI.preWarmCycles = II.preWarmCycles, RI.preWarmStepOffset = II.preWarmStepOffset), void 0 !== II.minInitialRotation && (RI.minInitialRotation = II.minInitialRotation, RI.maxInitialRotation = II.maxInitialRotation), RI.minLifeTime = II.minLifeTime, RI.maxLifeTime = II.maxLifeTime, RI.minEmitPower = II.minEmitPower, RI.maxEmitPower = II.maxEmitPower, RI.emitRate = II.emitRate, RI.gravity = TI.n.FromArray(II.gravity), II.noiseStrength && (RI.noiseStrength = TI.n.FromArray(II.noiseStrength)), RI.color1 = lI.f.FromArray(II.color1), RI.color2 = lI.f.FromArray(II.color2), RI.colorDead = lI.f.FromArray(II.colorDead), RI.updateSpeed = II.updateSpeed, RI.targetStopDuration = II.targetStopDuration, RI.blendMode = II.blendMode, II.colorGradients)
          for (const TI of II.colorGradients) RI.addColorGradient(TI.gradient, lI.f.FromArray(TI.color1), TI.color2 ? lI.f.FromArray(TI.color2) : void 0);
        if (II.rampGradients) {
          for (const sI of II.rampGradients) RI.addRampGradient(sI.gradient, lI.e.FromArray(sI.color));
          RI.useRampGradients = II.useRampGradients
        }
        if (II.colorRemapGradients)
          for (const TI of II.colorRemapGradients) RI.addColorRemapGradient(TI.gradient, void 0 !== TI.factor1 ? TI.factor1 : TI.factor, TI.factor2);
        if (II.alphaRemapGradients)
          for (const TI of II.alphaRemapGradients) RI.addAlphaRemapGradient(TI.gradient, void 0 !== TI.factor1 ? TI.factor1 : TI.factor, TI.factor2);
        if (II.sizeGradients)
          for (const TI of II.sizeGradients) RI.addSizeGradient(TI.gradient, void 0 !== TI.factor1 ? TI.factor1 : TI.factor, TI.factor2);
        if (II.angularSpeedGradients)
          for (const TI of II.angularSpeedGradients) RI.addAngularSpeedGradient(TI.gradient, void 0 !== TI.factor1 ? TI.factor1 : TI.factor, TI.factor2);
        if (II.velocityGradients)
          for (const TI of II.velocityGradients) RI.addVelocityGradient(TI.gradient, void 0 !== TI.factor1 ? TI.factor1 : TI.factor, TI.factor2);
        if (II.dragGradients)
          for (const TI of II.dragGradients) RI.addDragGradient(TI.gradient, void 0 !== TI.factor1 ? TI.factor1 : TI.factor, TI.factor2);
        if (II.emitRateGradients)
          for (const TI of II.emitRateGradients) RI.addEmitRateGradient(TI.gradient, void 0 !== TI.factor1 ? TI.factor1 : TI.factor, TI.factor2);
        if (II.startSizeGradients)
          for (const TI of II.startSizeGradients) RI.addStartSizeGradient(TI.gradient, void 0 !== TI.factor1 ? TI.factor1 : TI.factor, TI.factor2);
        if (II.lifeTimeGradients)
          for (const TI of II.lifeTimeGradients) RI.addLifeTimeGradient(TI.gradient, void 0 !== TI.factor1 ? TI.factor1 : TI.factor, TI.factor2);
        if (II.limitVelocityGradients) {
          for (const sI of II.limitVelocityGradients) RI.addLimitVelocityGradient(sI.gradient, void 0 !== sI.factor1 ? sI.factor1 : sI.factor, sI.factor2);
          RI.limitVelocityDamping = II.limitVelocityDamping
        }
        if (II.noiseTexture && QI) {
          const sI = (0, CR.c)("BABYLON.ProceduralTexture");
          RI.noiseTexture = sI.Parse(II.noiseTexture, QI, WI)
        }
        let gI;
        if (II.particleEmitterType) {
          switch (II.particleEmitterType.type) {
            case "SphereParticleEmitter":
              gI = new XI;
              break;
            case "SphereDirectedParticleEmitter":
              gI = new wI;
              break;
            case "ConeEmitter":
            case "ConeParticleEmitter":
              gI = new kI;
              break;
            case "ConeDirectedParticleEmitter":
              gI = new bI;
              break;
            case "CylinderParticleEmitter":
              gI = new EI.d;
              break;
            case "CylinderDirectedParticleEmitter":
              gI = new EI.c;
              break;
            case "HemisphericParticleEmitter":
              gI = new qI;
              break;
            case "PointParticleEmitter":
              gI = new JI;
              break;
            case "MeshParticleEmitter":
              gI = new xI;
              break;
            case "CustomParticleEmitter":
              gI = new DR;
              break;
            default:
              gI = new AI.e
          }
          gI.parse(II.particleEmitterType, QI)
        } else gI = new AI.e, gI.parse(II, QI);
        RI.particleEmitterType = gI, RI.startSpriteCellID = II.startSpriteCellID, RI.endSpriteCellID = II.endSpriteCellID, RI.spriteCellLoop = II.spriteCellLoop ?? !0, RI.spriteCellWidth = II.spriteCellWidth, RI.spriteCellHeight = II.spriteCellHeight, RI.spriteCellChangeSpeed = II.spriteCellChangeSpeed, RI.spriteRandomStartCell = II.spriteRandomStartCell, RI.disposeOnStop = II.disposeOnStop ?? !1, RI.manualEmitCount = II.manualEmitCount ?? -1
      }
      static Parse(II, RI, sI) {
        let WI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          QI = arguments.length > 4 ? arguments[4] : void 0;
        const eI = II.name;
        let gI, MI, OI = null,
          AI = null;
        if (RI instanceof iR.e ? gI = RI : (MI = RI, gI = MI.iJ()), II.customShader && (0, iI.c)(gI.createEffectForParticles)) {
          AI = II.customShader;
          const RI = AI.shaderOptions.defines.length > 0 ? AI.shaderOptions.defines.join("\n") : "";
          OI = gI.createEffectForParticles(AI.shaderPath.fragmentElement, AI.shaderOptions.uniforms, AI.shaderOptions.samplers, RI)
        }
        const cI = new GR(eI, QI || II.capacity, RI, OI, II.isAnimationSheetEnabled);
        if (cI.customShader = AI, cI._rootUrl = sI, II.id && (cI.id = II.id), II.subEmitters) {
          cI.subEmitters = [];
          for (const WI of II.subEmitters) {
            const II = [];
            for (const QI of WI) II.push(FR.Parse(QI, RI, sI));
            cI.subEmitters.push(II)
          }
        }
        if (II.attractors)
          for (const lI of II.attractors) {
            const II = new YR;
            II.position = TI.n.FromArray(lI.position), II.strength = lI.strength, cI.addAttractor(II)
          }
        return GR._Parse(II, cI, RI, sI), II.textureMask && (cI.textureMask = lI.f.FromArray(II.textureMask)), II.worldOffset && (cI.worldOffset = TI.n.FromArray(II.worldOffset)), II.preventAutoStart && (cI.preventAutoStart = II.preventAutoStart), II.metadata && (cI.metadata = II.metadata), WI || cI.preventAutoStart || cI.start(), cI
      }
      serialize() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const RI = {};
        if (GR._Serialize(RI, this, II), RI.textureMask = this.textureMask.AeI(), RI.customShader = this.customShader, RI.preventAutoStart = this.preventAutoStart, RI.worldOffset = this.worldOffset.AeI(), this.metadata && (RI.metadata = this.metadata), this.subEmitters) {
          RI.subEmitters = [], this._subEmitters || this._prepareSubEmitterInternalArray();
          for (const sI of this._subEmitters) {
            const WI = [];
            for (const RI of sI) RI.particleSystem.doNotSerialize || WI.push(RI.serialize(II));
            RI.subEmitters.push(WI)
          }
        }
        if (this._attractors && this._attractors.length) {
          RI.attractors = [];
          for (const II of this._attractors) RI.attractors.push(II.serialize())
        }
        return RI
      }
      static _Serialize(II, RI, sI) {
        if (II.name = RI.name, II.id = RI.id, II.capacity = RI.getCapacity(), II.disposeOnStop = RI.disposeOnStop, II.manualEmitCount = RI.manualEmitCount, RI.emitter.position) {
          const sI = RI.emitter;
          II.emitterId = sI.id
        } else {
          const sI = RI.emitter;
          II.emitter = sI.AeI()
        }
        if (RI.particleEmitterType && (II.particleEmitterType = RI.particleEmitterType.serialize()), RI.particleTexture)
          if (sI) II.texture = RI.particleTexture.serialize();
          else {
            const sI = RI.particleTexture;
            II.textureName = RI.particleTexture.name, II.invertY = !!sI._invertY;
            const WI = {};
            for (const II of UR) WI[II] = sI[II];
            WI.samplingMode = sI.samplingMode, II.textureSettings = WI
          } II.isLocal = RI.isLocal, mR.c.AppendSerializedAnimations(RI, II), II.beginAnimationOnStart = RI.beginAnimationOnStart, II.beginAnimationFrom = RI.beginAnimationFrom, II.beginAnimationTo = RI.beginAnimationTo, II.beginAnimationLoop = RI.beginAnimationLoop, II.startDelay = RI.startDelay, II.renderingGroupId = RI.renderingGroupId, II.isBillboardBased = RI.isBillboardBased, II.billboardMode = RI.billboardMode, II.minAngularSpeed = RI.minAngularSpeed, II.maxAngularSpeed = RI.maxAngularSpeed, II.minSize = RI.minSize, II.maxSize = RI.maxSize, II.minScaleX = RI.minScaleX, II.maxScaleX = RI.maxScaleX, II.minScaleY = RI.minScaleY, II.maxScaleY = RI.maxScaleY, II.minEmitPower = RI.minEmitPower, II.maxEmitPower = RI.maxEmitPower, II.minLifeTime = RI.minLifeTime, II.maxLifeTime = RI.maxLifeTime, II.emitRate = RI.emitRate, II.gravity = RI.gravity.AeI(), II.noiseStrength = RI.noiseStrength.AeI(), II.color1 = RI.color1.AeI(), II.color2 = RI.color2.AeI(), II.colorDead = RI.colorDead.AeI(), II.updateSpeed = RI.updateSpeed, II.targetStopDuration = RI.targetStopDuration, II.blendMode = RI.blendMode, II.preWarmCycles = RI.preWarmCycles, II.preWarmStepOffset = RI.preWarmStepOffset, II.minInitialRotation = RI.minInitialRotation, II.maxInitialRotation = RI.maxInitialRotation, II.startSpriteCellID = RI.startSpriteCellID, II.spriteCellLoop = RI.spriteCellLoop, II.endSpriteCellID = RI.endSpriteCellID, II.spriteCellChangeSpeed = RI.spriteCellChangeSpeed, II.spriteCellWidth = RI.spriteCellWidth, II.spriteCellHeight = RI.spriteCellHeight, II.spriteRandomStartCell = RI.spriteRandomStartCell, II.isAnimationSheetEnabled = RI.isAnimationSheetEnabled, II.useLogarithmicDepth = RI.useLogarithmicDepth;
        const WI = RI.getColorGradients();
        if (WI) {
          II.colorGradients = [];
          for (const RI of WI) {
            const sI = {
              gradient: RI.gradient,
              color1: RI.color1.AeI()
            };
            RI.color2 ? sI.color2 = RI.color2.AeI() : sI.color2 = RI.color1.AeI(), II.colorGradients.push(sI)
          }
        }
        const QI = RI.getRampGradients();
        if (QI) {
          II.rampGradients = [];
          for (const RI of QI) {
            const sI = {
              gradient: RI.gradient,
              color: RI.color.AeI()
            };
            II.rampGradients.push(sI)
          }
          II.useRampGradients = RI.useRampGradients
        }
        const TI = RI.getColorRemapGradients();
        if (TI) {
          II.colorRemapGradients = [];
          for (const RI of TI) {
            const sI = {
              gradient: RI.gradient,
              factor1: RI.factor1
            };
            void 0 !== RI.factor2 ? sI.factor2 = RI.factor2 : sI.factor2 = RI.factor1, II.colorRemapGradients.push(sI)
          }
        }
        const eI = RI.getAlphaRemapGradients();
        if (eI) {
          II.alphaRemapGradients = [];
          for (const RI of eI) {
            const sI = {
              gradient: RI.gradient,
              factor1: RI.factor1
            };
            void 0 !== RI.factor2 ? sI.factor2 = RI.factor2 : sI.factor2 = RI.factor1, II.alphaRemapGradients.push(sI)
          }
        }
        const gI = RI.getSizeGradients();
        if (gI) {
          II.sizeGradients = [];
          for (const RI of gI) {
            const sI = {
              gradient: RI.gradient,
              factor1: RI.factor1
            };
            void 0 !== RI.factor2 ? sI.factor2 = RI.factor2 : sI.factor2 = RI.factor1, II.sizeGradients.push(sI)
          }
        }
        const MI = RI.getAngularSpeedGradients();
        if (MI) {
          II.angularSpeedGradients = [];
          for (const RI of MI) {
            const sI = {
              gradient: RI.gradient,
              factor1: RI.factor1
            };
            void 0 !== RI.factor2 ? sI.factor2 = RI.factor2 : sI.factor2 = RI.factor1, II.angularSpeedGradients.push(sI)
          }
        }
        const OI = RI.getVelocityGradients();
        if (OI) {
          II.velocityGradients = [];
          for (const RI of OI) {
            const sI = {
              gradient: RI.gradient,
              factor1: RI.factor1
            };
            void 0 !== RI.factor2 ? sI.factor2 = RI.factor2 : sI.factor2 = RI.factor1, II.velocityGradients.push(sI)
          }
        }
        const lI = RI.getDragGradients();
        if (lI) {
          II.dragGradients = [];
          for (const RI of lI) {
            const sI = {
              gradient: RI.gradient,
              factor1: RI.factor1
            };
            void 0 !== RI.factor2 ? sI.factor2 = RI.factor2 : sI.factor2 = RI.factor1, II.dragGradients.push(sI)
          }
        }
        const AI = RI.getEmitRateGradients();
        if (AI) {
          II.emitRateGradients = [];
          for (const RI of AI) {
            const sI = {
              gradient: RI.gradient,
              factor1: RI.factor1
            };
            void 0 !== RI.factor2 ? sI.factor2 = RI.factor2 : sI.factor2 = RI.factor1, II.emitRateGradients.push(sI)
          }
        }
        const cI = RI.getStartSizeGradients();
        if (cI) {
          II.startSizeGradients = [];
          for (const RI of cI) {
            const sI = {
              gradient: RI.gradient,
              factor1: RI.factor1
            };
            void 0 !== RI.factor2 ? sI.factor2 = RI.factor2 : sI.factor2 = RI.factor1, II.startSizeGradients.push(sI)
          }
        }
        const zI = RI.getLifeTimeGradients();
        if (zI) {
          II.lifeTimeGradients = [];
          for (const RI of zI) {
            const sI = {
              gradient: RI.gradient,
              factor1: RI.factor1
            };
            void 0 !== RI.factor2 ? sI.factor2 = RI.factor2 : sI.factor2 = RI.factor1, II.lifeTimeGradients.push(sI)
          }
        }
        const JI = RI.getLimitVelocityGradients();
        if (JI) {
          II.limitVelocityGradients = [];
          for (const RI of JI) {
            const sI = {
              gradient: RI.gradient,
              factor1: RI.factor1
            };
            void 0 !== RI.factor2 ? sI.factor2 = RI.factor2 : sI.factor2 = RI.factor1, II.limitVelocityGradients.push(sI)
          }
          II.limitVelocityDamping = RI.limitVelocityDamping
        }
        RI.noiseTexture && (II.noiseTexture = RI.noiseTexture.serialize())
      }
      clone(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const WI = {
          ...this._customWrappers
        };
        let QI = null;
        const TI = this._engine;
        if ((0, iI.c)(TI.createEffectForParticles) && null != this.customShader) {
          QI = this.customShader;
          const II = QI.shaderOptions.defines.length > 0 ? QI.shaderOptions.defines.join("\n") : "",
            RI = TI.createEffectForParticles(QI.shaderPath.fragmentElement, QI.shaderOptions.uniforms, QI.shaderOptions.samplers, II);
          WI[0] ? WI[0].effect = RI : this.setCustomEffect(RI, 0)
        }
        const eI = this.serialize(sI),
          gI = !1 === sI && this.particleTexture ? this.particleTexture.clone() : null;
        gI && (eI.textureName = void 0);
        const MI = GR.Parse(eI, this._scene || this._engine, this._rootUrl);
        return MI.name = II, MI.customShader = QI, MI._customWrappers = WI, gI && (MI.particleTexture = gI), void 0 === RI && (RI = this.emitter), this.noiseTexture && (MI.noiseTexture = this.noiseTexture.clone()), MI.emitter = RI, this.preventAutoStart || MI.start(), MI
      }
    }
    GR.BILLBOARDMODE_Y = 2, GR.BILLBOARDMODE_ALL = 7, GR.BILLBOARDMODE_STRETCHED = 8, GR.BILLBOARDMODE_STRETCHED_LOCAL = 9;
    let uR = !1;
    uR || (uR = !0, FR._ParseParticleSystem = GR.Parse)
  },
  56541: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      SkyMaterial: () => kI,
      _MaxColorValueForRenderTarget: () => EI
    });
    var WI = sI(43623),
      QI = sI(43626),
      TI = sI(43645),
      eI = sI(40238),
      gI = sI(43927),
      MI = sI(43993),
      OI = sI(56486),
      lI = sI(44778),
      AI = sI(43707),
      cI = sI(40277),
      zI = sI(44021),
      JI = sI(44e3),
      qI = sI(43982),
      XI = sI(43974);
    class wI extends gI.c {
      constructor() {
        super(), this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.VERTEXCOLOR = !1, this.VERTEXALPHA = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.SKIPFINALCOLORCLAMP = !1, this.DITHER = !1, this.LOGARITHMICDEPTH = !1, this.SKY_RAW_HDR_OUTPUT = !1, this.rebuild()
      }
    }

    function EI(II) {
      switch (II) {
        case OI.b.TEXTURETYPE_HALF_FLOAT:
          return 65504;
        case OI.b.TEXTURETYPE_FLOAT:
          return 3e38;
        default:
          return 1
      }
    }
    let kI = (() => {
      var II;
      let RI, gI, OI, cI, kI, bI, xI, SI, HI, pI, vI, KI, rI, dI, jI, nI = MI.e,
        ZI = [],
        LI = [],
        CI = [],
        FI = [],
        iI = [],
        mI = [],
        VI = [],
        DI = [],
        BI = [],
        tI = [],
        fI = [],
        YI = [],
        UI = [],
        GI = [],
        uI = [],
        NI = [],
        aI = [],
        oI = [],
        PI = [],
        yI = [],
        hI = [],
        IR = [],
        RR = [],
        sR = [],
        WR = [],
        QR = [],
        TR = [],
        eR = [],
        gR = [],
        MR = [];
      return II = class extends nI {
        constructor(II, RI) {
          super(II, RI, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.luminance = (0, WI.l)(this, ZI, 1), this.turbidity = ((0, WI.l)(this, LI), (0, WI.l)(this, CI, 10)), this.rayleigh = ((0, WI.l)(this, FI), (0, WI.l)(this, iI, 2)), this.mieCoefficient = ((0, WI.l)(this, mI), (0, WI.l)(this, VI, .005)), this.mieDirectionalG = ((0, WI.l)(this, DI), (0, WI.l)(this, BI, .8)), this.distance = ((0, WI.l)(this, tI), (0, WI.l)(this, fI, 500)), this.inclination = ((0, WI.l)(this, YI), (0, WI.l)(this, UI, .49)), this.azimuth = ((0, WI.l)(this, GI), (0, WI.l)(this, uI, .25)), this.sunPosition = ((0, WI.l)(this, NI), (0, WI.l)(this, aI, new eI.VJ(0, 100, 0))), this.useSunPosition = ((0, WI.l)(this, oI), (0, WI.l)(this, PI, !1)), this.cameraOffset = ((0, WI.l)(this, yI), (0, WI.l)(this, hI, eI.VJ.Zero())), this.up = ((0, WI.l)(this, IR), (0, WI.l)(this, RR, eI.VJ.Up())), this.dithering = ((0, WI.l)(this, sR), (0, WI.l)(this, WR, !1)), this.rawHdrOutput = ((0, WI.l)(this, QR), (0, WI.l)(this, TR, !1)), this.cloudiness = ((0, WI.l)(this, eR), (0, WI.l)(this, gR, 0)), this._cameraPosition = ((0, WI.l)(this, MR), eI.VJ.Zero()), this._skyOrientation = new eI.Quaternion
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
        isReadyForSubMesh(RI, sI) {
          const WI = sI._drawWrapper;
          if (this.isFrozen && WI.effect && WI._wasPreviouslyReady) return !0;
          sI.materialDefines || (sI.materialDefines = new wI);
          const QI = sI.materialDefines,
            TI = this.rU();
          if (this._isReadyForSubMesh(sI)) return !0;
          if ((0, XI.cb)(RI, TI, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, !1, QI, void 0, void 0, void 0, this._isVertexOutputInvariant), (0, XI.T)(RI, QI, !0, !1), QI.IMAGEPROCESSINGPOSTPROCESS !== TI.imageProcessingConfiguration.applyByPostProcess && QI.markAsMiscDirty(), QI.DITHER !== this.dithering && QI.markAsMiscDirty(), QI.SKY_RAW_HDR_OUTPUT !== this.rawHdrOutput && QI.markAsMiscDirty(), QI.isDirty) {
            QI.markAsProcessed(), TI.resetCachedMaterial();
            const RI = new JI.d;
            QI.FOG && RI.addFallback(1, "FOG"), QI.IMAGEPROCESSINGPOSTPROCESS = TI.imageProcessingConfiguration.applyByPostProcess, QI.DITHER = this.dithering, QI.SKY_RAW_HDR_OUTPUT = this.rawHdrOutput;
            const WI = [lI.g.PositionKind];
            QI.VERTEXCOLOR && WI.push(lI.g.ColorKind);
            const eI = "sky",
              gI = ["world", "viewProjection", "view", "vFogInfos", "vFogColor", "logarithmicDepthConstant", "pointSize", "luminance", "turbidity", "rayleigh", "mieCoefficient", "mieDirectionalG", "sunPosition", "cameraPosition", "cameraOffset", "up", "cloudiness", "maxColorValue"];
            (0, qI.d)(gI);
            const MI = QI.toString();
            sI.setEffect(TI.iJ().createEffect(eI, {
              attributes: WI,
              uniformsNames: gI,
              uniformBuffersNames: [],
              samplers: [],
              defines: MI,
              fallbacks: RI,
              onCompiled: this.onCompiled,
              onError: this.onError,
              shaderLanguage: this._shaderLanguage,
              extraInitializationsAsync: II._ShaderLoader.getLoadCallback(this._shaderLanguage)
            }, TI.iJ()), QI, this._materialContext)
          }
          return !(!sI.effect || !sI.effect.isReady()) && (QI._renderId = TI.getRenderId(), WI._wasPreviouslyReady = !0, !0)
        }
        bindForSubMesh(II, RI, sI) {
          const WI = this.rU(),
            QI = sI.materialDefines;
          if (!QI) return;
          const TI = sI.effect;
          if (!TI) return;
          this._activeEffect = TI, this.bindOnlyWorldMatrix(II), this._activeEffect.setMatrix("viewProjection", WI.getTransformMatrix()), this._mustRebind(WI, TI, sI) && ((0, qI.h)(TI, this, WI), this.pointsCloud && this._activeEffect.setFloat("pointSize", this.pointSize), this._useLogarithmicDepth && (0, XI.p)(QI, TI, WI)), WI.fogEnabled && RI.applyFog && WI.fogMode !== AI.c.FOGMODE_NONE && this._activeEffect.setMatrix("view", WI.getViewMatrix()), (0, XI.g)(WI, RI, this._activeEffect, this.rawHdrOutput);
          const gI = WI.activeCamera;
          if (gI) {
            const II = gI.getWorldMatrix();
            this._cameraPosition.x = II.m[12], this._cameraPosition.y = II.m[13], this._cameraPosition.z = II.m[14], this._activeEffect.setVector3("cameraPosition", eI.TmpVectors.VJ[0].VV(this._cameraPosition).MOI(WI.floatingOriginOffset))
          }
          if (this._activeEffect.setVector3("cameraOffset", this.cameraOffset), this._activeEffect.setVector3("up", this.up), (this.rawHdrOutput || this.luminance > 0) && this._activeEffect.setFloat("luminance", this.luminance), this._activeEffect.setFloat("turbidity", this.turbidity), this._activeEffect.setFloat("rayleigh", this.rayleigh), this._activeEffect.setFloat("mieCoefficient", this.mieCoefficient), this._activeEffect.setFloat("mieDirectionalG", this.mieDirectionalG), this._activeEffect.setFloat("cloudiness", this.cloudiness), this.rawHdrOutput) {
            const II = WI.iJ()._currentRenderTarget;
            this._activeEffect.setFloat("maxColorValue", EI(II?.texture?.type))
          }
          if (!this.useSunPosition) {
            const II = Math.PI * (this.inclination - .5),
              RI = 2 * Math.PI * (this.azimuth - .5);
            this.sunPosition.x = this.distance * Math.cos(RI) * Math.cos(II), this.sunPosition.y = this.distance * Math.sin(-II), this.sunPosition.z = this.distance * Math.sin(RI) * Math.cos(II), eI.Quaternion.FromUnitVectorsToRef(eI.VJ.UpReadOnly, this.up, this._skyOrientation), this.sunPosition.rotateByQuaternionToRef(this._skyOrientation, this.sunPosition)
          }
          this._activeEffect.setVector3("sunPosition", this.sunPosition), this._afterBind(RI, this._activeEffect, sI)
        }
        getAnimatables() {
          return []
        }
        dispose(II) {
          super.dispose(II)
        }
        clone(RI) {
          return TI.c.Clone((() => new II(RI, this.rU())), this)
        }
        serialize() {
          const II = super.serialize();
          return II.customType = "BABYLON.SkyMaterial", II
        }
        getClassName() {
          return "SkyMaterial"
        }
        static Parse(RI, sI, WI) {
          return TI.c.Parse((() => new II(RI.name, sI)), RI, sI, WI)
        }
      }, (() => {
        const sI = "function" === typeof Symbol && Symbol.metadata ? Object.create(nI[Symbol.metadata] ?? null) : void 0;
        RI = [(0, QI.D)()], gI = [(0, QI.D)()], OI = [(0, QI.D)()], cI = [(0, QI.D)()], kI = [(0, QI.D)()], bI = [(0, QI.D)()], xI = [(0, QI.D)()], SI = [(0, QI.D)()], HI = [(0, QI.z)()], pI = [(0, QI.D)()], vI = [(0, QI.z)()], KI = [(0, QI.z)()], rI = [(0, QI.D)()], dI = [(0, QI.D)()], jI = [(0, QI.D)()], (0, WI.k)(null, null, RI, {
          kind: "field",
          name: "luminance",
          static: !1,
          private: !1,
          access: {
            has: II => "luminance" in II,
            get: II => II.luminance,
            set: (II, RI) => {
              II.luminance = RI
            }
          },
          metadata: sI
        }, ZI, LI), (0, WI.k)(null, null, gI, {
          kind: "field",
          name: "turbidity",
          static: !1,
          private: !1,
          access: {
            has: II => "turbidity" in II,
            get: II => II.turbidity,
            set: (II, RI) => {
              II.turbidity = RI
            }
          },
          metadata: sI
        }, CI, FI), (0, WI.k)(null, null, OI, {
          kind: "field",
          name: "rayleigh",
          static: !1,
          private: !1,
          access: {
            has: II => "rayleigh" in II,
            get: II => II.rayleigh,
            set: (II, RI) => {
              II.rayleigh = RI
            }
          },
          metadata: sI
        }, iI, mI), (0, WI.k)(null, null, cI, {
          kind: "field",
          name: "mieCoefficient",
          static: !1,
          private: !1,
          access: {
            has: II => "mieCoefficient" in II,
            get: II => II.mieCoefficient,
            set: (II, RI) => {
              II.mieCoefficient = RI
            }
          },
          metadata: sI
        }, VI, DI), (0, WI.k)(null, null, kI, {
          kind: "field",
          name: "mieDirectionalG",
          static: !1,
          private: !1,
          access: {
            has: II => "mieDirectionalG" in II,
            get: II => II.mieDirectionalG,
            set: (II, RI) => {
              II.mieDirectionalG = RI
            }
          },
          metadata: sI
        }, BI, tI), (0, WI.k)(null, null, bI, {
          kind: "field",
          name: "distance",
          static: !1,
          private: !1,
          access: {
            has: II => "distance" in II,
            get: II => II.distance,
            set: (II, RI) => {
              II.distance = RI
            }
          },
          metadata: sI
        }, fI, YI), (0, WI.k)(null, null, xI, {
          kind: "field",
          name: "inclination",
          static: !1,
          private: !1,
          access: {
            has: II => "inclination" in II,
            get: II => II.inclination,
            set: (II, RI) => {
              II.inclination = RI
            }
          },
          metadata: sI
        }, UI, GI), (0, WI.k)(null, null, SI, {
          kind: "field",
          name: "azimuth",
          static: !1,
          private: !1,
          access: {
            has: II => "azimuth" in II,
            get: II => II.azimuth,
            set: (II, RI) => {
              II.azimuth = RI
            }
          },
          metadata: sI
        }, uI, NI), (0, WI.k)(null, null, HI, {
          kind: "field",
          name: "sunPosition",
          static: !1,
          private: !1,
          access: {
            has: II => "sunPosition" in II,
            get: II => II.sunPosition,
            set: (II, RI) => {
              II.sunPosition = RI
            }
          },
          metadata: sI
        }, aI, oI), (0, WI.k)(null, null, pI, {
          kind: "field",
          name: "useSunPosition",
          static: !1,
          private: !1,
          access: {
            has: II => "useSunPosition" in II,
            get: II => II.useSunPosition,
            set: (II, RI) => {
              II.useSunPosition = RI
            }
          },
          metadata: sI
        }, PI, yI), (0, WI.k)(null, null, vI, {
          kind: "field",
          name: "cameraOffset",
          static: !1,
          private: !1,
          access: {
            has: II => "cameraOffset" in II,
            get: II => II.cameraOffset,
            set: (II, RI) => {
              II.cameraOffset = RI
            }
          },
          metadata: sI
        }, hI, IR), (0, WI.k)(null, null, KI, {
          kind: "field",
          name: "up",
          static: !1,
          private: !1,
          access: {
            has: II => "up" in II,
            get: II => II.up,
            set: (II, RI) => {
              II.up = RI
            }
          },
          metadata: sI
        }, RR, sR), (0, WI.k)(null, null, rI, {
          kind: "field",
          name: "dithering",
          static: !1,
          private: !1,
          access: {
            has: II => "dithering" in II,
            get: II => II.dithering,
            set: (II, RI) => {
              II.dithering = RI
            }
          },
          metadata: sI
        }, WR, QR), (0, WI.k)(null, null, dI, {
          kind: "field",
          name: "rawHdrOutput",
          static: !1,
          private: !1,
          access: {
            has: II => "rawHdrOutput" in II,
            get: II => II.rawHdrOutput,
            set: (II, RI) => {
              II.rawHdrOutput = RI
            }
          },
          metadata: sI
        }, TR, eR), (0, WI.k)(null, null, jI, {
          kind: "field",
          name: "cloudiness",
          static: !1,
          private: !1,
          access: {
            has: II => "cloudiness" in II,
            get: II => II.cloudiness,
            set: (II, RI) => {
              II.cloudiness = RI
            }
          },
          metadata: sI
        }, gR, MR), sI && Object.defineProperty(II, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: sI
        })
      })(), II._ShaderLoader = new zI.b((() => [sI.e(683).then((() => sI(67146))), sI.e(676).then((() => sI(67155)))]), (() => [sI.e(700).then((() => sI(67159))), sI.e(694).then((() => sI(67166)))])), II
    })();
    (0, cI.e)("BABYLON.SkyMaterial", kI)
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);