export const id = 302;
export const ids = [302];
export const modules = {
  56440: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => AF
    });
    var KF = IF(43571),
      sF = IF(56447);
    class AF {
      constructor(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.maxDepth = IF, this.YoF = [], this._maxBlockCapacity = cF || 64, this._selectionContent = new KF.d(1024), this._creationFunc = FF
      }
      update(FF, cF, IF) {
        sF.e._CreateBlocks(FF, cF, IF, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
      }
      tuF(FF) {
        for (let cF = 0; cF < this.blocks.length; cF++) {
          this.blocks[cF].addEntry(FF)
        }
      }
      uE(FF) {
        for (let cF = 0; cF < this.blocks.length; cF++) {
          this.blocks[cF].removeEntry(FF)
        }
      }
      select(FF, cF) {
        this._selectionContent.reset();
        for (let IF = 0; IF < this.blocks.length; IF++) {
          this.blocks[IF].select(FF, this._selectionContent, cF)
        }
        return cF ? this._selectionContent.concat(this.YoF) : this._selectionContent.concatWithNoDuplicate(this.YoF), this._selectionContent
      }
      intersects(FF, cF, IF) {
        this._selectionContent.reset();
        for (let KF = 0; KF < this.blocks.length; KF++) {
          this.blocks[KF].intersects(FF, cF, this._selectionContent, IF)
        }
        return IF ? this._selectionContent.concat(this.YoF) : this._selectionContent.concatWithNoDuplicate(this.YoF), this._selectionContent
      }
      intersectsRay(FF) {
        this._selectionContent.reset();
        for (let cF = 0; cF < this.blocks.length; cF++) {
          this.blocks[cF].intersectsRay(FF, this._selectionContent)
        }
        return this._selectionContent.concatWithNoDuplicate(this.YoF), this._selectionContent
      }
    }
    AF.CreationFuncForMeshes = (FF, cF) => {
      const IF = FF.iW();
      !FF.isBlocked && IF.boundingBox.intersectsMinMax(cF.ioF, cF.uoF) && cF.entries.push(FF)
    }, AF.CreationFuncForSubMeshes = (FF, cF) => {
      FF.iW().boundingBox.intersectsMinMax(cF.ioF, cF.uoF) && cF.entries.push(FF)
    }
  },
  56447: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => AF
    });
    var KF = IF(40071),
      sF = IF(43782);
    class AF {
      constructor(FF, cF, IF, KF, sF, AF) {
        this.entries = [], this.zoF = new Array, this._capacity = IF, this._depth = KF, this._maxDepth = sF, this._creationFunc = AF, this._minPoint = FF, this._maxPoint = cF, this.zoF.push(FF.clone()), this.zoF.push(cF.clone()), this.zoF.push(FF.clone()), this.zoF[2].x = cF.x, this.zoF.push(FF.clone()), this.zoF[3].y = cF.y, this.zoF.push(FF.clone()), this.zoF[4].z = cF.z, this.zoF.push(cF.clone()), this.zoF[5].z = FF.z, this.zoF.push(cF.clone()), this.zoF[6].x = FF.x, this.zoF.push(cF.clone()), this.zoF[7].y = FF.y
      }
      get capacity() {
        return this._capacity
      }
      get ioF() {
        return this._minPoint
      }
      get uoF() {
        return this._maxPoint
      }
      addEntry(FF) {
        if (this.blocks)
          for (let cF = 0; cF < this.blocks.length; cF++) {
            this.blocks[cF].addEntry(FF)
          } else this._creationFunc(FF, this), this.entries.length > this.capacity && this._depth < this._maxDepth && this.createInnerBlocks()
      }
      removeEntry(FF) {
        if (this.blocks) {
          for (let cF = 0; cF < this.blocks.length; cF++) {
            this.blocks[cF].removeEntry(FF)
          }
          return
        }
        const cF = this.entries.indexOf(FF);
        cF > -1 && this.entries.splice(cF, 1)
      }
      addEntries(FF) {
        for (let cF = 0; cF < FF.length; cF++) {
          const IF = FF[cF];
          this.addEntry(IF)
        }
      }
      select(FF, cF, IF) {
        if (sF.d.IsInFrustum(this.zoF, FF)) {
          if (this.blocks) {
            for (let KF = 0; KF < this.blocks.length; KF++) {
              this.blocks[KF].select(FF, cF, IF)
            }
            return
          }
          IF ? cF.concat(this.entries) : cF.concatWithNoDuplicate(this.entries)
        }
      }
      intersects(FF, cF, IF, KF) {
        if (sF.d.IntersectsSphere(this._minPoint, this._maxPoint, FF, cF)) {
          if (this.blocks) {
            for (let sF = 0; sF < this.blocks.length; sF++) {
              this.blocks[sF].intersects(FF, cF, IF, KF)
            }
            return
          }
          KF ? IF.concat(this.entries) : IF.concatWithNoDuplicate(this.entries)
        }
      }
      intersectsRay(FF, cF) {
        if (FF.intersectsBoxMinMax(this._minPoint, this._maxPoint)) {
          if (this.blocks) {
            for (let IF = 0; IF < this.blocks.length; IF++) {
              this.blocks[IF].intersectsRay(FF, cF)
            }
            return
          }
          cF.concatWithNoDuplicate(this.entries)
        }
      }
      createInnerBlocks() {
        AF._CreateBlocks(this._minPoint, this._maxPoint, this.entries, this._capacity, this._depth, this._maxDepth, this, this._creationFunc), this.entries.splice(0)
      }
      static _CreateBlocks(FF, cF, IF, sF, uF, iF, bF, oF) {
        bF.blocks = new Array;
        const rF = new KF.o((cF.x - FF.x) / 2, (cF.y - FF.y) / 2, (cF.z - FF.z) / 2);
        for (let KF = 0; KF < 2; KF++)
          for (let cF = 0; cF < 2; cF++)
            for (let GF = 0; GF < 2; GF++) {
              const kF = FF.add(rF.multiplyByFloats(KF, cF, GF)),
                QF = FF.add(rF.multiplyByFloats(KF + 1, cF + 1, GF + 1)),
                YF = new AF(kF, QF, sF, uF + 1, iF, oF);
              YF.addEntries(IF), bF.blocks.push(YF)
            }
      }
    }
  },
  56451: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => rF
    });
    var KF = IF(43549),
      sF = IF(40071),
      AF = IF(43902),
      uF = IF(56388),
      iF = IF(43620),
      bF = IF(40093),
      oF = IF(56440);
    class rF {
      constructor(FF) {
        this.name = iF.d.NAME_OCTREE, this.checksIsEnabled = !0, this._tempRay = new uF.r(sF.o.Zero(), new sF.o(1, 1, 1)), (FF = FF || bF.e.LastCreatedScene) && (this.bB = FF, this.bB.getActiveMeshCandidates = () => this.getActiveMeshCandidates(), this.bB.getActiveSubMeshCandidates = FF => this.getActiveSubMeshCandidates(FF), this.bB.getCollidingSubMeshCandidates = (FF, cF) => this.getCollidingSubMeshCandidates(FF, cF), this.bB.getIntersectingSubMeshCandidates = (FF, cF) => this.getIntersectingSubMeshCandidates(FF, cF))
      }
      register() {
        this.bB.onMeshRemovedObservable.add((FF => {
          const cF = this.bB.selectionOctree;
          if (void 0 !== cF && null !== cF) {
            const IF = cF.YoF.indexOf(FF); - 1 !== IF && cF.YoF.splice(IF, 1)
          }
        })), this.bB.onMeshImportedObservable.add((FF => {
          const cF = this.bB.selectionOctree;
          void 0 !== cF && null !== cF && cF.tuF(FF)
        }))
      }
      getActiveMeshCandidates() {
        return this.bB.RoF?.select(this.bB.frustumPlanes) || this.bB._getDefaultMeshCandidates()
      }
      getActiveSubMeshCandidates(FF) {
        if (FF._submeshesOctree && FF.useOctreeForRenderingSelection) {
          return FF._submeshesOctree.select(this.bB.frustumPlanes)
        }
        return this.bB._getDefaultSubMeshCandidates(FF)
      }
      getIntersectingSubMeshCandidates(FF, cF) {
        if (FF._submeshesOctree && FF.useOctreeForPicking) {
          uF.r.TransformToRef(cF, FF.getWorldMatrix(), this._tempRay);
          return FF._submeshesOctree.intersectsRay(this._tempRay)
        }
        return this.bB._getDefaultSubMeshCandidates(FF)
      }
      getCollidingSubMeshCandidates(FF, cF) {
        if (FF._submeshesOctree && FF.useOctreeForCollisions) {
          const IF = cF._velocityWorldLength + Math.max(cF._radius.x, cF._radius.y, cF._radius.z);
          return FF._submeshesOctree.intersects(cF._basePointWorld, IF)
        }
        return this.bB._getDefaultSubMeshCandidates(FF)
      }
      rebuild() {}
      dispose() {}
    }
    let GF = !1;
    GF || (GF = !0, KF.g.prototype.createOrUpdateSelectionOctree = function() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2,
        IF = this._getComponent(iF.d.NAME_OCTREE);
      IF || (IF = new rF(this), this.cuF(IF)), this.RoF || (this.RoF = new oF.e(oF.e.CreationFuncForMeshes, FF, cF));
      const KF = this.getWorldExtends();
      return this.RoF.update(KF.min, KF.max, this.meshes), this.RoF
    }, Object.defineProperty(KF.g.prototype, "selectionOctree", {
      get: function() {
        return this.RoF
      },
      enumerable: !0,
      configurable: !0
    }), AF.e.prototype.createOrUpdateSubmeshesOctree = function() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
      const IF = this.vN();
      let KF = IF._getComponent(iF.d.NAME_OCTREE);
      KF || (KF = new rF(IF), IF.cuF(KF)), this._submeshesOctree || (this._submeshesOctree = new oF.e(oF.e.CreationFuncForSubMeshes, FF, cF)), this.computeWorldMatrix(!0);
      const sF = this.iW().boundingBox;
      return this._submeshesOctree.update(sF.minimumWorld, sF.maximumWorld, this.dL), this._submeshesOctree
    })
  },
  56388: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => xF,
      e: () => zF,
      f: () => YF,
      g: () => QF,
      h: () => LF,
      l: () => DF,
      n: () => fF,
      o: () => eF,
      q: () => MF,
      r: () => GF
    });
    var KF = IF(40076),
      sF = IF(40071),
      AF = IF(40083),
      uF = IF(43767),
      iF = IF(43589),
      bF = IF(40093),
      oF = IF(43644);
    const rF = {
      internalPickerForMesh: void 0
    };
    class GF {
      constructor(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Number.MAX_VALUE,
          sF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : KF.b;
        this.origin = FF, this.direction = cF, this.length = IF, this.epsilon = sF
      }
      clone() {
        return new GF(this.origin.clone(), this.direction.clone(), this.length)
      }
      intersectsBoxMinMax(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const KF = GF._TmpVector3[0].gIF(FF.x - IF, FF.y - IF, FF.z - IF),
          sF = GF._TmpVector3[1].gIF(cF.x + IF, cF.y + IF, cF.z + IF);
        let AF, uF, iF, bF, oF = 0,
          rF = Number.MAX_VALUE;
        if (Math.abs(this.direction.x) < 1e-7) {
          if (this.origin.x < KF.x || this.origin.x > sF.x) return !1
        } else if (AF = 1 / this.direction.x, uF = (KF.x - this.origin.x) * AF, iF = (sF.x - this.origin.x) * AF, iF === -1 / 0 && (iF = 1 / 0), uF > iF && (bF = uF, uF = iF, iF = bF), oF = Math.max(uF, oF), rF = Math.min(iF, rF), oF > rF) return !1;
        if (Math.abs(this.direction.y) < 1e-7) {
          if (this.origin.y < KF.y || this.origin.y > sF.y) return !1
        } else if (AF = 1 / this.direction.y, uF = (KF.y - this.origin.y) * AF, iF = (sF.y - this.origin.y) * AF, iF === -1 / 0 && (iF = 1 / 0), uF > iF && (bF = uF, uF = iF, iF = bF), oF = Math.max(uF, oF), rF = Math.min(iF, rF), oF > rF) return !1;
        if (Math.abs(this.direction.z) < 1e-7) {
          if (this.origin.z < KF.z || this.origin.z > sF.z) return !1
        } else if (AF = 1 / this.direction.z, uF = (KF.z - this.origin.z) * AF, iF = (sF.z - this.origin.z) * AF, iF === -1 / 0 && (iF = 1 / 0), uF > iF && (bF = uF, uF = iF, iF = bF), oF = Math.max(uF, oF), rF = Math.min(iF, rF), oF > rF) return !1;
        return !0
      }
      intersectsBox(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.intersectsBoxMinMax(FF.minimum, FF.maximum, cF)
      }
      intersectsSphere(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const IF = FF.center.x - this.origin.x,
          KF = FF.center.y - this.origin.y,
          sF = FF.center.z - this.origin.z,
          AF = IF * IF + KF * KF + sF * sF,
          uF = FF.radius + cF,
          iF = uF * uF;
        if (AF <= iF) return !0;
        const bF = IF * this.direction.x + KF * this.direction.y + sF * this.direction.z;
        if (bF < 0) return !1;
        return AF - bF * bF <= iF
      }
      intersectsTriangle(FF, cF, IF) {
        const KF = GF._TmpVector3[0],
          AF = GF._TmpVector3[1],
          iF = GF._TmpVector3[2],
          bF = GF._TmpVector3[3],
          oF = GF._TmpVector3[4];
        cF.subtractToRef(FF, KF), IF.subtractToRef(FF, AF), sF.o.CrossToRef(this.direction, AF, iF);
        const rF = sF.o.Dot(KF, iF);
        if (0 === rF) return null;
        const kF = 1 / rF;
        this.origin.subtractToRef(FF, bF);
        const QF = sF.o.Dot(bF, iF) * kF;
        if (QF < -this.epsilon || QF > 1 + this.epsilon) return null;
        sF.o.CrossToRef(bF, KF, oF);
        const YF = sF.o.Dot(this.direction, oF) * kF;
        if (YF < -this.epsilon || QF + YF > 1 + this.epsilon) return null;
        const zF = sF.o.Dot(AF, oF) * kF;
        return zF > this.length || zF < 0 ? null : new uF.d(1 - QF - YF, QF, zF)
      }
      intersectsPlane(FF) {
        let cF;
        const IF = sF.o.Dot(FF.normal, this.direction);
        if (Math.abs(IF) < 9.99999997475243e-7) return null;
        {
          const KF = sF.o.Dot(FF.normal, this.origin);
          return cF = (-FF.d - KF) / IF, cF < 0 ? cF < -9.99999997475243e-7 ? null : 0 : cF
        }
      }
      intersectsAxis(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        switch (FF) {
          case "y": {
            const FF = (this.origin.y - cF) / this.direction.y;
            return FF > 0 ? null : new sF.o(this.origin.x + this.direction.x * -FF, cF, this.origin.z + this.direction.z * -FF)
          }
          case "x": {
            const FF = (this.origin.x - cF) / this.direction.x;
            return FF > 0 ? null : new sF.o(cF, this.origin.y + this.direction.y * -FF, this.origin.z + this.direction.z * -FF)
          }
          case "z": {
            const FF = (this.origin.z - cF) / this.direction.z;
            return FF > 0 ? null : new sF.o(this.origin.x + this.direction.x * -FF, this.origin.y + this.direction.y * -FF, cF)
          }
          default:
            return null
        }
      }
      HoF(FF, cF, IF) {
        let KF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          AF = arguments.length > 4 ? arguments[4] : void 0,
          uF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const iF = sF.l.Matrix[0];
        return FF.getWorldMatrix().invertToRef(iF), this._tmpRay ? GF.TransformToRef(this, iF, this._tmpRay) : this._tmpRay = GF.Transform(this, iF), FF.intersects(this._tmpRay, cF, IF, KF, AF, uF)
      }
      intersectsMeshes(FF, cF, IF) {
        IF ? IF.length = 0 : IF = [];
        for (let KF = 0; KF < FF.length; KF++) {
          const sF = this.HoF(FF[KF], cF);
          sF.hit && IF.push(sF)
        }
        return IF.sort(this._comparePickingInfo), IF
      }
      _comparePickingInfo(FF, cF) {
        return FF.distance < cF.distance ? -1 : FF.distance > cF.distance ? 1 : 0
      }
      intersectionSegment(FF, cF, IF) {
        const KF = this.origin,
          AF = sF.l.vY[0],
          uF = sF.l.vY[1],
          iF = sF.l.vY[2],
          bF = sF.l.vY[3];
        cF.subtractToRef(FF, AF), this.direction.scaleToRef(GF._Rayl, iF), KF.addToRef(iF, uF), FF.subtractToRef(KF, bF);
        const oF = sF.o.Dot(AF, AF),
          rF = sF.o.Dot(AF, iF),
          kF = sF.o.Dot(iF, iF),
          QF = sF.o.Dot(AF, bF),
          YF = sF.o.Dot(iF, bF),
          zF = oF * kF - rF * rF;
        let BF, JF, SF = zF,
          VF = zF;
        zF < GF._Smallnum ? (BF = 0, SF = 1, JF = YF, VF = kF) : (BF = rF * YF - kF * QF, JF = oF * YF - rF * QF, BF < 0 ? (BF = 0, JF = YF, VF = kF) : BF > SF && (BF = SF, JF = YF + rF, VF = kF)), JF < 0 ? (JF = 0, -QF < 0 ? BF = 0 : -QF > oF ? BF = SF : (BF = -QF, SF = oF)) : JF > VF && (JF = VF, -QF + rF < 0 ? BF = 0 : -QF + rF > oF ? BF = SF : (BF = -QF + rF, SF = oF));
        const tF = Math.abs(BF) < GF._Smallnum ? 0 : BF / SF,
          RF = Math.abs(JF) < GF._Smallnum ? 0 : JF / VF,
          pF = sF.l.vY[4];
        iF.scaleToRef(RF, pF);
        const fF = sF.l.vY[5];
        AF.scaleToRef(tF, fF), fF.addInPlace(bF);
        const MF = sF.l.vY[6];
        fF.subtractToRef(pF, MF);
        return RF > 0 && RF <= this.length && MF.lengthSquared() < IF * IF ? fF.length() : -1
      }
      update(FF, cF, IF, KF, AF, uF, iF) {
        if (arguments.length > 7 && void 0 !== arguments[7] && arguments[7]) {
          GF._RayDistant || (GF._RayDistant = GF.Zero()), GF._RayDistant.unprojectRayToRef(FF, cF, IF, KF, sF.e.IdentityReadOnly, uF, iF);
          const bF = sF.l.Matrix[0];
          AF.invertToRef(bF), GF.TransformToRef(GF._RayDistant, bF, this)
        } else this.unprojectRayToRef(FF, cF, IF, KF, AF, uF, iF);
        return this
      }
      static Zero() {
        return new GF(sF.o.Zero(), sF.o.Zero())
      }
      static CreateNew(FF, cF, IF, KF, sF, AF, uF) {
        return GF.Zero().update(FF, cF, IF, KF, sF, AF, uF)
      }
      static CreateNewFromTo(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sF.e.IdentityReadOnly;
        const KF = new GF(new sF.o(0, 0, 0), new sF.o(0, 0, 0));
        return GF.CreateFromToToRef(FF, cF, KF, IF)
      }
      static CreateFromToToRef(FF, cF, IF) {
        let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : sF.e.IdentityReadOnly;
        IF.origin.vy(FF);
        const AF = cF.subtractToRef(FF, IF.direction),
          uF = Math.sqrt(AF.x * AF.x + AF.y * AF.y + AF.z * AF.z);
        return IF.length = uF, IF.direction.normalize(), GF.TransformToRef(IF, KF, IF)
      }
      static Transform(FF, cF) {
        const IF = new GF(new sF.o(0, 0, 0), new sF.o(0, 0, 0));
        return GF.TransformToRef(FF, cF, IF), IF
      }
      static TransformToRef(FF, cF, IF) {
        sF.o.TransformCoordinatesToRef(FF.origin, cF, IF.origin), sF.o.TransformNormalToRef(FF.direction, cF, IF.direction), IF.length = FF.length, IF.epsilon = FF.epsilon;
        const KF = IF.direction,
          AF = KF.length();
        if (0 !== AF && 1 !== AF) {
          const FF = 1 / AF;
          KF.x *= FF, KF.y *= FF, KF.z *= FF, IF.length *= AF
        }
        return IF
      }
      unprojectRayToRef(FF, cF, IF, KF, AF, uF, iF) {
        const oF = sF.l.Matrix[0];
        AF.multiplyToRef(uF, oF), oF.multiplyToRef(iF, oF), oF.invert();
        const rF = bF.e.LastCreatedEngine,
          GF = sF.l.vY[0];
        GF.x = FF / IF * 2 - 1, GF.y = -(cF / KF * 2 - 1), GF.z = rF?.RuF ? 1 : rF?.isNDCHalfZRange ? 0 : -1;
        const kF = sF.l.vY[1].gIF(GF.x, GF.y, 1 - 1e-8),
          QF = sF.l.vY[2],
          YF = sF.l.vY[3];
        sF.o.TransformCoordinatesToRef(GF, oF, QF), sF.o.TransformCoordinatesToRef(kF, oF, YF), this.origin.vy(QF), YF.subtractToRef(QF, this.direction), this.direction.normalize()
      }
    }

    function kF(FF, cF, IF, KF, sF) {
      let AF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const uF = GF.Zero();
      return QF(FF, cF, IF, KF, uF, sF, AF), uF
    }

    function QF(FF, cF, IF, KF, AF, uF) {
      let iF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        bF = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      const oF = FF.gY();
      if (!uF && !(uF = FF.activeCamera) && !(uF = FF.cameraToUseForPointers)) return FF;
      const rF = uF.viewport,
        GF = oF.getRenderHeight(),
        {
          x: kF,
          y: QF,
          width: YF,
          height: zF
        } = rF.toGlobal(oF.getRenderWidth(), GF),
        BF = 1 / oF.getHardwareScalingLevel();
      return cF = cF * BF - kF, IF = IF * BF - (GF - QF - zF), AF.update(cF, IF, YF, zF, KF || sF.e.IdentityReadOnly, iF ? sF.e.IdentityReadOnly : uF.getViewMatrix(), uF.getProjectionMatrix(), bF), FF
    }

    function YF(FF, cF, IF, KF) {
      const sF = GF.Zero();
      return zF(FF, cF, IF, sF, KF), sF
    }

    function zF(FF, cF, IF, KF, AF) {
      if (!iF.e) return FF;
      const uF = FF.gY();
      if (!AF && !(AF = FF.activeCamera) && !(AF = FF.cameraToUseForPointers)) throw new Error("Active camera not set");
      const bF = AF.viewport,
        oF = uF.getRenderHeight(),
        {
          x: rF,
          y: GF,
          width: kF,
          height: QF
        } = bF.toGlobal(uF.getRenderWidth(), oF),
        YF = sF.e.Identity(),
        zF = 1 / uF.getHardwareScalingLevel();
      return cF = cF * zF - rF, IF = IF * zF - (oF - GF - QF), KF.update(cF, IF, kF, QF, YF, YF, AF.getProjectionMatrix()), FF
    }

    function BF(FF, cF, IF, KF, sF, AF, uF, iF) {
      return JF(FF, IF, KF, cF(KF, IF.enableDistantPicking), sF, AF, uF, iF)
    }

    function JF(FF, cF, IF, KF, sF, AF, uF, iF) {
      const bF = cF.intersects(KF, sF, uF, AF, IF, iF);
      return bF && bF.hit ? !sF && null != FF && bF.distance >= FF.distance ? null : bF : null
    }

    function SF(FF, cF) {
      return "InstancedLinesMesh" === FF || "LinesMesh" === FF ? cF.intersectionThreshold : 0
    }

    function VF(FF) {
      const cF = FF.getClassName();
      if ("GreasedLineMesh" === cF) return {
        rawBoundingInfo: null,
        intersectionThreshold: 0
      };
      const IF = FF.rawBoundingInfo;
      return {
        rawBoundingInfo: IF,
        intersectionThreshold: IF ? SF(cF, FF) : 0
      }
    }

    function tF(FF, cF, IF, KF, sF) {
      const AF = FF(IF, cF.enableDistantPicking);
      return AF.intersectsSphere(KF.foF, sF) && AF.intersectsBox(KF.boundingBox, sF) ? AF : null
    }

    function RF(FF, cF, IF, KF, AF, uF) {
      let bF = null;
      const oF = !!(FF.activeCameras && FF.activeCameras.length > 1 && FF.cameraToUseForPointers !== FF.activeCamera),
        GF = FF.cameraToUseForPointers || FF.activeCamera,
        kF = rF.internalPickerForMesh || BF,
        QF = kF === BF;
      for (let iF = 0; iF < FF.meshes.length; iF++) {
        const rF = FF.meshes[iF];
        if (IF) {
          if (!IF(rF, -1)) continue
        } else if (!rF.isEnabled() || !rF.isVisible || !rF.rB) continue;
        const YF = oF && rF.isWorldMatrixCameraDependent(),
          zF = rF.computeWorldMatrix(YF, GF);
        if (rF.hasThinInstances && rF.LsF) {
          const FF = kF(bF, cF, rF, zF, !0, !0, uF);
          if (FF) {
            if (AF) return FF;
            const {
              rawBoundingInfo: iF,
              intersectionThreshold: oF
            } = VF(rF), GF = rF._thinInstanceDataStorage.matrixData;
            if (GF) {
              const FF = sF.l.Matrix[0],
                YF = sF.l.Matrix[1],
                BF = Math.min(rF.LIF, GF.length >> 4);
              for (let SF = 0; SF < BF; SF++) {
                if (IF && !IF(rF, SF)) continue;
                sF.e.FromArrayToRef(GF, SF << 4, FF), FF.multiplyToRef(zF, YF);
                const BF = QF && iF ? tF(cF, rF, YF, iF, oF) : null;
                if (QF && iF && !BF) continue;
                const VF = QF && BF ? JF(bF, rF, YF, BF, KF, AF, uF, !0) : kF(bF, cF, rF, YF, KF, AF, uF, !0);
                if (VF && (bF = VF, bF.thinInstanceIndex = SF, KF)) return bF
              }
            }
          }
        } else {
          const FF = kF(bF, cF, rF, zF, KF, AF, uF);
          if (FF && (bF = FF, KF)) return bF
        }
      }
      return bF || new iF.e
    }

    function pF(FF, cF, IF, KF) {
      if (!iF.e) return null;
      const AF = [],
        uF = !!(FF.activeCameras && FF.activeCameras.length > 1 && FF.cameraToUseForPointers !== FF.activeCamera),
        bF = FF.cameraToUseForPointers || FF.activeCamera,
        oF = rF.internalPickerForMesh || BF,
        GF = oF === BF;
      for (let iF = 0; iF < FF.meshes.length; iF++) {
        const rF = FF.meshes[iF];
        if (IF) {
          if (!IF(rF, -1)) continue
        } else if (!rF.isEnabled() || !rF.isVisible || !rF.rB) continue;
        const kF = uF && rF.isWorldMatrixCameraDependent(),
          QF = rF.computeWorldMatrix(kF, bF);
        if (rF.hasThinInstances && rF.LsF) {
          if (oF(null, cF, rF, QF, !0, !0, KF)) {
            const {
              rawBoundingInfo: FF,
              intersectionThreshold: uF
            } = VF(rF), iF = rF._thinInstanceDataStorage.matrixData;
            if (iF) {
              const bF = sF.l.Matrix[0],
                kF = sF.l.Matrix[1],
                YF = Math.min(rF.LIF, iF.length >> 4);
              for (let zF = 0; zF < YF; zF++) {
                if (IF && !IF(rF, zF)) continue;
                sF.e.FromArrayToRef(iF, zF << 4, bF), bF.multiplyToRef(QF, kF);
                const YF = GF && FF ? tF(cF, rF, kF, FF, uF) : null;
                if (GF && FF && !YF) continue;
                const BF = GF && YF ? JF(null, rF, kF, YF, !1, !1, KF, !0) : oF(null, cF, rF, kF, !1, !1, KF, !0);
                BF && (BF.thinInstanceIndex = zF, AF.push(BF))
              }
            }
          }
        } else {
          const FF = oF(null, cF, rF, QF, !1, !1, KF);
          FF && AF.push(FF)
        }
      }
      return AF
    }

    function fF(FF, cF, IF, KF, AF, uF) {
      if (!iF.e) return null;
      const bF = RF(FF, (KF => (FF._tempPickingRay || (FF._tempPickingRay = GF.Zero()), QF(FF, cF, IF, KF, FF._tempPickingRay, uF || null), FF._tempPickingRay)), KF, AF, !0);
      return bF && (bF.ray = kF(FF, cF, IF, sF.e.Identity(), uF || null)), bF
    }

    function MF(FF, cF, IF, KF, AF, uF, iF) {
      const bF = RF(FF, ((KF, sF) => (FF._tempPickingRay || (FF._tempPickingRay = GF.Zero()), QF(FF, cF, IF, KF, FF._tempPickingRay, uF || null, !1, sF), FF._tempPickingRay)), KF, AF, !1, iF);
      return bF && (bF.ray = kF(FF, cF, IF, sF.e.Identity(), uF || null)), bF
    }

    function eF(FF, cF, IF, KF, AF) {
      const uF = RF(FF, (IF => (FF._pickWithRayInverseMatrix || (FF._pickWithRayInverseMatrix = sF.e.Identity()), IF.invertToRef(FF._pickWithRayInverseMatrix), FF._cachedRayForTransform || (FF._cachedRayForTransform = GF.Zero()), GF.TransformToRef(cF, FF._pickWithRayInverseMatrix, FF._cachedRayForTransform), FF._cachedRayForTransform)), IF, KF, !1, AF);
      return uF && (uF.ray = cF), uF
    }

    function DF(FF, cF, IF, KF, sF, AF) {
      return pF(FF, (KF => kF(FF, cF, IF, KF, sF || null)), KF, AF)
    }

    function LF(FF, cF, IF, KF) {
      return pF(FF, (IF => (FF._pickWithRayInverseMatrix || (FF._pickWithRayInverseMatrix = sF.e.Identity()), IF.invertToRef(FF._pickWithRayInverseMatrix), FF._cachedRayForTransform || (FF._cachedRayForTransform = GF.Zero()), GF.TransformToRef(cF, FF._pickWithRayInverseMatrix, FF._cachedRayForTransform), FF._cachedRayForTransform)), IF, KF)
    }

    function CF(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        KF = arguments.length > 3 ? arguments[3] : void 0,
        AF = arguments.length > 4 ? arguments[4] : void 0;
      KF || (KF = FF.getWorldMatrix()), cF.length = IF, AF ? cF.origin.vy(AF) : cF.origin.vy(FF.position);
      const uF = sF.l.vY[2];
      uF.set(0, 0, FF._scene.useRightHandedSystem ? -1 : 1);
      const iF = sF.l.vY[3];
      return sF.o.TransformNormalToRef(uF, KF, iF), sF.o.NormalizeToRef(iF, cF.direction), cF
    }

    function xF(FF, cF) {
      cF && (cF.prototype.getForwardRay = function() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 100,
          cF = arguments.length > 1 ? arguments[1] : void 0,
          IF = arguments.length > 2 ? arguments[2] : void 0;
        return CF(this, new GF(sF.o.Zero(), sF.o.Zero(), FF), FF, cF, IF)
      }, cF.prototype.getForwardRayToRef = function(FF) {
        return CF(this, FF, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100, arguments.length > 2 ? arguments[2] : void 0, arguments.length > 3 ? arguments[3] : void 0)
      }), FF && (oF.c._IsPickingAvailable = !0, FF.prototype.createPickingRay = function(FF, cF, IF, KF) {
        return kF(this, FF, cF, IF, KF, arguments.length > 4 && void 0 !== arguments[4] && arguments[4])
      })
    }
    GF._TmpVector3 = (0, AF.b)(6, sF.o.Zero), GF._RayDistant = GF.Zero(), GF._Smallnum = 1e-8, GF._Rayl = 1e9
  },
  56385: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => AF.r
    });
    var KF = IF(43549),
      sF = IF(43672),
      AF = IF(56388);
    let uF = !1;
    uF || (uF = !0, (0, AF.d)(KF.g, sF.d), KF.g.prototype.createPickingRayToRef = function(FF, cF, IF, KF, sF) {
      let uF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        iF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, AF.g)(this, FF, cF, IF, KF, sF, uF, iF)
    }, KF.g.prototype.createPickingRayInCameraSpace = function(FF, cF, IF) {
      return (0, AF.f)(this, FF, cF, IF)
    }, KF.g.prototype.createPickingRayInCameraSpaceToRef = function(FF, cF, IF, KF) {
      return (0, AF.e)(this, FF, cF, IF, KF)
    }, KF.g.prototype.pickWithBoundingInfo = function(FF, cF, IF, KF, sF) {
      return (0, AF.n)(this, FF, cF, IF, KF, sF)
    }, KF.g.prototype.qQ = function(FF, cF, IF, KF, sF, uF) {
      let iF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, AF.q)(this, FF, cF, IF, KF, sF, uF, iF)
    }, KF.g.prototype.pickWithRay = function(FF, cF, IF, KF) {
      return (0, AF.o)(this, FF, cF, IF, KF)
    }, KF.g.prototype.multiPick = function(FF, cF, IF, KF, sF) {
      return (0, AF.l)(this, FF, cF, IF, KF, sF)
    }, KF.g.prototype.multiPickWithRay = function(FF, cF, IF) {
      return (0, AF.h)(this, FF, cF, IF)
    })
  },
  56393: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => rF
    });
    var KF = IF(43459),
      sF = IF(43467),
      AF = IF(40071),
      uF = IF(43715),
      iF = IF(56401),
      bF = IF(43675),
      oF = IF(40111);
    let rF = (() => {
        var FF;
        let cF, IF, bF, oF, rF, GF, kF, QF, YF = iF.d,
          zF = [],
          BF = [],
          JF = [],
          SF = [],
          VF = [],
          tF = [],
          RF = [],
          pF = [],
          fF = [],
          MF = [],
          eF = [],
          DF = [],
          LF = [];
        return FF = class extends YF {
          get shadowFrustumSize() {
            return this._shadowFrustumSize
          }
          set shadowFrustumSize(FF) {
            this._shadowFrustumSize = FF, this.forceProjectionMatrixCompute()
          }
          get shadowOrthoScale() {
            return this._shadowOrthoScale
          }
          set shadowOrthoScale(FF) {
            this._shadowOrthoScale = FF, this.forceProjectionMatrixCompute()
          }
          get orthoLeft() {
            return this._orthoLeft
          }
          set orthoLeft(FF) {
            this._orthoLeft = FF
          }
          get orthoRight() {
            return this._orthoRight
          }
          set orthoRight(FF) {
            this._orthoRight = FF
          }
          get orthoTop() {
            return this._orthoTop
          }
          set orthoTop(FF) {
            this._orthoTop = FF
          }
          get orthoBottom() {
            return this._orthoBottom
          }
          set orthoBottom(FF) {
            this._orthoBottom = FF
          }
          constructor(FF, cF, IF, sF) {
            super(FF, IF, sF), this._shadowFrustumSize = ((0, KF.h)(this, zF), 0), this._shadowOrthoScale = .1, this.autoUpdateExtends = (0, KF.h)(this, BF, !0), this.autoCalcShadowZBounds = ((0, KF.h)(this, JF), (0, KF.h)(this, SF, !1)), this._orthoLeft = ((0, KF.h)(this, VF), (0, KF.h)(this, tF, Number.MAX_VALUE)), this._orthoRight = ((0, KF.h)(this, RF), (0, KF.h)(this, pF, Number.MIN_VALUE)), this._orthoTop = ((0, KF.h)(this, fF), (0, KF.h)(this, MF, Number.MIN_VALUE)), this._orthoBottom = ((0, KF.h)(this, eF), (0, KF.h)(this, DF, Number.MAX_VALUE)), (0, KF.h)(this, LF), this.position = cF.scale(-1), this.direction = cF
          }
          getClassName() {
            return "DirectionalLight"
          }
          getTypeID() {
            return uF.c.LIGHTTYPEID_DIRECTIONALLIGHT
          }
          _setDefaultShadowProjectionMatrix(FF, cF, IF) {
            this.shadowFrustumSize > 0 ? this._setDefaultFixedFrustumShadowProjectionMatrix(FF) : this._setDefaultAutoExtendShadowProjectionMatrix(FF, cF, IF)
          }
          _setDefaultFixedFrustumShadowProjectionMatrix(FF) {
            const cF = this.vN().activeCamera;
            AF.e.OrthoLHToRef(this.shadowFrustumSize, this.shadowFrustumSize, void 0 !== this.shadowMinZ ? this.shadowMinZ : cF ? cF.minZ : 0, void 0 !== this.shadowMaxZ ? this.shadowMaxZ : cF ? cF.maxZ : 1e4, FF, this.vN().gY().isNDCHalfZRange)
          }
          _setDefaultAutoExtendShadowProjectionMatrix(FF, cF, IF) {
            const KF = this.vN().activeCamera;
            if (this.autoUpdateExtends || this._orthoLeft === Number.MAX_VALUE) {
              const FF = AF.o.Zero();
              this._orthoLeft = Number.MAX_VALUE, this._orthoRight = -Number.MAX_VALUE, this._orthoTop = -Number.MAX_VALUE, this._orthoBottom = Number.MAX_VALUE;
              let KF = Number.MAX_VALUE,
                sF = -Number.MAX_VALUE;
              for (let uF = 0; uF < IF.length; uF++) {
                const iF = IF[uF];
                if (!iF) continue;
                const bF = iF.iW().boundingBox;
                for (let IF = 0; IF < bF.vectorsWorld.length; IF++) AF.o.TransformCoordinatesToRef(bF.vectorsWorld[IF], cF, FF), FF.x < this._orthoLeft && (this._orthoLeft = FF.x), FF.y < this._orthoBottom && (this._orthoBottom = FF.y), FF.x > this._orthoRight && (this._orthoRight = FF.x), FF.y > this._orthoTop && (this._orthoTop = FF.y), this.autoCalcShadowZBounds && (FF.z < KF && (KF = FF.z), FF.z > sF && (sF = FF.z))
              }
              this.autoCalcShadowZBounds && (this._shadowMinZ = KF, this._shadowMaxZ = sF)
            }
            const sF = this._orthoRight - this._orthoLeft,
              uF = this._orthoTop - this._orthoBottom,
              iF = void 0 !== this.shadowMinZ ? this.shadowMinZ : KF?.minZ || 0,
              bF = void 0 !== this.shadowMaxZ ? this.shadowMaxZ : KF?.maxZ || 1e4,
              oF = this.vN().gY().RuF;
            AF.e.OrthoOffCenterLHToRef(this._orthoLeft - sF * this.shadowOrthoScale, this._orthoRight + sF * this.shadowOrthoScale, this._orthoBottom - uF * this.shadowOrthoScale, this._orthoTop + uF * this.shadowOrthoScale, oF ? bF : iF, oF ? iF : bF, FF, this.vN().gY().isNDCHalfZRange)
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          transferToEffect(FF, cF) {
            return this.computeTransformedInformation() ? (this._uniformBuffer.updateFloat4("vLightData", this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z, 1, cF), this) : (this._uniformBuffer.updateFloat4("vLightData", this.direction.x, this.direction.y, this.direction.z, 1, cF), this)
          }
          transferToNodeMaterialEffect(FF, cF) {
            return this.computeTransformedInformation() ? (FF.setFloat3(cF, this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z), this) : (FF.setFloat3(cF, this.direction.x, this.direction.y, this.direction.z), this)
          }
          getDepthMinZ(FF) {
            const cF = this._scene.gY();
            return !cF.RuF && cF.isNDCHalfZRange ? 0 : 1
          }
          getDepthMaxZ(FF) {
            const cF = this._scene.gY();
            return cF.RuF && cF.isNDCHalfZRange ? 0 : 1
          }
          prepareLightSpecificDefines(FF, cF) {
            FF["DIRLIGHT" + cF] = !0
          }
        }, (() => {
          const AF = "function" === typeof Symbol && Symbol.metadata ? Object.create(YF[Symbol.metadata] ?? null) : void 0;
          cF = [(0, sF.K)()], IF = [(0, sF.K)()], bF = [(0, sF.K)()], oF = [(0, sF.K)()], rF = [(0, sF.K)("orthoLeft")], GF = [(0, sF.K)("orthoRight")], kF = [(0, sF.K)("orthoTop")], QF = [(0, sF.K)("orthoBottom")], (0, KF.f)(FF, null, cF, {
            kind: "getter",
            name: "shadowFrustumSize",
            static: !1,
            private: !1,
            access: {
              has: FF => "shadowFrustumSize" in FF,
              get: FF => FF.shadowFrustumSize
            },
            metadata: AF
          }, null, zF), (0, KF.f)(FF, null, IF, {
            kind: "getter",
            name: "shadowOrthoScale",
            static: !1,
            private: !1,
            access: {
              has: FF => "shadowOrthoScale" in FF,
              get: FF => FF.shadowOrthoScale
            },
            metadata: AF
          }, null, zF), (0, KF.f)(null, null, bF, {
            kind: "field",
            name: "autoUpdateExtends",
            static: !1,
            private: !1,
            access: {
              has: FF => "autoUpdateExtends" in FF,
              get: FF => FF.autoUpdateExtends,
              set: (FF, cF) => {
                FF.autoUpdateExtends = cF
              }
            },
            metadata: AF
          }, BF, JF), (0, KF.f)(null, null, oF, {
            kind: "field",
            name: "autoCalcShadowZBounds",
            static: !1,
            private: !1,
            access: {
              has: FF => "autoCalcShadowZBounds" in FF,
              get: FF => FF.autoCalcShadowZBounds,
              set: (FF, cF) => {
                FF.autoCalcShadowZBounds = cF
              }
            },
            metadata: AF
          }, SF, VF), (0, KF.f)(null, null, rF, {
            kind: "field",
            name: "_orthoLeft",
            static: !1,
            private: !1,
            access: {
              has: FF => "_orthoLeft" in FF,
              get: FF => FF._orthoLeft,
              set: (FF, cF) => {
                FF._orthoLeft = cF
              }
            },
            metadata: AF
          }, tF, RF), (0, KF.f)(null, null, GF, {
            kind: "field",
            name: "_orthoRight",
            static: !1,
            private: !1,
            access: {
              has: FF => "_orthoRight" in FF,
              get: FF => FF._orthoRight,
              set: (FF, cF) => {
                FF._orthoRight = cF
              }
            },
            metadata: AF
          }, pF, fF), (0, KF.f)(null, null, kF, {
            kind: "field",
            name: "_orthoTop",
            static: !1,
            private: !1,
            access: {
              has: FF => "_orthoTop" in FF,
              get: FF => FF._orthoTop,
              set: (FF, cF) => {
                FF._orthoTop = cF
              }
            },
            metadata: AF
          }, MF, eF), (0, KF.f)(null, null, QF, {
            kind: "field",
            name: "_orthoBottom",
            static: !1,
            private: !1,
            access: {
              has: FF => "_orthoBottom" in FF,
              get: FF => FF._orthoBottom,
              set: (FF, cF) => {
                FF._orthoBottom = cF
              }
            },
            metadata: AF
          }, DF, LF), AF && Object.defineProperty(FF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: AF
          })
        })(), FF
      })(),
      GF = !1;
    GF || (GF = !0, bF.c.AddNodeConstructor("Light_Type_1", ((FF, cF) => () => new rF(FF, AF.o.Zero(), cF))), (0, oF.i)("BABYLON.DirectionalLight", rF))
  },
  41742: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => sF,
      g: () => AF,
      j: () => uF,
      m: () => iF
    });
    var KF = IF(40184);
    class sF {
      constructor(FF, cF, IF) {
        this.gradient = FF, this.color1 = cF, this.color2 = IF
      }
      getColorToRef(FF) {
        this.color2 ? KF.e.LerpToRef(this.color1, this.color2, Math.random(), FF) : FF.vy(this.color1)
      }
    }
    class AF {
      constructor(FF, cF) {
        this.gradient = FF, this.color = cF
      }
    }
    class uF {
      constructor(FF, cF, IF) {
        this.gradient = FF, this.factor1 = cF, this.factor2 = IF
      }
      getFactor() {
        return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
      }
    }
    class iF {
      static GetCurrentGradient(FF, cF, IF) {
        if (cF[0].gradient > FF) return void IF(cF[0], cF[0], 1);
        for (let sF = 0; sF < cF.length - 1; sF++) {
          const KF = cF[sF],
            AF = cF[sF + 1];
          if (FF >= KF.gradient && FF <= AF.gradient) {
            return void IF(KF, AF, (FF - KF.gradient) / (AF.gradient - KF.gradient))
          }
        }
        const KF = cF.length - 1;
        IF(cF[KF], cF[KF], 1)
      }
    }
  },
  41749: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => uF
    });
    var KF = IF(40071),
      sF = IF(40104),
      AF = IF(41713);
    class uF {
      constructor() {
        this.direction1 = new KF.o(0, 1, 0), this.direction2 = new KF.o(0, 1, 0), this.minEmitBox = new KF.o(-.5, -.5, -.5), this.maxEmitBox = new KF.o(.5, .5, .5)
      }
      startDirectionFunction(FF, cF, IF, AF) {
        const uF = (0, sF.RandomRange)(this.direction1.x, this.direction2.x),
          iF = (0, sF.RandomRange)(this.direction1.y, this.direction2.y),
          bF = (0, sF.RandomRange)(this.direction1.z, this.direction2.z);
        if (AF) return cF.x = uF, cF.y = iF, void(cF.z = bF);
        KF.o.TransformNormalFromFloatsToRef(uF, iF, bF, FF, cF)
      }
      startPositionFunction(FF, cF, IF, AF) {
        const uF = (0, sF.RandomRange)(this.minEmitBox.x, this.maxEmitBox.x),
          iF = (0, sF.RandomRange)(this.minEmitBox.y, this.maxEmitBox.y),
          bF = (0, sF.RandomRange)(this.minEmitBox.z, this.maxEmitBox.z);
        if (AF) return cF.x = uF, cF.y = iF, void(cF.z = bF);
        KF.o.TransformCoordinatesFromFloatsToRef(uF, iF, bF, FF, cF)
      }
      clone() {
        const FF = new uF;
        return AF.d.DeepCopy(this, FF), FF
      }
      applyToShader(FF) {
        FF.setVector3("direction1", this.direction1), FF.setVector3("direction2", this.direction2), FF.setVector3("minEmitBox", this.minEmitBox), FF.setVector3("maxEmitBox", this.maxEmitBox)
      }
      buildUniformLayout(FF) {
        FF.addUniform("direction1", 3), FF.addUniform("direction2", 3), FF.addUniform("minEmitBox", 3), FF.addUniform("maxEmitBox", 3)
      }
      getEffectDefines() {
        return "#define BOXEMITTER"
      }
      getClassName() {
        return "BoxParticleEmitter"
      }
      serialize() {
        const FF = {};
        return FF.type = this.getClassName(), FF.direction1 = this.direction1.fuF(), FF.direction2 = this.direction2.fuF(), FF.minEmitBox = this.minEmitBox.fuF(), FF.maxEmitBox = this.maxEmitBox.fuF(), FF
      }
      parse(FF) {
        KF.o.FromArrayToRef(FF.direction1, 0, this.direction1), KF.o.FromArrayToRef(FF.direction2, 0, this.direction2), KF.o.FromArrayToRef(FF.minEmitBox, 0, this.minEmitBox), KF.o.FromArrayToRef(FF.maxEmitBox, 0, this.maxEmitBox)
      }
    }
  },
  41708: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => iF,
      e: () => uF
    });
    var KF = IF(40071),
      sF = IF(40104),
      AF = IF(41713);
    class uF {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          sF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.radius = FF, this.height = cF, this.radiusRange = IF, this.directionRandomizer = sF, this._tempVector = KF.o.Zero()
      }
      startDirectionFunction(FF, cF, IF, AF, uF) {
        IF.position.subtractToRef(FF.getTranslation(), this._tempVector), this._tempVector.normalize(), KF.o.TransformNormalToRef(this._tempVector, uF, this._tempVector);
        const iF = (0, sF.RandomRange)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
        let bF = Math.atan2(this._tempVector.x, this._tempVector.z);
        bF += (0, sF.RandomRange)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = iF, this._tempVector.x = Math.sin(bF), this._tempVector.z = Math.cos(bF), this._tempVector.normalize(), AF ? cF.vy(this._tempVector) : KF.o.TransformNormalFromFloatsToRef(this._tempVector.x, this._tempVector.y, this._tempVector.z, FF, cF)
      }
      startPositionFunction(FF, cF, IF, AF) {
        const uF = (0, sF.RandomRange)(-this.height / 2, this.height / 2),
          iF = (0, sF.RandomRange)(0, 2 * Math.PI),
          bF = (0, sF.RandomRange)((1 - this.radiusRange) * (1 - this.radiusRange), 1),
          oF = Math.sqrt(bF) * this.radius,
          rF = oF * Math.cos(iF),
          GF = oF * Math.sin(iF);
        AF ? cF.gIF(rF, uF, GF) : KF.o.TransformCoordinatesFromFloatsToRef(rF, uF, GF, FF, cF)
      }
      clone() {
        const FF = new uF(this.radius, this.directionRandomizer);
        return AF.d.DeepCopy(this, FF), FF
      }
      applyToShader(FF) {
        FF.setFloat("radius", this.radius), FF.setFloat("height", this.height), FF.setFloat("radiusRange", this.radiusRange), FF.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(FF) {
        FF.addUniform("radius", 1), FF.addUniform("height", 1), FF.addUniform("radiusRange", 1), FF.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderParticleEmitter"
      }
      serialize() {
        const FF = {};
        return FF.type = this.getClassName(), FF.radius = this.radius, FF.height = this.height, FF.radiusRange = this.radiusRange, FF.directionRandomizer = this.directionRandomizer, FF
      }
      parse(FF) {
        this.radius = FF.radius, this.height = FF.height, this.radiusRange = FF.radiusRange, this.directionRandomizer = FF.directionRandomizer
      }
    }
    class iF extends uF {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          sF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new KF.o(0, 1, 0),
          AF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new KF.o(0, 1, 0);
        super(FF, cF, IF), this.direction1 = sF, this.direction2 = AF
      }
      startDirectionFunction(FF, cF, IF, AF) {
        const uF = (0, sF.RandomRange)(this.direction1.x, this.direction2.x),
          iF = (0, sF.RandomRange)(this.direction1.y, this.direction2.y),
          bF = (0, sF.RandomRange)(this.direction1.z, this.direction2.z);
        AF ? cF.gIF(uF, iF, bF) : KF.o.TransformNormalFromFloatsToRef(uF, iF, bF, FF, cF)
      }
      clone() {
        const FF = new iF(this.radius, this.height, this.radiusRange, this.direction1, this.direction2);
        return AF.d.DeepCopy(this, FF), FF
      }
      applyToShader(FF) {
        FF.setFloat("radius", this.radius), FF.setFloat("height", this.height), FF.setFloat("radiusRange", this.radiusRange), FF.setVector3("direction1", this.direction1), FF.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(FF) {
        FF.addUniform("radius", 1), FF.addUniform("height", 1), FF.addUniform("radiusRange", 1), FF.addUniform("direction1", 3), FF.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER\n#define DIRECTEDCYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderDirectedParticleEmitter"
      }
      serialize() {
        const FF = super.serialize();
        return FF.direction1 = this.direction1.fuF(), FF.direction2 = this.direction2.fuF(), FF
      }
      parse(FF) {
        super.parse(FF), KF.o.FromArrayToRef(FF.direction1, 0, this.direction1), KF.o.FromArrayToRef(FF.direction2, 0, this.direction2)
      }
    }
  },
  56419: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => Zc
    });
    var KF = IF(41742),
      sF = IF(40097),
      AF = IF(40071),
      uF = IF(43592),
      iF = IF(56427),
      bF = IF(40093),
      oF = IF(43740),
      rF = IF(40184),
      GF = IF(41749),
      kF = IF(41713),
      QF = IF(40104);
    class YF {
      constructor() {
        this.direction1 = new AF.o(0, 1, 0), this.direction2 = new AF.o(0, 1, 0)
      }
      startDirectionFunction(FF, cF, IF, KF) {
        const sF = (0, QF.RandomRange)(this.direction1.x, this.direction2.x),
          uF = (0, QF.RandomRange)(this.direction1.y, this.direction2.y),
          iF = (0, QF.RandomRange)(this.direction1.z, this.direction2.z);
        KF ? cF.gIF(sF, uF, iF) : AF.o.TransformNormalFromFloatsToRef(sF, uF, iF, FF, cF)
      }
      startPositionFunction(FF, cF, IF, KF) {
        KF ? cF.gIF(0, 0, 0) : AF.o.TransformCoordinatesFromFloatsToRef(0, 0, 0, FF, cF)
      }
      clone() {
        const FF = new YF;
        return kF.d.DeepCopy(this, FF), FF
      }
      applyToShader(FF) {
        FF.setVector3("direction1", this.direction1), FF.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(FF) {
        FF.addUniform("direction1", 3), FF.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define POINTEMITTER"
      }
      getClassName() {
        return "PointParticleEmitter"
      }
      serialize() {
        const FF = {};
        return FF.type = this.getClassName(), FF.direction1 = this.direction1.fuF(), FF.direction2 = this.direction2.fuF(), FF
      }
      parse(FF) {
        AF.o.FromArrayToRef(FF.direction1, 0, this.direction1), AF.o.FromArrayToRef(FF.direction2, 0, this.direction2)
      }
    }
    class zF {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = FF, this.radiusRange = cF, this.directionRandomizer = IF
      }
      startDirectionFunction(FF, cF, IF, KF) {
        const sF = IF.position.subtract(FF.getTranslation()).normalize(),
          uF = (0, QF.RandomRange)(0, this.directionRandomizer),
          iF = (0, QF.RandomRange)(0, this.directionRandomizer),
          bF = (0, QF.RandomRange)(0, this.directionRandomizer);
        sF.x += uF, sF.y += iF, sF.z += bF, sF.normalize(), KF ? cF.vy(sF) : AF.o.TransformNormalFromFloatsToRef(sF.x, sF.y, sF.z, FF, cF)
      }
      startPositionFunction(FF, cF, IF, KF) {
        const sF = this.radius - (0, QF.RandomRange)(0, this.radius * this.radiusRange),
          uF = (0, QF.RandomRange)(0, 1),
          iF = (0, QF.RandomRange)(0, 2 * Math.PI),
          bF = Math.acos(2 * uF - 1),
          oF = sF * Math.cos(iF) * Math.sin(bF),
          rF = sF * Math.cos(bF),
          GF = sF * Math.sin(iF) * Math.sin(bF);
        KF ? cF.gIF(oF, Math.abs(rF), GF) : AF.o.TransformCoordinatesFromFloatsToRef(oF, Math.abs(rF), GF, FF, cF)
      }
      clone() {
        const FF = new zF(this.radius, this.directionRandomizer);
        return kF.d.DeepCopy(this, FF), FF
      }
      applyToShader(FF) {
        FF.setFloat("radius", this.radius), FF.setFloat("radiusRange", this.radiusRange), FF.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(FF) {
        FF.addUniform("radius", 1), FF.addUniform("radiusRange", 1), FF.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define HEMISPHERICEMITTER"
      }
      getClassName() {
        return "HemisphericParticleEmitter"
      }
      serialize() {
        const FF = {};
        return FF.type = this.getClassName(), FF.radius = this.radius, FF.radiusRange = this.radiusRange, FF.directionRandomizer = this.directionRandomizer, FF
      }
      parse(FF) {
        this.radius = FF.radius, this.radiusRange = FF.radiusRange, this.directionRandomizer = FF.directionRandomizer
      }
    }
    class BF {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = FF, this.radiusRange = cF, this.directionRandomizer = IF
      }
      startDirectionFunction(FF, cF, IF, KF) {
        const sF = IF.position.subtract(FF.getTranslation()).normalize(),
          uF = (0, QF.RandomRange)(0, this.directionRandomizer),
          iF = (0, QF.RandomRange)(0, this.directionRandomizer),
          bF = (0, QF.RandomRange)(0, this.directionRandomizer);
        sF.x += uF, sF.y += iF, sF.z += bF, sF.normalize(), KF ? cF.vy(sF) : AF.o.TransformNormalFromFloatsToRef(sF.x, sF.y, sF.z, FF, cF)
      }
      startPositionFunction(FF, cF, IF, KF) {
        const sF = this.radius - (0, QF.RandomRange)(0, this.radius * this.radiusRange),
          uF = (0, QF.RandomRange)(0, 1),
          iF = (0, QF.RandomRange)(0, 2 * Math.PI),
          bF = Math.acos(2 * uF - 1),
          oF = sF * Math.cos(iF) * Math.sin(bF),
          rF = sF * Math.cos(bF),
          GF = sF * Math.sin(iF) * Math.sin(bF);
        KF ? cF.gIF(oF, rF, GF) : AF.o.TransformCoordinatesFromFloatsToRef(oF, rF, GF, FF, cF)
      }
      clone() {
        const FF = new BF(this.radius, this.directionRandomizer);
        return kF.d.DeepCopy(this, FF), FF
      }
      applyToShader(FF) {
        FF.setFloat("radius", this.radius), FF.setFloat("radiusRange", this.radiusRange), FF.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(FF) {
        FF.addUniform("radius", 1), FF.addUniform("radiusRange", 1), FF.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define SPHEREEMITTER"
      }
      getClassName() {
        return "SphereParticleEmitter"
      }
      serialize() {
        const FF = {};
        return FF.type = this.getClassName(), FF.radius = this.radius, FF.radiusRange = this.radiusRange, FF.directionRandomizer = this.directionRandomizer, FF
      }
      parse(FF) {
        this.radius = FF.radius, this.radiusRange = FF.radiusRange, this.directionRandomizer = FF.directionRandomizer
      }
    }
    class JF extends BF {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new AF.o(0, 1, 0),
          IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new AF.o(0, 1, 0);
        super(FF), this.direction1 = cF, this.direction2 = IF
      }
      startDirectionFunction(FF, cF, IF, KF) {
        const sF = (0, QF.RandomRange)(this.direction1.x, this.direction2.x),
          uF = (0, QF.RandomRange)(this.direction1.y, this.direction2.y),
          iF = (0, QF.RandomRange)(this.direction1.z, this.direction2.z);
        KF ? cF.gIF(sF, uF, iF) : AF.o.TransformNormalFromFloatsToRef(sF, uF, iF, FF, cF)
      }
      clone() {
        const FF = new JF(this.radius, this.direction1, this.direction2);
        return kF.d.DeepCopy(this, FF), FF
      }
      applyToShader(FF) {
        FF.setFloat("radius", this.radius), FF.setFloat("radiusRange", this.radiusRange), FF.setVector3("direction1", this.direction1), FF.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(FF) {
        FF.addUniform("radius", 1), FF.addUniform("radiusRange", 1), FF.addUniform("direction1", 3), FF.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define SPHEREEMITTER\n#define DIRECTEDSPHEREEMITTER"
      }
      getClassName() {
        return "SphereDirectedParticleEmitter"
      }
      serialize() {
        const FF = super.serialize();
        return FF.direction1 = this.direction1.fuF(), FF.direction2 = this.direction2.fuF(), FF
      }
      parse(FF) {
        super.parse(FF), AF.o.FromArrayToRef(FF.direction1, 0, this.direction1), AF.o.FromArrayToRef(FF.direction2, 0, this.direction2)
      }
    }
    var SF = IF(41708);
    class VF {
      get radius() {
        return this._radius
      }
      set radius(FF) {
        this._radius = FF, this._buildHeight()
      }
      get angle() {
        return this._angle
      }
      set angle(FF) {
        this._angle = FF, this._buildHeight()
      }
      _buildHeight() {
        0 !== this._angle ? this._height = this._radius / Math.tan(this._angle / 2) : this._height = 1
      }
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.directionRandomizer = IF, this.radiusRange = 1, this.heightRange = 1, this.emitFromSpawnPointOnly = !1, this.angle = cF, this.radius = FF
      }
      startDirectionFunction(FF, cF, IF, KF) {
        const sF = IF.position.subtract(FF.getTranslation()).normalize(),
          uF = (0, QF.RandomRange)(0, this.directionRandomizer),
          iF = (0, QF.RandomRange)(0, this.directionRandomizer),
          bF = (0, QF.RandomRange)(0, this.directionRandomizer);
        sF.x += uF, sF.y += iF, sF.z += bF, sF.normalize(), KF ? cF.vy(sF) : AF.o.TransformNormalFromFloatsToRef(sF.x, sF.y, sF.z, FF, cF)
      }
      startPositionFunction(FF, cF, IF, KF) {
        const sF = (0, QF.RandomRange)(0, 2 * Math.PI);
        let uF;
        this.emitFromSpawnPointOnly ? uF = 1e-4 : (uF = (0, QF.RandomRange)(0, this.heightRange), uF = 1 - uF * uF);
        let iF = this._radius - (0, QF.RandomRange)(0, this._radius * this.radiusRange);
        iF *= uF;
        const bF = iF * Math.sin(sF),
          oF = iF * Math.cos(sF),
          rF = uF * this._height;
        if (KF) return cF.x = bF, cF.y = rF, void(cF.z = oF);
        AF.o.TransformCoordinatesFromFloatsToRef(bF, rF, oF, FF, cF)
      }
      clone() {
        const FF = new VF(this._radius, this._angle, this.directionRandomizer);
        return kF.d.DeepCopy(this, FF), FF
      }
      applyToShader(FF) {
        FF.setFloat2("radius", this._radius, this.radiusRange), FF.setFloat("coneAngle", this._angle), FF.setFloat2("height", this._height, this.heightRange), FF.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(FF) {
        FF.addUniform("radius", 2), FF.addUniform("coneAngle", 1), FF.addUniform("height", 2), FF.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        let FF = "#define CONEEMITTER";
        return this.emitFromSpawnPointOnly && (FF += "\n#define CONEEMITTERSPAWNPOINT"), FF
      }
      getClassName() {
        return "ConeParticleEmitter"
      }
      serialize() {
        const FF = {};
        return FF.type = this.getClassName(), FF.radius = this._radius, FF.angle = this._angle, FF.directionRandomizer = this.directionRandomizer, FF.radiusRange = this.radiusRange, FF.heightRange = this.heightRange, FF.emitFromSpawnPointOnly = this.emitFromSpawnPointOnly, FF
      }
      parse(FF) {
        this.radius = FF.radius, this.angle = FF.angle, this.directionRandomizer = FF.directionRandomizer, this.radiusRange = void 0 !== FF.radiusRange ? FF.radiusRange : 1, this.heightRange = void 0 !== FF.heightRange ? FF.heightRange : 1, this.emitFromSpawnPointOnly = void 0 !== FF.emitFromSpawnPointOnly && FF.emitFromSpawnPointOnly
      }
    }
    class tF extends VF {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new AF.o(0, 1, 0),
          KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new AF.o(0, 1, 0);
        super(FF, cF), this.direction1 = IF, this.direction2 = KF
      }
      startDirectionFunction(FF, cF, IF, KF) {
        const sF = (0, QF.RandomRange)(this.direction1.x, this.direction2.x),
          uF = (0, QF.RandomRange)(this.direction1.y, this.direction2.y),
          iF = (0, QF.RandomRange)(this.direction1.z, this.direction2.z);
        KF ? cF.gIF(sF, uF, iF) : AF.o.TransformNormalFromFloatsToRef(sF, uF, iF, FF, cF)
      }
      clone() {
        const FF = new tF(this.radius, this.angle, this.direction1, this.direction2);
        return kF.d.DeepCopy(this, FF), FF
      }
      applyToShader(FF) {
        super.applyToShader(FF), FF.setVector3("direction1", this.direction1), FF.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(FF) {
        super.buildUniformLayout(FF), FF.addUniform("direction1", 3), FF.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CONEEMITTER\n#define DIRECTEDCONEEMITTER"
      }
      getClassName() {
        return "ConeDirectedParticleEmitter"
      }
      serialize() {
        const FF = super.serialize();
        return FF.direction1 = this.direction1.fuF(), FF.direction2 = this.direction2.fuF(), FF
      }
      parse(FF) {
        super.parse(FF), AF.o.FromArrayToRef(FF.direction1, 0, this.direction1), AF.o.FromArrayToRef(FF.direction2, 0, this.direction2)
      }
    }
    class RF {
      get mesh() {
        return this._mesh
      }
      set mesh(FF) {
        this._mesh !== FF && (this._mesh = FF, FF ? (this._indices = FF.MuF(), this._positions = FF.getVerticesData(uF.o.PositionKind), this._normals = FF.getVerticesData(uF.o.NormalKind)) : (this._indices = null, this._positions = null, this._normals = null))
      }
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this._indices = null, this._positions = null, this._normals = null, this._storedNormal = AF.o.Zero(), this._mesh = null, this.direction1 = new AF.o(0, 1, 0), this.direction2 = new AF.o(0, 1, 0), this.useMeshNormalsForDirection = !0, this.mesh = FF
      }
      startDirectionFunction(FF, cF, IF, KF) {
        if (this.useMeshNormalsForDirection && this._normals) return void AF.o.TransformNormalToRef(this._storedNormal, FF, cF);
        const sF = (0, QF.RandomRange)(this.direction1.x, this.direction2.x),
          uF = (0, QF.RandomRange)(this.direction1.y, this.direction2.y),
          iF = (0, QF.RandomRange)(this.direction1.z, this.direction2.z);
        KF ? cF.gIF(sF, uF, iF) : AF.o.TransformNormalFromFloatsToRef(sF, uF, iF, FF, cF)
      }
      startPositionFunction(FF, cF, IF, KF) {
        if (!this._indices || !this._positions) return;
        const sF = 3 * (Math.random() * (this._indices.length / 3) | 0),
          uF = Math.random(),
          iF = Math.random() * (1 - uF),
          bF = 1 - uF - iF,
          oF = this._indices[sF],
          rF = this._indices[sF + 1],
          GF = this._indices[sF + 2],
          kF = AF.l.vY[0],
          QF = AF.l.vY[1],
          YF = AF.l.vY[2],
          zF = AF.l.vY[3];
        AF.o.FromArrayToRef(this._positions, 3 * oF, kF), AF.o.FromArrayToRef(this._positions, 3 * rF, QF), AF.o.FromArrayToRef(this._positions, 3 * GF, YF), zF.x = uF * kF.x + iF * QF.x + bF * YF.x, zF.y = uF * kF.y + iF * QF.y + bF * YF.y, zF.z = uF * kF.z + iF * QF.z + bF * YF.z, KF ? cF.gIF(zF.x, zF.y, zF.z) : AF.o.TransformCoordinatesFromFloatsToRef(zF.x, zF.y, zF.z, FF, cF), this.useMeshNormalsForDirection && this._normals && (AF.o.FromArrayToRef(this._normals, 3 * oF, kF), AF.o.FromArrayToRef(this._normals, 3 * rF, QF), AF.o.FromArrayToRef(this._normals, 3 * GF, YF), this._storedNormal.x = uF * kF.x + iF * QF.x + bF * YF.x, this._storedNormal.y = uF * kF.y + iF * QF.y + bF * YF.y, this._storedNormal.z = uF * kF.z + iF * QF.z + bF * YF.z)
      }
      clone() {
        const FF = new RF(this.mesh);
        return kF.d.DeepCopy(this, FF), FF
      }
      applyToShader(FF) {
        FF.setVector3("direction1", this.direction1), FF.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(FF) {
        FF.addUniform("direction1", 3), FF.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return ""
      }
      getClassName() {
        return "MeshParticleEmitter"
      }
      serialize() {
        const FF = {};
        return FF.type = this.getClassName(), FF.direction1 = this.direction1.fuF(), FF.direction2 = this.direction2.fuF(), FF.meshId = this.mesh?.id, FF.useMeshNormalsForDirection = this.useMeshNormalsForDirection, FF
      }
      parse(FF, cF) {
        AF.o.FromArrayToRef(FF.direction1, 0, this.direction1), AF.o.FromArrayToRef(FF.direction2, 0, this.direction2), FF.meshId && cF && (this.mesh = cF.getLastMeshById(FF.meshId)), this.useMeshNormalsForDirection = FF.useMeshNormalsForDirection
      }
    }
    class pF {
      get targetStopDuration() {
        return this._targetStopDuration
      }
      set targetStopDuration(FF) {
        this._targetStopDuration !== FF && (this._targetStopDuration = FF)
      }
      get isNodeGenerated() {
        return !1
      }
      get noiseTexture() {
        return this._noiseTexture
      }
      set noiseTexture(FF) {
        this._noiseTexture !== FF && (this._noiseTexture = FF, this._reset())
      }
      get attractors() {
        return this._attractors.slice(0)
      }
      addAttractor(FF) {
        this._attractors.push(FF)
      }
      removeAttractor(FF) {
        const cF = this._attractors.indexOf(FF); - 1 !== cF && this._attractors.splice(cF, 1)
      }
      get _isAnimationSheetEnabled() {
        return this._animationSheetEnabled
      }
      set _isAnimationSheetEnabled(FF) {
        this._animationSheetEnabled !== FF && (this._animationSheetEnabled = FF)
      }
      get isAnimationSheetEnabled() {
        return this._isAnimationSheetEnabled
      }
      set isAnimationSheetEnabled(FF) {
        this._isAnimationSheetEnabled != FF && (this._isAnimationSheetEnabled = FF, this._reset())
      }
      get useLogarithmicDepth() {
        return this._useLogarithmicDepth
      }
      set useLogarithmicDepth(FF) {
        this._useLogarithmicDepth = FF && this.vN().gY().getCaps().fragmentDepthSupported
      }
      vN() {
        return this._scene
      }
      _hasTargetStopDurationDependantGradient() {
        return this._startSizeGradients && this._startSizeGradients.length > 0 || this._emitRateGradients && this._emitRateGradients.length > 0 || this._lifeTimeGradients && this._lifeTimeGradients.length > 0
      }
      _setEngineBasedOnBlendMode(FF) {
        switch (FF) {
          case pF.BLENDMODE_MULTIPLYADD:
            return;
          case pF.BLENDMODE_ADD:
            FF = 1;
            break;
          case pF.BLENDMODE_ONEONE:
            FF = 6;
            break;
          case pF.BLENDMODE_STANDARD:
            FF = 2;
            break;
          case pF.BLENDMODE_MULTIPLY:
            FF = 4;
            break;
          case pF.BLENDMODE_SUBTRACT:
            FF = 3
        }
        this._engine.setAlphaMode(FF)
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
      addEmitRateGradient(FF, cF, IF) {
        return this._emitRateGradients || (this._emitRateGradients = []), this._addFactorGradient(this._emitRateGradients, FF, cF, IF), this
      }
      removeEmitRateGradient(FF) {
        return this._removeFactorGradient(this._emitRateGradients, FF), this
      }
      get direction1() {
        return this.particleEmitterType.direction1 ? this.particleEmitterType.direction1 : AF.o.Zero()
      }
      set direction1(FF) {
        this.particleEmitterType.direction1 && (this.particleEmitterType.direction1 = FF)
      }
      get direction2() {
        return this.particleEmitterType.direction2 ? this.particleEmitterType.direction2 : AF.o.Zero()
      }
      set direction2(FF) {
        this.particleEmitterType.direction2 && (this.particleEmitterType.direction2 = FF)
      }
      get minEmitBox() {
        return this.particleEmitterType.minEmitBox ? this.particleEmitterType.minEmitBox : AF.o.Zero()
      }
      set minEmitBox(FF) {
        this.particleEmitterType.minEmitBox && (this.particleEmitterType.minEmitBox = FF)
      }
      get maxEmitBox() {
        return this.particleEmitterType.maxEmitBox ? this.particleEmitterType.maxEmitBox : AF.o.Zero()
      }
      set maxEmitBox(FF) {
        this.particleEmitterType.maxEmitBox && (this.particleEmitterType.maxEmitBox = FF)
      }
      get billboardMode() {
        return this._billboardMode
      }
      set billboardMode(FF) {
        this._billboardMode !== FF && (this._billboardMode = FF, this._reset())
      }
      get isBillboardBased() {
        return this._isBillboardBased
      }
      set isBillboardBased(FF) {
        this._isBillboardBased !== FF && (this._isBillboardBased = FF, this._reset())
      }
      get imageProcessingConfiguration() {
        return this._imageProcessingConfiguration
      }
      set imageProcessingConfiguration(FF) {
        this._attachImageProcessingConfiguration(FF)
      }
      _attachImageProcessingConfiguration(FF) {
        FF !== this._imageProcessingConfiguration && (!FF && this._scene ? this._imageProcessingConfiguration = this._scene.imageProcessingConfiguration : this._imageProcessingConfiguration = FF)
      }
      _reset() {}
      _addFactorGradient(FF, cF, IF, sF) {
        const AF = new KF.j(cF, IF, sF);
        FF.push(AF), FF.sort(((FF, cF) => FF.gradient < cF.gradient ? -1 : FF.gradient > cF.gradient ? 1 : 0))
      }
      _removeFactorGradient(FF, cF) {
        if (!FF) return;
        let IF = 0;
        for (const KF of FF) {
          if (KF.gradient === cF) {
            FF.splice(IF, 1);
            break
          }
          IF++
        }
      }
      _removeGradientAndTexture(FF, cF, IF) {
        if (!cF) return this;
        let KF = 0;
        for (const sF of cF) {
          if (sF.gradient === FF) {
            cF.splice(KF, 1);
            break
          }
          KF++
        }
        return IF && IF.dispose(), this
      }
      constructor(FF) {
        this.animations = [], this.renderingGroupId = 0, this.emitter = AF.o.Zero(), this.emitRate = 10, this.manualEmitCount = -1, this.updateSpeed = .01, this._targetStopDuration = 0, this.disposeOnStop = !1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minSize = 1, this.maxSize = 1, this.minScaleX = 1, this.maxScaleX = 1, this.minScaleY = 1, this.maxScaleY = 1, this.minInitialRotation = 0, this.maxInitialRotation = 0, this.minAngularSpeed = 0, this.maxAngularSpeed = 0, this.layerMask = 268435455, this.customShader = null, this.preventAutoStart = !1, this.applyFog = !1, this._wasDispatched = !1, this._rootUrl = "", this.noiseStrength = new AF.o(10, 10, 10), this._attractors = [], this.onAnimationEnd = null, this.blendMode = pF.BLENDMODE_ONEONE, this.forceDepthWrite = !1, this.preWarmCycles = 0, this.preWarmStepOffset = 1, this.spriteCellChangeSpeed = 1, this.startSpriteCellID = 0, this.endSpriteCellID = 0, this.spriteCellWidth = 0, this.spriteCellHeight = 0, this.spriteCellLoop = !0, this.spriteRandomStartCell = !1, this.translationPivot = new AF.n(0, 0), this._animationSheetEnabled = !1, this.beginAnimationOnStart = !1, this.beginAnimationFrom = 0, this.beginAnimationTo = 60, this.beginAnimationLoop = !1, this.worldOffset = new AF.o(0, 0, 0), this._useLogarithmicDepth = !1, this.gravity = AF.o.Zero(), this._colorGradients = null, this._sizeGradients = null, this._lifeTimeGradients = null, this._angularSpeedGradients = null, this._velocityGradients = null, this._limitVelocityGradients = null, this._dragGradients = null, this._emitRateGradients = null, this._startSizeGradients = null, this._rampGradients = null, this._colorRemapGradients = null, this._alphaRemapGradients = null, this.startDelay = 0, this.limitVelocityDamping = .4, this.color1 = new rF.e(1, 1, 1, 1), this.color2 = new rF.e(1, 1, 1, 1), this.colorDead = new rF.e(0, 0, 0, 1), this.textureMask = new rF.e(1, 1, 1, 1), this._isSubEmitter = !1, this._billboardMode = 7, this._isBillboardBased = !0, this._imageProcessingConfigurationDefines = new oF.c, this.id = FF, this.name = FF
      }
      createPointEmitter(FF, cF) {
        const IF = function(FF, cF) {
          const IF = new YF;
          return IF.direction1 = FF, IF.direction2 = cF, IF
        }(FF, cF);
        return this.particleEmitterType = IF, IF
      }
      createHemisphericEmitter() {
        const FF = function() {
          return new zF(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = FF, FF
      }
      createSphereEmitter() {
        const FF = function() {
          return new BF(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = FF, FF
      }
      createDirectedSphereEmitter() {
        const FF = function() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new AF.o(0, 1, 0),
            IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new AF.o(0, 1, 0);
          return new JF(FF, cF, IF)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new AF.o(0, 1, 0), arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new AF.o(0, 1, 0));
        return this.particleEmitterType = FF, FF
      }
      createCylinderEmitter() {
        const FF = function() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
            IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
          return new SF.e(FF, cF, IF, KF)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
        return this.particleEmitterType = FF, FF
      }
      createDirectedCylinderEmitter() {
        const FF = function() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
            IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new AF.o(0, 1, 0),
            sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new AF.o(0, 1, 0);
          return new SF.d(FF, cF, IF, KF, sF)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new AF.o(0, 1, 0), arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new AF.o(0, 1, 0));
        return this.particleEmitterType = FF, FF
      }
      createConeEmitter() {
        const FF = function() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4;
          return new VF(FF, cF)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4);
        return this.particleEmitterType = FF, FF
      }
      createDirectedConeEmitter() {
        const FF = function() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4,
            IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new AF.o(0, 1, 0),
            KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new AF.o(0, 1, 0);
          return new tF(FF, cF, IF, KF)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new AF.o(0, 1, 0), arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new AF.o(0, 1, 0));
        return this.particleEmitterType = FF, FF
      }
      createBoxEmitter(FF, cF, IF, KF) {
        const sF = new GF.d;
        return this.particleEmitterType = sF, this.direction1 = FF, this.direction2 = cF, this.minEmitBox = IF, this.maxEmitBox = KF, sF
      }
      createMeshEmitter() {
        const FF = function() {
          return new RF(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null);
        return this.particleEmitterType = FF, FF
      }
    }
    pF.BLENDMODE_ONEONE = 0, pF.BLENDMODE_STANDARD = 1, pF.BLENDMODE_ADD = 2, pF.BLENDMODE_MULTIPLY = 3, pF.BLENDMODE_MULTIPLYADD = 4, pF.BLENDMODE_SUBTRACT = -1;
    class fF {
      constructor() {
        this.attachedSubEmitters = null, this.currentColor1 = new rF.e(0, 0, 0, 0), this.currentColor2 = new rF.e(0, 0, 0, 0), this.currentSize1 = 0, this.currentSize2 = 0, this.currentAngularSpeed1 = 0, this.currentAngularSpeed2 = 0, this.currentVelocity1 = 0, this.currentVelocity2 = 0, this.scaledDirection = AF.o.Zero(), this.currentLimitVelocity1 = 0, this.currentLimitVelocity2 = 0, this.currentDrag1 = 0, this.currentDrag2 = 0
      }
      reset() {
        this.currentColorGradient = null, this.currentSizeGradient = null, this.currentAngularSpeedGradient = null, this.currentVelocityGradient = null, this.currentLimitVelocityGradient = null, this.currentDragGradient = null, this.randomCellOffset = void 0, this.randomNoiseCoordinates1 = null, this.randomNoiseCoordinates2 = null
      }
    }
    class MF {
      constructor(FF) {
        this.particleSystem = FF, this.position = AF.o.Zero(), this.direction = AF.o.Zero(), this.color = new rF.e(0, 0, 0, 0), this.colorStep = new rF.e(0, 0, 0, 0), this.initialColor = new rF.e(0, 0, 0, 0), this.colorDead = new rF.e(0, 0, 0, 0), this.lifeTime = 1, this.age = 0, this.size = 0, this.scale = new AF.n(1, 1), this.angle = 0, this.angularSpeed = 0, this.cellIndex = 0, this.metadata = null, this._properties = new fF, this.id = MF._Count++, this.particleSystem.isAnimationSheetEnabled && this._updateCellInfoFromSystem()
      }
      _updateCellInfoFromSystem() {
        this.cellIndex = this.particleSystem.startSpriteCellID
      }
      updateCellIndex() {
        let FF = this.age,
          cF = this.particleSystem.spriteCellChangeSpeed;
        this.particleSystem.spriteRandomStartCell && (void 0 === this._properties.randomCellOffset && (this._properties.randomCellOffset = Math.random() * this.lifeTime), 0 === cF ? (cF = 1, FF = this._properties.randomCellOffset) : FF += this._properties.randomCellOffset);
        const IF = this._properties.initialEndSpriteCellId - this._properties.initialStartSpriteCellId + 1;
        let KF;
        KF = this._properties.initialSpriteCellLoop ? (0, QF.Clamp)(FF * cF % this.lifeTime / this.lifeTime) : (0, QF.Clamp)(FF * cF / this.lifeTime), this.cellIndex = this._properties.initialStartSpriteCellId + KF * IF | 0
      }
      _inheritParticleInfoToSubEmitter(FF) {
        if (FF.particleSystem.emitter.position) {
          const cF = FF.particleSystem.emitter;
          if (cF.position.vy(this.position), FF.inheritDirection) {
            const FF = AF.l.vY[0];
            this.direction.normalizeToRef(FF), cF.setDirection(FF, 0, Math.PI / 2)
          }
        } else {
          FF.particleSystem.emitter.vy(this.position)
        }
        this.direction.scaleToRef(FF.inheritedVelocityAmount / 2, AF.l.vY[0]), FF.particleSystem._inheritedVelocityOffset.vy(AF.l.vY[0])
      }
      _inheritParticleInfoToSubEmitters() {
        if (this._properties.attachedSubEmitters && this._properties.attachedSubEmitters.length > 0)
          for (const FF of this._properties.attachedSubEmitters) this._inheritParticleInfoToSubEmitter(FF)
      }
      _reset() {
        this._properties.onReset && this._properties.onReset(), this.age = 0, this.id = MF._Count++, this._properties.reset(), this.metadata = null, this.cellIndex = this.particleSystem.startSpriteCellID
      }
      copyTo(FF) {
        FF.position.vy(this.position), this._properties.initialDirection ? FF._properties.initialDirection ? FF._properties.initialDirection.vy(this._properties.initialDirection) : FF._properties.initialDirection = this._properties.initialDirection.clone() : FF._properties.initialDirection = null, FF.direction.vy(this.direction), this._properties.localPosition && (FF._properties.localPosition ? FF._properties.localPosition.vy(this._properties.localPosition) : FF._properties.localPosition = this._properties.localPosition.clone()), FF.color.vy(this.color), FF.colorStep.vy(this.colorStep), FF.initialColor.vy(this.initialColor), FF.colorDead.vy(this.colorDead), FF.lifeTime = this.lifeTime, FF.age = this.age, FF._properties.randomCellOffset = this._properties.randomCellOffset, FF.size = this.size, FF.scale.vy(this.scale), FF.angle = this.angle, FF.angularSpeed = this.angularSpeed, FF.particleSystem = this.particleSystem, FF.cellIndex = this.cellIndex, FF.id = this.id, FF._properties.attachedSubEmitters = this._properties.attachedSubEmitters, this._properties.currentColorGradient && (FF._properties.currentColorGradient = this._properties.currentColorGradient, FF._properties.currentColor1.vy(this._properties.currentColor1), FF._properties.currentColor2.vy(this._properties.currentColor2)), this._properties.currentSizeGradient && (FF._properties.currentSizeGradient = this._properties.currentSizeGradient, FF._properties.currentSize1 = this._properties.currentSize1, FF._properties.currentSize2 = this._properties.currentSize2), this._properties.currentAngularSpeedGradient && (FF._properties.currentAngularSpeedGradient = this._properties.currentAngularSpeedGradient, FF._properties.currentAngularSpeed1 = this._properties.currentAngularSpeed1, FF._properties.currentAngularSpeed2 = this._properties.currentAngularSpeed2), this._properties.currentVelocityGradient && (FF._properties.currentVelocityGradient = this._properties.currentVelocityGradient, FF._properties.currentVelocity1 = this._properties.currentVelocity1, FF._properties.currentVelocity2 = this._properties.currentVelocity2), this._properties.currentLimitVelocityGradient && (FF._properties.currentLimitVelocityGradient = this._properties.currentLimitVelocityGradient, FF._properties.currentLimitVelocity1 = this._properties.currentLimitVelocity1, FF._properties.currentLimitVelocity2 = this._properties.currentLimitVelocity2), this._properties.currentDragGradient && (FF._properties.currentDragGradient = this._properties.currentDragGradient, FF._properties.currentDrag1 = this._properties.currentDrag1, FF._properties.currentDrag2 = this._properties.currentDrag2), this.particleSystem.isAnimationSheetEnabled && (FF._properties.initialStartSpriteCellId = this._properties.initialStartSpriteCellId, FF._properties.initialEndSpriteCellId = this._properties.initialEndSpriteCellId, FF._properties.initialSpriteCellLoop = this._properties.initialSpriteCellLoop), this.particleSystem.useRampGradients && (FF.remapData && this.remapData ? FF.remapData.vy(this.remapData) : FF.remapData = new AF.r(0, 0, 0, 0)), this._properties.randomNoiseCoordinates1 && this._properties.randomNoiseCoordinates2 && (FF._properties.randomNoiseCoordinates1 && FF._properties.randomNoiseCoordinates2 ? (FF._properties.randomNoiseCoordinates1.vy(this._properties.randomNoiseCoordinates1), FF._properties.randomNoiseCoordinates2.vy(this._properties.randomNoiseCoordinates2)) : (FF._properties.randomNoiseCoordinates1 = this._properties.randomNoiseCoordinates1.clone(), FF._properties.randomNoiseCoordinates2 = this._properties.randomNoiseCoordinates2.clone())), FF.metadata = this.metadata
      }
    }
    MF._Count = 0;
    var eF = IF(44468);
    class DF {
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
      constructor(FF, cF, IF, KF) {
        if (this._events = new Array, this._currentFrame = 0, this._originalValue = new Array, this._originalBlendValue = null, this._offsetsCache = {}, this._highLimitsCache = {}, this._stopped = !1, this._blendingFactor = 0, this._currentValue = null, this._currentActiveTarget = null, this._directTarget = null, this._targetPath = "", this._weight = 1, this._absoluteFrameOffset = 0, this._previousElapsedTime = 0, this._yoyoDirection = 1, this._previousAbsoluteFrame = 0, this._playbackFrom = 0, this._playbackTo = 0, this._playbackFrames = 0, this._playbackProgress = 0, this._playbackSyncRoot = null, this._playbackJumped = !1, this._playbackSyncMasterPlayed = 0, this._playbackSyncMasterFrame = 0, this._targetIsArray = !1, this._coreRuntimeAnimation = null, this._animation = cF, this.nG = FF, this._scene = IF, this._host = KF, this._activeTargets = [], cF._runtimeAnimations.push(this), this._animationState = {
            key: 0,
            repeatCount: 0,
            bF: this._getCorrectLoopMode()
          }, this._animation.dataType === eF.d.ANIMATIONTYPE_MATRIX && (this._animationState.workValue = AF.e.Zero()), this._keys = this._animation.getKeys(), this._minFrame = this._keys[0].frame, this._maxFrame = this._keys[this._keys.length - 1].frame, 0 !== this._minFrame) {
          const FF = {
            frame: 0,
            value: this._keys[0].value
          };
          this._keys.splice(0, 0, FF)
        }
        if (this.nG instanceof Array) {
          let FF = 0;
          for (const cF of this.nG) this._preparePath(cF, FF), this._getOriginalValues(FF), FF++;
          this._targetIsArray = !0
        } else this._preparePath(this.nG), this._getOriginalValues(), this._targetIsArray = !1, this._directTarget = this._activeTargets[0];
        const sF = cF.getEvents();
        if (sF && sF.length > 0)
          for (const AF of sF) this._events.push(AF._clone());
        this._enableBlending = FF && FF.animationPropertiesOverride ? FF.animationPropertiesOverride.enableBlending : this._animation.enableBlending
      }
      _preparePath(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const IF = this._animation.targetPropertyPath;
        if (IF.length > 1) {
          let KF = FF;
          for (let FF = 0; FF < IF.length - 1; FF++) {
            const cF = IF[FF];
            if (KF = KF[cF], void 0 === KF) throw new Error(`Invalid property (${cF}) in property path (${IF.join(".")})`)
          }
          this._targetPath = IF[IF.length - 1], this._activeTargets[cF] = KF
        } else this._targetPath = IF[0], this._activeTargets[cF] = FF;
        if (void 0 === this._activeTargets[cF][this._targetPath]) throw new Error(`Invalid property (${this._targetPath}) in property path (${IF.join(".")})`)
      }
      get animation() {
        return this._animation
      }
      reset() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
          if (this.nG instanceof Array) {
            let FF = 0;
            for (const cF of this.nG) void 0 !== this._originalValue[FF] && this._setValue(cF, this._activeTargets[FF], this._originalValue[FF], -1, FF), FF++
          } else void 0 !== this._originalValue[0] && this._setValue(this.nG, this._directTarget, this._originalValue[0], -1, 0);
        this._offsetsCache = {}, this._highLimitsCache = {}, this._currentFrame = 0, this._blendingFactor = 0;
        for (let FF = 0; FF < this._events.length; FF++) this._events[FF].isDone = !1
      }
      isStopped() {
        return this._stopped
      }
      dispose() {
        const FF = this._animation.runtimeAnimations.indexOf(this);
        FF > -1 && this._animation.runtimeAnimations.splice(FF, 1)
      }
      setValue(FF, cF) {
        if (this._targetIsArray)
          for (let IF = 0; IF < this.nG.length; IF++) {
            const KF = this.nG[IF];
            this._setValue(KF, this._activeTargets[IF], FF, cF, IF)
          } else this._setValue(this.nG, this._directTarget, FF, cF, 0)
      }
      _getOriginalValues() {
        let FF, cF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        const IF = this._activeTargets[cF];
        if (eF.d.InheritOriginalValueFromActiveAnimations) {
          const FF = this._scene._activeAnimatables;
          for (let KF = 0; KF < FF.length; KF++) {
            const sF = FF[KF]._runtimeAnimations;
            for (let FF = 0; FF < sF.length; FF++) {
              const KF = sF[FF];
              if (KF !== this && KF._targetPath === this._targetPath)
                for (let FF = 0; FF < KF._activeTargets.length; FF++)
                  if (KF._activeTargets[FF] === IF && void 0 !== KF._originalValue[FF]) return void(KF._originalValue[FF] && KF._originalValue[FF].clone ? this._originalValue[cF] = KF._originalValue[FF].clone() : this._originalValue[cF] = KF._originalValue[FF])
            }
          }
        }
        FF = IF.getLocalMatrix && "_matrix" === this._targetPath ? IF.getLocalMatrix() : IF[this._targetPath], FF && FF.clone ? this._originalValue[cF] = FF.clone() : this._originalValue[cF] = FF
      }
      _registerTargetForLateAnimationBinding(FF, cF) {
        const IF = FF.target;
        this._scene._registeredForLateAnimationBindings.pushNoDuplicate(IF), IF._lateAnimationHolders || (IF._lateAnimationHolders = {}), IF._lateAnimationHolders[FF.targetPath] || (IF._lateAnimationHolders[FF.targetPath] = {
          totalWeight: 0,
          totalAdditiveWeight: 0,
          animations: [],
          additiveAnimations: [],
          originalValue: cF
        }), FF.isAdditive ? (IF._lateAnimationHolders[FF.targetPath].additiveAnimations.push(FF), IF._lateAnimationHolders[FF.targetPath].totalAdditiveWeight += FF.weight) : (IF._lateAnimationHolders[FF.targetPath].animations.push(FF), IF._lateAnimationHolders[FF.targetPath].totalWeight += FF.weight)
      }
      _setValue(FF, cF, IF, KF, sF) {
        const uF = this._scene._animationWrites,
          iF = this._scene._animationWriteCount++;
        let bF = uF[iF];
        if (bF || (bF = uF[iF] = {
            runtimeAnimation: this,
            target: FF,
            weight: KF,
            additive: !1,
            blendingFactor: 1,
            dB: !1
          }), bF.runtimeAnimation = this, bF.target = FF, bF.weight = KF, bF.additive = this.isAdditive, bF.dB = !1, this._currentActiveTarget = cF, this._weight = KF, this._enableBlending && this._blendingFactor <= 1) {
          if (!this._originalBlendValue) {
            const FF = cF[this._targetPath];
            FF.clone ? this._originalBlendValue = FF.clone() : this._originalBlendValue = FF
          }
          this._originalBlendValue.m ? eF.d.AllowMatrixDecomposeForInterpolation ? this._currentValue ? AF.e.DecomposeLerpToRef(this._originalBlendValue, IF, this._blendingFactor, this._currentValue) : this._currentValue = AF.e.DecomposeLerp(this._originalBlendValue, IF, this._blendingFactor) : this._currentValue ? AF.e.LerpToRef(this._originalBlendValue, IF, this._blendingFactor, this._currentValue) : this._currentValue = AF.e.Lerp(this._originalBlendValue, IF, this._blendingFactor) : this._currentValue = eF.d._UniversalLerp(this._originalBlendValue, IF, this._blendingFactor);
          const KF = FF && FF.animationPropertiesOverride ? FF.animationPropertiesOverride.blendingSpeed : this._animation.blendingSpeed;
          bF.blendingFactor = this._blendingFactor, this._blendingFactor += KF
        } else bF.blendingFactor = 1, this._currentValue ? this._currentValue.vy ? this._currentValue.vy(IF) : this._currentValue = IF : this._currentValue = IF?.clone ? IF.clone() : IF; - 1 !== KF ? this._registerTargetForLateAnimationBinding(this, this._originalValue[sF]) : this._animationState.bF === eF.d.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT ? this._currentValue.addToRef ? this._currentValue.addToRef(this._originalValue[sF], cF[this._targetPath]) : cF[this._targetPath] = this._originalValue[sF] + this._currentValue : cF[this._targetPath] = this._currentValue, FF.lsF && FF.lsF(this._animation.targetProperty)
      }
      _getCorrectLoopMode() {
        if (this.nG && this.nG.animationPropertiesOverride) {
          return "MorphTarget" === this.nG.getClassName?.() && null == this.nG._animationPropertiesOverride ? this._animation.bF : this.nG.animationPropertiesOverride.bF
        }
        return this._animation.bF
      }
      goToFrame(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        const IF = this._animation.getKeys();
        FF < IF[0].frame ? FF = IF[0].frame : FF > IF[IF.length - 1].frame && (FF = IF[IF.length - 1].frame);
        const KF = this._events;
        if (KF.length)
          for (let AF = 0; AF < KF.length; AF++) KF[AF].onlyOnce || (KF[AF].isDone = KF[AF].frame < FF);
        this._currentFrame = FF;
        const sF = this._animation._interpolate(FF, this._animationState);
        this.setValue(sF, cF)
      }
      _prepareForSpeedRatioChange(FF) {
        const cF = this._previousElapsedTime * (this._animation.framePerSecond * FF) / 1e3;
        this._absoluteFrameOffset = this._previousAbsoluteFrame - cF
      }
      animate(FF, cF, IF, KF, sF) {
        let AF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : -1;
        const uF = this._animation,
          iF = uF.targetPropertyPath;
        if (!iF || iF.length < 1) return this._stopped = !0, !1;
        let bF, oF = !0;
        const rF = this._events;
        let GF;
        if (this._coreRuntimeAnimation) GF = IF - cF, bF = this._coreRuntimeAnimation.currentFrame, this._currentFrame = bF, this._animationState.repeatCount = this._coreRuntimeAnimation._animationState.repeatCount, this._animationState.highLimitValue = this._coreRuntimeAnimation._animationState.highLimitValue, this._animationState.offsetValue = this._coreRuntimeAnimation._animationState.offsetValue, this._playbackFrom = this._coreRuntimeAnimation._playbackFrom, this._playbackTo = this._coreRuntimeAnimation._playbackTo, this._playbackFrames = this._coreRuntimeAnimation._playbackFrames, this._playbackProgress = this._coreRuntimeAnimation._playbackProgress, this._playbackJumped = this._coreRuntimeAnimation._playbackJumped, this._playbackSyncRoot = this._coreRuntimeAnimation._playbackSyncRoot;
        else {
          let AF;
          (cF < this._minFrame || cF > this._maxFrame) && (cF = this._minFrame), (IF < this._minFrame || IF > this._maxFrame) && (IF = this._maxFrame), GF = IF - cF;
          let iF = FF * (uF.framePerSecond * sF) / 1e3 + this._absoluteFrameOffset,
            kF = 0,
            QF = !1;
          const YF = KF && this._animationState.bF === eF.d.ANIMATIONLOOPMODE_YOYO;
          if (YF) {
            const FF = (iF - cF) / GF,
              IF = Math.sin(FF * Math.PI);
            iF = Math.abs(IF) * GF + cF;
            const KF = IF >= 0 ? 1 : -1;
            this._yoyoDirection !== KF && (QF = !0), this._yoyoDirection = KF
          }
          if (this._previousElapsedTime = FF, this._previousAbsoluteFrame = iF, !KF && IF >= cF && (iF >= GF && sF > 0 || iF <= 0 && sF < 0)) oF = !1, kF = uF.evaluate(IF);
          else if (!KF && cF >= IF && (iF <= GF && sF < 0 || iF >= 0 && sF > 0)) oF = !1, kF = uF.evaluate(cF);
          else if (this._animationState.bF !== eF.d.ANIMATIONLOOPMODE_CYCLE) {
            const FF = IF.toString() + cF.toString();
            if (!this._offsetsCache[FF]) {
              this._animationState.repeatCount = 0, this._animationState.bF = eF.d.ANIMATIONLOOPMODE_CYCLE;
              const KF = uF._interpolate(cF, this._animationState),
                sF = uF._interpolate(IF, this._animationState);
              switch (this._animationState.bF = this._getCorrectLoopMode(), uF.dataType) {
                case eF.d.ANIMATIONTYPE_FLOAT:
                  this._offsetsCache[FF] = sF - KF;
                  break;
                case eF.d.ANIMATIONTYPE_QUATERNION:
                case eF.d.ANIMATIONTYPE_VECTOR3:
                case eF.d.ANIMATIONTYPE_VECTOR2:
                case eF.d.ANIMATIONTYPE_SIZE:
                case eF.d.ANIMATIONTYPE_COLOR3:
                case eF.d.ANIMATIONTYPE_COLOR4:
                  this._offsetsCache[FF] = sF.subtract(KF)
              }
              this._highLimitsCache[FF] = sF
            }
            kF = this._highLimitsCache[FF], AF = this._offsetsCache[FF]
          }
          if (void 0 === AF) switch (uF.dataType) {
            case eF.d.ANIMATIONTYPE_FLOAT:
              AF = 0;
              break;
            case eF.d.ANIMATIONTYPE_QUATERNION:
              AF = eF.l;
              break;
            case eF.d.ANIMATIONTYPE_VECTOR3:
              AF = eF.r;
              break;
            case eF.d.ANIMATIONTYPE_VECTOR2:
              AF = eF.p;
              break;
            case eF.d.ANIMATIONTYPE_SIZE:
              AF = eF.m;
              break;
            case eF.d.ANIMATIONTYPE_COLOR3:
              AF = eF.f;
              break;
            case eF.d.ANIMATIONTYPE_COLOR4:
              AF = eF.j
          }
          const zF = this._host ? this._host.syncRoot : null;
          let BF, JF = this._playbackFrames,
            SF = !1;
          if (zF) {
            const FF = zF.toFrame - zF.fromFrame,
              IF = zF.masterFrame,
              KF = (IF - zF.fromFrame) / FF;
            bF = cF + GF * KF;
            const sF = zF.getAnimations()[0];
            if (sF && 0 !== FF) {
              const FF = GF * KF,
                cF = sF._playbackTo - sF._playbackFrom;
              if (0 !== cF && sF._playbackFrom <= zF.fromFrame && sF._playbackTo >= zF.toFrame) {
                JF = GF * Math.round((sF._playbackFrames - (sF._currentFrame - sF._playbackFrom)) / cF) + FF
              } else SF = (IF - this._playbackSyncMasterFrame) * (sF._playbackFrames - this._playbackSyncMasterPlayed) < 0, JF = FF;
              SF = SF || sF._playbackJumped, this._playbackSyncMasterPlayed = sF._playbackFrames, this._playbackSyncMasterFrame = IF
            }
          } else bF = iF > 0 && cF > IF || iF < 0 && cF < IF ? oF && 0 !== GF ? IF + iF % GF : cF : oF && 0 !== GF ? cF + iF % GF : IF;
          if (!YF && (sF > 0 && this.currentFrame > bF || sF < 0 && this.currentFrame < bF) || YF && QF) {
            this._onLoop();
            for (let FF = 0; FF < rF.length; FF++) rF[FF].onlyOnce || (rF[FF].isDone = !1);
            this._animationState.key = sF > 0 ? 0 : uF.getKeys().length - 1
          }
          if (this._currentFrame = bF, this._animationState.repeatCount = 0 === GF ? 0 : iF / GF | 0, this._animationState.highLimitValue = kF, this._animationState.offsetValue = AF, this._playbackFrom = cF, this._playbackTo = IF, this._playbackJumped = SF, this._playbackSyncRoot = zF, zF) BF = JF;
          else if (oF) BF = YF ? bF === cF && iF === IF ? GF : bF - cF : iF;
          else {
            const FF = 0 !== GF ? Math.floor(this._playbackFrames / GF) : 0;
            BF = (bF === IF ? FF + 1 : FF) * GF
          }
          this._playbackFrames = BF, this._playbackProgress = this._animationState.bF === eF.d.ANIMATIONLOOPMODE_CONSTANT && this._animationState.repeatCount > 0 ? GF : BF
        }
        const kF = uF._interpolate(bF, this._animationState);
        if (this.setValue(kF, AF), rF.length)
          for (let QF = 0; QF < rF.length; QF++)
            if (GF >= 0 && bF >= rF[QF].frame && rF[QF].frame >= cF || GF < 0 && bF <= rF[QF].frame && rF[QF].frame <= cF) {
              const FF = rF[QF];
              FF.isDone || (FF.onlyOnce && (rF.splice(QF, 1), QF--), FF.isDone = !0, FF.action(bF))
            } return oF || (this._stopped = !0), oF
      }
    }
    var LF = IF(43371);
    class CF {
      get syncRoot() {
        return this._syncRoot
      }
      get masterFrame() {
        return 0 === this._runtimeAnimations.length ? 0 : this._runtimeAnimations[0].currentFrame
      }
      get weight() {
        return this._weight
      }
      set weight(FF) {
        this._weight = -1 !== FF ? Math.min(Math.max(FF, 0), 1) : -1
      }
      get speedRatio() {
        return this._speedRatio
      }
      set speedRatio(FF) {
        for (let cF = 0; cF < this._runtimeAnimations.length; cF++) {
          this._runtimeAnimations[cF]._prepareForSpeedRatioChange(FF)
        }
        this._speedRatio = FF, null !== this._goToFrame && this.goToFrame(this._goToFrame)
      }
      get elapsedTime() {
        return null === this._localDelayOffset ? 0 : this._scene._animationTime - this._localDelayOffset
      }
      constructor(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 100,
          AF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          uF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          iF = arguments.length > 6 ? arguments[6] : void 0,
          bF = arguments.length > 7 ? arguments[7] : void 0,
          oF = arguments.length > 8 ? arguments[8] : void 0,
          rF = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          GF = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0;
        this.target = cF, this.fromFrame = IF, this.toFrame = KF, this.loopAnimation = AF, this.onAnimationEnd = iF, this.onAnimationLoop = oF, this.isAdditive = rF, this.playOrder = GF, this._localDelayOffset = null, this._pausedDelay = null, this._manualJumpDelay = null, this._runtimeAnimations = new Array, this.hG = !1, this._speedRatio = 1, this._weight = -1, this._previousWeight = -1, this._syncRoot = null, this._frameToSyncFromJump = null, this._goToFrame = null, this.disposeOnEnd = !0, this.animationStarted = !1, this.onAnimationEndObservable = new sF.c, this.onAnimationLoopObservable = new sF.c, this._scene = FF, bF && this.appendAnimations(cF, bF), this._speedRatio = uF, FF._activeAnimatables.push(this)
      }
      syncWith(FF) {
        if (this._syncRoot = FF, FF) {
          const FF = this._scene._activeAnimatables.indexOf(this);
          FF > -1 && (this._scene._activeAnimatables.splice(FF, 1), this._scene._activeAnimatables.push(this))
        }
        return this
      }
      getAnimations() {
        return this._runtimeAnimations
      }
      appendAnimations(FF, cF) {
        for (let IF = 0; IF < cF.length; IF++) {
          const KF = cF[IF],
            sF = new DF(FF, KF, this._scene, this);
          sF._onLoop = () => {
            this.onAnimationLoopObservable.notifyObservers(this), this.onAnimationLoop && this.onAnimationLoop()
          }, this._runtimeAnimations.push(sF)
        }
      }
      getAnimationByTargetProperty(FF) {
        const cF = this._runtimeAnimations;
        for (let IF = 0; IF < cF.length; IF++)
          if (cF[IF].animation.targetProperty === FF) return cF[IF].animation;
        return null
      }
      getRuntimeAnimationByTargetProperty(FF) {
        const cF = this._runtimeAnimations;
        for (let IF = 0; IF < cF.length; IF++)
          if (cF[IF].animation.targetProperty === FF) return cF[IF];
        return null
      }
      reset() {
        const FF = this._runtimeAnimations;
        for (let cF = 0; cF < FF.length; cF++) FF[cF].reset(!0);
        this._localDelayOffset = null, this._pausedDelay = null
      }
      enableBlending(FF) {
        const cF = this._runtimeAnimations;
        for (let IF = 0; IF < cF.length; IF++) cF[IF].animation.enableBlending = !0, cF[IF].animation.blendingSpeed = FF
      }
      disableBlending() {
        const FF = this._runtimeAnimations;
        for (let cF = 0; cF < FF.length; cF++) FF[cF].animation.enableBlending = !1
      }
      goToFrame(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const IF = this._runtimeAnimations;
        if (IF[0]) {
          const cF = IF[0].animation.framePerSecond;
          this._frameToSyncFromJump = this._frameToSyncFromJump ?? IF[0].currentFrame;
          const KF = 0 === this.speedRatio ? 0 : (FF - this._frameToSyncFromJump) / cF * 1e3 / this.speedRatio;
          this._manualJumpDelay = -KF
        }
        for (let KF = 0; KF < IF.length; KF++) IF[KF].goToFrame(FF, cF ? this._weight : -1);
        this._goToFrame = FF
      }
      get paused() {
        return this.hG
      }
      pause() {
        this.hG || (this.hG = !0)
      }
      restart() {
        this.hG = !1
      }
      _raiseOnAnimationEnd() {
        this.onAnimationEnd && this.onAnimationEnd(), this.onAnimationEndObservable.notifyObservers(this)
      }
      stop(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          KF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (FF || cF) {
          const sF = this._scene._activeAnimatables.indexOf(this);
          if (sF > -1) {
            const AF = this._runtimeAnimations;
            for (let IF = AF.length - 1; IF >= 0; IF--) {
              const KF = AF[IF];
              FF && KF.animation.name != FF || (cF && !cF(KF.target) || (KF.dispose(), AF.splice(IF, 1)))
            }
            0 == AF.length && (IF || this._scene._activeAnimatables.splice(sF, 1), KF || this._raiseOnAnimationEnd())
          }
        } else {
          const FF = this._scene._activeAnimatables.indexOf(this);
          if (FF > -1) {
            IF || this._scene._activeAnimatables.splice(FF, 1);
            const cF = this._runtimeAnimations;
            for (let FF = 0; FF < cF.length; FF++) cF[FF].dispose();
            this._runtimeAnimations.length = 0, KF || this._raiseOnAnimationEnd()
          }
        }
      }
      async waitAsync() {
        return await new Promise((FF => {
          this.onAnimationEndObservable.add((() => {
            FF(this)
          }), void 0, void 0, this, !0)
        }))
      }
      _animate(FF) {
        if (this.hG) return this.animationStarted = !1, null === this._pausedDelay && (this._pausedDelay = FF), !0;
        if (null === this._localDelayOffset ? (this._localDelayOffset = FF, this._pausedDelay = null) : null !== this._pausedDelay && (this._localDelayOffset += FF - this._pausedDelay, this._pausedDelay = null), null !== this._manualJumpDelay && (this._localDelayOffset += this.speedRatio < 0 ? -this._manualJumpDelay : this._manualJumpDelay, this._manualJumpDelay = null, this._frameToSyncFromJump = null), this._goToFrame = null, !CF.ProcessPausedAnimatables && 0 === this._weight && 0 === this._previousWeight) return !0;
        this._previousWeight = this._weight;
        let cF = !1;
        const IF = this._runtimeAnimations;
        let KF;
        for (KF = 0; KF < IF.length; KF++) {
          const sF = IF[KF].animate(FF - this._localDelayOffset, this.fromFrame, this.toFrame, this.loopAnimation, this._speedRatio, this._weight);
          cF = cF || sF
        }
        if (this.animationStarted = cF, !cF) {
          if (this.disposeOnEnd)
            for (KF = this._scene._activeAnimatables.indexOf(this), this._scene._activeAnimatables.splice(KF, 1), KF = 0; KF < IF.length; KF++) IF[KF].dispose();
          this._raiseOnAnimationEnd(), this.disposeOnEnd && (this.onAnimationEnd = null, this.onAnimationLoop = null, this.onAnimationLoopObservable.clear(), this.onAnimationEndObservable.clear())
        }
        return cF
      }
    }

    function xF(FF) {
      if (0 === FF.totalWeight && 0 === FF.totalAdditiveWeight) return FF.originalValue;
      let cF = 1;
      const IF = AF.l.vY[0],
        KF = AF.l.vY[1],
        sF = AF.l.Quaternion[0];
      let uF = 0;
      const iF = FF.animations[0],
        bF = FF.originalValue;
      let oF, rF = !1;
      if (FF.totalWeight < 1) oF = 1 - FF.totalWeight, bF.decompose(KF, sF, IF);
      else {
        if (uF = 1, cF = FF.totalWeight, oF = iF.weight / cF, 1 == oF) {
          if (!FF.totalAdditiveWeight) return iF.currentValue;
          rF = !0
        }
        iF.currentValue.decompose(KF, sF, IF)
      }
      if (!rF) {
        KF.scaleInPlace(oF), IF.scaleInPlace(oF), sF.scaleInPlace(oF);
        for (let iF = uF; iF < FF.animations.length; iF++) {
          const uF = FF.animations[iF];
          if (0 === uF.weight) continue;
          oF = uF.weight / cF;
          const bF = AF.l.vY[2],
            rF = AF.l.vY[3],
            GF = AF.l.Quaternion[1];
          uF.currentValue.decompose(rF, GF, bF), rF.scaleAndAddToRef(oF, KF), GF.scaleAndAddToRef(AF.h.Dot(sF, GF) > 0 ? oF : -oF, sF), bF.scaleAndAddToRef(oF, IF)
        }
        sF.normalize()
      }
      for (let kF = 0; kF < FF.additiveAnimations.length; kF++) {
        const cF = FF.additiveAnimations[kF];
        if (0 === cF.weight) continue;
        const uF = AF.l.vY[2],
          iF = AF.l.vY[3],
          bF = AF.l.Quaternion[1];
        cF.currentValue.decompose(iF, bF, uF), iF.multiplyToRef(KF, iF), AF.o.LerpToRef(KF, iF, cF.weight, KF), sF.multiplyToRef(bF, bF), AF.h.SlerpToRef(sF, bF, cF.weight, sF), uF.scaleAndAddToRef(cF.weight, IF)
      }
      const GF = iF ? iF._animationState.workValue : AF.l.Matrix[0].clone();
      return AF.e.ComposeToRef(KF, sF, IF, GF), GF
    }

    function aF(FF, cF) {
      if (0 === FF.totalWeight && 0 === FF.totalAdditiveWeight) return cF;
      const IF = FF.animations[0],
        KF = FF.originalValue;
      let sF = cF;
      if (0 === FF.totalWeight && FF.totalAdditiveWeight > 0) sF.vy(KF);
      else if (1 === FF.animations.length) {
        if (AF.h.SlerpToRef(KF, IF.currentValue, Math.min(1, FF.totalWeight), sF), 0 === FF.totalAdditiveWeight) return sF
      } else if (FF.animations.length > 1) {
        let IF, uF, iF = 1;
        if (FF.totalWeight < 1) {
          const cF = 1 - FF.totalWeight;
          IF = [], uF = [], IF.push(KF), uF.push(cF)
        } else {
          if (2 === FF.animations.length && (AF.h.SlerpToRef(FF.animations[0].currentValue, FF.animations[1].currentValue, FF.animations[1].weight / FF.totalWeight, cF), 0 === FF.totalAdditiveWeight)) return cF;
          IF = [], uF = [], iF = FF.totalWeight
        }
        for (let cF = 0; cF < FF.animations.length; cF++) {
          const KF = FF.animations[cF];
          IF.push(KF.currentValue), uF.push(KF.weight / iF)
        }
        let bF = 0;
        for (let FF = 0; FF < IF.length;) FF ? (bF += uF[FF], AF.h.SlerpToRef(sF, IF[FF], uF[FF] / bF, sF), FF++) : (AF.h.SlerpToRef(IF[FF], IF[FF + 1], uF[FF + 1] / (uF[FF] + uF[FF + 1]), cF), sF = cF, bF = uF[FF] + uF[FF + 1], FF += 2)
      }
      for (let uF = 0; uF < FF.additiveAnimations.length; uF++) {
        const cF = FF.additiveAnimations[uF];
        0 !== cF.weight && (sF.multiplyToRef(cF.currentValue, AF.l.Quaternion[0]), AF.h.SlerpToRef(sF, AF.l.Quaternion[0], cF.weight, sF))
      }
      return sF
    }

    function qF(FF, cF) {
      cF && (cF.prototype.copyAnimationRange = function(FF, cF, IF) {
        let KF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        0 === this.animations.length && (this.animations.push(new eF.d(this.name, "_matrix", FF.animations[0].framePerSecond, eF.d.ANIMATIONTYPE_MATRIX, 0)), this.animations[0].setKeys([]));
        const AF = FF.animations[0].getRange(cF);
        if (!AF) return !1;
        const uF = AF.from,
          iF = AF.to,
          bF = FF.animations[0].getKeys(),
          oF = FF.length,
          rF = FF.getParent(),
          GF = this.getParent(),
          kF = KF && rF && oF && this.length && oF !== this.length,
          QF = kF && GF && rF ? GF.length / rF.length : 1,
          YF = KF && !GF && sF && (1 !== sF.x || 1 !== sF.y || 1 !== sF.z),
          zF = this.animations[0].getKeys();
        let BF, JF, SF;
        for (let VF = 0, tF = bF.length; VF < tF; VF++) BF = bF[VF], BF.frame >= uF && BF.frame <= iF && (KF ? (SF = BF.value.clone(), kF ? (JF = SF.getTranslation(), SF.setTranslation(JF.scaleInPlace(QF))) : YF && sF ? (JF = SF.getTranslation(), SF.setTranslation(JF.multiplyInPlace(sF))) : SF = BF.value) : SF = BF.value, zF.push({
          frame: BF.frame + IF,
          value: SF
        }));
        return this.animations[0].createRange(cF, uF + IF, iF + IF), !0
      }), FF && (FF.prototype._animate = function(FF) {
        const cF = this._animationWrites,
          IF = this._animationWriteCount;
        let KF = 0;
        for (let AF = this._animationStepWriteCount; AF < IF; AF++) {
          const FF = cF[AF];
          FF.dB && -1 === FF.weight || (FF.dB = !0, cF[AF] = cF[KF], cF[KF] = FF, KF++)
        }
        for (let AF = KF; AF < IF; AF++) {
          const FF = cF[AF];
          FF.runtimeAnimation = null, FF.target = null
        }
        if (this._animationWriteCount = KF, this._animationStepWriteCount = 0, this._animationStepEvaluated = !1, !this.animationsEnabled) return;
        const sF = LF.e.Now;
        if (!this._animationTimeLast) {
          if (this._pendingData.length > 0) return;
          this._animationTimeLast = sF
        }
        this.deltaTime = void 0 !== FF ? FF : this.useConstantAnimationDeltaTime ? 16 : (sF - this._animationTimeLast) * this.animationTimeScale, this._animationTimeLast = sF;
        const uF = this._activeAnimatables;
        if (0 === uF.length) return;
        this._animationTime += this.deltaTime;
        const iF = this._animationTime;
        this._animationStepEvaluated = !0;
        for (let AF = 0; AF < uF.length; AF++) {
          const FF = uF[AF];
          !FF._animate(iF) && FF.disposeOnEnd && AF--
        }! function(FF) {
          if (FF._registeredForLateAnimationBindings.length) {
            for (let cF = 0; cF < FF._registeredForLateAnimationBindings.length; cF++) {
              const IF = FF._registeredForLateAnimationBindings.data[cF];
              for (const FF in IF._lateAnimationHolders) {
                const cF = IF._lateAnimationHolders[FF],
                  KF = cF.animations[0],
                  sF = cF.originalValue;
                if (void 0 === sF || null === sF) continue;
                const uF = eF.d.AllowMatrixDecomposeForInterpolation && sF.m;
                let iF = IF[FF];
                if (uF) iF = xF(cF);
                else if (void 0 !== sF.w) iF = aF(cF, iF || AF.h.Identity());
                else {
                  let FF = 0,
                    IF = 1;
                  const AF = KF && KF._animationState.bF === eF.d.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT;
                  if (cF.totalWeight < 1) iF = AF ? sF.clone ? sF.clone() : sF : KF && sF.scale ? sF.scale(1 - cF.totalWeight) : KF ? sF * (1 - cF.totalWeight) : sF.clone ? sF.clone() : sF;
                  else if (KF) {
                    IF = cF.totalWeight;
                    const uF = KF.weight / IF;
                    iF = 1 !== uF ? KF.currentValue.scale ? KF.currentValue.scale(uF) : KF.currentValue * uF : (cF.animations.length > 1 || cF.additiveAnimations.length > 0) && KF.currentValue.clone ? KF.currentValue.clone() : KF.currentValue, AF && (iF.addToRef ? iF.addToRef(sF, iF) : iF += sF), FF = 1
                  }
                  for (let KF = FF; KF < cF.animations.length; KF++) {
                    const FF = cF.animations[KF],
                      sF = FF.weight / IF;
                    sF && (FF.currentValue.scaleAndAddToRef ? FF.currentValue.scaleAndAddToRef(sF, iF) : iF += FF.currentValue * sF)
                  }
                  for (let KF = 0; KF < cF.additiveAnimations.length; KF++) {
                    const FF = cF.additiveAnimations[KF],
                      IF = FF.weight;
                    IF && (FF.currentValue.scaleAndAddToRef ? FF.currentValue.scaleAndAddToRef(IF, iF) : iF += FF.currentValue * IF)
                  }
                }
                IF[FF] = iF
              }
              IF._lateAnimationHolders = {}
            }
            FF._registeredForLateAnimationBindings.reset()
          }
        }(this), this._animationStepWriteCount = this._animationWriteCount
      }, FF.prototype.sortActiveAnimatables = function() {
        this._activeAnimatables.sort(((FF, cF) => FF.playOrder - cF.playOrder))
      }, FF.prototype.beginWeightedAnimation = function(FF, cF, IF) {
        let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          sF = arguments.length > 4 ? arguments[4] : void 0,
          AF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          uF = arguments.length > 6 ? arguments[6] : void 0,
          iF = arguments.length > 7 ? arguments[7] : void 0,
          bF = arguments.length > 8 ? arguments[8] : void 0,
          oF = arguments.length > 9 ? arguments[9] : void 0,
          rF = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const GF = this.beginAnimation(FF, cF, IF, sF, AF, uF, iF, !1, bF, oF, rF);
        return GF.weight = KF, GF
      }, FF.prototype.beginAnimation = function(FF, cF, IF, KF) {
        let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
          AF = arguments.length > 5 ? arguments[5] : void 0,
          uF = arguments.length > 6 ? arguments[6] : void 0,
          iF = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          bF = arguments.length > 8 ? arguments[8] : void 0,
          oF = arguments.length > 9 ? arguments[9] : void 0,
          rF = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        if (sF < 0) {
          const FF = cF;
          cF = IF, IF = FF, sF = -sF
        }
        cF > IF && (sF = -sF), iF && this.stopAnimation(FF, void 0, bF), uF || (uF = new CF(this, FF, cF, IF, KF, sF, AF, void 0, oF, rF));
        const GF = !bF || bF(FF);
        if (FF.animations && GF && uF.appendAnimations(FF, FF.animations), FF.getAnimatables) {
          const rF = FF.getAnimatables();
          for (let FF = 0; FF < rF.length; FF++) this.beginAnimation(rF[FF], cF, IF, KF, sF, AF, uF, iF, bF, oF)
        }
        return uF.reset(), uF
      }, FF.prototype.beginHierarchyAnimation = function(FF, cF, IF, KF, sF) {
        let AF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          uF = arguments.length > 6 ? arguments[6] : void 0,
          iF = arguments.length > 7 ? arguments[7] : void 0,
          bF = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          oF = arguments.length > 9 ? arguments[9] : void 0,
          rF = arguments.length > 11 && void 0 !== arguments[11] && arguments[11];
        const GF = FF.getDescendants(cF),
          kF = [];
        kF.push(this.beginAnimation(FF, IF, KF, sF, AF, uF, iF, bF, oF, void 0, rF));
        for (const QF of GF) kF.push(this.beginAnimation(QF, IF, KF, sF, AF, uF, iF, bF, oF, void 0, rF));
        return kF
      }, FF.prototype.beginDirectAnimation = function(FF, cF, IF, KF, sF) {
        let AF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1;
        if (AF < 0) {
          const FF = IF;
          IF = KF, KF = FF, AF = -AF
        }
        IF > KF && (AF = -AF);
        return new CF(this, FF, IF, KF, sF, AF, arguments.length > 6 ? arguments[6] : void 0, cF, arguments.length > 7 ? arguments[7] : void 0, arguments.length > 8 && void 0 !== arguments[8] && arguments[8])
      }, FF.prototype.beginDirectHierarchyAnimation = function(FF, cF, IF, KF, sF, AF, uF, iF, bF) {
        let oF = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
        const rF = FF.getDescendants(cF),
          GF = [];
        GF.push(this.beginDirectAnimation(FF, IF, KF, sF, AF, uF, iF, bF, oF));
        for (const kF of rF) GF.push(this.beginDirectAnimation(kF, IF, KF, sF, AF, uF, iF, bF, oF));
        return GF
      }, FF.prototype.getAnimatableByTarget = function(FF) {
        for (let cF = 0; cF < this._activeAnimatables.length; cF++)
          if (this._activeAnimatables[cF].target === FF) return this._activeAnimatables[cF];
        return null
      }, FF.prototype.getAllAnimatablesByTarget = function(FF) {
        const cF = [];
        for (let IF = 0; IF < this._activeAnimatables.length; IF++) this._activeAnimatables[IF].target === FF && cF.push(this._activeAnimatables[IF]);
        return cF
      }, FF.prototype.stopAnimation = function(FF, cF, IF) {
        const KF = this.getAllAnimatablesByTarget(FF);
        for (const sF of KF) sF.stop(cF, IF)
      }, FF.prototype.stopAllAnimations = function() {
        if (this._activeAnimatables) {
          for (let FF = 0; FF < this._activeAnimatables.length; FF++) this._activeAnimatables[FF].stop(void 0, void 0, !0);
          this._activeAnimatables.length = 0
        }
        for (const FF of this.animationGroups) FF.stop()
      })
    }
    CF.ProcessPausedAnimatables = !1;
    var PF, TF = IF(40083),
      dF = IF(43675),
      XF = IF(43351);
    class yF extends dF.c {
      get _matrix() {
        return this._compose(), this._localMatrix
      }
      set _matrix(FF) {
        (FF.updateFlag !== this._localMatrix.updateFlag || this._needToCompose) && (this._needToCompose = !1, this._localMatrix.vy(FF), this._markAsDirtyAndDecompose())
      }
      constructor(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          uF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          iF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        super(FF, cF.vN(), !1), this.name = FF, this.children = [], this.animations = [], this._index = null, this._scalingDeterminant = 1, this._needToDecompose = !0, this._needToCompose = !1, this._linkedTransformNode = null, this._waitingTransformNodeId = null, this._waitingTransformNodeUniqueId = null, this._skeleton = cF, this._localMatrix = KF?.clone() ?? AF.e.Identity(), this._restMatrix = sF ?? this._localMatrix.clone(), this._bindMatrix = uF ?? this._localMatrix.clone(), this._index = iF, this._absoluteMatrix = new AF.e, this._absoluteBindMatrix = new AF.e, this._absoluteInverseBindMatrix = new AF.e, this._finalMatrix = new AF.e, cF.bones.push(this), this.setParent(IF, !1), this._updateAbsoluteBindMatrices()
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
      set parent(FF) {
        this.setParent(FF)
      }
      setParent(FF) {
        let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (this.parent !== FF) {
          if (this.parent) {
            const FF = this.parent.children.indexOf(this); - 1 !== FF && this.parent.children.splice(FF, 1)
          }
          this._parentNode = FF, this.parent && this.parent.children.push(this), cF && this._updateAbsoluteBindMatrices(), this.lsF()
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
      setRestMatrix(FF) {
        this._restMatrix.vy(FF)
      }
      setRestPose(FF) {
        this.setRestMatrix(FF)
      }
      getBindPose() {
        return this.getBindMatrix()
      }
      setBindMatrix(FF) {
        this.dIF(FF)
      }
      setBindPose(FF) {
        this.setBindMatrix(FF)
      }
      getFinalMatrix() {
        return this._finalMatrix
      }
      getWorldMatrix() {
        return this.getFinalMatrix()
      }
      returnToRest() {
        if (this._linkedTransformNode) {
          const FF = AF.l.vY[0],
            cF = AF.l.Quaternion[0],
            IF = AF.l.vY[1];
          this.getRestMatrix().decompose(FF, cF, IF), this._linkedTransformNode.position.vy(IF), this._linkedTransformNode.rotationQuaternion = this._linkedTransformNode.rotationQuaternion ?? AF.h.Identity(), this._linkedTransformNode.rotationQuaternion.vy(cF), this._linkedTransformNode.HG.vy(FF)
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
      linkTransformNode(FF) {
        this._linkedTransformNode && this._skeleton._numBonesWithLinkedTransformNode--, this._linkedTransformNode = FF, this._linkedTransformNode && this._skeleton._numBonesWithLinkedTransformNode++
      }
      getTransformNode() {
        return this._linkedTransformNode
      }
      get position() {
        return this._decompose(), this.WKF
      }
      set position(FF) {
        this._decompose(), this.WKF.vy(FF), this._markAsDirtyAndCompose()
      }
      get rotation() {
        return this.getRotation()
      }
      set rotation(FF) {
        this.setRotation(FF)
      }
      get rotationQuaternion() {
        return this._decompose(), this._localRotation
      }
      set rotationQuaternion(FF) {
        this.setRotationQuaternion(FF)
      }
      get HG() {
        return this.getScale()
      }
      set HG(FF) {
        this.setScale(FF)
      }
      get animationPropertiesOverride() {
        return this._skeleton.animationPropertiesOverride
      }
      _decompose() {
        this._needToDecompose && (this._needToDecompose = !1, this._localScaling || (this._localScaling = AF.o.Zero(), this._localRotation = AF.h.Zero(), this.WKF = AF.o.Zero()), this._localMatrix.decompose(this._localScaling, this._localRotation, this.WKF))
      }
      _compose() {
        this._needToCompose && (this._localScaling ? (this._needToCompose = !1, AF.e.ComposeToRef(this._localScaling, this._localRotation, this.WKF, this._localMatrix)) : this._needToCompose = !1)
      }
      dIF(FF) {
        let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          IF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._bindMatrix.vy(FF), cF && this._updateAbsoluteBindMatrices(), IF ? this._matrix = FF : this.lsF()
      }
      _updateAbsoluteBindMatrices(FF) {
        let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (FF || (FF = this._bindMatrix), this.parent ? FF.multiplyToRef(this.parent._absoluteBindMatrix, this._absoluteBindMatrix) : this._absoluteBindMatrix.vy(FF), this._absoluteBindMatrix.invertToRef(this._absoluteInverseBindMatrix), cF)
          for (let IF = 0; IF < this.children.length; IF++) this.children[IF]._updateAbsoluteBindMatrices();
        this._scalingDeterminant = this._absoluteBindMatrix.determinant() < 0 ? -1 : 1
      }
      lsF() {
        return this._currentRenderId++, this._childUpdateId++, this._skeleton._markAsDirty(), this
      }
      _markAsDirtyAndCompose() {
        this.lsF(), this._needToCompose = !0
      }
      _markAsDirtyAndDecompose() {
        this.lsF(), this._needToDecompose = !0
      }
      _updatePosition(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          IF = arguments.length > 2 ? arguments[2] : void 0,
          KF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const sF = this.getLocalMatrix();
        if (0 == cF) KF ? (sF.addAtIndex(12, FF.x), sF.addAtIndex(13, FF.y), sF.addAtIndex(14, FF.z)) : sF.setTranslationFromFloats(FF.x, FF.y, FF.z);
        else {
          const cF = yF._TmpMats[0],
            uF = yF._TmpVecs[0];
          this.parent ? (cF.vy(this.parent.getAbsoluteMatrix()), IF && cF.multiplyToRef(IF.getWorldMatrix(), cF)) : AF.e.IdentityToRef(cF), KF && cF.setTranslationFromFloats(0, 0, 0), cF.invert(), AF.o.TransformCoordinatesToRef(FF, cF, uF), KF ? (sF.addAtIndex(12, uF.x), sF.addAtIndex(13, uF.y), sF.addAtIndex(14, uF.z)) : sF.setTranslationFromFloats(uF.x, uF.y, uF.z)
        }
        this._markAsDirtyAndDecompose()
      }
      translate(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          IF = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(FF, cF, IF, !0)
      }
      setPosition(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          IF = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(FF, cF, IF, !1)
      }
      setAbsolutePosition(FF, cF) {
        this.setPosition(FF, 1, cF)
      }
      scale(FF, cF, IF) {
        let KF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const sF = this.getLocalMatrix(),
          uF = yF._TmpMats[0];
        AF.e.ScalingToRef(FF, cF, IF, uF), uF.multiplyToRef(sF, sF), uF.invert();
        for (const AF of this.children) {
          const KF = AF.getLocalMatrix();
          KF.multiplyToRef(uF, KF), KF.multiplyAtIndex(12, FF), KF.multiplyAtIndex(13, cF), KF.multiplyAtIndex(14, IF), AF._markAsDirtyAndDecompose()
        }
        if (this._markAsDirtyAndDecompose(), KF)
          for (const AF of this.children) AF.scale(FF, cF, IF, KF)
      }
      setScale(FF) {
        this._decompose(), this._localScaling.vy(FF), this._markAsDirtyAndCompose()
      }
      getScale() {
        return this._decompose(), this._localScaling
      }
      getScaleToRef(FF) {
        this._decompose(), FF.vy(this._localScaling)
      }
      setYawPitchRoll(FF, cF, IF) {
        let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          sF = arguments.length > 4 ? arguments[4] : void 0;
        if (0 === KF) {
          const uF = yF._TmpQuat;
          return AF.h.RotationYawPitchRollToRef(FF, cF, IF, uF), void this.setRotationQuaternion(uF, KF, sF)
        }
        const uF = yF._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(uF, sF)) return;
        const iF = yF._TmpMats[1];
        AF.e.RotationYawPitchRollToRef(FF, cF, IF, iF), uF.multiplyToRef(iF, iF), this._rotateWithMatrix(iF, KF, sF)
      }
      rotate(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          KF = arguments.length > 3 ? arguments[3] : void 0;
        const sF = yF._TmpMats[0];
        sF.setTranslationFromFloats(0, 0, 0), AF.e.RotationAxisToRef(FF, cF, sF), this._rotateWithMatrix(sF, IF, KF)
      }
      setAxisAngle(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          KF = arguments.length > 3 ? arguments[3] : void 0;
        if (0 === IF) {
          const sF = yF._TmpQuat;
          return AF.h.RotationAxisToRef(FF, cF, sF), void this.setRotationQuaternion(sF, IF, KF)
        }
        const sF = yF._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(sF, KF)) return;
        const uF = yF._TmpMats[1];
        AF.e.RotationAxisToRef(FF, cF, uF), sF.multiplyToRef(uF, uF), this._rotateWithMatrix(uF, IF, KF)
      }
      setRotation(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          IF = arguments.length > 2 ? arguments[2] : void 0;
        this.setYawPitchRoll(FF.y, FF.x, FF.z, cF, IF)
      }
      setRotationQuaternion(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          IF = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === cF) return this._decompose(), this._localRotation.vy(FF), void this._markAsDirtyAndCompose();
        const KF = yF._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(KF, IF)) return;
        const sF = yF._TmpMats[1];
        AF.e.FromQuaternionToRef(FF, sF), KF.multiplyToRef(sF, sF), this._rotateWithMatrix(sF, cF, IF)
      }
      setRotationMatrix(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          IF = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === cF) {
          const KF = yF._TmpQuat;
          return AF.h.FromRotationMatrixToRef(FF, KF), void this.setRotationQuaternion(KF, cF, IF)
        }
        const KF = yF._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(KF, IF)) return;
        const sF = yF._TmpMats[1];
        sF.vy(FF), KF.multiplyToRef(FF, sF), this._rotateWithMatrix(sF, cF, IF)
      }
      _rotateWithMatrix(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          IF = arguments.length > 2 ? arguments[2] : void 0;
        const KF = this.getLocalMatrix(),
          sF = KF.m[12],
          AF = KF.m[13],
          uF = KF.m[14],
          iF = this.getParent(),
          bF = yF._TmpMats[3],
          oF = yF._TmpMats[4];
        iF && 1 == cF ? (IF ? (bF.vy(IF.getWorldMatrix()), iF.getAbsoluteMatrix().multiplyToRef(bF, bF)) : bF.vy(iF.getAbsoluteMatrix()), oF.vy(bF), oF.invert(), KF.multiplyToRef(bF, KF), KF.multiplyToRef(FF, KF), KF.multiplyToRef(oF, KF)) : 1 == cF && IF ? (bF.vy(IF.getWorldMatrix()), oF.vy(bF), oF.invert(), KF.multiplyToRef(bF, KF), KF.multiplyToRef(FF, KF), KF.multiplyToRef(oF, KF)) : KF.multiplyToRef(FF, KF), KF.setTranslationFromFloats(sF, AF, uF), this._markAsDirtyAndDecompose()
      }
      _getAbsoluteInverseMatrixUnscaledToRef(FF, cF) {
        const IF = yF._TmpMats[2];
        return FF.vy(this.getAbsoluteMatrix()), cF ? (FF.multiplyToRef(cF.getWorldMatrix(), FF), AF.e.ScalingToRef(cF.HG.x, cF.HG.y, cF.HG.z, IF)) : AF.e.IdentityToRef(IF), FF.invert(), !isNaN(FF.m[0]) && (IF.multiplyAtIndex(0, this._scalingDeterminant), FF.multiplyToRef(IF, FF), !0)
      }
      VV() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const IF = AF.o.Zero();
        return this.getPositionToRef(FF, cF, IF), IF
      }
      getPositionToRef() {
        let FF = arguments.length > 1 ? arguments[1] : void 0,
          cF = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) {
          const FF = this.getLocalMatrix();
          cF.x = FF.m[12], cF.y = FF.m[13], cF.z = FF.m[14]
        } else {
          const IF = yF._TmpMats[0].vy(this.getAbsoluteMatrix());
          FF && IF.multiplyToRef(FF.getWorldMatrix(), IF), cF.x = IF.m[12], cF.y = IF.m[13], cF.z = IF.m[14]
        }
      }
      getAbsolutePosition() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        const cF = AF.o.Zero();
        return this.getPositionToRef(1, FF, cF), cF
      }
      getAbsolutePositionToRef(FF, cF) {
        this.getPositionToRef(1, FF, cF)
      }
      computeAbsoluteMatrices() {
        if (this._compose(), this.parent) this._localMatrix.multiplyToRef(this.parent._absoluteMatrix, this._absoluteMatrix);
        else {
          this._absoluteMatrix.vy(this._localMatrix);
          const FF = this._skeleton.getPoseMatrix();
          FF && this._absoluteMatrix.multiplyToRef(FF, this._absoluteMatrix)
        }
        const FF = this.children,
          cF = FF.length;
        for (let IF = 0; IF < cF; IF++) FF[IF].computeAbsoluteMatrices()
      }
      computeAbsoluteTransforms() {
        this.computeAbsoluteMatrices()
      }
      ccF(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const IF = AF.o.Zero();
        return this.getDirectionToRef(FF, cF, IF), IF
      }
      getDirectionToRef(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          IF = arguments.length > 2 ? arguments[2] : void 0;
        const KF = yF._TmpMats[0].vy(this.getAbsoluteMatrix());
        cF && KF.multiplyToRef(cF.getWorldMatrix(), KF), AF.o.TransformNormalToRef(FF, KF, IF), IF.normalize()
      }
      getRotation() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const IF = AF.o.Zero();
        return this.getRotationToRef(FF, cF, IF), IF
      }
      getRotationToRef() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          IF = arguments.length > 2 ? arguments[2] : void 0;
        const KF = yF._TmpQuat;
        this.getRotationQuaternionToRef(FF, cF, KF), KF.toEulerAnglesToRef(IF)
      }
      getRotationQuaternion() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const IF = AF.h.Identity();
        return this.getRotationQuaternionToRef(FF, cF, IF), IF
      }
      getRotationQuaternionToRef() {
        let FF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          cF = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this._decompose(), cF.vy(this._localRotation);
        else {
          const IF = yF._TmpMats[0],
            KF = this.getAbsoluteMatrix();
          FF ? KF.multiplyToRef(FF.getWorldMatrix(), IF) : IF.vy(KF), IF.multiplyAtIndex(0, this._scalingDeterminant), IF.multiplyAtIndex(1, this._scalingDeterminant), IF.multiplyAtIndex(2, this._scalingDeterminant), IF.decompose(void 0, cF, void 0)
        }
      }
      getRotationMatrix() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          cF = arguments.length > 1 ? arguments[1] : void 0;
        const IF = AF.e.Identity();
        return this.getRotationMatrixToRef(FF, cF, IF), IF
      }
      getRotationMatrixToRef() {
        let FF = arguments.length > 1 ? arguments[1] : void 0,
          cF = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this.getLocalMatrix().getRotationMatrixToRef(cF);
        else {
          const IF = yF._TmpMats[0],
            KF = this.getAbsoluteMatrix();
          FF ? KF.multiplyToRef(FF.getWorldMatrix(), IF) : IF.vy(KF), IF.multiplyAtIndex(0, this._scalingDeterminant), IF.multiplyAtIndex(1, this._scalingDeterminant), IF.multiplyAtIndex(2, this._scalingDeterminant), IF.getRotationMatrixToRef(cF)
        }
      }
      getAbsolutePositionFromLocal(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const IF = AF.o.Zero();
        return this.getAbsolutePositionFromLocalToRef(FF, cF, IF), IF
      }
      getAbsolutePositionFromLocalToRef(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          IF = arguments.length > 2 ? arguments[2] : void 0;
        const KF = yF._TmpMats[0].vy(this.getAbsoluteMatrix());
        cF && KF.multiplyToRef(cF.getWorldMatrix(), KF), AF.o.TransformCoordinatesToRef(FF, KF, IF)
      }
      getLocalPositionFromAbsolute(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const IF = AF.o.Zero();
        return this.getLocalPositionFromAbsoluteToRef(FF, cF, IF), IF
      }
      getLocalPositionFromAbsoluteToRef(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          IF = arguments.length > 2 ? arguments[2] : void 0;
        const KF = yF._TmpMats[0].vy(this.getAbsoluteMatrix());
        cF && KF.multiplyToRef(cF.getWorldMatrix(), KF), KF.invert(), AF.o.TransformCoordinatesToRef(FF, KF, IF)
      }
      setCurrentPoseAsRest() {
        this.setRestMatrix(this.getLocalMatrix())
      }
      dispose() {
        this._linkedTransformNode = null;
        const FF = this._skeleton.bones.indexOf(this);
        if (-1 !== FF && this._skeleton.bones.splice(FF, 1), this._parentNode && this._parentNode.children) {
          const FF = this._parentNode.children,
            cF = FF.indexOf(this); - 1 !== cF && FF.splice(cF, 1)
        }
        super.dispose()
      }
    }
    yF._TmpVecs = (0, TF.b)(2, AF.o.Zero), yF._TmpQuat = AF.h.Identity(), yF._TmpMats = (0, TF.b)(5, AF.e.Identity), (PF = yF.prototype).copyAnimationRange ?? (PF.copyAnimationRange = (0, XF.h)("Bone", "copyAnimationRange"));
    var lF = IF(43549);
    let HF = !1;
    var OF = IF(43434),
      UF = IF(43796),
      hF = IF(43805),
      mF = IF(43798),
      nF = IF(43582);

    function ZF(FF, cF) {
      const IF = (0, QF.RandomRange)(0, 1);
      rF.e.LerpToRef(cF.color1, cF.color2, IF, FF.color)
    }

    function jF(FF, cF) {
      cF.colorDead.subtractToRef(FF.color, cF._colorDiff), cF._colorDiff.scaleToRef(1 / FF.lifeTime, FF.colorStep)
    }

    function NF(FF, cF) {
      FF._properties.currentColorGradient = cF._colorGradients[0], FF._properties.currentColorGradient.getColorToRef(FF.color), FF._properties.currentColor1.vy(FF.color), cF._colorGradients.length > 1 ? cF._colorGradients[1].getColorToRef(FF._properties.currentColor2) : FF._properties.currentColor2.vy(FF.color)
    }

    function wF(FF, cF) {
      const IF = cF._colorGradients;
      KF.m.GetCurrentGradient(cF._ratio, IF, ((cF, IF, KF) => {
        cF !== FF._properties.currentColorGradient && (FF._properties.currentColor1.vy(FF._properties.currentColor2), IF.getColorToRef(FF._properties.currentColor2), FF._properties.currentColorGradient = cF), rF.e.LerpToRef(FF._properties.currentColor1, FF._properties.currentColor2, KF, FF.color), FF.color.a < 0 && (FF.color.a = 0)
      }))
    }

    function EF(FF, cF) {
      FF.colorStep.scaleToRef(cF._scaledUpdateSpeed, cF._scaledColorStep), FF.color.addInPlace(cF._scaledColorStep), FF.color.a < 0 && (FF.color.a = 0)
    }

    function gF(FF, cF) {
      KF.m.GetCurrentGradient(cF._ratio, cF._angularSpeedGradients, ((cF, IF, KF) => {
        cF !== FF._properties.currentAngularSpeedGradient && (FF._properties.currentAngularSpeed1 = FF._properties.currentAngularSpeed2, FF._properties.currentAngularSpeed2 = IF.getFactor(), FF._properties.currentAngularSpeedGradient = cF), FF.angularSpeed = (0, QF.Lerp)(FF._properties.currentAngularSpeed1, FF._properties.currentAngularSpeed2, KF)
      }))
    }

    function WF(FF, cF) {
      FF.angle += FF.angularSpeed * cF._scaledUpdateSpeed
    }

    function vF(FF, cF) {
      cF.particleEmitterType.startDirectionFunction(cF._emitterWorldMatrix, FF.direction, FF, cF.isLocal, cF._emitterInverseWorldMatrix)
    }

    function Fc(FF, cF) {
      cF.startDirectionFunction(cF._emitterWorldMatrix, FF.direction, FF, cF.isLocal)
    }

    function cc(FF, cF) {
      FF._properties.currentVelocityGradient = cF._velocityGradients[0], FF._properties.currentVelocity1 = FF._properties.currentVelocityGradient.getFactor(), cF._velocityGradients.length > 1 ? FF._properties.currentVelocity2 = cF._velocityGradients[1].getFactor() : FF._properties.currentVelocity2 = FF._properties.currentVelocity1
    }

    function Ic(FF, cF) {
      FF._properties.currentLimitVelocityGradient = cF._limitVelocityGradients[0], FF._properties.currentLimitVelocity1 = FF._properties.currentLimitVelocityGradient.getFactor(), cF._limitVelocityGradients.length > 1 ? FF._properties.currentLimitVelocity2 = cF._limitVelocityGradients[1].getFactor() : FF._properties.currentLimitVelocity2 = FF._properties.currentLimitVelocity1
    }

    function Kc(FF, cF) {
      KF.m.GetCurrentGradient(cF._ratio, cF._velocityGradients, ((cF, IF, KF) => {
        cF !== FF._properties.currentVelocityGradient && (FF._properties.currentVelocity1 = FF._properties.currentVelocity2, FF._properties.currentVelocity2 = IF.getFactor(), FF._properties.currentVelocityGradient = cF), FF._properties.directionScale *= (0, QF.Lerp)(FF._properties.currentVelocity1, FF._properties.currentVelocity2, KF)
      }))
    }

    function sc(FF, cF) {
      KF.m.GetCurrentGradient(cF._ratio, cF._limitVelocityGradients, ((IF, KF, sF) => {
        IF !== FF._properties.currentLimitVelocityGradient && (FF._properties.currentLimitVelocity1 = FF._properties.currentLimitVelocity2, FF._properties.currentLimitVelocity2 = KF.getFactor(), FF._properties.currentLimitVelocityGradient = IF);
        const AF = (0, QF.Lerp)(FF._properties.currentLimitVelocity1, FF._properties.currentLimitVelocity2, sF);
        FF.direction.length() > AF && FF.direction.scaleInPlace(cF.limitVelocityDamping)
      }))
    }

    function Ac(FF) {
      FF.direction.scaleToRef(FF._properties.directionScale, FF._properties.scaledDirection)
    }

    function uc(FF, cF) {
      cF.particleEmitterType.startPositionFunction(cF._emitterWorldMatrix, FF.position, FF, cF.isLocal)
    }

    function ic(FF, cF) {
      cF.startPositionFunction(cF._emitterWorldMatrix, FF.position, FF, cF.isLocal)
    }

    function bc(FF, cF) {
      FF._properties.localPosition ? FF._properties.localPosition.vy(FF.position) : FF._properties.localPosition = FF.position.clone(), AF.o.TransformCoordinatesToRef(FF._properties.localPosition, cF._emitterWorldMatrix, FF.position)
    }

    function oc(FF, cF) {
      cF.isLocal && FF._properties.localPosition ? (FF._properties.localPosition.addInPlace(FF._properties.scaledDirection), AF.o.TransformCoordinatesToRef(FF._properties.localPosition, cF._emitterWorldMatrix, FF.position)) : FF.position.addInPlace(FF._properties.scaledDirection)
    }

    function rc(FF, cF) {
      FF._properties.currentDragGradient = cF._dragGradients[0], FF._properties.currentDrag1 = FF._properties.currentDragGradient.getFactor(), cF._dragGradients.length > 1 ? FF._properties.currentDrag2 = cF._dragGradients[1].getFactor() : FF._properties.currentDrag2 = FF._properties.currentDrag1
    }

    function Gc(FF, cF) {
      KF.m.GetCurrentGradient(cF._ratio, cF._dragGradients, ((cF, IF, KF) => {
        cF !== FF._properties.currentDragGradient && (FF._properties.currentDrag1 = FF._properties.currentDrag2, FF._properties.currentDrag2 = IF.getFactor(), FF._properties.currentDragGradient = cF);
        const sF = (0, QF.Lerp)(FF._properties.currentDrag1, FF._properties.currentDrag2, KF);
        FF._properties.scaledDirection.scaleInPlace(1 - sF)
      }))
    }

    function kc(FF, cF) {
      FF._properties.randomNoiseCoordinates1 && FF._properties.randomNoiseCoordinates2 ? (FF._properties.randomNoiseCoordinates1.gIF(Math.random(), Math.random(), Math.random()), FF._properties.randomNoiseCoordinates2.gIF(Math.random(), Math.random(), Math.random())) : (FF._properties.randomNoiseCoordinates1 = new AF.o(Math.random(), Math.random(), Math.random()), FF._properties.randomNoiseCoordinates2 = new AF.o(Math.random(), Math.random(), Math.random()))
    }

    function Qc(FF, cF) {
      const IF = cF._noiseTextureData,
        KF = cF._noiseTextureSize;
      if (IF && KF && FF._properties.randomNoiseCoordinates1 && FF._properties.randomNoiseCoordinates2) {
        const sF = cF._fetchR(FF._properties.randomNoiseCoordinates1.x, FF._properties.randomNoiseCoordinates1.y, KF.width, KF.height, IF),
          uF = cF._fetchR(FF._properties.randomNoiseCoordinates1.z, FF._properties.randomNoiseCoordinates2.x, KF.width, KF.height, IF),
          iF = cF._fetchR(FF._properties.randomNoiseCoordinates2.y, FF._properties.randomNoiseCoordinates2.z, KF.width, KF.height, IF),
          bF = AF.l.vY[0],
          oF = AF.l.vY[1];
        bF.gIF((2 * sF - 1) * cF.noiseStrength.x, (2 * uF - 1) * cF.noiseStrength.y, (2 * iF - 1) * cF.noiseStrength.z), bF.scaleToRef(cF._tempScaledUpdateSpeed, oF), FF.direction.addInPlace(oF)
      }
    }

    function Yc(FF, cF) {
      cF.gravity.scaleToRef(cF._tempScaledUpdateSpeed, cF._scaledGravity), FF.direction.addInPlace(cF._scaledGravity)
    }

    function zc(FF, cF) {
      FF.size = (0, QF.RandomRange)(cF.minSize, cF.maxSize), FF.scale.gIF((0, QF.RandomRange)(cF.minScaleX, cF.maxScaleX), (0, QF.RandomRange)(cF.minScaleY, cF.maxScaleY))
    }

    function Bc(FF, cF) {
      FF._properties.currentSizeGradient = cF._sizeGradients[0], FF._properties.currentSize1 = FF._properties.currentSizeGradient.getFactor(), FF.size = FF._properties.currentSize1, cF._sizeGradients.length > 1 ? FF._properties.currentSize2 = cF._sizeGradients[1].getFactor() : FF._properties.currentSize2 = FF._properties.currentSize1, FF.scale.gIF((0, QF.RandomRange)(cF.minScaleX, cF.maxScaleX), (0, QF.RandomRange)(cF.minScaleY, cF.maxScaleY))
    }

    function Jc(FF, cF) {
      const IF = cF._actualFrame / cF.targetStopDuration;
      KF.m.GetCurrentGradient(IF, cF._startSizeGradients, ((IF, KF, sF) => {
        IF !== cF._currentStartSizeGradient && (cF._currentStartSize1 = cF._currentStartSize2, cF._currentStartSize2 = KF.getFactor(), cF._currentStartSizeGradient = IF);
        const AF = (0, QF.Lerp)(cF._currentStartSize1, cF._currentStartSize2, sF);
        FF.scale.scaleInPlace(AF)
      }))
    }

    function Sc(FF, cF) {
      KF.m.GetCurrentGradient(cF._ratio, cF._sizeGradients, ((cF, IF, KF) => {
        cF !== FF._properties.currentSizeGradient && (FF._properties.currentSize1 = FF._properties.currentSize2, FF._properties.currentSize2 = IF.getFactor(), FF._properties.currentSizeGradient = cF), FF.size = (0, QF.Lerp)(FF._properties.currentSize1, FF._properties.currentSize2, KF)
      }))
    }

    function Vc(FF, cF) {
      FF.remapData = new AF.r(0, 1, 0, 1)
    }

    function tc(FF, cF) {
      cF._colorRemapGradients && cF._colorRemapGradients.length > 0 && KF.m.GetCurrentGradient(cF._ratio, cF._colorRemapGradients, ((cF, IF, KF) => {
        const sF = (0, QF.Lerp)(cF.factor1, IF.factor1, KF),
          AF = (0, QF.Lerp)(cF.factor2, IF.factor2, KF);
        FF.remapData.x = sF, FF.remapData.y = AF - sF
      })), cF._alphaRemapGradients && cF._alphaRemapGradients.length > 0 && KF.m.GetCurrentGradient(cF._ratio, cF._alphaRemapGradients, ((cF, IF, KF) => {
        const sF = (0, QF.Lerp)(cF.factor1, IF.factor1, KF),
          AF = (0, QF.Lerp)(cF.factor2, IF.factor2, KF);
        FF.remapData.z = sF, FF.remapData.w = AF - sF
      }))
    }

    function Rc(FF, cF) {
      const IF = (0, QF.Clamp)(cF._actualFrame / cF.targetStopDuration);
      KF.m.GetCurrentGradient(IF, cF._lifeTimeGradients, ((cF, KF) => {
        const sF = cF,
          AF = KF,
          uF = sF.getFactor(),
          iF = AF.getFactor(),
          bF = (IF - sF.gradient) / (AF.gradient - sF.gradient);
        FF.lifeTime = (0, QF.Lerp)(uF, iF, bF)
      })), cF._emitPower = (0, QF.RandomRange)(cF.minEmitPower, cF.maxEmitPower)
    }

    function pc(FF, cF) {
      FF.lifeTime = (0, QF.RandomRange)(cF.minLifeTime, cF.maxLifeTime), cF._emitPower = (0, QF.RandomRange)(cF.minEmitPower, cF.maxEmitPower)
    }

    function fc(FF, cF) {
      0 === cF._emitPower ? (FF._properties.initialDirection ? FF._properties.initialDirection.vy(FF.direction) : FF._properties.initialDirection = FF.direction.clone(), FF.direction.set(0, 0, 0)) : (FF._properties.initialDirection = null, FF.direction.scaleInPlace(cF._emitPower)), FF.direction.addInPlace(cF._inheritedVelocityOffset)
    }

    function Mc(FF, cF) {
      FF.angularSpeed = (0, QF.RandomRange)(cF.minAngularSpeed, cF.maxAngularSpeed), FF.angle = (0, QF.RandomRange)(cF.minInitialRotation, cF.maxInitialRotation)
    }

    function ec(FF, cF) {
      FF._properties.currentAngularSpeedGradient = cF._angularSpeedGradients[0], FF.angularSpeed = FF._properties.currentAngularSpeedGradient.getFactor(), FF._properties.currentAngularSpeed1 = FF.angularSpeed, cF._angularSpeedGradients.length > 1 ? FF._properties.currentAngularSpeed2 = cF._angularSpeedGradients[1].getFactor() : FF._properties.currentAngularSpeed2 = FF._properties.currentAngularSpeed1, FF.angle = (0, QF.RandomRange)(cF.minInitialRotation, cF.maxInitialRotation)
    }

    function Dc(FF, cF) {
      FF._properties.initialStartSpriteCellId = cF.startSpriteCellID, FF._properties.initialEndSpriteCellId = cF.endSpriteCellID, FF._properties.initialSpriteCellLoop = cF.spriteCellLoop
    }

    function Lc(FF, cF) {
      FF.previousItem = cF.previousItem, FF.nextItem = cF, cF.previousItem && (cF.previousItem.nextItem = FF), cF.previousItem = FF
    }

    function Cc(FF, cF) {
      FF.previousItem = cF, FF.nextItem = cF.nextItem, cF.nextItem && (cF.nextItem.previousItem = FF), cF.nextItem = FF
    }

    function xc(FF) {
      FF.previousItem && (FF.previousItem.nextItem = FF.nextItem), FF.nextItem && (FF.nextItem.previousItem = FF.previousItem)
    }
    var ac = IF(43842);
    class qc extends pF {
      get startDirectionFunction() {
        return this._startDirectionFunction
      }
      set startDirectionFunction(FF) {
        this._startDirectionFunction !== FF && (this._startDirectionFunction = FF, this._directionCreation.process = FF ? Fc : vF)
      }
      get startPositionFunction() {
        return this._startPositionFunction
      }
      set startPositionFunction(FF) {
        this._startPositionFunction !== FF && (this._startPositionFunction = FF, this._positionCreation.process = FF ? ic : uc)
      }
      set onDispose(FF) {
        this._onDisposeObserver && this.Iw.remove(this._onDisposeObserver), this._onDisposeObserver = this.Iw.add(FF)
      }
      get Ix() {
        return this._isDisposed
      }
      get useRampGradients() {
        return this._useRampGradients
      }
      set useRampGradients(FF) {
        this._useRampGradients !== FF && (this._useRampGradients = FF, this._resetEffect(), FF ? (this._rampCreation = {
          process: Vc,
          previousItem: null,
          nextItem: null
        }, Cc(this._rampCreation, this._colorDeadCreation), this._gravityProcessing && (this._remapGradientProcessing = {
          process: tc,
          previousItem: null,
          nextItem: null
        }, Cc(this._remapGradientProcessing, this._gravityProcessing))) : (xc(this._rampCreation), xc(this._remapGradientProcessing)))
      }
      get isLocal() {
        return this._isLocal
      }
      set isLocal(FF) {
        this._isLocal !== FF && (this._isLocal = FF, FF ? (this._isLocalCreation = {
          process: bc,
          previousItem: null,
          nextItem: null
        }, Cc(this._isLocalCreation, this._positionCreation)) : xc(this._isLocalCreation))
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
      set _isAnimationSheetEnabled(FF) {
        this._animationSheetEnabled !== FF && (this._animationSheetEnabled = FF, FF ? (this._sheetCreation = {
          process: Dc,
          previousItem: null,
          nextItem: null
        }, Cc(this._sheetCreation, this._colorDeadCreation)) : xc(this._sheetCreation), this._reset())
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
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._customWrappers[FF]?.effect ?? this._customWrappers[0].effect
      }
      _getCustomDrawWrapper() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._customWrappers[FF] ?? this._customWrappers[0]
      }
      setCustomEffect(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this._customWrappers[cF] = new UF.e(this._engine), this._customWrappers[cF].effect = FF, this._customWrappers[cF].drawContext && (this._customWrappers[cF].drawContext.useInstancing = this._useInstancing)
      }
      get onBeforeDrawParticlesObservable() {
        return this._onBeforeDrawParticlesObservable || (this._onBeforeDrawParticlesObservable = new sF.c), this._onBeforeDrawParticlesObservable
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
      set noiseTexture(FF) {
        if (this.noiseTexture !== FF) {
          if (this._noiseTexture = FF, !FF) return xc(this._noiseCreation), void xc(this._noiseProcessing);
          this._noiseCreation = {
            process: kc,
            previousItem: null,
            nextItem: null
          }, Cc(this._noiseCreation, this._colorDeadCreation), this._noiseProcessing = {
            process: Qc,
            previousItem: null,
            nextItem: null
          }, Cc(this._noiseProcessing, this._positionProcessing)
        }
      }
      constructor(FF, cF, IF) {
        let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          uF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          iF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .01,
          oF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        HF || (HF = !0, qF(lF.g, yF)), (0, OF.e)(), super(FF), this._emitterInverseWorldMatrix = AF.e.Identity(), this._startDirectionFunction = null, this._startPositionFunction = null, this._inheritedVelocityOffset = new AF.o, this.Iw = new sF.c, this.onStoppedObservable = new sF.c, this.onStartedObservable = new sF.c, this._noiseTextureSize = null, this._noiseTextureData = null, this._particles = new Array, this._stockParticles = new Array, this._newPartsExcess = 0, this._vertexBuffers = {}, this._renderPassObserver = null, this._scaledColorStep = new rF.e(0, 0, 0, 0), this._colorDiff = new rF.e(0, 0, 0, 0), this._scaledGravity = AF.o.Zero(), this._currentRenderId = -1, this._useInstancing = !1, this._useFixedCapacityForSnapshot = !1, this._fixedCapacityHighWaterMark = 0, this._isDisposed = !1, this._started = !1, this._stopped = !1, this._actualFrame = 0, this._currentEmitRate1 = 0, this._currentEmitRate2 = 0, this._currentStartSize1 = 0, this._currentStartSize2 = 0, this.updateInAnimate = !0, this._rawTextureWidth = 256, this._useRampGradients = !1, this._updateQueueStart = null, this._startSizeCreation = null, this._createQueueStart = null, this._isLocal = !1, this.isGPU = !1, this._shaderLanguage = 0, this._onBeforeDrawParticlesObservable = null, this._emitFromParticle = FF => {}, this.recycleParticle = FF => {
          const cF = this._particles.pop();
          cF !== FF && cF.copyTo(FF), cF.metadata = null, this._stockParticles.push(cF)
        }, this._createParticle = () => {
          let FF;
          return 0 !== this._stockParticles.length ? (FF = this._stockParticles.pop(), FF._reset()) : FF = new MF(this), this._prepareParticle(FF), FF
        }, this.paused = !1, this._shadersLoaded = !1, this._capacity = cF, this._epsilon = iF, IF && "Scene" !== IF.getClassName() ? (this._engine = IF, this.defaultProjectionMatrix = AF.e.PerspectiveFovLH(.8, 1, .1, 100, this._engine.isNDCHalfZRange)) : (this._scene = IF || bF.e.LastCreatedScene, this._engine = this._scene.gY(), this.uniqueId = this._scene.getUniqueId(), this.layerMask = this._scene.defaultRenderableLayerMask, this._scene.uC.push(this)), this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._initShaderSourceAsync(), this._lifeTimeCreation = {
          process: pc,
          previousItem: null,
          nextItem: null
        }, this._positionCreation = {
          process: uc,
          previousItem: null,
          nextItem: null
        }, Cc(this._positionCreation, this._lifeTimeCreation), this._directionCreation = {
          process: vF,
          previousItem: null,
          nextItem: null
        }, Cc(this._directionCreation, this._positionCreation), this._emitPowerCreation = {
          process: fc,
          previousItem: null,
          nextItem: null
        }, Cc(this._emitPowerCreation, this._directionCreation), this._sizeCreation = {
          process: zc,
          previousItem: null,
          nextItem: null
        }, Cc(this._sizeCreation, this._emitPowerCreation), this._angleCreation = {
          process: Mc,
          previousItem: null,
          nextItem: null
        }, Cc(this._angleCreation, this._sizeCreation), this._colorCreation = {
          process: ZF,
          previousItem: null,
          nextItem: null
        }, Cc(this._colorCreation, this._angleCreation), this._colorDeadCreation = {
          process: jF,
          previousItem: null,
          nextItem: null
        }, Cc(this._colorDeadCreation, this._colorCreation), this._createQueueStart = this._lifeTimeCreation, oF || (this._colorProcessing = {
          process: EF,
          previousItem: null,
          nextItem: null
        }, this._angularSpeedProcessing = {
          process: WF,
          previousItem: null,
          nextItem: null
        }, Cc(this._angularSpeedProcessing, this._colorProcessing), this._directionProcessing = {
          process: Ac,
          previousItem: null,
          nextItem: null
        }, Cc(this._directionProcessing, this._angularSpeedProcessing), this._positionProcessing = {
          process: oc,
          previousItem: null,
          nextItem: null
        }, Cc(this._positionProcessing, this._directionProcessing), this._gravityProcessing = {
          process: Yc,
          previousItem: null,
          nextItem: null
        }, Cc(this._gravityProcessing, this._positionProcessing), this._updateQueueStart = this._colorProcessing), this._isAnimationSheetEnabled = uF, this._attachImageProcessingConfiguration(null), this._customWrappers = {
          0: new UF.e(this._engine)
        }, this._customWrappers[0].effect = KF, this._drawWrappers = [], this._useInstancing = this._engine.getCaps().instancedArrays, this._createIndexBuffer(), this._createVertexBuffers(), this.particleEmitterType = new GF.d, this.updateFunction = FF => {
          this.noiseTexture && (this._noiseTextureSize = this.noiseTexture.getSize(), this.noiseTexture.getContent()?.then((FF => {
            this._noiseTextureData = FF
          })));
          const cF = FF === this._particles;
          for (let IF = 0; IF < FF.length; IF++) {
            const KF = FF[IF];
            this._tempScaledUpdateSpeed = this._scaledUpdateSpeed;
            const sF = KF.age;
            if (KF.age += this._tempScaledUpdateSpeed, KF.age > KF.lifeTime) {
              const FF = KF.age - sF,
                cF = KF.lifeTime - sF;
              this._tempScaledUpdateSpeed = cF * this._tempScaledUpdateSpeed / FF, KF.age = KF.lifeTime
            }
            this._ratio = KF.age / KF.lifeTime, KF._properties.directionScale = this._tempScaledUpdateSpeed;
            let AF = this._updateQueueStart;
            for (; AF;) AF.process(KF, this), AF = AF.nextItem;
            if (this._isAnimationSheetEnabled && !oF && KF.updateCellIndex(), KF._inheritParticleInfoToSubEmitters(), KF.age >= KF.lifeTime) {
              if (this._emitFromParticle(KF), KF._properties.attachedSubEmitters) {
                for (const FF of KF._properties.attachedSubEmitters) FF.particleSystem.disposeOnStop = !0, FF.particleSystem.stop();
                KF._properties.attachedSubEmitters = null
              }
              this.recycleParticle(KF), cF && IF--
            } else;
          }
        }
      }
      serialize(FF) {
        throw new Error("Method not implemented.")
      }
      clone(FF, cF) {
        throw new Error("Method not implemented.")
      }
      _syncLifeTimeCreation() {
        this.targetStopDuration && this._lifeTimeGradients && this._lifeTimeGradients.length > 0 ? this._lifeTimeCreation.process = Rc : this._lifeTimeCreation.process = pc
      }
      _syncStartSizeCreation() {
        this._startSizeGradients && this._startSizeGradients[0] && this.targetStopDuration ? this._startSizeCreation || (this._startSizeCreation = {
          process: Jc,
          previousItem: null,
          nextItem: null
        }, Cc(this._startSizeCreation, this._sizeCreation)) : this._startSizeCreation && (xc(this._startSizeCreation), this._startSizeCreation = null)
      }
      get targetStopDuration() {
        return this._targetStopDuration
      }
      set targetStopDuration(FF) {
        this.targetStopDuration !== FF && (this._targetStopDuration = FF, this._syncLifeTimeCreation(), this._syncStartSizeCreation())
      }
      addLifeTimeGradient(FF, cF, IF) {
        return this._lifeTimeGradients || (this._lifeTimeGradients = []), this._addFactorGradient(this._lifeTimeGradients, FF, cF, IF), this._syncLifeTimeCreation(), this
      }
      removeLifeTimeGradient(FF) {
        return this._removeFactorGradient(this._lifeTimeGradients, FF), this._syncLifeTimeCreation(), this
      }
      addSizeGradient(FF, cF, IF) {
        return this._sizeGradients || (this._sizeGradients = []), 0 === this._sizeGradients.length && (this._sizeCreation.process = Bc, this._sizeGradientProcessing = {
          process: Sc,
          previousItem: null,
          nextItem: null
        }, Lc(this._sizeGradientProcessing, this._gravityProcessing)), this._addFactorGradient(this._sizeGradients, FF, cF, IF), this
      }
      removeSizeGradient(FF) {
        return this._removeFactorGradient(this._sizeGradients, FF), 0 === this._sizeGradients?.length && (xc(this._sizeGradientProcessing), this._sizeCreation.process = zc), this
      }
      addColorRemapGradient(FF, cF, IF) {
        return this._colorRemapGradients || (this._colorRemapGradients = []), this._addFactorGradient(this._colorRemapGradients, FF, cF, IF), this
      }
      removeColorRemapGradient(FF) {
        return this._removeFactorGradient(this._colorRemapGradients, FF), this
      }
      addAlphaRemapGradient(FF, cF, IF) {
        return this._alphaRemapGradients || (this._alphaRemapGradients = []), this._addFactorGradient(this._alphaRemapGradients, FF, cF, IF), this
      }
      removeAlphaRemapGradient(FF) {
        return this._removeFactorGradient(this._alphaRemapGradients, FF), this
      }
      addAngularSpeedGradient(FF, cF, IF) {
        return this._angularSpeedGradients || (this._angularSpeedGradients = []), 0 === this._angularSpeedGradients.length && (this._angleCreation.process = ec, this._angularSpeedGradientProcessing = {
          process: gF,
          previousItem: null,
          nextItem: null
        }, Lc(this._angularSpeedGradientProcessing, this._angularSpeedProcessing)), this._addFactorGradient(this._angularSpeedGradients, FF, cF, IF), this
      }
      removeAngularSpeedGradient(FF) {
        return this._removeFactorGradient(this._angularSpeedGradients, FF), 0 === this._angularSpeedGradients?.length && (this._angleCreation.process = Mc, xc(this._angularSpeedGradientProcessing)), this
      }
      addVelocityGradient(FF, cF, IF) {
        return this._velocityGradients || (this._velocityGradients = []), 0 === this._velocityGradients.length && (this._velocityCreation = {
          process: cc,
          previousItem: null,
          nextItem: null
        }, Cc(this._velocityCreation, this._angleCreation), this._velocityGradientProcessing = {
          process: Kc,
          previousItem: null,
          nextItem: null
        }, Lc(this._velocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._velocityGradients, FF, cF, IF), this
      }
      removeVelocityGradient(FF) {
        return this._removeFactorGradient(this._velocityGradients, FF), 0 === this._velocityGradients?.length && (xc(this._velocityCreation), xc(this._velocityGradientProcessing)), this
      }
      addLimitVelocityGradient(FF, cF, IF) {
        return this._limitVelocityGradients || (this._limitVelocityGradients = []), 0 === this._limitVelocityGradients.length && (this._limitVelocityCreation = {
          process: Ic,
          previousItem: null,
          nextItem: null
        }, Cc(this._limitVelocityCreation, this._angleCreation), this._limitVelocityGradientProcessing = {
          process: sc,
          previousItem: null,
          nextItem: null
        }, Cc(this._limitVelocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._limitVelocityGradients, FF, cF, IF), this
      }
      removeLimitVelocityGradient(FF) {
        return this._removeFactorGradient(this._limitVelocityGradients, FF), 0 === this._limitVelocityGradients?.length && (xc(this._limitVelocityCreation), xc(this._limitVelocityGradientProcessing)), this
      }
      addDragGradient(FF, cF, IF) {
        return this._dragGradients || (this._dragGradients = []), 0 === this._dragGradients.length && (this._dragCreation = {
          process: rc,
          previousItem: null,
          nextItem: null
        }, Lc(this._dragCreation, this._colorDeadCreation), this._dragGradientProcessing = {
          process: Gc,
          previousItem: null,
          nextItem: null
        }, Lc(this._dragGradientProcessing, this._positionProcessing)), this._addFactorGradient(this._dragGradients, FF, cF, IF), this
      }
      removeDragGradient(FF) {
        return this._removeFactorGradient(this._dragGradients, FF), 0 === this._dragGradients?.length && (xc(this._dragCreation), xc(this._dragGradientProcessing)), this
      }
      addStartSizeGradient(FF, cF, IF) {
        return this._startSizeGradients || (this._startSizeGradients = []), this._addFactorGradient(this._startSizeGradients, FF, cF, IF), this._syncStartSizeCreation(), this
      }
      removeStartSizeGradient(FF) {
        return this._removeFactorGradient(this._startSizeGradients, FF), this._syncStartSizeCreation(), this
      }
      _createRampGradientTexture() {
        if (!this._rampGradients || !this._rampGradients.length || this._rampGradientsTexture || !this._scene) return;
        const FF = new Uint8Array(4 * this._rawTextureWidth),
          cF = rF.j.Color3[0];
        for (let IF = 0; IF < this._rawTextureWidth; IF++) {
          const sF = IF / this._rawTextureWidth;
          KF.m.GetCurrentGradient(sF, this._rampGradients, ((KF, sF, AF) => {
            rF.d.LerpToRef(KF.color, sF.color, AF, cF), FF[4 * IF] = 255 * cF.r, FF[4 * IF + 1] = 255 * cF.g, FF[4 * IF + 2] = 255 * cF.b, FF[4 * IF + 3] = 255
          }))
        }
        this._rampGradientsTexture = iF.d.CreateRGBATexture(FF, this._rawTextureWidth, 1, this._scene, !1, !1, 1)
      }
      getRampGradients() {
        return this._rampGradients
      }
      forceRefreshGradients() {
        this._syncRampGradientTexture()
      }
      _syncRampGradientTexture() {
        this._rampGradients && (this._rampGradients.sort(((FF, cF) => FF.gradient < cF.gradient ? -1 : FF.gradient > cF.gradient ? 1 : 0)), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._createRampGradientTexture())
      }
      addRampGradient(FF, cF) {
        this._rampGradients || (this._rampGradients = []);
        const IF = new KF.g(FF, cF);
        return this._rampGradients.push(IF), this._syncRampGradientTexture(), this
      }
      removeRampGradient(FF) {
        return this._removeGradientAndTexture(FF, this._rampGradients, this._rampGradientsTexture), this._rampGradientsTexture = null, this._rampGradients && this._rampGradients.length > 0 && this._createRampGradientTexture(), this
      }
      addColorGradient(FF, cF, IF) {
        this._colorGradients || (this._colorGradients = []), 0 === this._colorGradients.length && (this._colorCreation.process = NF, this._colorProcessing.process = wF);
        const sF = new KF.d(FF, cF, IF);
        return this._colorGradients.push(sF), this._colorGradients.sort(((FF, cF) => FF.gradient < cF.gradient ? -1 : FF.gradient > cF.gradient ? 1 : 0)), this
      }
      removeColorGradient(FF) {
        if (!this._colorGradients) return this;
        let cF = 0;
        for (const IF of this._colorGradients) {
          if (IF.gradient === FF) {
            this._colorGradients.splice(cF, 1);
            break
          }
          cF++
        }
        return 0 === this._colorGradients.length && (this._colorCreation.process = ZF, this._colorProcessing.process = EF), this
      }
      resetDrawCache() {
        if (this._drawWrappers) {
          for (const FF of this._drawWrappers)
            if (FF)
              for (const cF of FF) cF?.dispose();
          this._drawWrappers = []
        }
      }
      _fetchR(FF, cF, IF, KF, sF) {
        return sF[4 * (((FF = .5 * Math.abs(FF) + .5) * IF % IF | 0) + ((cF = .5 * Math.abs(cF) + .5) * KF % KF | 0) * IF)] / 255
      }
      _reset() {
        this._resetEffect()
      }
      _resetEffect() {
        this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayObject = null), this._createVertexBuffers()
      }
      _createVertexBuffers() {
        this._vertexBufferSize = this._useInstancing ? 10 : 12, this._isAnimationSheetEnabled && (this._vertexBufferSize += 1), this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexBufferSize += 3), this._useRampGradients && (this._vertexBufferSize += 4);
        const FF = this._engine,
          cF = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
        this._vertexData = new Float32Array(this._capacity * cF), this._vertexBuffer = new uF.e(FF, this._vertexData, !0, cF);
        let IF = 0;
        const KF = this._vertexBuffer.createVertexBuffer(uF.o.PositionKind, IF, 3, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[uF.o.PositionKind] = KF, IF += 3;
        const sF = this._vertexBuffer.createVertexBuffer(uF.o.ColorKind, IF, 4, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[uF.o.ColorKind] = sF, IF += 4;
        const AF = this._vertexBuffer.createVertexBuffer("angle", IF, 1, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.angle = AF, IF += 1;
        const iF = this._vertexBuffer.createVertexBuffer("size", IF, 2, this._vertexBufferSize, this._useInstancing);
        if (this._vertexBuffers.size = iF, IF += 2, this._isAnimationSheetEnabled) {
          const FF = this._vertexBuffer.createVertexBuffer("cellIndex", IF, 1, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.cellIndex = FF, IF += 1
        }
        if (!this._isBillboardBased || 8 === this.billboardMode || 9 === this.billboardMode) {
          const FF = this._vertexBuffer.createVertexBuffer("direction", IF, 3, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.direction = FF, IF += 3
        }
        if (this._useRampGradients) {
          const FF = this._vertexBuffer.createVertexBuffer("remapData", IF, 4, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.remapData = FF, IF += 4
        }
        let bF;
        if (this._useInstancing) {
          const cF = new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]);
          this._spriteBuffer = new uF.e(FF, cF, !1, 2), bF = this._spriteBuffer.createVertexBuffer("offset", 0, 2)
        } else bF = this._vertexBuffer.createVertexBuffer("offset", IF, 2, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.offset = bF, this.resetDrawCache()
      }
      _createIndexBuffer() {
        if (this._useInstancing) return void(this._linesIndexBufferUseInstancing = this._engine.createIndexBuffer(new Uint32Array([0, 1, 1, 3, 3, 2, 2, 0, 0, 3])));
        const FF = [],
          cF = [];
        let IF = 0;
        for (let KF = 0; KF < this._capacity; KF++) FF.push(IF), FF.push(IF + 1), FF.push(IF + 2), FF.push(IF), FF.push(IF + 2), FF.push(IF + 3), cF.push(IF, IF + 1, IF + 1, IF + 2, IF + 2, IF + 3, IF + 3, IF, IF, IF + 3), IF += 4;
        this._indexBuffer = this._engine.createIndexBuffer(FF), this._linesIndexBuffer = this._engine.createIndexBuffer(cF)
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
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
        if (!this.targetStopDuration && this._hasTargetStopDurationDependantGradient()) throw "Particle system started with a targetStopDuration dependant gradient (eg. startSizeGradients) but no targetStopDuration set";
        if (FF) return this.startDelay = FF, void setTimeout((() => {
          this.start(0)
        }), FF);
        if (this._started = !0, this._stopped = !1, this._actualFrame = 0, this._preStart(), this._emitRateGradients && (this._emitRateGradients.length > 0 && (this._currentEmitRateGradient = this._emitRateGradients[0], this._currentEmitRate1 = this._currentEmitRateGradient.getFactor(), this._currentEmitRate2 = this._currentEmitRate1), this._emitRateGradients.length > 1 && (this._currentEmitRate2 = this._emitRateGradients[1].getFactor())), this._startSizeGradients && (this._startSizeGradients.length > 0 && (this._currentStartSizeGradient = this._startSizeGradients[0], this._currentStartSize1 = this._currentStartSizeGradient.getFactor(), this._currentStartSize2 = this._currentStartSize1), this._startSizeGradients.length > 1 && (this._currentStartSize2 = this._startSizeGradients[1].getFactor())), this.preWarmCycles) {
          -1 !== this.emitter?.getClassName().indexOf("Mesh") && this.emitter.computeWorldMatrix(!0), this._scene?.updateTransformMatrix();
          const FF = this.noiseTexture;
          if (FF && FF.onGeneratedObservable) FF.onGeneratedObservable.addOnce((() => {
            setTimeout((() => {
              for (let cF = 0; cF < this.preWarmCycles; cF++) this.animate(!0), FF.render()
            }))
          }));
          else
            for (let cF = 0; cF < this.preWarmCycles; cF++) this.animate(!0)
        }
        this.beginAnimationOnStart && this.animations && this.animations.length > 0 && this._scene && this._scene.beginAnimation(this, this.beginAnimationFrom, this.beginAnimationTo, this.beginAnimationLoop), this.onStartedObservable.notifyObservers(this)
      }
      stop() {
        let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._stopped || (this.onStoppedObservable.notifyObservers(this), this._stopped = !0, this._postStop(FF))
      }
      _postStop(FF) {}
      reset() {
        this._stockParticles.length = 0, this._particles.length = 0
      }
      _appendParticleVertex(FF, cF, IF, KF) {
        let sF = FF * this._vertexBufferSize;
        const uF = AF.l.vY[0].vy(this._scene?.floatingOriginOffset || AF.o.ZeroReadOnly);
        if (this._vertexData[sF++] = cF.position.x + this.worldOffset.x - uF.x, this._vertexData[sF++] = cF.position.y + this.worldOffset.y - uF.y, this._vertexData[sF++] = cF.position.z + this.worldOffset.z - uF.z, this._vertexData[sF++] = cF.color.r, this._vertexData[sF++] = cF.color.g, this._vertexData[sF++] = cF.color.b, this._vertexData[sF++] = cF.color.a, this._vertexData[sF++] = cF.angle, this._vertexData[sF++] = cF.scale.x * cF.size, this._vertexData[sF++] = cF.scale.y * cF.size, this._isAnimationSheetEnabled && (this._vertexData[sF++] = cF.cellIndex), this._isBillboardBased) 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexData[sF++] = cF.direction.x, this._vertexData[sF++] = cF.direction.y, this._vertexData[sF++] = cF.direction.z);
        else if (cF._properties.initialDirection) {
          let FF = cF._properties.initialDirection;
          this.isLocal && (AF.o.TransformNormalToRef(FF, this._emitterWorldMatrix, AF.l.vY[0]), FF = AF.l.vY[0]), 0 === FF.x && 0 === FF.z && (FF.x = .001), this._vertexData[sF++] = FF.x, this._vertexData[sF++] = FF.y, this._vertexData[sF++] = FF.z
        } else {
          let FF = cF.direction;
          this.isLocal && (AF.o.TransformNormalToRef(FF, this._emitterWorldMatrix, AF.l.vY[0]), FF = AF.l.vY[0]), 0 === FF.x && 0 === FF.z && (FF.x = .001), this._vertexData[sF++] = FF.x, this._vertexData[sF++] = FF.y, this._vertexData[sF++] = FF.z
        }
        this._useRampGradients && cF.remapData && (this._vertexData[sF++] = cF.remapData.x, this._vertexData[sF++] = cF.remapData.y, this._vertexData[sF++] = cF.remapData.z, this._vertexData[sF++] = cF.remapData.w), this._useInstancing || (this._isAnimationSheetEnabled && (0 === IF ? IF = this._epsilon : 1 === IF && (IF = 1 - this._epsilon), 0 === KF ? KF = this._epsilon : 1 === KF && (KF = 1 - this._epsilon)), this._vertexData[sF++] = IF, this._vertexData[sF] = KF)
      }
      _prepareParticle(FF) {}
      _createNewOnes(FF) {
        let cF;
        for (let IF = 0; IF < FF && this._particles.length !== this._capacity; IF++) {
          cF = this._createParticle(), this._particles.push(cF);
          let FF = this._createQueueStart;
          for (; FF;) FF.process(cF, this), FF = FF.nextItem;
          cF._inheritParticleInfoToSubEmitters()
        }
      }
      _update(FF) {
        if (this._alive = this._particles.length > 0, this.emitter.position) {
          const FF = this.emitter;
          this._emitterWorldMatrix = FF.getWorldMatrix()
        } else {
          const FF = this.emitter;
          this._emitterWorldMatrix = AF.e.Translation(FF.x, FF.y, FF.z)
        }
        this._emitterWorldMatrix.invertToRef(this._emitterInverseWorldMatrix), this.updateFunction(this._particles), this._createNewOnes(FF)
      }
      static _GetAttributeNamesOrOptions() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const KF = [uF.o.PositionKind, uF.o.ColorKind, "angle", "offset", "size"];
        return FF && KF.push("cellIndex"), cF || KF.push("direction"), IF && KF.push("remapData"), KF
      }
      static _GetEffectCreationOptions() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const KF = ["invView", "view", "projection", "textureMask", "translationPivot", "eyePosition"];
        return (0, hF.e)(KF), FF && KF.push("particlesInfos"), cF && KF.push("logarithmicDepthConstant"), IF && (KF.push("vFogInfos"), KF.push("vFogColor")), KF
      }
      fillDefines(FF, cF) {
        let IF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._scene && ((0, hF.q)(this, this._scene, FF), this.applyFog && this._scene.fogEnabled && 0 !== this._scene.fogMode && FF.push("#define FOG")), this._isAnimationSheetEnabled && FF.push("#define ANIMATESHEET"), this.useLogarithmicDepth && FF.push("#define LOGARITHMICDEPTH"), cF === pF.BLENDMODE_MULTIPLY && FF.push("#define BLENDMULTIPLYMODE"), this.isLocal && FF.push("#define LOCAL"), this._useRampGradients && FF.push("#define RAMPGRADIENT"), this._isBillboardBased) switch (FF.push("#define BILLBOARD"), this.billboardMode) {
          case 2:
            FF.push("#define BILLBOARDY");
            break;
          case 8:
          case 9:
            FF.push("#define BILLBOARDSTRETCHED"), 9 === this.billboardMode && FF.push("#define BILLBOARDSTRETCHED_LOCAL");
            break;
          case 7:
            FF.push("#define BILLBOARDMODE_ALL")
        }
        IF && this._imageProcessingConfiguration && (this._imageProcessingConfiguration.prepareDefines(this._imageProcessingConfigurationDefines), FF.push(this._imageProcessingConfigurationDefines.toString()))
      }
      fillUniformsAttributesAndSamplerNames(FF, cF, IF) {
        cF.push(...qc._GetAttributeNamesOrOptions(this._isAnimationSheetEnabled, this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode, this._useRampGradients)), FF.push(...qc._GetEffectCreationOptions(this._isAnimationSheetEnabled, this.useLogarithmicDepth, this.applyFog)), IF.push("diffuseSampler", "rampSampler"), this._imageProcessingConfiguration && ((0, nF.h)(FF, this._imageProcessingConfigurationDefines), (0, nF.d)(IF, this._imageProcessingConfigurationDefines))
      }
      _getWrapper(FF) {
        var cF;
        const IF = this._getCustomDrawWrapper(FF);
        if (IF?.effect) return IF;
        const KF = [];
        this.fillDefines(KF, FF);
        const AF = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          uF = ac.e._PrepareStringDefines(AF, KF),
          iF = uF ? ac.e.GetConfiguration(AF) : void 0;
        let bF = this._drawWrappers[AF];
        bF || (bF = this._drawWrappers[AF] = [], 0 === AF || this._renderPassObserver || (this._renderPassObserver = ((cF = this._engine)._onReleaseRenderPassObservable ?? (cF._onReleaseRenderPassObservable = new sF.c)).add((FF => {
          const cF = this._drawWrappers[FF];
          if (cF) {
            for (const FF of cF) FF?.dispose();
            delete this._drawWrappers[FF]
          }
        }))));
        let oF = bF[FF];
        oF || (oF = new UF.e(this._engine), oF.drawContext && (oF.drawContext.useInstancing = this._useInstancing), bF[FF] = oF);
        const rF = KF.join("\n");
        if (oF.defines !== rF) {
          const FF = [],
            cF = [],
            IF = [];
          this.fillUniformsAttributesAndSamplerNames(cF, FF, IF), uF && (cF.push("cameraInfo", "objectId", "meshBlendTag", "geometryZeroAlphaDiscard"), this.isLocal && void 0 !== iF?.defines.PREPASS_LOCAL_POSITION_INDEX && cF.push("inverseEmitterWM", "geometryWorldOffset")), oF.setEffect(this._engine.createEffect("particles", {
            attributes: FF,
            uniformsNames: cF,
            samplers: IF,
            defines: rF,
            shaderLanguage: this._shaderLanguage,
            multiTarget: uF,
            indexParameters: uF ? {
              buffersCount: iF?._mrtCount ?? 0
            } : void 0
          }, this._engine), rF)
        }
        return oF
      }
      _bindGeometryRendering(FF) {
        const cF = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          IF = ac.e.GetConfiguration(cF);
        if (!IF?._defines) return;
        FF.setFloat("objectId", 0), FF.setInt("meshBlendTag", 0);
        const KF = this._scene?.activeCamera;
        if (FF.setFloat2("cameraInfo", KF?.minZ ?? 0, KF?.maxZ ?? 1), this.isLocal && void 0 !== IF.defines.PREPASS_LOCAL_POSITION_INDEX) {
          FF.setMatrix("inverseEmitterWM", this._emitterInverseWorldMatrix);
          const cF = this.worldOffset.subtractToRef(this._scene?.floatingOriginOffset || AF.o.ZeroReadOnly, AF.l.vY[0]);
          FF.setVector3("geometryWorldOffset", cF)
        }
      }
      animate() {
        let FF, cF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._started && !this.paused) {
          if (!cF && this._scene) {
            if (!this.isReady()) return;
            if (this._currentRenderId === this._scene.getFrameId()) return;
            this._currentRenderId = this._scene.getFrameId()
          }
          if (this._scaledUpdateSpeed = this.updateSpeed * (cF ? this.preWarmStepOffset : this._scene?.getAnimationRatio() || 1), this.manualEmitCount > -1) FF = this.manualEmitCount, this._newPartsExcess = 0, this.manualEmitCount = 0;
          else {
            const cF = this._calculateEmitRate();
            FF = cF * this._scaledUpdateSpeed | 0, this._newPartsExcess += cF * this._scaledUpdateSpeed - FF
          }
          if (this._newPartsExcess > 1 && (FF += this._newPartsExcess | 0, this._newPartsExcess -= this._newPartsExcess | 0), this._alive = !1, this._stopped ? FF = 0 : (this._actualFrame += this._scaledUpdateSpeed, this.targetStopDuration && this._actualFrame >= this.targetStopDuration && this.stop()), this._update(FF), this._stopped && (this._alive || (this._started = !1, this.onAnimationEnd && this.onAnimationEnd(), this.disposeOnStop && this._scene && this._scene._toBeDisposed.push(this))), !cF) {
            let FF = 0;
            for (let cF = 0; cF < this._particles.length; cF++) {
              const IF = this._particles[cF];
              this._appendParticleVertices(FF, IF), FF += this._useInstancing ? 1 : 4
            }
            if (this._vertexBuffer)
              if (this._useFixedCapacityForSnapshot) {
                const FF = this._vertexBufferSize * (this._useInstancing ? 1 : 4),
                  cF = this._particles.length;
                cF < this._fixedCapacityHighWaterMark && this._vertexData.fill(0, cF * FF, this._fixedCapacityHighWaterMark * FF), this._fixedCapacityHighWaterMark = cF, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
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
        const FF = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
        this._vertexData.fill(0, 0, this._fixedCapacityHighWaterMark * FF), this._fixedCapacityHighWaterMark = 0, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
      }
      _calculateEmitRate() {
        let FF = this.emitRate;
        if (this._emitRateGradients && this._emitRateGradients.length > 0 && this.targetStopDuration) {
          const cF = this._actualFrame / this.targetStopDuration;
          KF.m.GetCurrentGradient(cF, this._emitRateGradients, ((cF, IF, KF) => {
            cF !== this._currentEmitRateGradient && (this._currentEmitRate1 = this._currentEmitRate2, this._currentEmitRate2 = IF.getFactor(), this._currentEmitRateGradient = cF), FF = (0, QF.Lerp)(this._currentEmitRate1, this._currentEmitRate2, KF)
          }))
        }
        return FF
      }
      _appendParticleVertices(FF, cF) {
        this._appendParticleVertex(FF++, cF, 0, 0), this._useInstancing || (this._appendParticleVertex(FF++, cF, 1, 0), this._appendParticleVertex(FF++, cF, 1, 1), this._appendParticleVertex(FF, cF, 0, 1))
      }
      rebuild() {
        this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._createIndexBuffer(), this._spriteBuffer?._rebuild(), this._createVertexBuffers(), this.resetDrawCache()
      }
      async _initShaderSourceAsync() {
        this._engine.isWebGPU && !qc.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([IF.e(698).then((() => IF(67084))), IF.e(692).then((() => IF(67093)))])) : await Promise.all([IF.e(681).then((() => IF(67101))), Promise.all([IF.e(674), IF.e(708)]).then((() => IF(67109)))]), this._shadersLoaded = !0
      }
      isReady() {
        if (!this._shadersLoaded) return !1;
        if (!this.emitter || this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady() || !this.particleTexture || !this.particleTexture.isReady()) return !1;
        if (this.blendMode !== pF.BLENDMODE_MULTIPLYADD) {
          if (!this._getWrapper(this.blendMode).effect.isReady()) return !1
        } else {
          if (!this._getWrapper(pF.BLENDMODE_MULTIPLY).effect.isReady()) return !1;
          if (!this._getWrapper(pF.BLENDMODE_ADD).effect.isReady()) return !1
        }
        return !0
      }
      _render(FF) {
        const cF = this._getWrapper(FF),
          IF = cF.effect,
          KF = this._engine;
        KF.enableEffect(cF);
        const sF = this.defaultViewMatrix ?? this._scene.getViewMatrix();
        IF.setTexture("diffuseSampler", this.particleTexture), IF.setMatrix("view", sF);
        const uF = this.defaultProjectionMatrix ?? this._scene.getProjectionMatrix();
        if (IF.setMatrix("projection", uF), this._isAnimationSheetEnabled && this.particleTexture) {
          const FF = this.particleTexture.getBaseSize();
          IF.setFloat3("particlesInfos", this.spriteCellWidth / FF.width, this.spriteCellHeight / FF.height, this.spriteCellWidth / FF.width)
        }
        if (IF.setVector2("translationPivot", this.translationPivot), IF.setFloat4("textureMask", this.textureMask.r, this.textureMask.g, this.textureMask.b, this.textureMask.a), this._isBillboardBased && this._scene) {
          const FF = this._scene.activeCamera;
          IF.setVector3("eyePosition", FF.globalPosition)
        }
        this._rampGradientsTexture && (this._rampGradients && this._rampGradients.length || (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), IF.setTexture("rampSampler", this._rampGradientsTexture));
        const iF = IF.defines;
        this._scene && ((0, hF.i)(IF, this, this._scene), this.applyFog && (0, mF.l)(this._scene, void 0, IF)), iF.indexOf("#define BILLBOARDMODE_ALL") >= 0 && (sF.invertToRef(AF.l.Matrix[0]), IF.setMatrix("invView", AF.l.Matrix[0])), IF._multiTarget && this._bindGeometryRendering(IF), void 0 !== this._vertexArrayObject ? this._scene?.forceWireframe ? KF.bindBuffers(this._vertexBuffers, this._linesIndexBufferUseInstancing, IF) : (this._vertexArrayObject || (this._vertexArrayObject = this._engine.recordVertexArrayObject(this._vertexBuffers, this._indexBuffer, IF)), this._engine.bindVertexArrayObject(this._vertexArrayObject, this._indexBuffer)) : this._indexBuffer ? KF.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBuffer : this._indexBuffer, IF) : KF.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBufferUseInstancing : null, IF), this.useLogarithmicDepth && this._scene && (0, mF.x)(iF, IF, this._scene), this._imageProcessingConfiguration && !this._imageProcessingConfiguration.applyByPostProcess && this._imageProcessingConfiguration.bind(IF), this._setEngineBasedOnBlendMode(FF), IF._multiTarget && ac.e._BindZeroAlphaDiscard(KF, IF);
        let bF = !1;
        try {
          ac.e._BindAttachmentsForEffect(KF, IF) && (this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.notifyObservers(IF), this._useInstancing ? this._scene?.forceWireframe ? KF.drawElementsType(6, 0, 10, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : KF.drawArraysType(7, 0, 4, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : this._scene?.forceWireframe ? KF.drawElementsType(1, 0, 10 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)) : KF.drawElementsType(0, 0, 6 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)), bF = !0)
        } finally {
          ac.e._RestoreAttachments(KF)
        }
        return bF ? this._particles.length : 0
      }
      render() {
        if (!this.isReady() || !this._particles.length && !this._useFixedCapacityForSnapshot) return 0;
        const FF = this._engine;
        let cF;
        return FF.setState && (FF.setState(!1), this.forceDepthWrite && FF.setDepthWrite(!0)), cF = this.blendMode === pF.BLENDMODE_MULTIPLYADD ? this._render(pF.BLENDMODE_MULTIPLY) + this._render(pF.BLENDMODE_ADD) : this._render(this.blendMode), this._engine.unbindInstanceAttributes(), this._engine.setAlphaMode(0), cF
      }
      _onDispose() {}
      dispose() {
        let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this._engine._onReleaseRenderPassObservable?.remove(this._renderPassObserver), this._renderPassObserver = null, this.resetDrawCache(), this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._indexBuffer && (this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null), this._linesIndexBuffer && (this._engine._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null), this._linesIndexBufferUseInstancing && (this._engine._releaseBuffer(this._linesIndexBufferUseInstancing), this._linesIndexBufferUseInstancing = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayObject = null), FF && this.particleTexture && (this.particleTexture.dispose(), this.particleTexture = null), FF && this.noiseTexture && (this.noiseTexture.dispose(), this.noiseTexture = null), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._onDispose(cF, IF), this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.clear(), this._scene) {
          const FF = this._scene.uC.indexOf(this);
          FF > -1 && this._scene.uC.splice(FF, 1), this._scene._activeParticleSystems.dispose()
        }
        this.Iw.notifyObservers(this), this.Iw.clear(), this.onStoppedObservable.clear(), this.onStartedObservable.clear(), this.reset(), this._isDisposed = !0
      }
    }
    qc.ForceGLSL = !1;
    var Pc, Tc = IF(40111);
    ! function(FF) {
      FF[FF.ATTACHED = 0] = "ATTACHED", FF[FF.END = 1] = "END"
    }(Pc || (Pc = {}));
    class dc {
      constructor(FF) {
        if (this.particleSystem = FF, this.type = 1, this.inheritDirection = !1, this.inheritedVelocityAmount = 0, !FF.emitter || !FF.emitter.dispose) {
          const cF = (0, Tc.e)("BABYLON.AbstractMesh");
          FF.emitter = new cF("SubemitterSystemEmitter", FF.vN()), FF._disposeEmitterOnDispose = !0
        }
      }
      clone() {
        let FF = this.particleSystem.emitter;
        if (FF) {
          if (FF instanceof AF.o) FF = FF.clone();
          else if (-1 !== FF.getClassName().indexOf("Mesh")) {
            FF = new((0, Tc.e)("BABYLON.Mesh"))("", FF.vN()), FF.isVisible = !1
          }
        } else FF = new AF.o;
        const cF = new dc(this.particleSystem.clone(this.particleSystem.name, FF));
        return cF.particleSystem.name += "Clone", cF.type = this.type, cF.inheritDirection = this.inheritDirection, cF.inheritedVelocityAmount = this.inheritedVelocityAmount, cF.particleSystem._disposeEmitterOnDispose = !0, cF.particleSystem.disposeOnStop = !0, cF
      }
      serialize() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const cF = {};
        return cF.type = this.type, cF.inheritDirection = this.inheritDirection, cF.inheritedVelocityAmount = this.inheritedVelocityAmount, cF.particleSystem = this.particleSystem.serialize(FF), cF
      }
      static _ParseParticleSystem(FF, cF, IF) {
        throw (0, XF.j)("ParseParticle")
      }
      static Parse(FF, cF, IF) {
        const KF = FF.particleSystem,
          sF = new dc(dc._ParseParticleSystem(KF, cF, IF, !0));
        return sF.type = FF.type, sF.inheritDirection = FF.inheritDirection, sF.inheritedVelocityAmount = FF.inheritedVelocityAmount, sF.particleSystem._isSubEmitter = !0, sF
      }
      dispose() {
        this.particleSystem.dispose()
      }
    }
    var Xc = IF(43364),
      yc = IF(43481);
    const lc = () => {};
    class Hc {
      constructor() {
        this.particlePositionGenerator = lc, this.particleDestinationGenerator = lc, this.particleDirectionGenerator = lc
      }
      startDirectionFunction(FF, cF, IF, KF) {
        const sF = AF.l.vY[0];
        if (this.particleDirectionGenerator && this.particleDirectionGenerator !== lc) this.particleDirectionGenerator(-1, IF, sF);
        else if (this.particleDestinationGenerator && this.particleDestinationGenerator !== lc) {
          this.particleDestinationGenerator(-1, IF, sF);
          const FF = AF.l.vY[1];
          sF.subtractToRef(IF.position, FF), FF.scaleToRef(1 / IF.lifeTime, sF)
        } else sF.set(0, 0, 0);
        KF ? cF.vy(sF) : AF.o.TransformNormalToRef(sF, FF, cF)
      }
      startPositionFunction(FF, cF, IF, KF) {
        const sF = AF.l.vY[0];
        this.particlePositionGenerator && this.particlePositionGenerator !== lc ? this.particlePositionGenerator(-1, IF, sF) : sF.set(0, 0, 0), KF ? cF.vy(sF) : AF.o.TransformCoordinatesToRef(sF, FF, cF)
      }
      clone() {
        const FF = new Hc;
        return kF.d.DeepCopy(this, FF), FF
      }
      applyToShader(FF) {}
      buildUniformLayout(FF) {}
      getEffectDefines() {
        return "#define CUSTOMEMITTER"
      }
      getClassName() {
        return "CustomParticleEmitter"
      }
      serialize() {
        const FF = {};
        return FF.type = this.getClassName(), FF.particlePositionGenerator = this.particlePositionGenerator, FF.particleDestinationGenerator = this.particleDestinationGenerator, FF
      }
      parse(FF) {
        FF.particlePositionGenerator && (this.particlePositionGenerator = FF.particlePositionGenerator), FF.particleDestinationGenerator && (this.particleDestinationGenerator = FF.particleDestinationGenerator)
      }
    }
    const Oc = AF.o.Zero(),
      Uc = AF.o.Zero(),
      hc = AF.o.Zero();
    class mc {
      constructor() {
        this.strength = 0, this.position = AF.o.Zero()
      }
      _processParticle(FF, cF) {
        this.position.subtractToRef(FF.position, Oc);
        const IF = Oc.lengthSquared() + 1;
        Oc.normalize().scaleToRef(this.strength / IF, Uc), Uc.scaleToRef(cF._tempScaledUpdateSpeed, hc), FF.direction.addInPlace(hc)
      }
      serialize() {
        return {
          position: this.position.fuF(),
          strength: this.strength
        }
      }
    }
    const nc = ["level", "hasAlpha", "getAlphaFromRGB", "gammaSpace", "coordinatesIndex", "coordinatesMode", "wrapU", "wrapV", "wrapR", "anisotropicFilteringLevel", "uOffset", "vOffset", "uScale", "vScale", "uAng", "vAng", "wAng", "uRotationCenter", "vRotationCenter", "wRotationCenter"];
    class Zc extends qc {
      constructor() {
        super(...arguments), this._disposeEmitterOnDispose = !1, this.doNotSerialize = !1, this.canStart = () => !0, this._flowMap = null, this._flowMapUpdate = null, this._source = null, this._blockReference = 0, this.flowMapStrength = 1, this._attractorUpdate = null, this.metadata = null, this._emitFromParticle = FF => {
          if (!this._subEmitters || 0 === this._subEmitters.length) return;
          const cF = Math.floor(Math.random() * this._subEmitters.length);
          for (const IF of this._subEmitters[cF])
            if (1 === IF.type) {
              const cF = IF.clone();
              FF._inheritParticleInfoToSubEmitter(cF), cF.particleSystem._rootParticleSystem = this, this.activeSubSystems.push(cF.particleSystem), cF.particleSystem.start()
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
      set flowMap(FF) {
        this._flowMap !== FF && (this._flowMap = FF, this._flowMapUpdate && (xc(this._flowMapUpdate), this._flowMapUpdate = null), FF && (this._flowMapUpdate = {
          process: FF => {
            const cF = this.vN()?.getTransformMatrix();
            this._flowMap._processParticle(FF, this.flowMapStrength * this._tempScaledUpdateSpeed, cF)
          },
          previousItem: null,
          nextItem: null
        }, Cc(this._flowMapUpdate, this._directionProcessing)))
      }
      addAttractor(FF) {
        super.addAttractor(FF), 1 === this._attractors.length && (this._attractorUpdate = {
          process: FF => {
            for (const cF of this._attractors) cF._processParticle(FF, this)
          },
          previousItem: null,
          nextItem: null
        }, Cc(this._attractorUpdate, this._directionProcessing))
      }
      removeAttractor(FF) {
        super.removeAttractor(FF), 0 === this._attractors.length && this._attractorUpdate && xc(this._attractorUpdate)
      }
      start() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
        this.canStart() && super.start(FF)
      }
      _prepareSubEmitterInternalArray() {
        if (this._subEmitters = new Array, this.subEmitters)
          for (const FF of this.subEmitters) FF instanceof Zc ? this._subEmitters.push([new dc(FF)]) : FF instanceof dc ? this._subEmitters.push([FF]) : FF instanceof Array && this._subEmitters.push(FF)
      }
      _stopSubEmitters() {
        if (this.activeSubSystems) {
          for (const FF of this.activeSubSystems) FF.stop(!0);
          this.activeSubSystems = []
        }
      }
      _removeFromRoot() {
        if (!this._rootParticleSystem) return;
        const FF = this._rootParticleSystem.activeSubSystems.indexOf(this); - 1 !== FF && this._rootParticleSystem.activeSubSystems.splice(FF, 1), this._rootParticleSystem = null
      }
      _preStart() {
        this._prepareSubEmitterInternalArray(), this._subEmitters && 0 != this._subEmitters.length && (this.activeSubSystems = [])
      }
      _postStop(FF) {
        FF && this._stopSubEmitters()
      }
      _prepareParticle(FF) {
        if (this._subEmitters && this._subEmitters.length > 0) {
          const cF = this._subEmitters[Math.floor(Math.random() * this._subEmitters.length)];
          FF._properties.attachedSubEmitters = [];
          for (const IF of cF)
            if (0 === IF.type) {
              const cF = IF.clone();
              FF._properties.attachedSubEmitters.push(cF), cF.particleSystem.start()
            }
        }
      }
      _onDispose() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._removeFromRoot(), this.subEmitters && !this._subEmitters && this._prepareSubEmitterInternalArray(), FF && this.particles)
          for (const IF of this.particles)
            if (IF._properties.attachedSubEmitters)
              for (let FF = IF._properties.attachedSubEmitters.length - 1; FF >= 0; FF -= 1) IF._properties.attachedSubEmitters[FF].dispose();
        if (cF && this.activeSubSystems)
          for (let IF = this.activeSubSystems.length - 1; IF >= 0; IF -= 1) this.activeSubSystems[IF].dispose();
        if (this._subEmitters && this._subEmitters.length) {
          for (let FF = 0; FF < this._subEmitters.length; FF++)
            for (const cF of this._subEmitters[FF]) cF.dispose();
          this._subEmitters = [], this.subEmitters = []
        }
        this._disposeEmitterOnDispose && this.emitter && this.emitter.dispose && this.emitter.dispose(!0)
      }
      static _Parse(FF, cF, IF, KF) {
        let sF;
        sF = IF instanceof Xc.e ? null : IF;
        const uF = (0, Tc.e)("BABYLON.Texture");
        if (uF && sF)
          if (FF.texture) cF.particleTexture = uF.Parse(FF.texture, sF, KF);
          else if (FF.textureName) {
          const IF = FF.textureSettings;
          if (cF.particleTexture = new uF(KF + FF.textureName, sF, !1, void 0 === FF.invertY || FF.invertY, IF ? IF.samplingMode : void 0), cF.particleTexture.name = FF.textureName, IF) {
            const FF = cF.particleTexture;
            for (const cF of nc) void 0 !== IF[cF] && (FF[cF] = IF[cF])
          }
        }
        if (FF.emitterId || 0 === FF.emitterId || void 0 !== FF.emitter ? (FF.emitterId || 0 === FF.emitterId) && sF ? (cF.emitter = sF.getLastMeshById(FF.emitterId), cF.emitter || (cF.emitter = AF.o.Zero())) : cF.emitter = AF.o.FromArray(FF.emitter) : cF.emitter = AF.o.Zero(), cF.isLocal = !!FF.isLocal, void 0 !== FF.renderingGroupId && (cF.renderingGroupId = FF.renderingGroupId), void 0 !== FF.isBillboardBased && (cF.isBillboardBased = FF.isBillboardBased), void 0 !== FF.billboardMode && (cF.billboardMode = FF.billboardMode), void 0 !== FF.useLogarithmicDepth && (cF.useLogarithmicDepth = FF.useLogarithmicDepth), FF.animations) {
          for (let IF = 0; IF < FF.animations.length; IF++) {
            const KF = FF.animations[IF],
              sF = (0, Tc.e)("BABYLON.Animation");
            sF && cF.animations.push(sF.Parse(KF))
          }
          cF.beginAnimationOnStart = FF.beginAnimationOnStart, cF.beginAnimationFrom = FF.beginAnimationFrom, cF.beginAnimationTo = FF.beginAnimationTo, cF.beginAnimationLoop = FF.beginAnimationLoop
        }
        if (FF.autoAnimate && sF && sF.beginAnimation(cF, FF.autoAnimateFrom, FF.autoAnimateTo, FF.autoAnimateLoop, FF.autoAnimateSpeed || 1), cF.startDelay = 0 | FF.startDelay, cF.minAngularSpeed = FF.minAngularSpeed, cF.maxAngularSpeed = FF.maxAngularSpeed, cF.minSize = FF.minSize, cF.maxSize = FF.maxSize, FF.minScaleX && (cF.minScaleX = FF.minScaleX, cF.maxScaleX = FF.maxScaleX, cF.minScaleY = FF.minScaleY, cF.maxScaleY = FF.maxScaleY), void 0 !== FF.preWarmCycles && (cF.preWarmCycles = FF.preWarmCycles, cF.preWarmStepOffset = FF.preWarmStepOffset), void 0 !== FF.minInitialRotation && (cF.minInitialRotation = FF.minInitialRotation, cF.maxInitialRotation = FF.maxInitialRotation), cF.minLifeTime = FF.minLifeTime, cF.maxLifeTime = FF.maxLifeTime, cF.minEmitPower = FF.minEmitPower, cF.maxEmitPower = FF.maxEmitPower, cF.emitRate = FF.emitRate, cF.gravity = AF.o.FromArray(FF.gravity), FF.noiseStrength && (cF.noiseStrength = AF.o.FromArray(FF.noiseStrength)), cF.color1 = rF.e.FromArray(FF.color1), cF.color2 = rF.e.FromArray(FF.color2), cF.colorDead = rF.e.FromArray(FF.colorDead), cF.updateSpeed = FF.updateSpeed, cF.targetStopDuration = FF.targetStopDuration, cF.blendMode = FF.blendMode, FF.colorGradients)
          for (const AF of FF.colorGradients) cF.addColorGradient(AF.gradient, rF.e.FromArray(AF.color1), AF.color2 ? rF.e.FromArray(AF.color2) : void 0);
        if (FF.rampGradients) {
          for (const IF of FF.rampGradients) cF.addRampGradient(IF.gradient, rF.d.FromArray(IF.color));
          cF.useRampGradients = FF.useRampGradients
        }
        if (FF.colorRemapGradients)
          for (const AF of FF.colorRemapGradients) cF.addColorRemapGradient(AF.gradient, void 0 !== AF.factor1 ? AF.factor1 : AF.factor, AF.factor2);
        if (FF.alphaRemapGradients)
          for (const AF of FF.alphaRemapGradients) cF.addAlphaRemapGradient(AF.gradient, void 0 !== AF.factor1 ? AF.factor1 : AF.factor, AF.factor2);
        if (FF.sizeGradients)
          for (const AF of FF.sizeGradients) cF.addSizeGradient(AF.gradient, void 0 !== AF.factor1 ? AF.factor1 : AF.factor, AF.factor2);
        if (FF.angularSpeedGradients)
          for (const AF of FF.angularSpeedGradients) cF.addAngularSpeedGradient(AF.gradient, void 0 !== AF.factor1 ? AF.factor1 : AF.factor, AF.factor2);
        if (FF.velocityGradients)
          for (const AF of FF.velocityGradients) cF.addVelocityGradient(AF.gradient, void 0 !== AF.factor1 ? AF.factor1 : AF.factor, AF.factor2);
        if (FF.dragGradients)
          for (const AF of FF.dragGradients) cF.addDragGradient(AF.gradient, void 0 !== AF.factor1 ? AF.factor1 : AF.factor, AF.factor2);
        if (FF.emitRateGradients)
          for (const AF of FF.emitRateGradients) cF.addEmitRateGradient(AF.gradient, void 0 !== AF.factor1 ? AF.factor1 : AF.factor, AF.factor2);
        if (FF.startSizeGradients)
          for (const AF of FF.startSizeGradients) cF.addStartSizeGradient(AF.gradient, void 0 !== AF.factor1 ? AF.factor1 : AF.factor, AF.factor2);
        if (FF.lifeTimeGradients)
          for (const AF of FF.lifeTimeGradients) cF.addLifeTimeGradient(AF.gradient, void 0 !== AF.factor1 ? AF.factor1 : AF.factor, AF.factor2);
        if (FF.limitVelocityGradients) {
          for (const IF of FF.limitVelocityGradients) cF.addLimitVelocityGradient(IF.gradient, void 0 !== IF.factor1 ? IF.factor1 : IF.factor, IF.factor2);
          cF.limitVelocityDamping = FF.limitVelocityDamping
        }
        if (FF.noiseTexture && sF) {
          const IF = (0, Tc.e)("BABYLON.ProceduralTexture");
          cF.noiseTexture = IF.Parse(FF.noiseTexture, sF, KF)
        }
        let iF;
        if (FF.particleEmitterType) {
          switch (FF.particleEmitterType.type) {
            case "SphereParticleEmitter":
              iF = new BF;
              break;
            case "SphereDirectedParticleEmitter":
              iF = new JF;
              break;
            case "ConeEmitter":
            case "ConeParticleEmitter":
              iF = new VF;
              break;
            case "ConeDirectedParticleEmitter":
              iF = new tF;
              break;
            case "CylinderParticleEmitter":
              iF = new SF.e;
              break;
            case "CylinderDirectedParticleEmitter":
              iF = new SF.d;
              break;
            case "HemisphericParticleEmitter":
              iF = new zF;
              break;
            case "PointParticleEmitter":
              iF = new YF;
              break;
            case "MeshParticleEmitter":
              iF = new RF;
              break;
            case "CustomParticleEmitter":
              iF = new Hc;
              break;
            default:
              iF = new GF.d
          }
          iF.parse(FF.particleEmitterType, sF)
        } else iF = new GF.d, iF.parse(FF, sF);
        cF.particleEmitterType = iF, cF.startSpriteCellID = FF.startSpriteCellID, cF.endSpriteCellID = FF.endSpriteCellID, cF.spriteCellLoop = FF.spriteCellLoop ?? !0, cF.spriteCellWidth = FF.spriteCellWidth, cF.spriteCellHeight = FF.spriteCellHeight, cF.spriteCellChangeSpeed = FF.spriteCellChangeSpeed, cF.spriteRandomStartCell = FF.spriteRandomStartCell, cF.disposeOnStop = FF.disposeOnStop ?? !1, cF.manualEmitCount = FF.manualEmitCount ?? -1
      }
      static Parse(FF, cF, IF) {
        let KF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          sF = arguments.length > 4 ? arguments[4] : void 0;
        const uF = FF.name;
        let iF, bF, oF = null,
          GF = null;
        if (cF instanceof Xc.e ? iF = cF : (bF = cF, iF = bF.gY()), FF.customShader && (0, XF.d)(iF.createEffectForParticles)) {
          GF = FF.customShader;
          const cF = GF.shaderOptions.defines.length > 0 ? GF.shaderOptions.defines.join("\n") : "";
          oF = iF.createEffectForParticles(GF.shaderPath.fragmentElement, GF.shaderOptions.uniforms, GF.shaderOptions.samplers, cF)
        }
        const kF = new Zc(uF, sF || FF.capacity, cF, oF, FF.isAnimationSheetEnabled);
        if (kF.customShader = GF, kF._rootUrl = IF, FF.id && (kF.id = FF.id), FF.subEmitters) {
          kF.subEmitters = [];
          for (const KF of FF.subEmitters) {
            const FF = [];
            for (const sF of KF) FF.push(dc.Parse(sF, cF, IF));
            kF.subEmitters.push(FF)
          }
        }
        if (FF.attractors)
          for (const rF of FF.attractors) {
            const FF = new mc;
            FF.position = AF.o.FromArray(rF.position), FF.strength = rF.strength, kF.addAttractor(FF)
          }
        return Zc._Parse(FF, kF, cF, IF), FF.textureMask && (kF.textureMask = rF.e.FromArray(FF.textureMask)), FF.worldOffset && (kF.worldOffset = AF.o.FromArray(FF.worldOffset)), FF.preventAutoStart && (kF.preventAutoStart = FF.preventAutoStart), FF.metadata && (kF.metadata = FF.metadata), KF || kF.preventAutoStart || kF.start(), kF
      }
      serialize() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const cF = {};
        if (Zc._Serialize(cF, this, FF), cF.textureMask = this.textureMask.fuF(), cF.customShader = this.customShader, cF.preventAutoStart = this.preventAutoStart, cF.worldOffset = this.worldOffset.fuF(), this.metadata && (cF.metadata = this.metadata), this.subEmitters) {
          cF.subEmitters = [], this._subEmitters || this._prepareSubEmitterInternalArray();
          for (const IF of this._subEmitters) {
            const KF = [];
            for (const cF of IF) cF.particleSystem.doNotSerialize || KF.push(cF.serialize(FF));
            cF.subEmitters.push(KF)
          }
        }
        if (this._attractors && this._attractors.length) {
          cF.attractors = [];
          for (const FF of this._attractors) cF.attractors.push(FF.serialize())
        }
        return cF
      }
      static _Serialize(FF, cF, IF) {
        if (FF.name = cF.name, FF.id = cF.id, FF.capacity = cF.getCapacity(), FF.disposeOnStop = cF.disposeOnStop, FF.manualEmitCount = cF.manualEmitCount, cF.emitter.position) {
          const IF = cF.emitter;
          FF.emitterId = IF.id
        } else {
          const IF = cF.emitter;
          FF.emitter = IF.fuF()
        }
        if (cF.particleEmitterType && (FF.particleEmitterType = cF.particleEmitterType.serialize()), cF.particleTexture)
          if (IF) FF.texture = cF.particleTexture.serialize();
          else {
            const IF = cF.particleTexture;
            FF.textureName = cF.particleTexture.name, FF.invertY = !!IF._invertY;
            const KF = {};
            for (const FF of nc) KF[FF] = IF[FF];
            KF.samplingMode = IF.samplingMode, FF.textureSettings = KF
          } FF.isLocal = cF.isLocal, yc.b.AppendSerializedAnimations(cF, FF), FF.beginAnimationOnStart = cF.beginAnimationOnStart, FF.beginAnimationFrom = cF.beginAnimationFrom, FF.beginAnimationTo = cF.beginAnimationTo, FF.beginAnimationLoop = cF.beginAnimationLoop, FF.startDelay = cF.startDelay, FF.renderingGroupId = cF.renderingGroupId, FF.isBillboardBased = cF.isBillboardBased, FF.billboardMode = cF.billboardMode, FF.minAngularSpeed = cF.minAngularSpeed, FF.maxAngularSpeed = cF.maxAngularSpeed, FF.minSize = cF.minSize, FF.maxSize = cF.maxSize, FF.minScaleX = cF.minScaleX, FF.maxScaleX = cF.maxScaleX, FF.minScaleY = cF.minScaleY, FF.maxScaleY = cF.maxScaleY, FF.minEmitPower = cF.minEmitPower, FF.maxEmitPower = cF.maxEmitPower, FF.minLifeTime = cF.minLifeTime, FF.maxLifeTime = cF.maxLifeTime, FF.emitRate = cF.emitRate, FF.gravity = cF.gravity.fuF(), FF.noiseStrength = cF.noiseStrength.fuF(), FF.color1 = cF.color1.fuF(), FF.color2 = cF.color2.fuF(), FF.colorDead = cF.colorDead.fuF(), FF.updateSpeed = cF.updateSpeed, FF.targetStopDuration = cF.targetStopDuration, FF.blendMode = cF.blendMode, FF.preWarmCycles = cF.preWarmCycles, FF.preWarmStepOffset = cF.preWarmStepOffset, FF.minInitialRotation = cF.minInitialRotation, FF.maxInitialRotation = cF.maxInitialRotation, FF.startSpriteCellID = cF.startSpriteCellID, FF.spriteCellLoop = cF.spriteCellLoop, FF.endSpriteCellID = cF.endSpriteCellID, FF.spriteCellChangeSpeed = cF.spriteCellChangeSpeed, FF.spriteCellWidth = cF.spriteCellWidth, FF.spriteCellHeight = cF.spriteCellHeight, FF.spriteRandomStartCell = cF.spriteRandomStartCell, FF.isAnimationSheetEnabled = cF.isAnimationSheetEnabled, FF.useLogarithmicDepth = cF.useLogarithmicDepth;
        const KF = cF.getColorGradients();
        if (KF) {
          FF.colorGradients = [];
          for (const cF of KF) {
            const IF = {
              gradient: cF.gradient,
              color1: cF.color1.fuF()
            };
            cF.color2 ? IF.color2 = cF.color2.fuF() : IF.color2 = cF.color1.fuF(), FF.colorGradients.push(IF)
          }
        }
        const sF = cF.getRampGradients();
        if (sF) {
          FF.rampGradients = [];
          for (const cF of sF) {
            const IF = {
              gradient: cF.gradient,
              color: cF.color.fuF()
            };
            FF.rampGradients.push(IF)
          }
          FF.useRampGradients = cF.useRampGradients
        }
        const AF = cF.getColorRemapGradients();
        if (AF) {
          FF.colorRemapGradients = [];
          for (const cF of AF) {
            const IF = {
              gradient: cF.gradient,
              factor1: cF.factor1
            };
            void 0 !== cF.factor2 ? IF.factor2 = cF.factor2 : IF.factor2 = cF.factor1, FF.colorRemapGradients.push(IF)
          }
        }
        const uF = cF.getAlphaRemapGradients();
        if (uF) {
          FF.alphaRemapGradients = [];
          for (const cF of uF) {
            const IF = {
              gradient: cF.gradient,
              factor1: cF.factor1
            };
            void 0 !== cF.factor2 ? IF.factor2 = cF.factor2 : IF.factor2 = cF.factor1, FF.alphaRemapGradients.push(IF)
          }
        }
        const iF = cF.getSizeGradients();
        if (iF) {
          FF.sizeGradients = [];
          for (const cF of iF) {
            const IF = {
              gradient: cF.gradient,
              factor1: cF.factor1
            };
            void 0 !== cF.factor2 ? IF.factor2 = cF.factor2 : IF.factor2 = cF.factor1, FF.sizeGradients.push(IF)
          }
        }
        const bF = cF.getAngularSpeedGradients();
        if (bF) {
          FF.angularSpeedGradients = [];
          for (const cF of bF) {
            const IF = {
              gradient: cF.gradient,
              factor1: cF.factor1
            };
            void 0 !== cF.factor2 ? IF.factor2 = cF.factor2 : IF.factor2 = cF.factor1, FF.angularSpeedGradients.push(IF)
          }
        }
        const oF = cF.getVelocityGradients();
        if (oF) {
          FF.velocityGradients = [];
          for (const cF of oF) {
            const IF = {
              gradient: cF.gradient,
              factor1: cF.factor1
            };
            void 0 !== cF.factor2 ? IF.factor2 = cF.factor2 : IF.factor2 = cF.factor1, FF.velocityGradients.push(IF)
          }
        }
        const rF = cF.getDragGradients();
        if (rF) {
          FF.dragGradients = [];
          for (const cF of rF) {
            const IF = {
              gradient: cF.gradient,
              factor1: cF.factor1
            };
            void 0 !== cF.factor2 ? IF.factor2 = cF.factor2 : IF.factor2 = cF.factor1, FF.dragGradients.push(IF)
          }
        }
        const GF = cF.getEmitRateGradients();
        if (GF) {
          FF.emitRateGradients = [];
          for (const cF of GF) {
            const IF = {
              gradient: cF.gradient,
              factor1: cF.factor1
            };
            void 0 !== cF.factor2 ? IF.factor2 = cF.factor2 : IF.factor2 = cF.factor1, FF.emitRateGradients.push(IF)
          }
        }
        const kF = cF.getStartSizeGradients();
        if (kF) {
          FF.startSizeGradients = [];
          for (const cF of kF) {
            const IF = {
              gradient: cF.gradient,
              factor1: cF.factor1
            };
            void 0 !== cF.factor2 ? IF.factor2 = cF.factor2 : IF.factor2 = cF.factor1, FF.startSizeGradients.push(IF)
          }
        }
        const QF = cF.getLifeTimeGradients();
        if (QF) {
          FF.lifeTimeGradients = [];
          for (const cF of QF) {
            const IF = {
              gradient: cF.gradient,
              factor1: cF.factor1
            };
            void 0 !== cF.factor2 ? IF.factor2 = cF.factor2 : IF.factor2 = cF.factor1, FF.lifeTimeGradients.push(IF)
          }
        }
        const YF = cF.getLimitVelocityGradients();
        if (YF) {
          FF.limitVelocityGradients = [];
          for (const cF of YF) {
            const IF = {
              gradient: cF.gradient,
              factor1: cF.factor1
            };
            void 0 !== cF.factor2 ? IF.factor2 = cF.factor2 : IF.factor2 = cF.factor1, FF.limitVelocityGradients.push(IF)
          }
          FF.limitVelocityDamping = cF.limitVelocityDamping
        }
        cF.noiseTexture && (FF.noiseTexture = cF.noiseTexture.serialize())
      }
      clone(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const KF = {
          ...this._customWrappers
        };
        let sF = null;
        const AF = this._engine;
        if ((0, XF.d)(AF.createEffectForParticles) && null != this.customShader) {
          sF = this.customShader;
          const FF = sF.shaderOptions.defines.length > 0 ? sF.shaderOptions.defines.join("\n") : "",
            cF = AF.createEffectForParticles(sF.shaderPath.fragmentElement, sF.shaderOptions.uniforms, sF.shaderOptions.samplers, FF);
          KF[0] ? KF[0].effect = cF : this.setCustomEffect(cF, 0)
        }
        const uF = this.serialize(IF),
          iF = !1 === IF && this.particleTexture ? this.particleTexture.clone() : null;
        iF && (uF.textureName = void 0);
        const bF = Zc.Parse(uF, this._scene || this._engine, this._rootUrl);
        return bF.name = FF, bF.customShader = sF, bF._customWrappers = KF, iF && (bF.particleTexture = iF), void 0 === cF && (cF = this.emitter), this.noiseTexture && (bF.noiseTexture = this.noiseTexture.clone()), bF.emitter = cF, this.preventAutoStart || bF.start(), bF
      }
    }
    Zc.BILLBOARDMODE_Y = 2, Zc.BILLBOARDMODE_ALL = 7, Zc.BILLBOARDMODE_STRETCHED = 8, Zc.BILLBOARDMODE_STRETCHED_LOCAL = 9;
    let jc = !1;
    jc || (jc = !0, dc._ParseParticleSystem = Zc.Parse)
  },
  56466: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      SkyMaterial: () => VF,
      _MaxColorValueForRenderTarget: () => SF
    });
    var KF = IF(43459),
      sF = IF(43467),
      AF = IF(43481),
      uF = IF(40068),
      iF = IF(43749),
      bF = IF(43813),
      oF = IF(56429),
      rF = IF(44528),
      GF = IF(43543),
      kF = IF(40111),
      QF = IF(43837),
      YF = IF(43815),
      zF = IF(43805),
      BF = IF(43798);
    class JF extends iF.b {
      constructor() {
        super(), this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.VERTEXCOLOR = !1, this.VERTEXALPHA = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.SKIPFINALCOLORCLAMP = !1, this.DITHER = !1, this.LOGARITHMICDEPTH = !1, this.SKY_RAW_HDR_OUTPUT = !1, this.rebuild()
      }
    }

    function SF(FF) {
      switch (FF) {
        case oF.c.TEXTURETYPE_HALF_FLOAT:
          return 65504;
        case oF.c.TEXTURETYPE_FLOAT:
          return 3e38;
        default:
          return 1
      }
    }
    let VF = (() => {
      var FF;
      let cF, iF, oF, kF, VF, tF, RF, pF, fF, MF, eF, DF, LF, CF, xF, aF = bF.c,
        qF = [],
        PF = [],
        TF = [],
        dF = [],
        XF = [],
        yF = [],
        lF = [],
        HF = [],
        OF = [],
        UF = [],
        hF = [],
        mF = [],
        nF = [],
        ZF = [],
        jF = [],
        NF = [],
        wF = [],
        EF = [],
        gF = [],
        WF = [],
        vF = [],
        Fc = [],
        cc = [],
        Ic = [],
        Kc = [],
        sc = [],
        Ac = [],
        uc = [],
        ic = [],
        bc = [];
      return FF = class extends aF {
        constructor(FF, cF) {
          super(FF, cF, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.luminance = (0, KF.h)(this, qF, 1), this.turbidity = ((0, KF.h)(this, PF), (0, KF.h)(this, TF, 10)), this.rayleigh = ((0, KF.h)(this, dF), (0, KF.h)(this, XF, 2)), this.mieCoefficient = ((0, KF.h)(this, yF), (0, KF.h)(this, lF, .005)), this.mieDirectionalG = ((0, KF.h)(this, HF), (0, KF.h)(this, OF, .8)), this.distance = ((0, KF.h)(this, UF), (0, KF.h)(this, hF, 500)), this.inclination = ((0, KF.h)(this, mF), (0, KF.h)(this, nF, .49)), this.azimuth = ((0, KF.h)(this, ZF), (0, KF.h)(this, jF, .25)), this.sunPosition = ((0, KF.h)(this, NF), (0, KF.h)(this, wF, new uF.vY(0, 100, 0))), this.useSunPosition = ((0, KF.h)(this, EF), (0, KF.h)(this, gF, !1)), this.cameraOffset = ((0, KF.h)(this, WF), (0, KF.h)(this, vF, uF.vY.Zero())), this.up = ((0, KF.h)(this, Fc), (0, KF.h)(this, cc, uF.vY.Up())), this.dithering = ((0, KF.h)(this, Ic), (0, KF.h)(this, Kc, !1)), this.rawHdrOutput = ((0, KF.h)(this, sc), (0, KF.h)(this, Ac, !1)), this.cloudiness = ((0, KF.h)(this, uc), (0, KF.h)(this, ic, 0)), this._cameraPosition = ((0, KF.h)(this, bc), uF.vY.Zero()), this._skyOrientation = new uF.Quaternion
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
        isReadyForSubMesh(cF, IF) {
          const KF = IF._drawWrapper;
          if (this.isFrozen && KF.effect && KF._wasPreviouslyReady) return !0;
          IF.materialDefines || (IF.materialDefines = new JF);
          const sF = IF.materialDefines,
            AF = this.vN();
          if (this._isReadyForSubMesh(IF)) return !0;
          if ((0, BF.mb)(cF, AF, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, !1, sF, void 0, void 0, void 0, this._isVertexOutputInvariant), (0, BF._)(cF, sF, !0, !1), sF.IMAGEPROCESSINGPOSTPROCESS !== AF.imageProcessingConfiguration.applyByPostProcess && sF.markAsMiscDirty(), sF.DITHER !== this.dithering && sF.markAsMiscDirty(), sF.SKY_RAW_HDR_OUTPUT !== this.rawHdrOutput && sF.markAsMiscDirty(), sF.isDirty) {
            sF.markAsProcessed(), AF.resetCachedMaterial();
            const cF = new YF.b;
            sF.FOG && cF.addFallback(1, "FOG"), sF.IMAGEPROCESSINGPOSTPROCESS = AF.imageProcessingConfiguration.applyByPostProcess, sF.DITHER = this.dithering, sF.SKY_RAW_HDR_OUTPUT = this.rawHdrOutput;
            const KF = [rF.f.PositionKind];
            sF.VERTEXCOLOR && KF.push(rF.f.ColorKind);
            const uF = "sky",
              iF = ["world", "viewProjection", "view", "vFogInfos", "vFogColor", "logarithmicDepthConstant", "pointSize", "luminance", "turbidity", "rayleigh", "mieCoefficient", "mieDirectionalG", "sunPosition", "cameraPosition", "cameraOffset", "up", "cloudiness", "maxColorValue"];
            (0, zF.e)(iF);
            const bF = sF.toString();
            IF.setEffect(AF.gY().createEffect(uF, {
              attributes: KF,
              uniformsNames: iF,
              uniformBuffersNames: [],
              samplers: [],
              defines: bF,
              fallbacks: cF,
              onCompiled: this.onCompiled,
              onError: this.onError,
              shaderLanguage: this._shaderLanguage,
              extraInitializationsAsync: FF._ShaderLoader.getLoadCallback(this._shaderLanguage)
            }, AF.gY()), sF, this._materialContext)
          }
          return !(!IF.effect || !IF.effect.isReady()) && (sF._renderId = AF.getRenderId(), KF._wasPreviouslyReady = !0, !0)
        }
        bindForSubMesh(FF, cF, IF) {
          const KF = this.vN(),
            sF = IF.materialDefines;
          if (!sF) return;
          const AF = IF.effect;
          if (!AF) return;
          this._activeEffect = AF, this.bindOnlyWorldMatrix(FF), this._activeEffect.setMatrix("viewProjection", KF.getTransformMatrix()), this._mustRebind(KF, AF, IF) && ((0, zF.i)(AF, this, KF), this.pointsCloud && this._activeEffect.setFloat("pointSize", this.pointSize), this._useLogarithmicDepth && (0, BF.x)(sF, AF, KF)), KF.fogEnabled && cF.applyFog && KF.fogMode !== GF.c.FOGMODE_NONE && this._activeEffect.setMatrix("view", KF.getViewMatrix()), (0, BF.l)(KF, cF, this._activeEffect, this.rawHdrOutput);
          const iF = KF.activeCamera;
          if (iF) {
            const FF = iF.getWorldMatrix();
            this._cameraPosition.x = FF.m[12], this._cameraPosition.y = FF.m[13], this._cameraPosition.z = FF.m[14], this._activeEffect.setVector3("cameraPosition", uF.TmpVectors.vY[0].vy(this._cameraPosition).VoF(KF.floatingOriginOffset))
          }
          if (this._activeEffect.setVector3("cameraOffset", this.cameraOffset), this._activeEffect.setVector3("up", this.up), (this.rawHdrOutput || this.luminance > 0) && this._activeEffect.setFloat("luminance", this.luminance), this._activeEffect.setFloat("turbidity", this.turbidity), this._activeEffect.setFloat("rayleigh", this.rayleigh), this._activeEffect.setFloat("mieCoefficient", this.mieCoefficient), this._activeEffect.setFloat("mieDirectionalG", this.mieDirectionalG), this._activeEffect.setFloat("cloudiness", this.cloudiness), this.rawHdrOutput) {
            const FF = KF.gY()._currentRenderTarget;
            this._activeEffect.setFloat("maxColorValue", SF(FF?.texture?.type))
          }
          if (!this.useSunPosition) {
            const FF = Math.PI * (this.inclination - .5),
              cF = 2 * Math.PI * (this.azimuth - .5);
            this.sunPosition.x = this.distance * Math.cos(cF) * Math.cos(FF), this.sunPosition.y = this.distance * Math.sin(-FF), this.sunPosition.z = this.distance * Math.sin(cF) * Math.cos(FF), uF.Quaternion.FromUnitVectorsToRef(uF.vY.UpReadOnly, this.up, this._skyOrientation), this.sunPosition.rotateByQuaternionToRef(this._skyOrientation, this.sunPosition)
          }
          this._activeEffect.setVector3("sunPosition", this.sunPosition), this._afterBind(cF, this._activeEffect, IF)
        }
        getAnimatables() {
          return []
        }
        dispose(FF) {
          super.dispose(FF)
        }
        clone(cF) {
          return AF.b.Clone((() => new FF(cF, this.vN())), this)
        }
        serialize() {
          const FF = super.serialize();
          return FF.customType = "BABYLON.SkyMaterial", FF
        }
        getClassName() {
          return "SkyMaterial"
        }
        static Parse(cF, IF, KF) {
          return AF.b.Parse((() => new FF(cF.name, IF)), cF, IF, KF)
        }
      }, (() => {
        const IF = "function" === typeof Symbol && Symbol.metadata ? Object.create(aF[Symbol.metadata] ?? null) : void 0;
        cF = [(0, sF.K)()], iF = [(0, sF.K)()], oF = [(0, sF.K)()], kF = [(0, sF.K)()], VF = [(0, sF.K)()], tF = [(0, sF.K)()], RF = [(0, sF.K)()], pF = [(0, sF.K)()], fF = [(0, sF.I)()], MF = [(0, sF.K)()], eF = [(0, sF.I)()], DF = [(0, sF.I)()], LF = [(0, sF.K)()], CF = [(0, sF.K)()], xF = [(0, sF.K)()], (0, KF.f)(null, null, cF, {
          kind: "field",
          name: "luminance",
          static: !1,
          private: !1,
          access: {
            has: FF => "luminance" in FF,
            get: FF => FF.luminance,
            set: (FF, cF) => {
              FF.luminance = cF
            }
          },
          metadata: IF
        }, qF, PF), (0, KF.f)(null, null, iF, {
          kind: "field",
          name: "turbidity",
          static: !1,
          private: !1,
          access: {
            has: FF => "turbidity" in FF,
            get: FF => FF.turbidity,
            set: (FF, cF) => {
              FF.turbidity = cF
            }
          },
          metadata: IF
        }, TF, dF), (0, KF.f)(null, null, oF, {
          kind: "field",
          name: "rayleigh",
          static: !1,
          private: !1,
          access: {
            has: FF => "rayleigh" in FF,
            get: FF => FF.rayleigh,
            set: (FF, cF) => {
              FF.rayleigh = cF
            }
          },
          metadata: IF
        }, XF, yF), (0, KF.f)(null, null, kF, {
          kind: "field",
          name: "mieCoefficient",
          static: !1,
          private: !1,
          access: {
            has: FF => "mieCoefficient" in FF,
            get: FF => FF.mieCoefficient,
            set: (FF, cF) => {
              FF.mieCoefficient = cF
            }
          },
          metadata: IF
        }, lF, HF), (0, KF.f)(null, null, VF, {
          kind: "field",
          name: "mieDirectionalG",
          static: !1,
          private: !1,
          access: {
            has: FF => "mieDirectionalG" in FF,
            get: FF => FF.mieDirectionalG,
            set: (FF, cF) => {
              FF.mieDirectionalG = cF
            }
          },
          metadata: IF
        }, OF, UF), (0, KF.f)(null, null, tF, {
          kind: "field",
          name: "distance",
          static: !1,
          private: !1,
          access: {
            has: FF => "distance" in FF,
            get: FF => FF.distance,
            set: (FF, cF) => {
              FF.distance = cF
            }
          },
          metadata: IF
        }, hF, mF), (0, KF.f)(null, null, RF, {
          kind: "field",
          name: "inclination",
          static: !1,
          private: !1,
          access: {
            has: FF => "inclination" in FF,
            get: FF => FF.inclination,
            set: (FF, cF) => {
              FF.inclination = cF
            }
          },
          metadata: IF
        }, nF, ZF), (0, KF.f)(null, null, pF, {
          kind: "field",
          name: "azimuth",
          static: !1,
          private: !1,
          access: {
            has: FF => "azimuth" in FF,
            get: FF => FF.azimuth,
            set: (FF, cF) => {
              FF.azimuth = cF
            }
          },
          metadata: IF
        }, jF, NF), (0, KF.f)(null, null, fF, {
          kind: "field",
          name: "sunPosition",
          static: !1,
          private: !1,
          access: {
            has: FF => "sunPosition" in FF,
            get: FF => FF.sunPosition,
            set: (FF, cF) => {
              FF.sunPosition = cF
            }
          },
          metadata: IF
        }, wF, EF), (0, KF.f)(null, null, MF, {
          kind: "field",
          name: "useSunPosition",
          static: !1,
          private: !1,
          access: {
            has: FF => "useSunPosition" in FF,
            get: FF => FF.useSunPosition,
            set: (FF, cF) => {
              FF.useSunPosition = cF
            }
          },
          metadata: IF
        }, gF, WF), (0, KF.f)(null, null, eF, {
          kind: "field",
          name: "cameraOffset",
          static: !1,
          private: !1,
          access: {
            has: FF => "cameraOffset" in FF,
            get: FF => FF.cameraOffset,
            set: (FF, cF) => {
              FF.cameraOffset = cF
            }
          },
          metadata: IF
        }, vF, Fc), (0, KF.f)(null, null, DF, {
          kind: "field",
          name: "up",
          static: !1,
          private: !1,
          access: {
            has: FF => "up" in FF,
            get: FF => FF.up,
            set: (FF, cF) => {
              FF.up = cF
            }
          },
          metadata: IF
        }, cc, Ic), (0, KF.f)(null, null, LF, {
          kind: "field",
          name: "dithering",
          static: !1,
          private: !1,
          access: {
            has: FF => "dithering" in FF,
            get: FF => FF.dithering,
            set: (FF, cF) => {
              FF.dithering = cF
            }
          },
          metadata: IF
        }, Kc, sc), (0, KF.f)(null, null, CF, {
          kind: "field",
          name: "rawHdrOutput",
          static: !1,
          private: !1,
          access: {
            has: FF => "rawHdrOutput" in FF,
            get: FF => FF.rawHdrOutput,
            set: (FF, cF) => {
              FF.rawHdrOutput = cF
            }
          },
          metadata: IF
        }, Ac, uc), (0, KF.f)(null, null, xF, {
          kind: "field",
          name: "cloudiness",
          static: !1,
          private: !1,
          access: {
            has: FF => "cloudiness" in FF,
            get: FF => FF.cloudiness,
            set: (FF, cF) => {
              FF.cloudiness = cF
            }
          },
          metadata: IF
        }, ic, bc), IF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: IF
        })
      })(), FF._ShaderLoader = new QF.c((() => [IF.e(682).then((() => IF(67112))), IF.e(675).then((() => IF(67117)))]), (() => [IF.e(699).then((() => IF(67124))), IF.e(693).then((() => IF(67129)))])), FF
    })();
    (0, kF.i)("BABYLON.SkyMaterial", VF)
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);