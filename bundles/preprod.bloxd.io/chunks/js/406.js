export const id = 406;
export const ids = [406];
export const modules = {
  66399: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => HO
    });
    var TO = MO(43336),
      SO = MO(66401);
    class HO {
      constructor(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.maxDepth = MO, this.JMO = [], this._maxBlockCapacity = DO || 64, this._selectionContent = new TO.e(1024), this._creationFunc = OO
      }
      update(OO, DO, MO) {
        SO.c._CreateBlocks(OO, DO, MO, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
      }
      KMO(OO) {
        for (let DO = 0; DO < this.blocks.length; DO++) {
          this.blocks[DO].addEntry(OO)
        }
      }
      VMO(OO) {
        for (let DO = 0; DO < this.blocks.length; DO++) {
          this.blocks[DO].removeEntry(OO)
        }
      }
      select(OO, DO) {
        this._selectionContent.reset();
        for (let MO = 0; MO < this.blocks.length; MO++) {
          this.blocks[MO].select(OO, this._selectionContent, DO)
        }
        return DO ? this._selectionContent.concat(this.JMO) : this._selectionContent.concatWithNoDuplicate(this.JMO), this._selectionContent
      }
      intersects(OO, DO, MO) {
        this._selectionContent.reset();
        for (let TO = 0; TO < this.blocks.length; TO++) {
          this.blocks[TO].intersects(OO, DO, this._selectionContent, MO)
        }
        return MO ? this._selectionContent.concat(this.JMO) : this._selectionContent.concatWithNoDuplicate(this.JMO), this._selectionContent
      }
      intersectsRay(OO) {
        this._selectionContent.reset();
        for (let DO = 0; DO < this.blocks.length; DO++) {
          this.blocks[DO].intersectsRay(OO, this._selectionContent)
        }
        return this._selectionContent.concatWithNoDuplicate(this.JMO), this._selectionContent
      }
    }
    HO.CreationFuncForMeshes = (OO, DO) => {
      const MO = OO.YG();
      !OO.isBlocked && MO.boundingBox.intersectsMinMax(DO.gMO, DO.LMO) && DO.entries.push(OO)
    }, HO.CreationFuncForSubMeshes = (OO, DO) => {
      OO.YG().boundingBox.intersectsMinMax(DO.gMO, DO.LMO) && DO.entries.push(OO)
    }
  },
  66401: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => HO
    });
    var TO = MO(43183),
      SO = MO(43556);
    class HO {
      constructor(OO, DO, MO, TO, SO, HO) {
        this.entries = [], this.BMO = new Array, this._capacity = MO, this._depth = TO, this._maxDepth = SO, this._creationFunc = HO, this._minPoint = OO, this._maxPoint = DO, this.BMO.push(OO.clone()), this.BMO.push(DO.clone()), this.BMO.push(OO.clone()), this.BMO[2].x = DO.x, this.BMO.push(OO.clone()), this.BMO[3].y = DO.y, this.BMO.push(OO.clone()), this.BMO[4].z = DO.z, this.BMO.push(DO.clone()), this.BMO[5].z = OO.z, this.BMO.push(DO.clone()), this.BMO[6].x = OO.x, this.BMO.push(DO.clone()), this.BMO[7].y = OO.y
      }
      get capacity() {
        return this._capacity
      }
      get gMO() {
        return this._minPoint
      }
      get LMO() {
        return this._maxPoint
      }
      addEntry(OO) {
        if (this.blocks)
          for (let DO = 0; DO < this.blocks.length; DO++) {
            this.blocks[DO].addEntry(OO)
          } else this._creationFunc(OO, this), this.entries.length > this.capacity && this._depth < this._maxDepth && this.createInnerBlocks()
      }
      removeEntry(OO) {
        if (this.blocks) {
          for (let DO = 0; DO < this.blocks.length; DO++) {
            this.blocks[DO].removeEntry(OO)
          }
          return
        }
        const DO = this.entries.indexOf(OO);
        DO > -1 && this.entries.splice(DO, 1)
      }
      addEntries(OO) {
        for (let DO = 0; DO < OO.length; DO++) {
          const MO = OO[DO];
          this.addEntry(MO)
        }
      }
      select(OO, DO, MO) {
        if (SO.c.IsInFrustum(this.BMO, OO)) {
          if (this.blocks) {
            for (let TO = 0; TO < this.blocks.length; TO++) {
              this.blocks[TO].select(OO, DO, MO)
            }
            return
          }
          MO ? DO.concat(this.entries) : DO.concatWithNoDuplicate(this.entries)
        }
      }
      intersects(OO, DO, MO, TO) {
        if (SO.c.IntersectsSphere(this._minPoint, this._maxPoint, OO, DO)) {
          if (this.blocks) {
            for (let SO = 0; SO < this.blocks.length; SO++) {
              this.blocks[SO].intersects(OO, DO, MO, TO)
            }
            return
          }
          TO ? MO.concat(this.entries) : MO.concatWithNoDuplicate(this.entries)
        }
      }
      intersectsRay(OO, DO) {
        if (OO.intersectsBoxMinMax(this._minPoint, this._maxPoint)) {
          if (this.blocks) {
            for (let MO = 0; MO < this.blocks.length; MO++) {
              this.blocks[MO].intersectsRay(OO, DO)
            }
            return
          }
          DO.concatWithNoDuplicate(this.entries)
        }
      }
      createInnerBlocks() {
        HO._CreateBlocks(this._minPoint, this._maxPoint, this.entries, this._capacity, this._depth, this._maxDepth, this, this._creationFunc), this.entries.splice(0)
      }
      static _CreateBlocks(OO, DO, MO, SO, IO, uO, kO, aO) {
        kO.blocks = new Array;
        const QO = new TO.p((DO.x - OO.x) / 2, (DO.y - OO.y) / 2, (DO.z - OO.z) / 2);
        for (let TO = 0; TO < 2; TO++)
          for (let DO = 0; DO < 2; DO++)
            for (let LO = 0; LO < 2; LO++) {
              const gO = OO.add(QO.multiplyByFloats(TO, DO, LO)),
                zO = OO.add(QO.multiplyByFloats(TO + 1, DO + 1, LO + 1)),
                EO = new HO(gO, zO, SO, IO + 1, uO, aO);
              EO.addEntries(MO), kO.blocks.push(EO)
            }
      }
    }
  },
  66409: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => QO
    });
    var TO = MO(43316),
      SO = MO(43183),
      HO = MO(43673),
      IO = MO(66353),
      uO = MO(43398),
      kO = MO(43032),
      aO = MO(66399);
    class QO {
      constructor(OO) {
        this.name = uO.d.NAME_OCTREE, this.checksIsEnabled = !0, this._tempRay = new IO.x(SO.p.Zero(), new SO.p(1, 1, 1)), (OO = OO || kO.b.LastCreatedScene) && (this.TO = OO, this.TO.getActiveMeshCandidates = () => this.getActiveMeshCandidates(), this.TO.getActiveSubMeshCandidates = OO => this.getActiveSubMeshCandidates(OO), this.TO.getCollidingSubMeshCandidates = (OO, DO) => this.getCollidingSubMeshCandidates(OO, DO), this.TO.getIntersectingSubMeshCandidates = (OO, DO) => this.getIntersectingSubMeshCandidates(OO, DO))
      }
      register() {
        this.TO.onMeshRemovedObservable.add((OO => {
          const DO = this.TO.selectionOctree;
          if (void 0 !== DO && null !== DO) {
            const MO = DO.JMO.indexOf(OO); - 1 !== MO && DO.JMO.splice(MO, 1)
          }
        })), this.TO.onMeshImportedObservable.add((OO => {
          const DO = this.TO.selectionOctree;
          void 0 !== DO && null !== DO && DO.KMO(OO)
        }))
      }
      getActiveMeshCandidates() {
        return this.TO.DTO?.select(this.TO.frustumPlanes) || this.TO._getDefaultMeshCandidates()
      }
      getActiveSubMeshCandidates(OO) {
        if (OO._submeshesOctree && OO.useOctreeForRenderingSelection) {
          return OO._submeshesOctree.select(this.TO.frustumPlanes)
        }
        return this.TO._getDefaultSubMeshCandidates(OO)
      }
      getIntersectingSubMeshCandidates(OO, DO) {
        if (OO._submeshesOctree && OO.useOctreeForPicking) {
          IO.x.TransformToRef(DO, OO.getWorldMatrix(), this._tempRay);
          return OO._submeshesOctree.intersectsRay(this._tempRay)
        }
        return this.TO._getDefaultSubMeshCandidates(OO)
      }
      getCollidingSubMeshCandidates(OO, DO) {
        if (OO._submeshesOctree && OO.useOctreeForCollisions) {
          const MO = DO._velocityWorldLength + Math.max(DO._radius.x, DO._radius.y, DO._radius.z);
          return OO._submeshesOctree.intersects(DO._basePointWorld, MO)
        }
        return this.TO._getDefaultSubMeshCandidates(OO)
      }
      rebuild() {}
      dispose() {}
    }
    let LO = !1;
    LO || (LO = !0, TO.f.prototype.createOrUpdateSelectionOctree = function() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2,
        MO = this._getComponent(uO.d.NAME_OCTREE);
      MO || (MO = new QO(this), this.Yq(MO)), this.DTO || (this.DTO = new aO.b(aO.b.CreationFuncForMeshes, OO, DO));
      const TO = this.getWorldExtends();
      return this.DTO.update(TO.min, TO.max, this.meshes), this.DTO
    }, Object.defineProperty(TO.f.prototype, "selectionOctree", {
      get: function() {
        return this.DTO
      },
      enumerable: !0,
      configurable: !0
    }), HO.d.prototype.createOrUpdateSubmeshesOctree = function() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
      const MO = this.iG();
      let TO = MO._getComponent(uO.d.NAME_OCTREE);
      TO || (TO = new QO(MO), MO.Yq(TO)), this._submeshesOctree || (this._submeshesOctree = new aO.b(aO.b.CreationFuncForSubMeshes, OO, DO)), this.computeWorldMatrix(!0);
      const SO = this.YG().boundingBox;
      return this._submeshesOctree.update(SO.minimumWorld, SO.maximumWorld, this.IU), this._submeshesOctree
    })
  },
  66353: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => yO,
      d: () => PO,
      h: () => EO,
      j: () => zO,
      l: () => jO,
      m: () => RO,
      q: () => UO,
      t: () => AO,
      w: () => sO,
      x: () => LO
    });
    var TO = MO(43192),
      SO = MO(43183),
      HO = MO(43198),
      IO = MO(43547),
      uO = MO(43351),
      kO = MO(43032),
      aO = MO(43418);
    const QO = {
      internalPickerForMesh: void 0
    };
    class LO {
      constructor(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Number.MAX_VALUE,
          SO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : TO.b;
        this.origin = OO, this.direction = DO, this.length = MO, this.epsilon = SO
      }
      clone() {
        return new LO(this.origin.clone(), this.direction.clone(), this.length)
      }
      intersectsBoxMinMax(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const TO = LO._TmpVector3[0].EMO(OO.x - MO, OO.y - MO, OO.z - MO),
          SO = LO._TmpVector3[1].EMO(DO.x + MO, DO.y + MO, DO.z + MO);
        let HO, IO, uO, kO, aO = 0,
          QO = Number.MAX_VALUE;
        if (Math.abs(this.direction.x) < 1e-7) {
          if (this.origin.x < TO.x || this.origin.x > SO.x) return !1
        } else if (HO = 1 / this.direction.x, IO = (TO.x - this.origin.x) * HO, uO = (SO.x - this.origin.x) * HO, uO === -1 / 0 && (uO = 1 / 0), IO > uO && (kO = IO, IO = uO, uO = kO), aO = Math.max(IO, aO), QO = Math.min(uO, QO), aO > QO) return !1;
        if (Math.abs(this.direction.y) < 1e-7) {
          if (this.origin.y < TO.y || this.origin.y > SO.y) return !1
        } else if (HO = 1 / this.direction.y, IO = (TO.y - this.origin.y) * HO, uO = (SO.y - this.origin.y) * HO, uO === -1 / 0 && (uO = 1 / 0), IO > uO && (kO = IO, IO = uO, uO = kO), aO = Math.max(IO, aO), QO = Math.min(uO, QO), aO > QO) return !1;
        if (Math.abs(this.direction.z) < 1e-7) {
          if (this.origin.z < TO.z || this.origin.z > SO.z) return !1
        } else if (HO = 1 / this.direction.z, IO = (TO.z - this.origin.z) * HO, uO = (SO.z - this.origin.z) * HO, uO === -1 / 0 && (uO = 1 / 0), IO > uO && (kO = IO, IO = uO, uO = kO), aO = Math.max(IO, aO), QO = Math.min(uO, QO), aO > QO) return !1;
        return !0
      }
      intersectsBox(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.intersectsBoxMinMax(OO.minimum, OO.maximum, DO)
      }
      intersectsSphere(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const MO = OO.center.x - this.origin.x,
          TO = OO.center.y - this.origin.y,
          SO = OO.center.z - this.origin.z,
          HO = MO * MO + TO * TO + SO * SO,
          IO = OO.radius + DO,
          uO = IO * IO;
        if (HO <= uO) return !0;
        const kO = MO * this.direction.x + TO * this.direction.y + SO * this.direction.z;
        if (kO < 0) return !1;
        return HO - kO * kO <= uO
      }
      intersectsTriangle(OO, DO, MO) {
        const TO = LO._TmpVector3[0],
          HO = LO._TmpVector3[1],
          uO = LO._TmpVector3[2],
          kO = LO._TmpVector3[3],
          aO = LO._TmpVector3[4];
        DO.subtractToRef(OO, TO), MO.subtractToRef(OO, HO), SO.p.CrossToRef(this.direction, HO, uO);
        const QO = SO.p.Dot(TO, uO);
        if (0 === QO) return null;
        const gO = 1 / QO;
        this.origin.subtractToRef(OO, kO);
        const zO = SO.p.Dot(kO, uO) * gO;
        if (zO < -this.epsilon || zO > 1 + this.epsilon) return null;
        SO.p.CrossToRef(kO, TO, aO);
        const EO = SO.p.Dot(this.direction, aO) * gO;
        if (EO < -this.epsilon || zO + EO > 1 + this.epsilon) return null;
        const PO = SO.p.Dot(HO, aO) * gO;
        return PO > this.length || PO < 0 ? null : new IO.d(1 - zO - EO, zO, PO)
      }
      intersectsPlane(OO) {
        let DO;
        const MO = SO.p.Dot(OO.normal, this.direction);
        if (Math.abs(MO) < 9.99999997475243e-7) return null;
        {
          const TO = SO.p.Dot(OO.normal, this.origin);
          return DO = (-OO.d - TO) / MO, DO < 0 ? DO < -9.99999997475243e-7 ? null : 0 : DO
        }
      }
      intersectsAxis(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        switch (OO) {
          case "y": {
            const OO = (this.origin.y - DO) / this.direction.y;
            return OO > 0 ? null : new SO.p(this.origin.x + this.direction.x * -OO, DO, this.origin.z + this.direction.z * -OO)
          }
          case "x": {
            const OO = (this.origin.x - DO) / this.direction.x;
            return OO > 0 ? null : new SO.p(DO, this.origin.y + this.direction.y * -OO, this.origin.z + this.direction.z * -OO)
          }
          case "z": {
            const OO = (this.origin.z - DO) / this.direction.z;
            return OO > 0 ? null : new SO.p(this.origin.x + this.direction.x * -OO, this.origin.y + this.direction.y * -OO, DO)
          }
          default:
            return null
        }
      }
      ZTO(OO, DO, MO) {
        let TO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          HO = arguments.length > 4 ? arguments[4] : void 0,
          IO = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const uO = SO.i.Matrix[0];
        return OO.getWorldMatrix().invertToRef(uO), this._tmpRay ? LO.TransformToRef(this, uO, this._tmpRay) : this._tmpRay = LO.Transform(this, uO), OO.intersects(this._tmpRay, DO, MO, TO, HO, IO)
      }
      intersectsMeshes(OO, DO, MO) {
        MO ? MO.length = 0 : MO = [];
        for (let TO = 0; TO < OO.length; TO++) {
          const SO = this.ZTO(OO[TO], DO);
          SO.hit && MO.push(SO)
        }
        return MO.sort(this._comparePickingInfo), MO
      }
      _comparePickingInfo(OO, DO) {
        return OO.distance < DO.distance ? -1 : OO.distance > DO.distance ? 1 : 0
      }
      intersectionSegment(OO, DO, MO) {
        const TO = this.origin,
          HO = SO.i.rK[0],
          IO = SO.i.rK[1],
          uO = SO.i.rK[2],
          kO = SO.i.rK[3];
        DO.subtractToRef(OO, HO), this.direction.scaleToRef(LO._Rayl, uO), TO.addToRef(uO, IO), OO.subtractToRef(TO, kO);
        const aO = SO.p.Dot(HO, HO),
          QO = SO.p.Dot(HO, uO),
          gO = SO.p.Dot(uO, uO),
          zO = SO.p.Dot(HO, kO),
          EO = SO.p.Dot(uO, kO),
          PO = aO * gO - QO * QO;
        let xO, XO, pO = PO,
          wO = PO;
        PO < LO._Smallnum ? (xO = 0, pO = 1, XO = EO, wO = gO) : (xO = QO * EO - gO * zO, XO = aO * EO - QO * zO, xO < 0 ? (xO = 0, XO = EO, wO = gO) : xO > pO && (xO = pO, XO = EO + QO, wO = gO)), XO < 0 ? (XO = 0, -zO < 0 ? xO = 0 : -zO > aO ? xO = pO : (xO = -zO, pO = aO)) : XO > wO && (XO = wO, -zO + QO < 0 ? xO = 0 : -zO + QO > aO ? xO = pO : (xO = -zO + QO, pO = aO));
        const CO = Math.abs(xO) < LO._Smallnum ? 0 : xO / pO,
          ZO = Math.abs(XO) < LO._Smallnum ? 0 : XO / wO,
          KO = SO.i.rK[4];
        uO.scaleToRef(ZO, KO);
        const UO = SO.i.rK[5];
        HO.scaleToRef(CO, UO), UO.addInPlace(kO);
        const sO = SO.i.rK[6];
        UO.subtractToRef(KO, sO);
        return ZO > 0 && ZO <= this.length && sO.lengthSquared() < MO * MO ? UO.length() : -1
      }
      update(OO, DO, MO, TO, HO, IO, uO) {
        if (arguments.length > 7 && void 0 !== arguments[7] && arguments[7]) {
          LO._RayDistant || (LO._RayDistant = LO.Zero()), LO._RayDistant.unprojectRayToRef(OO, DO, MO, TO, SO.d.IdentityReadOnly, IO, uO);
          const kO = SO.i.Matrix[0];
          HO.invertToRef(kO), LO.TransformToRef(LO._RayDistant, kO, this)
        } else this.unprojectRayToRef(OO, DO, MO, TO, HO, IO, uO);
        return this
      }
      static Zero() {
        return new LO(SO.p.Zero(), SO.p.Zero())
      }
      static CreateNew(OO, DO, MO, TO, SO, HO, IO) {
        return LO.Zero().update(OO, DO, MO, TO, SO, HO, IO)
      }
      static CreateNewFromTo(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : SO.d.IdentityReadOnly;
        const TO = new LO(new SO.p(0, 0, 0), new SO.p(0, 0, 0));
        return LO.CreateFromToToRef(OO, DO, TO, MO)
      }
      static CreateFromToToRef(OO, DO, MO) {
        let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : SO.d.IdentityReadOnly;
        MO.origin.lF(OO);
        const HO = DO.subtractToRef(OO, MO.direction),
          IO = Math.sqrt(HO.x * HO.x + HO.y * HO.y + HO.z * HO.z);
        return MO.length = IO, MO.direction.normalize(), LO.TransformToRef(MO, TO, MO)
      }
      static Transform(OO, DO) {
        const MO = new LO(new SO.p(0, 0, 0), new SO.p(0, 0, 0));
        return LO.TransformToRef(OO, DO, MO), MO
      }
      static TransformToRef(OO, DO, MO) {
        SO.p.TransformCoordinatesToRef(OO.origin, DO, MO.origin), SO.p.TransformNormalToRef(OO.direction, DO, MO.direction), MO.length = OO.length, MO.epsilon = OO.epsilon;
        const TO = MO.direction,
          HO = TO.length();
        if (0 !== HO && 1 !== HO) {
          const OO = 1 / HO;
          TO.x *= OO, TO.y *= OO, TO.z *= OO, MO.length *= HO
        }
        return MO
      }
      unprojectRayToRef(OO, DO, MO, TO, HO, IO, uO) {
        const aO = SO.i.Matrix[0];
        HO.multiplyToRef(IO, aO), aO.multiplyToRef(uO, aO), aO.invert();
        const QO = kO.b.LastCreatedEngine,
          LO = SO.i.rK[0];
        LO.x = OO / MO * 2 - 1, LO.y = -(DO / TO * 2 - 1), LO.z = QO?.YF ? 1 : QO?.isNDCHalfZRange ? 0 : -1;
        const gO = SO.i.rK[1].EMO(LO.x, LO.y, 1 - 1e-8),
          zO = SO.i.rK[2],
          EO = SO.i.rK[3];
        SO.p.TransformCoordinatesToRef(LO, aO, zO), SO.p.TransformCoordinatesToRef(gO, aO, EO), this.origin.lF(zO), EO.subtractToRef(zO, this.direction), this.direction.normalize()
      }
    }

    function gO(OO, DO, MO, TO, SO) {
      let HO = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const IO = LO.Zero();
      return zO(OO, DO, MO, TO, IO, SO, HO), IO
    }

    function zO(OO, DO, MO, TO, HO, IO) {
      let uO = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        kO = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      const aO = OO.Dp();
      if (!IO && !(IO = OO.activeCamera) && !(IO = OO.cameraToUseForPointers)) return OO;
      const QO = IO.viewport,
        LO = aO.getRenderHeight(),
        {
          x: gO,
          y: zO,
          width: EO,
          height: PO
        } = QO.toGlobal(aO.getRenderWidth(), LO),
        xO = 1 / aO.getHardwareScalingLevel();
      return DO = DO * xO - gO, MO = MO * xO - (LO - zO - PO), HO.update(DO, MO, EO, PO, TO || SO.d.IdentityReadOnly, uO ? SO.d.IdentityReadOnly : IO.getViewMatrix(), IO.getProjectionMatrix(), kO), OO
    }

    function EO(OO, DO, MO, TO) {
      const SO = LO.Zero();
      return PO(OO, DO, MO, SO, TO), SO
    }

    function PO(OO, DO, MO, TO, HO) {
      if (!uO.d) return OO;
      const IO = OO.Dp();
      if (!HO && !(HO = OO.activeCamera) && !(HO = OO.cameraToUseForPointers)) throw new Error("Active camera not set");
      const kO = HO.viewport,
        aO = IO.getRenderHeight(),
        {
          x: QO,
          y: LO,
          width: gO,
          height: zO
        } = kO.toGlobal(IO.getRenderWidth(), aO),
        EO = SO.d.Identity(),
        PO = 1 / IO.getHardwareScalingLevel();
      return DO = DO * PO - QO, MO = MO * PO - (aO - LO - zO), TO.update(DO, MO, gO, zO, EO, EO, HO.getProjectionMatrix()), OO
    }

    function xO(OO, DO, MO, TO, SO, HO, IO, uO) {
      return XO(OO, MO, TO, DO(TO, MO.enableDistantPicking), SO, HO, IO, uO)
    }

    function XO(OO, DO, MO, TO, SO, HO, IO, uO) {
      const kO = DO.intersects(TO, SO, IO, HO, MO, uO);
      return kO && kO.hit ? !SO && null != OO && kO.distance >= OO.distance ? null : kO : null
    }

    function pO(OO, DO) {
      return "InstancedLinesMesh" === OO || "LinesMesh" === OO ? DO.intersectionThreshold : 0
    }

    function wO(OO) {
      const DO = OO.getClassName();
      if ("GreasedLineMesh" === DO) return {
        rawBoundingInfo: null,
        intersectionThreshold: 0
      };
      const MO = OO.rawBoundingInfo;
      return {
        rawBoundingInfo: MO,
        intersectionThreshold: MO ? pO(DO, OO) : 0
      }
    }

    function CO(OO, DO, MO, TO, SO) {
      const HO = OO(MO, DO.enableDistantPicking);
      return HO.intersectsSphere(TO.STO, SO) && HO.intersectsBox(TO.boundingBox, SO) ? HO : null
    }

    function ZO(OO, DO, MO, TO, HO, IO) {
      let kO = null;
      const aO = !!(OO.activeCameras && OO.activeCameras.length > 1 && OO.cameraToUseForPointers !== OO.activeCamera),
        LO = OO.cameraToUseForPointers || OO.activeCamera,
        gO = QO.internalPickerForMesh || xO,
        zO = gO === xO;
      for (let uO = 0; uO < OO.meshes.length; uO++) {
        const QO = OO.meshes[uO];
        if (MO) {
          if (!MO(QO, -1)) continue
        } else if (!QO.isEnabled() || !QO.isVisible || !QO.dW) continue;
        const EO = aO && QO.isWorldMatrixCameraDependent(),
          PO = QO.computeWorldMatrix(EO, LO);
        if (QO.hasThinInstances && QO.bTO) {
          const OO = gO(kO, DO, QO, PO, !0, !0, IO);
          if (OO) {
            if (HO) return OO;
            const {
              rawBoundingInfo: uO,
              intersectionThreshold: aO
            } = wO(QO), LO = QO._thinInstanceDataStorage.matrixData;
            if (LO) {
              const OO = SO.i.Matrix[0],
                EO = SO.i.Matrix[1],
                xO = Math.min(QO.OSO, LO.length >> 4);
              for (let pO = 0; pO < xO; pO++) {
                if (MO && !MO(QO, pO)) continue;
                SO.d.FromArrayToRef(LO, pO << 4, OO), OO.multiplyToRef(PO, EO);
                const xO = zO && uO ? CO(DO, QO, EO, uO, aO) : null;
                if (zO && uO && !xO) continue;
                const wO = zO && xO ? XO(kO, QO, EO, xO, TO, HO, IO, !0) : gO(kO, DO, QO, EO, TO, HO, IO, !0);
                if (wO && (kO = wO, kO.thinInstanceIndex = pO, TO)) return kO
              }
            }
          }
        } else {
          const OO = gO(kO, DO, QO, PO, TO, HO, IO);
          if (OO && (kO = OO, TO)) return kO
        }
      }
      return kO || new uO.d
    }

    function KO(OO, DO, MO, TO) {
      if (!uO.d) return null;
      const HO = [],
        IO = !!(OO.activeCameras && OO.activeCameras.length > 1 && OO.cameraToUseForPointers !== OO.activeCamera),
        kO = OO.cameraToUseForPointers || OO.activeCamera,
        aO = QO.internalPickerForMesh || xO,
        LO = aO === xO;
      for (let uO = 0; uO < OO.meshes.length; uO++) {
        const QO = OO.meshes[uO];
        if (MO) {
          if (!MO(QO, -1)) continue
        } else if (!QO.isEnabled() || !QO.isVisible || !QO.dW) continue;
        const gO = IO && QO.isWorldMatrixCameraDependent(),
          zO = QO.computeWorldMatrix(gO, kO);
        if (QO.hasThinInstances && QO.bTO) {
          if (aO(null, DO, QO, zO, !0, !0, TO)) {
            const {
              rawBoundingInfo: OO,
              intersectionThreshold: IO
            } = wO(QO), uO = QO._thinInstanceDataStorage.matrixData;
            if (uO) {
              const kO = SO.i.Matrix[0],
                gO = SO.i.Matrix[1],
                EO = Math.min(QO.OSO, uO.length >> 4);
              for (let PO = 0; PO < EO; PO++) {
                if (MO && !MO(QO, PO)) continue;
                SO.d.FromArrayToRef(uO, PO << 4, kO), kO.multiplyToRef(zO, gO);
                const EO = LO && OO ? CO(DO, QO, gO, OO, IO) : null;
                if (LO && OO && !EO) continue;
                const xO = LO && EO ? XO(null, QO, gO, EO, !1, !1, TO, !0) : aO(null, DO, QO, gO, !1, !1, TO, !0);
                xO && (xO.thinInstanceIndex = PO, HO.push(xO))
              }
            }
          }
        } else {
          const OO = aO(null, DO, QO, zO, !1, !1, TO);
          OO && HO.push(OO)
        }
      }
      return HO
    }

    function UO(OO, DO, MO, TO, HO, IO) {
      if (!uO.d) return null;
      const kO = ZO(OO, (TO => (OO._tempPickingRay || (OO._tempPickingRay = LO.Zero()), zO(OO, DO, MO, TO, OO._tempPickingRay, IO || null), OO._tempPickingRay)), TO, HO, !0);
      return kO && (kO.ray = gO(OO, DO, MO, SO.d.Identity(), IO || null)), kO
    }

    function sO(OO, DO, MO, TO, HO, IO, uO) {
      const kO = ZO(OO, ((TO, SO) => (OO._tempPickingRay || (OO._tempPickingRay = LO.Zero()), zO(OO, DO, MO, TO, OO._tempPickingRay, IO || null, !1, SO), OO._tempPickingRay)), TO, HO, !1, uO);
      return kO && (kO.ray = gO(OO, DO, MO, SO.d.Identity(), IO || null)), kO
    }

    function AO(OO, DO, MO, TO, HO) {
      const IO = ZO(OO, (MO => (OO._pickWithRayInverseMatrix || (OO._pickWithRayInverseMatrix = SO.d.Identity()), MO.invertToRef(OO._pickWithRayInverseMatrix), OO._cachedRayForTransform || (OO._cachedRayForTransform = LO.Zero()), LO.TransformToRef(DO, OO._pickWithRayInverseMatrix, OO._cachedRayForTransform), OO._cachedRayForTransform)), MO, TO, !1, HO);
      return IO && (IO.ray = DO), IO
    }

    function RO(OO, DO, MO, TO, SO, HO) {
      return KO(OO, (TO => gO(OO, DO, MO, TO, SO || null)), TO, HO)
    }

    function jO(OO, DO, MO, TO) {
      return KO(OO, (MO => (OO._pickWithRayInverseMatrix || (OO._pickWithRayInverseMatrix = SO.d.Identity()), MO.invertToRef(OO._pickWithRayInverseMatrix), OO._cachedRayForTransform || (OO._cachedRayForTransform = LO.Zero()), LO.TransformToRef(DO, OO._pickWithRayInverseMatrix, OO._cachedRayForTransform), OO._cachedRayForTransform)), MO, TO)
    }

    function eO(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        TO = arguments.length > 3 ? arguments[3] : void 0,
        HO = arguments.length > 4 ? arguments[4] : void 0;
      TO || (TO = OO.getWorldMatrix()), DO.length = MO, HO ? DO.origin.lF(HO) : DO.origin.lF(OO.position);
      const IO = SO.i.rK[2];
      IO.set(0, 0, OO._scene.useRightHandedSystem ? -1 : 1);
      const uO = SO.i.rK[3];
      return SO.p.TransformNormalToRef(IO, TO, uO), SO.p.NormalizeToRef(uO, DO.direction), DO
    }

    function yO(OO, DO) {
      DO && (DO.prototype.getForwardRay = function() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 100,
          DO = arguments.length > 1 ? arguments[1] : void 0,
          MO = arguments.length > 2 ? arguments[2] : void 0;
        return eO(this, new LO(SO.p.Zero(), SO.p.Zero(), OO), OO, DO, MO)
      }, DO.prototype.getForwardRayToRef = function(OO) {
        return eO(this, OO, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100, arguments.length > 2 ? arguments[2] : void 0, arguments.length > 3 ? arguments[3] : void 0)
      }), OO && (aO.c._IsPickingAvailable = !0, OO.prototype.createPickingRay = function(OO, DO, MO, TO) {
        return gO(this, OO, DO, MO, TO, arguments.length > 4 && void 0 !== arguments[4] && arguments[4])
      })
    }
    LO._TmpVector3 = (0, HO.b)(6, SO.p.Zero), LO._RayDistant = LO.Zero(), LO._Smallnum = 1e-8, LO._Rayl = 1e9
  },
  66348: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => HO.x
    });
    var TO = MO(43316),
      SO = MO(43461),
      HO = MO(66353);
    let IO = !1;
    IO || (IO = !0, (0, HO.b)(TO.f, SO.b), TO.f.prototype.createPickingRayToRef = function(OO, DO, MO, TO, SO) {
      let IO = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        uO = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, HO.j)(this, OO, DO, MO, TO, SO, IO, uO)
    }, TO.f.prototype.createPickingRayInCameraSpace = function(OO, DO, MO) {
      return (0, HO.h)(this, OO, DO, MO)
    }, TO.f.prototype.createPickingRayInCameraSpaceToRef = function(OO, DO, MO, TO) {
      return (0, HO.d)(this, OO, DO, MO, TO)
    }, TO.f.prototype.pickWithBoundingInfo = function(OO, DO, MO, TO, SO) {
      return (0, HO.q)(this, OO, DO, MO, TO, SO)
    }, TO.f.prototype.bg = function(OO, DO, MO, TO, SO, IO) {
      let uO = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, HO.w)(this, OO, DO, MO, TO, SO, IO, uO)
    }, TO.f.prototype.pickWithRay = function(OO, DO, MO, TO) {
      return (0, HO.t)(this, OO, DO, MO, TO)
    }, TO.f.prototype.multiPick = function(OO, DO, MO, TO, SO) {
      return (0, HO.m)(this, OO, DO, MO, TO, SO)
    }, TO.f.prototype.multiPickWithRay = function(OO, DO, MO) {
      return (0, HO.l)(this, OO, DO, MO)
    })
  },
  66397: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => TO
    });
    class TO {}
    TO.AUTOSAMPLERSUFFIX = "Sampler", TO.DISABLEUA = "#define DISABLE_UNIFORMITY_ANALYSIS", TO.ALPHA_DISABLE = 0, TO.ALPHA_ADD = 1, TO.ALPHA_COMBINE = 2, TO.ALPHA_SUBTRACT = 3, TO.ALPHA_MULTIPLY = 4, TO.ALPHA_MAXIMIZED = 5, TO.ALPHA_ONEONE = 6, TO.ALPHA_PREMULTIPLIED = 7, TO.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, TO.ALPHA_INTERPOLATE = 9, TO.ALPHA_SCREENMODE = 10, TO.ALPHA_ONEONE_ONEONE = 11, TO.ALPHA_ALPHATOCOLOR = 12, TO.ALPHA_REVERSEONEMINUS = 13, TO.ALPHA_SRC_DSTONEMINUSSRCALPHA = 14, TO.ALPHA_ONEONE_ONEZERO = 15, TO.ALPHA_EXCLUSION = 16, TO.ALPHA_LAYER_ACCUMULATE = 17, TO.ALPHA_MIN = 18, TO.ALPHA_MAX = 19, TO.ALPHA_DUAL_SRC0_ADD_SRC1xDST = 20, TO.ALPHA_REPLACE_COLOR = 21, TO.ALPHA_EQUATION_ADD = 0, TO.ALPHA_EQUATION_SUBSTRACT = 1, TO.ALPHA_EQUATION_REVERSE_SUBTRACT = 2, TO.ALPHA_EQUATION_MAX = 3, TO.ALPHA_EQUATION_MIN = 4, TO.ALPHA_EQUATION_DARKEN = 5, TO.DELAYLOADSTATE_NONE = 0, TO.DELAYLOADSTATE_LOADED = 1, TO.DELAYLOADSTATE_LOADING = 2, TO.DELAYLOADSTATE_NOTLOADED = 4, TO.NEVER = 512, TO.ALWAYS = 519, TO.LESS = 513, TO.EQUAL = 514, TO.LEQUAL = 515, TO.GREATER = 516, TO.GEQUAL = 518, TO.NOTEQUAL = 517, TO.KEEP = 7680, TO.ZERO = 0, TO.REPLACE = 7681, TO.INCR = 7682, TO.DECR = 7683, TO.INVERT = 5386, TO.INCR_WRAP = 34055, TO.DECR_WRAP = 34056, TO.TEXTURE_CLAMP_ADDRESSMODE = 0, TO.TEXTURE_WRAP_ADDRESSMODE = 1, TO.TEXTURE_MIRROR_ADDRESSMODE = 2, TO.TEXTURE_REPETITION_NONE = 0, TO.TEXTURE_REPETITION_NOISE_BLEND = 1, TO.TEXTURE_REPETITION_HEX_TILING = 2, TO.TEXTURE_REPETITION_TILE_RANDOMIZATION = 3, TO.TEXTURE_REPETITION_VORONOI_BOMBING = 4, TO.TEXTURE_CREATIONFLAG_STORAGE = 1, TO.TEXTUREFORMAT_ALPHA = 0, TO.TEXTUREFORMAT_LUMINANCE = 1, TO.TEXTUREFORMAT_LUMINANCE_ALPHA = 2, TO.TEXTUREFORMAT_RGB = 4, TO.TEXTUREFORMAT_RGBA = 5, TO.TEXTUREFORMAT_RED = 6, TO.TEXTUREFORMAT_R = 6, TO.TEXTUREFORMAT_R16_UNORM = 33322, TO.TEXTUREFORMAT_RG16_UNORM = 33324, TO.TEXTUREFORMAT_RGB16_UNORM = 32852, TO.TEXTUREFORMAT_RGBA16_UNORM = 32859, TO.TEXTUREFORMAT_R16_SNORM = 36760, TO.TEXTUREFORMAT_RG16_SNORM = 36761, TO.TEXTUREFORMAT_RGB16_SNORM = 36762, TO.TEXTUREFORMAT_RGBA16_SNORM = 36763, TO.TEXTUREFORMAT_RG = 7, TO.TEXTUREFORMAT_RED_INTEGER = 8, TO.TEXTUREFORMAT_R_INTEGER = 8, TO.TEXTUREFORMAT_RG_INTEGER = 9, TO.TEXTUREFORMAT_RGB_INTEGER = 10, TO.TEXTUREFORMAT_RGBA_INTEGER = 11, TO.TEXTUREFORMAT_BGRA = 12, TO.TEXTUREFORMAT_DEPTH24_STENCIL8 = 13, TO.TEXTUREFORMAT_DEPTH32_FLOAT = 14, TO.TEXTUREFORMAT_DEPTH16 = 15, TO.TEXTUREFORMAT_DEPTH24 = 16, TO.TEXTUREFORMAT_DEPTH24UNORM_STENCIL8 = 17, TO.TEXTUREFORMAT_DEPTH32FLOAT_STENCIL8 = 18, TO.TEXTUREFORMAT_STENCIL8 = 19, TO.TEXTUREFORMAT_UNDEFINED = 4294967295, TO.TEXTUREFORMAT_COMPRESSED_RGBA_BPTC_UNORM = 36492, TO.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_BPTC_UNORM = 36493, TO.TEXTUREFORMAT_COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT = 36495, TO.TEXTUREFORMAT_COMPRESSED_RGB_BPTC_SIGNED_FLOAT = 36494, TO.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT5 = 33779, TO.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT = 35919, TO.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT3 = 33778, TO.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT = 35918, TO.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT1 = 33777, TO.TEXTUREFORMAT_COMPRESSED_RGB_S3TC_DXT1 = 33776, TO.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT = 35917, TO.TEXTUREFORMAT_COMPRESSED_SRGB_S3TC_DXT1_EXT = 35916, TO.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_4x4 = 37808, TO.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_5x4 = 37809, TO.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_5x5 = 37810, TO.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_6x5 = 37811, TO.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_6x6 = 37812, TO.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x5 = 37813, TO.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x6 = 37814, TO.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x8 = 37815, TO.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x5 = 37816, TO.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x6 = 37817, TO.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x8 = 37818, TO.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x10 = 37819, TO.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_12x10 = 37820, TO.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_12x12 = 37821, TO.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR = 37840, TO.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR = 37841, TO.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR = 37842, TO.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR = 37843, TO.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR = 37844, TO.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR = 37845, TO.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR = 37846, TO.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR = 37847, TO.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR = 37848, TO.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR = 37849, TO.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR = 37850, TO.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR = 37851, TO.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR = 37852, TO.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR = 37853, TO.TEXTUREFORMAT_COMPRESSED_RGB_ETC1_WEBGL = 36196, TO.TEXTUREFORMAT_COMPRESSED_RGB8_ETC2 = 37492, TO.TEXTUREFORMAT_COMPRESSED_SRGB8_ETC2 = 37493, TO.TEXTUREFORMAT_COMPRESSED_RGB8_PUNCHTHROUGH_ALPHA1_ETC2 = 37494, TO.TEXTUREFORMAT_COMPRESSED_SRGB8_PUNCHTHROUGH_ALPHA1_ETC2 = 37495, TO.TEXTUREFORMAT_COMPRESSED_RGBA8_ETC2_EAC = 37496, TO.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ETC2_EAC = 37497, TO.TEXTURETYPE_UNSIGNED_BYTE = 0, TO.TEXTURETYPE_UNSIGNED_INT = 0, TO.TEXTURETYPE_FLOAT = 1, TO.TEXTURETYPE_HALF_FLOAT = 2, TO.TEXTURETYPE_BYTE = 3, TO.TEXTURETYPE_SHORT = 4, TO.TEXTURETYPE_UNSIGNED_SHORT = 5, TO.TEXTURETYPE_INT = 6, TO.TEXTURETYPE_UNSIGNED_INTEGER = 7, TO.TEXTURETYPE_UNSIGNED_SHORT_4_4_4_4 = 8, TO.TEXTURETYPE_UNSIGNED_SHORT_5_5_5_1 = 9, TO.TEXTURETYPE_UNSIGNED_SHORT_5_6_5 = 10, TO.TEXTURETYPE_UNSIGNED_INT_2_10_10_10_REV = 11, TO.TEXTURETYPE_UNSIGNED_INT_24_8 = 12, TO.TEXTURETYPE_UNSIGNED_INT_10F_11F_11F_REV = 13, TO.TEXTURETYPE_UNSIGNED_INT_5_9_9_9_REV = 14, TO.TEXTURETYPE_FLOAT_32_UNSIGNED_INT_24_8_REV = 15, TO.TEXTURETYPE_UNDEFINED = 16, TO.TEXTURE_2D = 3553, TO.TEXTURE_2D_ARRAY = 35866, TO.TEXTURE_CUBE_MAP = 34067, TO.TEXTURE_CUBE_MAP_ARRAY = 3735928559, TO.TEXTURE_3D = 32879, TO.TEXTURE_NEAREST_SAMPLINGMODE = 1, TO.TEXTURE_NEAREST_NEAREST = 1, TO.TEXTURE_BILINEAR_SAMPLINGMODE = 2, TO.TEXTURE_LINEAR_LINEAR = 2, TO.TEXTURE_TRILINEAR_SAMPLINGMODE = 3, TO.TEXTURE_LINEAR_LINEAR_MIPLINEAR = 3, TO.TEXTURE_NEAREST_NEAREST_MIPNEAREST = 4, TO.TEXTURE_NEAREST_LINEAR_MIPNEAREST = 5, TO.TEXTURE_NEAREST_LINEAR_MIPLINEAR = 6, TO.TEXTURE_NEAREST_LINEAR = 7, TO.TEXTURE_NEAREST_NEAREST_MIPLINEAR = 8, TO.TEXTURE_LINEAR_NEAREST_MIPNEAREST = 9, TO.TEXTURE_LINEAR_NEAREST_MIPLINEAR = 10, TO.TEXTURE_LINEAR_LINEAR_MIPNEAREST = 11, TO.TEXTURE_LINEAR_NEAREST = 12, TO.TEXTURE_EXPLICIT_MODE = 0, TO.TEXTURE_SPHERICAL_MODE = 1, TO.TEXTURE_PLANAR_MODE = 2, TO.TEXTURE_CUBIC_MODE = 3, TO.TEXTURE_PROJECTION_MODE = 4, TO.TEXTURE_SKYBOX_MODE = 5, TO.TEXTURE_INVCUBIC_MODE = 6, TO.TEXTURE_EQUIRECTANGULAR_MODE = 7, TO.TEXTURE_FIXED_EQUIRECTANGULAR_MODE = 8, TO.TEXTURE_FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, TO.TEXTURE_FILTERING_QUALITY_OFFLINE = 4096, TO.TEXTURE_FILTERING_QUALITY_HIGH = 64, TO.TEXTURE_FILTERING_QUALITY_MEDIUM = 16, TO.TEXTURE_FILTERING_QUALITY_LOW = 8, TO.SCALEMODE_FLOOR = 1, TO.SCALEMODE_NEAREST = 2, TO.SCALEMODE_CEILING = 3, TO.MATERIAL_TextureDirtyFlag = 1, TO.MATERIAL_LightDirtyFlag = 2, TO.MATERIAL_FresnelDirtyFlag = 4, TO.MATERIAL_AttributesDirtyFlag = 8, TO.MATERIAL_MiscDirtyFlag = 16, TO.MATERIAL_PrePassDirtyFlag = 32, TO.MATERIAL_ImageProcessingDirtyFlag = 64, TO.MATERIAL_AllDirtyFlag = 127, TO.MATERIAL_TriangleFillMode = 0, TO.MATERIAL_WireFrameFillMode = 1, TO.MATERIAL_PointFillMode = 2, TO.MATERIAL_PointListDrawMode = 3, TO.MATERIAL_LineListDrawMode = 4, TO.MATERIAL_LineLoopDrawMode = 5, TO.MATERIAL_LineStripDrawMode = 6, TO.MATERIAL_TriangleStripDrawMode = 7, TO.MATERIAL_TriangleFanDrawMode = 8, TO.MATERIAL_ClockWiseSideOrientation = 0, TO.MATERIAL_CounterClockWiseSideOrientation = 1, TO.MATERIAL_DIFFUSE_MODEL_E_OREN_NAYAR = 0, TO.MATERIAL_DIFFUSE_MODEL_BURLEY = 1, TO.MATERIAL_DIFFUSE_MODEL_LAMBERT = 2, TO.MATERIAL_DIFFUSE_MODEL_LEGACY = 3, TO.MATERIAL_DIELECTRIC_SPECULAR_MODEL_GLTF = 0, TO.MATERIAL_DIELECTRIC_SPECULAR_MODEL_OPENPBR = 1, TO.MATERIAL_CONDUCTOR_SPECULAR_MODEL_GLTF = 0, TO.MATERIAL_CONDUCTOR_SPECULAR_MODEL_OPENPBR = 1, TO.ACTION_NothingTrigger = 0, TO.ACTION_OnPickTrigger = 1, TO.ACTION_OnLeftPickTrigger = 2, TO.ACTION_OnRightPickTrigger = 3, TO.ACTION_OnCenterPickTrigger = 4, TO.ACTION_OnPickDownTrigger = 5, TO.ACTION_OnDoublePickTrigger = 6, TO.ACTION_OnPickUpTrigger = 7, TO.ACTION_OnPickOutTrigger = 16, TO.ACTION_OnLongPressTrigger = 8, TO.ACTION_OnPointerOverTrigger = 9, TO.ACTION_OnPointerOutTrigger = 10, TO.ACTION_OnEveryFrameTrigger = 11, TO.ACTION_OnIntersectionEnterTrigger = 12, TO.ACTION_OnIntersectionExitTrigger = 13, TO.ACTION_OnKeyDownTrigger = 14, TO.ACTION_OnKeyUpTrigger = 15, TO.PARTICLES_BILLBOARDMODE_Y = 2, TO.PARTICLES_BILLBOARDMODE_ALL = 7, TO.PARTICLES_BILLBOARDMODE_STRETCHED = 8, TO.PARTICLES_BILLBOARDMODE_STRETCHED_LOCAL = 9, TO.MESHES_CULLINGSTRATEGY_STANDARD = 0, TO.MESHES_CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY = 1, TO.MESHES_CULLINGSTRATEGY_OPTIMISTIC_INCLUSION = 2, TO.MESHES_CULLINGSTRATEGY_OPTIMISTIC_INCLUSION_THEN_BSPHERE_ONLY = 3, TO.SCENELOADER_NO_LOGGING = 0, TO.SCENELOADER_MINIMAL_LOGGING = 1, TO.SCENELOADER_SUMMARY_LOGGING = 2, TO.SCENELOADER_DETAILED_LOGGING = 3, TO.PREPASS_IRRADIANCE_LEGACY_TEXTURE_TYPE = 0, TO.PREPASS_POSITION_TEXTURE_TYPE = 1, TO.PREPASS_VELOCITY_TEXTURE_TYPE = 2, TO.PREPASS_REFLECTIVITY_TEXTURE_TYPE = 3, TO.PREPASS_COLOR_TEXTURE_TYPE = 4, TO.PREPASS_DEPTH_TEXTURE_TYPE = 5, TO.PREPASS_NORMAL_TEXTURE_TYPE = 6, TO.PREPASS_ALBEDO_SQRT_TEXTURE_TYPE = 7, TO.PREPASS_WORLD_NORMAL_TEXTURE_TYPE = 8, TO.PREPASS_LOCAL_POSITION_TEXTURE_TYPE = 9, TO.PREPASS_SCREENSPACE_DEPTH_TEXTURE_TYPE = 10, TO.PREPASS_VELOCITY_LINEAR_TEXTURE_TYPE = 11, TO.PREPASS_ALBEDO_TEXTURE_TYPE = 12, TO.PREPASS_NORMALIZED_VIEW_DEPTH_TEXTURE_TYPE = 13, TO.PREPASS_IRRADIANCE_TEXTURE_TYPE = 14, TO.PREPASS_OBJECT_ID_TEXTURE_TYPE = 15, TO.PREPASS_MESH_BLEND_TAG_TEXTURE_TYPE = 16, TO.BUFFER_CREATIONFLAG_READ = 1, TO.BUFFER_CREATIONFLAG_WRITE = 2, TO.BUFFER_CREATIONFLAG_READWRITE = 3, TO.BUFFER_CREATIONFLAG_UNIFORM = 4, TO.BUFFER_CREATIONFLAG_VERTEX = 8, TO.BUFFER_CREATIONFLAG_INDEX = 16, TO.BUFFER_CREATIONFLAG_STORAGE = 32, TO.BUFFER_CREATIONFLAG_INDIRECT = 64, TO.RENDERPASS_MAIN = 0, TO.INPUT_ALT_KEY = 18, TO.INPUT_CTRL_KEY = 17, TO.INPUT_META_KEY1 = 91, TO.INPUT_META_KEY2 = 92, TO.INPUT_META_KEY3 = 93, TO.INPUT_SHIFT_KEY = 16, TO.SNAPSHOTRENDERING_STANDARD = 0, TO.SNAPSHOTRENDERING_FAST = 1, TO.PERSPECTIVE_CAMERA = 0, TO.ORTHOGRAPHIC_CAMERA = 1, TO.FOVMODE_VERTICAL_FIXED = 0, TO.FOVMODE_HORIZONTAL_FIXED = 1, TO.RIG_MODE_NONE = 0, TO.RIG_MODE_STEREOSCOPIC_ANAGLYPH = 10, TO.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL = 11, TO.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED = 12, TO.RIG_MODE_STEREOSCOPIC_OVERUNDER = 13, TO.RIG_MODE_STEREOSCOPIC_INTERLACED = 14, TO.RIG_MODE_VR = 20, TO.RIG_MODE_CUSTOM = 22, TO.MAX_SUPPORTED_UV_SETS = 6, TO.GL_ALPHA_EQUATION_ADD = 32774, TO.GL_ALPHA_EQUATION_MIN = 32775, TO.GL_ALPHA_EQUATION_MAX = 32776, TO.GL_ALPHA_EQUATION_SUBTRACT = 32778, TO.GL_ALPHA_EQUATION_REVERSE_SUBTRACT = 32779, TO.GL_ALPHA_FUNCTION_SRC = 768, TO.GL_ALPHA_FUNCTION_ONE_MINUS_SRC_COLOR = 769, TO.GL_ALPHA_FUNCTION_SRC_ALPHA = 770, TO.GL_ALPHA_FUNCTION_ONE_MINUS_SRC_ALPHA = 771, TO.GL_ALPHA_FUNCTION_DST_ALPHA = 772, TO.GL_ALPHA_FUNCTION_ONE_MINUS_DST_ALPHA = 773, TO.GL_ALPHA_FUNCTION_DST_COLOR = 774, TO.GL_ALPHA_FUNCTION_ONE_MINUS_DST_COLOR = 775, TO.GL_ALPHA_FUNCTION_SRC_ALPHA_SATURATED = 776, TO.GL_ALPHA_FUNCTION_CONSTANT_COLOR = 32769, TO.GL_ALPHA_FUNCTION_ONE_MINUS_CONSTANT_COLOR = 32770, TO.GL_ALPHA_FUNCTION_CONSTANT_ALPHA = 32771, TO.GL_ALPHA_FUNCTION_ONE_MINUS_CONSTANT_ALPHA = 32772, TO.GL_ALPHA_FUNCTION_SRC1_COLOR = 35065, TO.GL_ALPHA_FUNCTION_ONE_MINUS_SRC1_COLOR = 35066, TO.GL_ALPHA_FUNCTION_SRC1_ALPHA = 34185, TO.GL_ALPHA_FUNCTION_ONE_MINUS_SRC1_ALPHA = 35067, TO.SnippetUrl = "https://snippet.babylonjs.com", TO.FOGMODE_NONE = 0, TO.FOGMODE_EXP = 1, TO.FOGMODE_EXP2 = 2, TO.FOGMODE_LINEAR = 3, TO.BYTE = 5120, TO.UNSIGNED_BYTE = 5121, TO.SHORT = 5122, TO.UNSIGNED_SHORT = 5123, TO.INT = 5124, TO.UNSIGNED_INT = 5125, TO.FLOAT = 5126, TO.HALF_FLOAT = 5131, TO.PositionKind = "position", TO.NormalKind = "normal", TO.TangentKind = "tangent", TO.UVKind = "uv", TO.UV2Kind = "uv2", TO.UV3Kind = "uv3", TO.UV4Kind = "uv4", TO.UV5Kind = "uv5", TO.UV6Kind = "uv6", TO.ColorKind = "color", TO.ColorInstanceKind = "instanceColor", TO.MatricesIndicesKind = "matricesIndices", TO.MatricesWeightsKind = "matricesWeights", TO.MatricesIndicesExtraKind = "matricesIndicesExtra", TO.MatricesWeightsExtraKind = "matricesWeightsExtra", TO.ANIMATIONTYPE_FLOAT = 0, TO.ANIMATIONTYPE_VECTOR3 = 1, TO.ANIMATIONTYPE_QUATERNION = 2, TO.ANIMATIONTYPE_MATRIX = 3, TO.ANIMATIONTYPE_COLOR3 = 4, TO.ANIMATIONTYPE_COLOR4 = 7, TO.ANIMATIONTYPE_VECTOR2 = 5, TO.ANIMATIONTYPE_SIZE = 6, TO.ShadowMinZ = 0, TO.ShadowMaxZ = 1e4, TO.OUTLINELAYER_SAMPLING_TRIDIRECTIONAL = 0, TO.OUTLINELAYER_SAMPLING_OCTADIRECTIONAL = 1
  },
  66355: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => LO
    });
    var TO = MO(43223),
      SO = MO(43227),
      HO = MO(43183),
      IO = MO(43505),
      uO = MO(43477);
    let kO = (() => {
      var OO;
      let DO, MO, kO, aO, QO = IO.e,
        LO = [];
      return OO = class extends QO {
        constructor() {
          super(...arguments), this._position = (0, TO.m)(this, LO), this._needProjectionMatrixCompute = !0, this._viewMatrix = HO.d.Identity(), this._projectionMatrix = HO.d.Identity()
        }
        _setPosition(OO) {
          this._position = OO
        }
        get position() {
          return this._position
        }
        set position(OO) {
          this._setPosition(OO)
        }
        _setDirection(OO) {
          this._direction = OO
        }
        get direction() {
          return this._direction
        }
        set direction(OO) {
          this._setDirection(OO)
        }
        get shadowMinZ() {
          return this._shadowMinZ
        }
        set shadowMinZ(OO) {
          this._shadowMinZ = OO, this.forceProjectionMatrixCompute()
        }
        get shadowMaxZ() {
          return this._shadowMaxZ
        }
        set shadowMaxZ(OO) {
          this._shadowMaxZ = OO, this.forceProjectionMatrixCompute()
        }
        computeTransformedInformation() {
          return !(!this.parent || !this.parent.getWorldMatrix) && (this.transformedPosition || (this.transformedPosition = HO.p.Zero()), HO.p.TransformCoordinatesToRef(this.position, this.parent.getWorldMatrix(), this.transformedPosition), this.direction && (this.transformedDirection || (this.transformedDirection = HO.p.Zero()), HO.p.TransformNormalToRef(this.direction, this.parent.getWorldMatrix(), this.transformedDirection)), !0)
        }
        getDepthScale() {
          return 50
        }
        getShadowDirection(OO) {
          return this.transformedDirection ? this.transformedDirection : this.direction
        }
        getAbsolutePosition() {
          return this.transformedPosition ? this.transformedPosition : this.position
        }
        setDirectionToTarget(OO) {
          return this.direction = HO.p.Normalize(OO.subtract(this.position)), this.direction
        }
        getRotation() {
          this.direction.normalize();
          const OO = HO.p.Cross(this.direction, uO.e.Y),
            DO = HO.p.Cross(OO, this.direction);
          return HO.p.RotationFromAxis(OO, DO, this.direction)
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
          super._initCache(), this._cache.position = HO.p.Zero()
        }
        _isSynchronized() {
          return !!this._cache.position.equals(this.position)
        }
        computeWorldMatrix(OO) {
          return !OO && this.isSynchronized() ? (this._currentRenderId = this.iG().getRenderId(), this._worldMatrix) : (this._updateCache(), this._cache.position.lF(this.position), this._worldMatrix || (this._worldMatrix = HO.d.Identity()), HO.d.TranslationToRef(this.position.x, this.position.y, this.position.z, this._worldMatrix), this.parent && this.parent.getWorldMatrix && (this._worldMatrix.multiplyToRef(this.parent.getWorldMatrix(), this._worldMatrix), this._markSyncedWithParent()), this._worldMatrixDeterminantIsDirty = !0, this._worldMatrix)
        }
        getDepthMinZ(OO) {
          return void 0 !== this.shadowMinZ ? this.shadowMinZ : OO?.minZ || 0
        }
        getDepthMaxZ(OO) {
          return void 0 !== this.shadowMaxZ ? this.shadowMaxZ : OO?.maxZ || 1e4
        }
        setShadowProjectionMatrix(OO, DO, MO) {
          return this.customProjectionMatrixBuilder ? this.customProjectionMatrixBuilder(DO, MO, OO) : this._setDefaultShadowProjectionMatrix(OO, DO, MO), this
        }
        _syncParentEnabledState() {
          super._syncParentEnabledState(), this.parent && this.parent.getWorldMatrix || (this.transformedPosition = null, this.transformedDirection = null)
        }
        getViewMatrix(OO) {
          const DO = HO.i.rK[0];
          let MO = this.position;
          this.computeTransformedInformation() && (MO = this.transformedPosition), HO.p.NormalizeToRef(this.getShadowDirection(OO), DO), 1 === Math.abs(HO.p.Dot(DO, HO.p.Up())) && (DO.z = 1e-13);
          const TO = HO.i.rK[1];
          return MO.addToRef(DO, TO), HO.d.LookAtLHToRef(MO, TO, HO.p.Up(), this._viewMatrix), this._viewMatrix
        }
        getProjectionMatrix(OO, DO) {
          return this.setShadowProjectionMatrix(this._projectionMatrix, OO ?? this._viewMatrix, DO ?? []), this._projectionMatrix
        }
      }, (() => {
        const HO = "function" === typeof Symbol && Symbol.metadata ? Object.create(QO[Symbol.metadata] ?? null) : void 0;
        DO = [(0, SO.I)()], MO = [(0, SO.I)()], kO = [(0, SO.J)()], aO = [(0, SO.J)()], (0, TO.j)(OO, null, DO, {
          kind: "getter",
          name: "position",
          static: !1,
          private: !1,
          access: {
            has: OO => "position" in OO,
            get: OO => OO.position
          },
          metadata: HO
        }, null, LO), (0, TO.j)(OO, null, MO, {
          kind: "getter",
          name: "direction",
          static: !1,
          private: !1,
          access: {
            has: OO => "direction" in OO,
            get: OO => OO.direction
          },
          metadata: HO
        }, null, LO), (0, TO.j)(OO, null, kO, {
          kind: "getter",
          name: "shadowMinZ",
          static: !1,
          private: !1,
          access: {
            has: OO => "shadowMinZ" in OO,
            get: OO => OO.shadowMinZ
          },
          metadata: HO
        }, null, LO), (0, TO.j)(OO, null, aO, {
          kind: "getter",
          name: "shadowMaxZ",
          static: !1,
          private: !1,
          access: {
            has: OO => "shadowMaxZ" in OO,
            get: OO => OO.shadowMaxZ
          },
          metadata: HO
        }, null, LO), HO && Object.defineProperty(OO, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: HO
        })
      })(), OO
    })();
    var aO = MO(43467),
      QO = MO(43214);
    let LO = (() => {
        var OO;
        let DO, MO, uO, aO, QO, LO, gO, zO, EO = kO,
          PO = [],
          xO = [],
          XO = [],
          pO = [],
          wO = [],
          CO = [],
          ZO = [],
          KO = [],
          UO = [],
          sO = [],
          AO = [],
          RO = [],
          jO = [];
        return OO = class extends EO {
          get shadowFrustumSize() {
            return this._shadowFrustumSize
          }
          set shadowFrustumSize(OO) {
            this._shadowFrustumSize = OO, this.forceProjectionMatrixCompute()
          }
          get shadowOrthoScale() {
            return this._shadowOrthoScale
          }
          set shadowOrthoScale(OO) {
            this._shadowOrthoScale = OO, this.forceProjectionMatrixCompute()
          }
          get orthoLeft() {
            return this._orthoLeft
          }
          set orthoLeft(OO) {
            this._orthoLeft = OO
          }
          get orthoRight() {
            return this._orthoRight
          }
          set orthoRight(OO) {
            this._orthoRight = OO
          }
          get orthoTop() {
            return this._orthoTop
          }
          set orthoTop(OO) {
            this._orthoTop = OO
          }
          get orthoBottom() {
            return this._orthoBottom
          }
          set orthoBottom(OO) {
            this._orthoBottom = OO
          }
          constructor(OO, DO, MO, SO) {
            super(OO, MO, SO), this._shadowFrustumSize = ((0, TO.m)(this, PO), 0), this._shadowOrthoScale = .1, this.autoUpdateExtends = (0, TO.m)(this, xO, !0), this.autoCalcShadowZBounds = ((0, TO.m)(this, XO), (0, TO.m)(this, pO, !1)), this._orthoLeft = ((0, TO.m)(this, wO), (0, TO.m)(this, CO, Number.MAX_VALUE)), this._orthoRight = ((0, TO.m)(this, ZO), (0, TO.m)(this, KO, Number.MIN_VALUE)), this._orthoTop = ((0, TO.m)(this, UO), (0, TO.m)(this, sO, Number.MIN_VALUE)), this._orthoBottom = ((0, TO.m)(this, AO), (0, TO.m)(this, RO, Number.MAX_VALUE)), (0, TO.m)(this, jO), this.position = DO.scale(-1), this.direction = DO
          }
          getClassName() {
            return "DirectionalLight"
          }
          getTypeID() {
            return IO.e.LIGHTTYPEID_DIRECTIONALLIGHT
          }
          _setDefaultShadowProjectionMatrix(OO, DO, MO) {
            this.shadowFrustumSize > 0 ? this._setDefaultFixedFrustumShadowProjectionMatrix(OO) : this._setDefaultAutoExtendShadowProjectionMatrix(OO, DO, MO)
          }
          _setDefaultFixedFrustumShadowProjectionMatrix(OO) {
            const DO = this.iG().activeCamera;
            HO.d.OrthoLHToRef(this.shadowFrustumSize, this.shadowFrustumSize, void 0 !== this.shadowMinZ ? this.shadowMinZ : DO ? DO.minZ : 0, void 0 !== this.shadowMaxZ ? this.shadowMaxZ : DO ? DO.maxZ : 1e4, OO, this.iG().Dp().isNDCHalfZRange)
          }
          _setDefaultAutoExtendShadowProjectionMatrix(OO, DO, MO) {
            const TO = this.iG().activeCamera;
            if (this.autoUpdateExtends || this._orthoLeft === Number.MAX_VALUE) {
              const OO = HO.p.Zero();
              this._orthoLeft = Number.MAX_VALUE, this._orthoRight = -Number.MAX_VALUE, this._orthoTop = -Number.MAX_VALUE, this._orthoBottom = Number.MAX_VALUE;
              let TO = Number.MAX_VALUE,
                SO = -Number.MAX_VALUE;
              for (let IO = 0; IO < MO.length; IO++) {
                const uO = MO[IO];
                if (!uO) continue;
                const kO = uO.YG().boundingBox;
                for (let MO = 0; MO < kO.vectorsWorld.length; MO++) HO.p.TransformCoordinatesToRef(kO.vectorsWorld[MO], DO, OO), OO.x < this._orthoLeft && (this._orthoLeft = OO.x), OO.y < this._orthoBottom && (this._orthoBottom = OO.y), OO.x > this._orthoRight && (this._orthoRight = OO.x), OO.y > this._orthoTop && (this._orthoTop = OO.y), this.autoCalcShadowZBounds && (OO.z < TO && (TO = OO.z), OO.z > SO && (SO = OO.z))
              }
              this.autoCalcShadowZBounds && (this._shadowMinZ = TO, this._shadowMaxZ = SO)
            }
            const SO = this._orthoRight - this._orthoLeft,
              IO = this._orthoTop - this._orthoBottom,
              uO = void 0 !== this.shadowMinZ ? this.shadowMinZ : TO?.minZ || 0,
              kO = void 0 !== this.shadowMaxZ ? this.shadowMaxZ : TO?.maxZ || 1e4,
              aO = this.iG().Dp().YF;
            HO.d.OrthoOffCenterLHToRef(this._orthoLeft - SO * this.shadowOrthoScale, this._orthoRight + SO * this.shadowOrthoScale, this._orthoBottom - IO * this.shadowOrthoScale, this._orthoTop + IO * this.shadowOrthoScale, aO ? kO : uO, aO ? uO : kO, OO, this.iG().Dp().isNDCHalfZRange)
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          transferToEffect(OO, DO) {
            return this.computeTransformedInformation() ? (this._uniformBuffer.updateFloat4("vLightData", this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z, 1, DO), this) : (this._uniformBuffer.updateFloat4("vLightData", this.direction.x, this.direction.y, this.direction.z, 1, DO), this)
          }
          transferToNodeMaterialEffect(OO, DO) {
            return this.computeTransformedInformation() ? (OO.setFloat3(DO, this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z), this) : (OO.setFloat3(DO, this.direction.x, this.direction.y, this.direction.z), this)
          }
          getDepthMinZ(OO) {
            const DO = this._scene.Dp();
            return !DO.YF && DO.isNDCHalfZRange ? 0 : 1
          }
          getDepthMaxZ(OO) {
            const DO = this._scene.Dp();
            return DO.YF && DO.isNDCHalfZRange ? 0 : 1
          }
          prepareLightSpecificDefines(OO, DO) {
            OO["DIRLIGHT" + DO] = !0
          }
        }, (() => {
          const HO = "function" === typeof Symbol && Symbol.metadata ? Object.create(EO[Symbol.metadata] ?? null) : void 0;
          DO = [(0, SO.J)()], MO = [(0, SO.J)()], uO = [(0, SO.J)()], aO = [(0, SO.J)()], QO = [(0, SO.J)("orthoLeft")], LO = [(0, SO.J)("orthoRight")], gO = [(0, SO.J)("orthoTop")], zO = [(0, SO.J)("orthoBottom")], (0, TO.j)(OO, null, DO, {
            kind: "getter",
            name: "shadowFrustumSize",
            static: !1,
            private: !1,
            access: {
              has: OO => "shadowFrustumSize" in OO,
              get: OO => OO.shadowFrustumSize
            },
            metadata: HO
          }, null, PO), (0, TO.j)(OO, null, MO, {
            kind: "getter",
            name: "shadowOrthoScale",
            static: !1,
            private: !1,
            access: {
              has: OO => "shadowOrthoScale" in OO,
              get: OO => OO.shadowOrthoScale
            },
            metadata: HO
          }, null, PO), (0, TO.j)(null, null, uO, {
            kind: "field",
            name: "autoUpdateExtends",
            static: !1,
            private: !1,
            access: {
              has: OO => "autoUpdateExtends" in OO,
              get: OO => OO.autoUpdateExtends,
              set: (OO, DO) => {
                OO.autoUpdateExtends = DO
              }
            },
            metadata: HO
          }, xO, XO), (0, TO.j)(null, null, aO, {
            kind: "field",
            name: "autoCalcShadowZBounds",
            static: !1,
            private: !1,
            access: {
              has: OO => "autoCalcShadowZBounds" in OO,
              get: OO => OO.autoCalcShadowZBounds,
              set: (OO, DO) => {
                OO.autoCalcShadowZBounds = DO
              }
            },
            metadata: HO
          }, pO, wO), (0, TO.j)(null, null, QO, {
            kind: "field",
            name: "_orthoLeft",
            static: !1,
            private: !1,
            access: {
              has: OO => "_orthoLeft" in OO,
              get: OO => OO._orthoLeft,
              set: (OO, DO) => {
                OO._orthoLeft = DO
              }
            },
            metadata: HO
          }, CO, ZO), (0, TO.j)(null, null, LO, {
            kind: "field",
            name: "_orthoRight",
            static: !1,
            private: !1,
            access: {
              has: OO => "_orthoRight" in OO,
              get: OO => OO._orthoRight,
              set: (OO, DO) => {
                OO._orthoRight = DO
              }
            },
            metadata: HO
          }, KO, UO), (0, TO.j)(null, null, gO, {
            kind: "field",
            name: "_orthoTop",
            static: !1,
            private: !1,
            access: {
              has: OO => "_orthoTop" in OO,
              get: OO => OO._orthoTop,
              set: (OO, DO) => {
                OO._orthoTop = DO
              }
            },
            metadata: HO
          }, sO, AO), (0, TO.j)(null, null, zO, {
            kind: "field",
            name: "_orthoBottom",
            static: !1,
            private: !1,
            access: {
              has: OO => "_orthoBottom" in OO,
              get: OO => OO._orthoBottom,
              set: (OO, DO) => {
                OO._orthoBottom = DO
              }
            },
            metadata: HO
          }, RO, jO), HO && Object.defineProperty(OO, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: HO
          })
        })(), OO
      })(),
      gO = !1;
    gO || (gO = !0, aO.d.AddNodeConstructor("Light_Type_1", ((OO, DO) => () => new LO(OO, HO.p.Zero(), DO))), (0, QO.d)("BABYLON.DirectionalLight", LO))
  },
  66386: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => SO
    });
    var TO = MO(45678);
    class SO extends TO.g {
      constructor(OO, DO, MO, SO, HO) {
        let IO = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          uO = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          kO = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3,
          aO = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          QO = arguments.length > 9 ? arguments[9] : void 0,
          LO = arguments.length > 10 ? arguments[10] : void 0,
          gO = arguments.length > 11 ? arguments[11] : void 0,
          zO = arguments.length > 12 ? arguments[12] : void 0;
        super(null, HO, !IO, uO, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, QO), this.format = SO, this._engine && (this._engine._caps.textureFloatLinearFiltering || 1 !== aO || (kO = 1), this._engine._caps.textureHalfFloatLinearFiltering || 2 !== aO || (kO = 1), this._texture = this._engine.createRawTexture(OO, DO, MO, SO, IO, uO, kO, null, aO, QO ?? 0, LO ?? !1, zO), this.wrapU = TO.g.CLAMP_ADDRESSMODE, this.wrapV = TO.g.CLAMP_ADDRESSMODE, this._waitingForData = !!gO && !OO)
      }
      update(OO) {
        this.updateMipLevel(OO, 0)
      }
      updateMipLevel(OO, DO) {
        this._getEngine().updateRawTexture(this._texture, OO, this._texture.format, this._texture.invertY, null, this._texture.type, this._texture._useSRGBBuffer, DO), this._waitingForData = !1
      }
      clone() {
        if (!this._texture) return super.clone();
        const OO = new SO(null, this.getSize().width, this.getSize().height, this.format, this.iG(), this._texture.generateMipMaps, this._invertY, this.samplingMode, this._texture.type, this._texture._creationFlags, this._useSRGBBuffer);
        return OO._texture = this._texture, this._texture.incrementReferences(), OO
      }
      isReady() {
        return super.isReady() && !this._waitingForData
      }
      static CreateLuminanceTexture(OO, DO, MO, TO) {
        return new SO(OO, DO, MO, 1, TO, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateLuminanceAlphaTexture(OO, DO, MO, TO) {
        return new SO(OO, DO, MO, 2, TO, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateAlphaTexture(OO, DO, MO, TO) {
        return new SO(OO, DO, MO, 0, TO, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateRGBTexture(OO, DO, MO, TO) {
        return new SO(OO, DO, MO, 4, TO, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0, arguments.length > 9 && void 0 !== arguments[9] && arguments[9])
      }
      static CreateRGBATexture(OO, DO, MO, TO) {
        return new SO(OO, DO, MO, 5, TO, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0, arguments.length > 9 && void 0 !== arguments[9] && arguments[9], arguments.length > 10 && void 0 !== arguments[10] && arguments[10])
      }
      static CreateRGBAStorageTexture(OO, DO, MO, TO) {
        return new SO(OO, DO, MO, 5, TO, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, 1, arguments.length > 8 && void 0 !== arguments[8] && arguments[8])
      }
      static CreateRTexture(OO, DO, MO, HO) {
        let IO = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          uO = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          kO = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : TO.g.TRILINEAR_SAMPLINGMODE;
        return new SO(OO, DO, MO, 6, HO, IO, uO, kO, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1)
      }
      static CreateRStorageTexture(OO, DO, MO, HO) {
        let IO = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          uO = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          kO = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : TO.g.TRILINEAR_SAMPLINGMODE;
        return new SO(OO, DO, MO, 6, HO, IO, uO, kO, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1, 1)
      }
    }
  },
  66412: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => TO.d
    });
    var TO = MO(43673);
    (0, TO.h)()
  },
  66364: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => TO.e
    });
    var TO = MO(43682);
    (0, TO.h)()
  },
  66378: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => SO,
      e: () => HO,
      i: () => IO,
      m: () => uO
    });
    var TO = MO(43256);
    class SO {
      constructor(OO, DO, MO) {
        this.gradient = OO, this.color1 = DO, this.color2 = MO
      }
      getColorToRef(OO) {
        this.color2 ? TO.e.LerpToRef(this.color1, this.color2, Math.random(), OO) : OO.lF(this.color1)
      }
    }
    class HO {
      constructor(OO, DO) {
        this.gradient = OO, this.color = DO
      }
    }
    class IO {
      constructor(OO, DO, MO) {
        this.gradient = OO, this.factor1 = DO, this.factor2 = MO
      }
      getFactor() {
        return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
      }
    }
    class uO {
      static GetCurrentGradient(OO, DO, MO) {
        if (DO[0].gradient > OO) return void MO(DO[0], DO[0], 1);
        for (let SO = 0; SO < DO.length - 1; SO++) {
          const TO = DO[SO],
            HO = DO[SO + 1];
          if (OO >= TO.gradient && OO <= HO.gradient) {
            return void MO(TO, HO, (OO - TO.gradient) / (HO.gradient - TO.gradient))
          }
        }
        const TO = DO.length - 1;
        MO(DO[TO], DO[TO], 1)
      }
    }
  },
  66392: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => IO
    });
    var TO = MO(43183),
      SO = MO(43201),
      HO = MO(43326);
    class IO {
      constructor() {
        this.direction1 = new TO.p(0, 1, 0), this.direction2 = new TO.p(0, 1, 0), this.minEmitBox = new TO.p(-.5, -.5, -.5), this.maxEmitBox = new TO.p(.5, .5, .5)
      }
      startDirectionFunction(OO, DO, MO, HO) {
        const IO = (0, SO.s)(this.direction1.x, this.direction2.x),
          uO = (0, SO.s)(this.direction1.y, this.direction2.y),
          kO = (0, SO.s)(this.direction1.z, this.direction2.z);
        if (HO) return DO.x = IO, DO.y = uO, void(DO.z = kO);
        TO.p.TransformNormalFromFloatsToRef(IO, uO, kO, OO, DO)
      }
      startPositionFunction(OO, DO, MO, HO) {
        const IO = (0, SO.s)(this.minEmitBox.x, this.maxEmitBox.x),
          uO = (0, SO.s)(this.minEmitBox.y, this.maxEmitBox.y),
          kO = (0, SO.s)(this.minEmitBox.z, this.maxEmitBox.z);
        if (HO) return DO.x = IO, DO.y = uO, void(DO.z = kO);
        TO.p.TransformCoordinatesFromFloatsToRef(IO, uO, kO, OO, DO)
      }
      clone() {
        const OO = new IO;
        return HO.e.DeepCopy(this, OO), OO
      }
      applyToShader(OO) {
        OO.setVector3("direction1", this.direction1), OO.setVector3("direction2", this.direction2), OO.setVector3("minEmitBox", this.minEmitBox), OO.setVector3("maxEmitBox", this.maxEmitBox)
      }
      buildUniformLayout(OO) {
        OO.addUniform("direction1", 3), OO.addUniform("direction2", 3), OO.addUniform("minEmitBox", 3), OO.addUniform("maxEmitBox", 3)
      }
      getEffectDefines() {
        return "#define BOXEMITTER"
      }
      getClassName() {
        return "BoxParticleEmitter"
      }
      serialize() {
        const OO = {};
        return OO.type = this.getClassName(), OO.direction1 = this.direction1.QMO(), OO.direction2 = this.direction2.QMO(), OO.minEmitBox = this.minEmitBox.QMO(), OO.maxEmitBox = this.maxEmitBox.QMO(), OO
      }
      parse(OO) {
        TO.p.FromArrayToRef(OO.direction1, 0, this.direction1), TO.p.FromArrayToRef(OO.direction2, 0, this.direction2), TO.p.FromArrayToRef(OO.minEmitBox, 0, this.minEmitBox), TO.p.FromArrayToRef(OO.maxEmitBox, 0, this.maxEmitBox)
      }
    }
  },
  66372: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => tD
    });
    var TO = MO(66378),
      SO = MO(43027),
      HO = MO(43183),
      IO = MO(43360),
      uO = MO(66386),
      kO = MO(43032),
      aO = MO(43518),
      QO = MO(43256),
      LO = MO(66392),
      gO = MO(43326),
      zO = MO(43201);
    class EO {
      constructor() {
        this.direction1 = new HO.p(0, 1, 0), this.direction2 = new HO.p(0, 1, 0)
      }
      startDirectionFunction(OO, DO, MO, TO) {
        const SO = (0, zO.s)(this.direction1.x, this.direction2.x),
          IO = (0, zO.s)(this.direction1.y, this.direction2.y),
          uO = (0, zO.s)(this.direction1.z, this.direction2.z);
        TO ? DO.EMO(SO, IO, uO) : HO.p.TransformNormalFromFloatsToRef(SO, IO, uO, OO, DO)
      }
      startPositionFunction(OO, DO, MO, TO) {
        TO ? DO.EMO(0, 0, 0) : HO.p.TransformCoordinatesFromFloatsToRef(0, 0, 0, OO, DO)
      }
      clone() {
        const OO = new EO;
        return gO.e.DeepCopy(this, OO), OO
      }
      applyToShader(OO) {
        OO.setVector3("direction1", this.direction1), OO.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(OO) {
        OO.addUniform("direction1", 3), OO.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define POINTEMITTER"
      }
      getClassName() {
        return "PointParticleEmitter"
      }
      serialize() {
        const OO = {};
        return OO.type = this.getClassName(), OO.direction1 = this.direction1.QMO(), OO.direction2 = this.direction2.QMO(), OO
      }
      parse(OO) {
        HO.p.FromArrayToRef(OO.direction1, 0, this.direction1), HO.p.FromArrayToRef(OO.direction2, 0, this.direction2)
      }
    }
    class PO {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = OO, this.radiusRange = DO, this.directionRandomizer = MO
      }
      startDirectionFunction(OO, DO, MO, TO) {
        const SO = MO.position.subtract(OO.getTranslation()).normalize(),
          IO = (0, zO.s)(0, this.directionRandomizer),
          uO = (0, zO.s)(0, this.directionRandomizer),
          kO = (0, zO.s)(0, this.directionRandomizer);
        SO.x += IO, SO.y += uO, SO.z += kO, SO.normalize(), TO ? DO.lF(SO) : HO.p.TransformNormalFromFloatsToRef(SO.x, SO.y, SO.z, OO, DO)
      }
      startPositionFunction(OO, DO, MO, TO) {
        const SO = this.radius - (0, zO.s)(0, this.radius * this.radiusRange),
          IO = (0, zO.s)(0, 1),
          uO = (0, zO.s)(0, 2 * Math.PI),
          kO = Math.acos(2 * IO - 1),
          aO = SO * Math.cos(uO) * Math.sin(kO),
          QO = SO * Math.cos(kO),
          LO = SO * Math.sin(uO) * Math.sin(kO);
        TO ? DO.EMO(aO, Math.abs(QO), LO) : HO.p.TransformCoordinatesFromFloatsToRef(aO, Math.abs(QO), LO, OO, DO)
      }
      clone() {
        const OO = new PO(this.radius, this.directionRandomizer);
        return gO.e.DeepCopy(this, OO), OO
      }
      applyToShader(OO) {
        OO.setFloat("radius", this.radius), OO.setFloat("radiusRange", this.radiusRange), OO.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(OO) {
        OO.addUniform("radius", 1), OO.addUniform("radiusRange", 1), OO.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define HEMISPHERICEMITTER"
      }
      getClassName() {
        return "HemisphericParticleEmitter"
      }
      serialize() {
        const OO = {};
        return OO.type = this.getClassName(), OO.radius = this.radius, OO.radiusRange = this.radiusRange, OO.directionRandomizer = this.directionRandomizer, OO
      }
      parse(OO) {
        this.radius = OO.radius, this.radiusRange = OO.radiusRange, this.directionRandomizer = OO.directionRandomizer
      }
    }
    class xO {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = OO, this.radiusRange = DO, this.directionRandomizer = MO
      }
      startDirectionFunction(OO, DO, MO, TO) {
        const SO = MO.position.subtract(OO.getTranslation()).normalize(),
          IO = (0, zO.s)(0, this.directionRandomizer),
          uO = (0, zO.s)(0, this.directionRandomizer),
          kO = (0, zO.s)(0, this.directionRandomizer);
        SO.x += IO, SO.y += uO, SO.z += kO, SO.normalize(), TO ? DO.lF(SO) : HO.p.TransformNormalFromFloatsToRef(SO.x, SO.y, SO.z, OO, DO)
      }
      startPositionFunction(OO, DO, MO, TO) {
        const SO = this.radius - (0, zO.s)(0, this.radius * this.radiusRange),
          IO = (0, zO.s)(0, 1),
          uO = (0, zO.s)(0, 2 * Math.PI),
          kO = Math.acos(2 * IO - 1),
          aO = SO * Math.cos(uO) * Math.sin(kO),
          QO = SO * Math.cos(kO),
          LO = SO * Math.sin(uO) * Math.sin(kO);
        TO ? DO.EMO(aO, QO, LO) : HO.p.TransformCoordinatesFromFloatsToRef(aO, QO, LO, OO, DO)
      }
      clone() {
        const OO = new xO(this.radius, this.directionRandomizer);
        return gO.e.DeepCopy(this, OO), OO
      }
      applyToShader(OO) {
        OO.setFloat("radius", this.radius), OO.setFloat("radiusRange", this.radiusRange), OO.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(OO) {
        OO.addUniform("radius", 1), OO.addUniform("radiusRange", 1), OO.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define SPHEREEMITTER"
      }
      getClassName() {
        return "SphereParticleEmitter"
      }
      serialize() {
        const OO = {};
        return OO.type = this.getClassName(), OO.radius = this.radius, OO.radiusRange = this.radiusRange, OO.directionRandomizer = this.directionRandomizer, OO
      }
      parse(OO) {
        this.radius = OO.radius, this.radiusRange = OO.radiusRange, this.directionRandomizer = OO.directionRandomizer
      }
    }
    class XO extends xO {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new HO.p(0, 1, 0),
          MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new HO.p(0, 1, 0);
        super(OO), this.direction1 = DO, this.direction2 = MO
      }
      startDirectionFunction(OO, DO, MO, TO) {
        const SO = (0, zO.s)(this.direction1.x, this.direction2.x),
          IO = (0, zO.s)(this.direction1.y, this.direction2.y),
          uO = (0, zO.s)(this.direction1.z, this.direction2.z);
        TO ? DO.EMO(SO, IO, uO) : HO.p.TransformNormalFromFloatsToRef(SO, IO, uO, OO, DO)
      }
      clone() {
        const OO = new XO(this.radius, this.direction1, this.direction2);
        return gO.e.DeepCopy(this, OO), OO
      }
      applyToShader(OO) {
        OO.setFloat("radius", this.radius), OO.setFloat("radiusRange", this.radiusRange), OO.setVector3("direction1", this.direction1), OO.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(OO) {
        OO.addUniform("radius", 1), OO.addUniform("radiusRange", 1), OO.addUniform("direction1", 3), OO.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define SPHEREEMITTER\n#define DIRECTEDSPHEREEMITTER"
      }
      getClassName() {
        return "SphereDirectedParticleEmitter"
      }
      serialize() {
        const OO = super.serialize();
        return OO.direction1 = this.direction1.QMO(), OO.direction2 = this.direction2.QMO(), OO
      }
      parse(OO) {
        super.parse(OO), HO.p.FromArrayToRef(OO.direction1, 0, this.direction1), HO.p.FromArrayToRef(OO.direction2, 0, this.direction2)
      }
    }
    class pO {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.radius = OO, this.height = DO, this.radiusRange = MO, this.directionRandomizer = TO, this._tempVector = HO.p.Zero()
      }
      startDirectionFunction(OO, DO, MO, TO, SO) {
        MO.position.subtractToRef(OO.getTranslation(), this._tempVector), this._tempVector.normalize(), HO.p.TransformNormalToRef(this._tempVector, SO, this._tempVector);
        const IO = (0, zO.s)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
        let uO = Math.atan2(this._tempVector.x, this._tempVector.z);
        uO += (0, zO.s)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = IO, this._tempVector.x = Math.sin(uO), this._tempVector.z = Math.cos(uO), this._tempVector.normalize(), TO ? DO.lF(this._tempVector) : HO.p.TransformNormalFromFloatsToRef(this._tempVector.x, this._tempVector.y, this._tempVector.z, OO, DO)
      }
      startPositionFunction(OO, DO, MO, TO) {
        const SO = (0, zO.s)(-this.height / 2, this.height / 2),
          IO = (0, zO.s)(0, 2 * Math.PI),
          uO = (0, zO.s)((1 - this.radiusRange) * (1 - this.radiusRange), 1),
          kO = Math.sqrt(uO) * this.radius,
          aO = kO * Math.cos(IO),
          QO = kO * Math.sin(IO);
        TO ? DO.EMO(aO, SO, QO) : HO.p.TransformCoordinatesFromFloatsToRef(aO, SO, QO, OO, DO)
      }
      clone() {
        const OO = new pO(this.radius, this.directionRandomizer);
        return gO.e.DeepCopy(this, OO), OO
      }
      applyToShader(OO) {
        OO.setFloat("radius", this.radius), OO.setFloat("height", this.height), OO.setFloat("radiusRange", this.radiusRange), OO.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(OO) {
        OO.addUniform("radius", 1), OO.addUniform("height", 1), OO.addUniform("radiusRange", 1), OO.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderParticleEmitter"
      }
      serialize() {
        const OO = {};
        return OO.type = this.getClassName(), OO.radius = this.radius, OO.height = this.height, OO.radiusRange = this.radiusRange, OO.directionRandomizer = this.directionRandomizer, OO
      }
      parse(OO) {
        this.radius = OO.radius, this.height = OO.height, this.radiusRange = OO.radiusRange, this.directionRandomizer = OO.directionRandomizer
      }
    }
    class wO extends pO {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new HO.p(0, 1, 0),
          SO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new HO.p(0, 1, 0);
        super(OO, DO, MO), this.direction1 = TO, this.direction2 = SO
      }
      startDirectionFunction(OO, DO, MO, TO) {
        const SO = (0, zO.s)(this.direction1.x, this.direction2.x),
          IO = (0, zO.s)(this.direction1.y, this.direction2.y),
          uO = (0, zO.s)(this.direction1.z, this.direction2.z);
        TO ? DO.EMO(SO, IO, uO) : HO.p.TransformNormalFromFloatsToRef(SO, IO, uO, OO, DO)
      }
      clone() {
        const OO = new wO(this.radius, this.height, this.radiusRange, this.direction1, this.direction2);
        return gO.e.DeepCopy(this, OO), OO
      }
      applyToShader(OO) {
        OO.setFloat("radius", this.radius), OO.setFloat("height", this.height), OO.setFloat("radiusRange", this.radiusRange), OO.setVector3("direction1", this.direction1), OO.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(OO) {
        OO.addUniform("radius", 1), OO.addUniform("height", 1), OO.addUniform("radiusRange", 1), OO.addUniform("direction1", 3), OO.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER\n#define DIRECTEDCYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderDirectedParticleEmitter"
      }
      serialize() {
        const OO = super.serialize();
        return OO.direction1 = this.direction1.QMO(), OO.direction2 = this.direction2.QMO(), OO
      }
      parse(OO) {
        super.parse(OO), HO.p.FromArrayToRef(OO.direction1, 0, this.direction1), HO.p.FromArrayToRef(OO.direction2, 0, this.direction2)
      }
    }
    class CO {
      get radius() {
        return this._radius
      }
      set radius(OO) {
        this._radius = OO, this._buildHeight()
      }
      get angle() {
        return this._angle
      }
      set angle(OO) {
        this._angle = OO, this._buildHeight()
      }
      _buildHeight() {
        0 !== this._angle ? this._height = this._radius / Math.tan(this._angle / 2) : this._height = 1
      }
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.directionRandomizer = MO, this.radiusRange = 1, this.heightRange = 1, this.emitFromSpawnPointOnly = !1, this.angle = DO, this.radius = OO
      }
      startDirectionFunction(OO, DO, MO, TO) {
        const SO = MO.position.subtract(OO.getTranslation()).normalize(),
          IO = (0, zO.s)(0, this.directionRandomizer),
          uO = (0, zO.s)(0, this.directionRandomizer),
          kO = (0, zO.s)(0, this.directionRandomizer);
        SO.x += IO, SO.y += uO, SO.z += kO, SO.normalize(), TO ? DO.lF(SO) : HO.p.TransformNormalFromFloatsToRef(SO.x, SO.y, SO.z, OO, DO)
      }
      startPositionFunction(OO, DO, MO, TO) {
        const SO = (0, zO.s)(0, 2 * Math.PI);
        let IO;
        this.emitFromSpawnPointOnly ? IO = 1e-4 : (IO = (0, zO.s)(0, this.heightRange), IO = 1 - IO * IO);
        let uO = this._radius - (0, zO.s)(0, this._radius * this.radiusRange);
        uO *= IO;
        const kO = uO * Math.sin(SO),
          aO = uO * Math.cos(SO),
          QO = IO * this._height;
        if (TO) return DO.x = kO, DO.y = QO, void(DO.z = aO);
        HO.p.TransformCoordinatesFromFloatsToRef(kO, QO, aO, OO, DO)
      }
      clone() {
        const OO = new CO(this._radius, this._angle, this.directionRandomizer);
        return gO.e.DeepCopy(this, OO), OO
      }
      applyToShader(OO) {
        OO.setFloat2("radius", this._radius, this.radiusRange), OO.setFloat("coneAngle", this._angle), OO.setFloat2("height", this._height, this.heightRange), OO.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(OO) {
        OO.addUniform("radius", 2), OO.addUniform("coneAngle", 1), OO.addUniform("height", 2), OO.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        let OO = "#define CONEEMITTER";
        return this.emitFromSpawnPointOnly && (OO += "\n#define CONEEMITTERSPAWNPOINT"), OO
      }
      getClassName() {
        return "ConeParticleEmitter"
      }
      serialize() {
        const OO = {};
        return OO.type = this.getClassName(), OO.radius = this._radius, OO.angle = this._angle, OO.directionRandomizer = this.directionRandomizer, OO.radiusRange = this.radiusRange, OO.heightRange = this.heightRange, OO.emitFromSpawnPointOnly = this.emitFromSpawnPointOnly, OO
      }
      parse(OO) {
        this.radius = OO.radius, this.angle = OO.angle, this.directionRandomizer = OO.directionRandomizer, this.radiusRange = void 0 !== OO.radiusRange ? OO.radiusRange : 1, this.heightRange = void 0 !== OO.heightRange ? OO.heightRange : 1, this.emitFromSpawnPointOnly = void 0 !== OO.emitFromSpawnPointOnly && OO.emitFromSpawnPointOnly
      }
    }
    class ZO extends CO {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new HO.p(0, 1, 0),
          TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new HO.p(0, 1, 0);
        super(OO, DO), this.direction1 = MO, this.direction2 = TO
      }
      startDirectionFunction(OO, DO, MO, TO) {
        const SO = (0, zO.s)(this.direction1.x, this.direction2.x),
          IO = (0, zO.s)(this.direction1.y, this.direction2.y),
          uO = (0, zO.s)(this.direction1.z, this.direction2.z);
        TO ? DO.EMO(SO, IO, uO) : HO.p.TransformNormalFromFloatsToRef(SO, IO, uO, OO, DO)
      }
      clone() {
        const OO = new ZO(this.radius, this.angle, this.direction1, this.direction2);
        return gO.e.DeepCopy(this, OO), OO
      }
      applyToShader(OO) {
        super.applyToShader(OO), OO.setVector3("direction1", this.direction1), OO.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(OO) {
        super.buildUniformLayout(OO), OO.addUniform("direction1", 3), OO.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CONEEMITTER\n#define DIRECTEDCONEEMITTER"
      }
      getClassName() {
        return "ConeDirectedParticleEmitter"
      }
      serialize() {
        const OO = super.serialize();
        return OO.direction1 = this.direction1.QMO(), OO.direction2 = this.direction2.QMO(), OO
      }
      parse(OO) {
        super.parse(OO), HO.p.FromArrayToRef(OO.direction1, 0, this.direction1), HO.p.FromArrayToRef(OO.direction2, 0, this.direction2)
      }
    }
    class KO {
      get mesh() {
        return this._mesh
      }
      set mesh(OO) {
        this._mesh !== OO && (this._mesh = OO, OO ? (this._indices = OO.lTO(), this._positions = OO.getVerticesData(IO.l.PositionKind), this._normals = OO.getVerticesData(IO.l.NormalKind)) : (this._indices = null, this._positions = null, this._normals = null))
      }
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this._indices = null, this._positions = null, this._normals = null, this._storedNormal = HO.p.Zero(), this._mesh = null, this.direction1 = new HO.p(0, 1, 0), this.direction2 = new HO.p(0, 1, 0), this.useMeshNormalsForDirection = !0, this.mesh = OO
      }
      startDirectionFunction(OO, DO, MO, TO) {
        if (this.useMeshNormalsForDirection && this._normals) return void HO.p.TransformNormalToRef(this._storedNormal, OO, DO);
        const SO = (0, zO.s)(this.direction1.x, this.direction2.x),
          IO = (0, zO.s)(this.direction1.y, this.direction2.y),
          uO = (0, zO.s)(this.direction1.z, this.direction2.z);
        TO ? DO.EMO(SO, IO, uO) : HO.p.TransformNormalFromFloatsToRef(SO, IO, uO, OO, DO)
      }
      startPositionFunction(OO, DO, MO, TO) {
        if (!this._indices || !this._positions) return;
        const SO = 3 * (Math.random() * (this._indices.length / 3) | 0),
          IO = Math.random(),
          uO = Math.random() * (1 - IO),
          kO = 1 - IO - uO,
          aO = this._indices[SO],
          QO = this._indices[SO + 1],
          LO = this._indices[SO + 2],
          gO = HO.i.rK[0],
          zO = HO.i.rK[1],
          EO = HO.i.rK[2],
          PO = HO.i.rK[3];
        HO.p.FromArrayToRef(this._positions, 3 * aO, gO), HO.p.FromArrayToRef(this._positions, 3 * QO, zO), HO.p.FromArrayToRef(this._positions, 3 * LO, EO), PO.x = IO * gO.x + uO * zO.x + kO * EO.x, PO.y = IO * gO.y + uO * zO.y + kO * EO.y, PO.z = IO * gO.z + uO * zO.z + kO * EO.z, TO ? DO.EMO(PO.x, PO.y, PO.z) : HO.p.TransformCoordinatesFromFloatsToRef(PO.x, PO.y, PO.z, OO, DO), this.useMeshNormalsForDirection && this._normals && (HO.p.FromArrayToRef(this._normals, 3 * aO, gO), HO.p.FromArrayToRef(this._normals, 3 * QO, zO), HO.p.FromArrayToRef(this._normals, 3 * LO, EO), this._storedNormal.x = IO * gO.x + uO * zO.x + kO * EO.x, this._storedNormal.y = IO * gO.y + uO * zO.y + kO * EO.y, this._storedNormal.z = IO * gO.z + uO * zO.z + kO * EO.z)
      }
      clone() {
        const OO = new KO(this.mesh);
        return gO.e.DeepCopy(this, OO), OO
      }
      applyToShader(OO) {
        OO.setVector3("direction1", this.direction1), OO.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(OO) {
        OO.addUniform("direction1", 3), OO.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return ""
      }
      getClassName() {
        return "MeshParticleEmitter"
      }
      serialize() {
        const OO = {};
        return OO.type = this.getClassName(), OO.direction1 = this.direction1.QMO(), OO.direction2 = this.direction2.QMO(), OO.meshId = this.mesh?.id, OO.useMeshNormalsForDirection = this.useMeshNormalsForDirection, OO
      }
      parse(OO, DO) {
        HO.p.FromArrayToRef(OO.direction1, 0, this.direction1), HO.p.FromArrayToRef(OO.direction2, 0, this.direction2), OO.meshId && DO && (this.mesh = DO.getLastMeshById(OO.meshId)), this.useMeshNormalsForDirection = OO.useMeshNormalsForDirection
      }
    }
    class UO {
      get targetStopDuration() {
        return this._targetStopDuration
      }
      set targetStopDuration(OO) {
        this._targetStopDuration !== OO && (this._targetStopDuration = OO)
      }
      get isNodeGenerated() {
        return !1
      }
      get noiseTexture() {
        return this._noiseTexture
      }
      set noiseTexture(OO) {
        this._noiseTexture !== OO && (this._noiseTexture = OO, this._reset())
      }
      get attractors() {
        return this._attractors.slice(0)
      }
      addAttractor(OO) {
        this._attractors.push(OO)
      }
      removeAttractor(OO) {
        const DO = this._attractors.indexOf(OO); - 1 !== DO && this._attractors.splice(DO, 1)
      }
      get _isAnimationSheetEnabled() {
        return this._animationSheetEnabled
      }
      set _isAnimationSheetEnabled(OO) {
        this._animationSheetEnabled !== OO && (this._animationSheetEnabled = OO)
      }
      get isAnimationSheetEnabled() {
        return this._isAnimationSheetEnabled
      }
      set isAnimationSheetEnabled(OO) {
        this._isAnimationSheetEnabled != OO && (this._isAnimationSheetEnabled = OO, this._reset())
      }
      get useLogarithmicDepth() {
        return this._useLogarithmicDepth
      }
      set useLogarithmicDepth(OO) {
        this._useLogarithmicDepth = OO && this.iG().Dp().getCaps().fragmentDepthSupported
      }
      iG() {
        return this._scene
      }
      _hasTargetStopDurationDependantGradient() {
        return this._startSizeGradients && this._startSizeGradients.length > 0 || this._emitRateGradients && this._emitRateGradients.length > 0 || this._lifeTimeGradients && this._lifeTimeGradients.length > 0
      }
      _setEngineBasedOnBlendMode(OO) {
        switch (OO) {
          case UO.BLENDMODE_MULTIPLYADD:
            return;
          case UO.BLENDMODE_ADD:
            OO = 1;
            break;
          case UO.BLENDMODE_ONEONE:
            OO = 6;
            break;
          case UO.BLENDMODE_STANDARD:
            OO = 2;
            break;
          case UO.BLENDMODE_MULTIPLY:
            OO = 4;
            break;
          case UO.BLENDMODE_SUBTRACT:
            OO = 3
        }
        this._engine.setAlphaMode(OO)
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
      addEmitRateGradient(OO, DO, MO) {
        return this._emitRateGradients || (this._emitRateGradients = []), this._addFactorGradient(this._emitRateGradients, OO, DO, MO), this
      }
      removeEmitRateGradient(OO) {
        return this._removeFactorGradient(this._emitRateGradients, OO), this
      }
      get direction1() {
        return this.particleEmitterType.direction1 ? this.particleEmitterType.direction1 : HO.p.Zero()
      }
      set direction1(OO) {
        this.particleEmitterType.direction1 && (this.particleEmitterType.direction1 = OO)
      }
      get direction2() {
        return this.particleEmitterType.direction2 ? this.particleEmitterType.direction2 : HO.p.Zero()
      }
      set direction2(OO) {
        this.particleEmitterType.direction2 && (this.particleEmitterType.direction2 = OO)
      }
      get minEmitBox() {
        return this.particleEmitterType.minEmitBox ? this.particleEmitterType.minEmitBox : HO.p.Zero()
      }
      set minEmitBox(OO) {
        this.particleEmitterType.minEmitBox && (this.particleEmitterType.minEmitBox = OO)
      }
      get maxEmitBox() {
        return this.particleEmitterType.maxEmitBox ? this.particleEmitterType.maxEmitBox : HO.p.Zero()
      }
      set maxEmitBox(OO) {
        this.particleEmitterType.maxEmitBox && (this.particleEmitterType.maxEmitBox = OO)
      }
      get billboardMode() {
        return this._billboardMode
      }
      set billboardMode(OO) {
        this._billboardMode !== OO && (this._billboardMode = OO, this._reset())
      }
      get isBillboardBased() {
        return this._isBillboardBased
      }
      set isBillboardBased(OO) {
        this._isBillboardBased !== OO && (this._isBillboardBased = OO, this._reset())
      }
      get imageProcessingConfiguration() {
        return this._imageProcessingConfiguration
      }
      set imageProcessingConfiguration(OO) {
        this._attachImageProcessingConfiguration(OO)
      }
      _attachImageProcessingConfiguration(OO) {
        OO !== this._imageProcessingConfiguration && (!OO && this._scene ? this._imageProcessingConfiguration = this._scene.imageProcessingConfiguration : this._imageProcessingConfiguration = OO)
      }
      _reset() {}
      _addFactorGradient(OO, DO, MO, SO) {
        const HO = new TO.i(DO, MO, SO);
        OO.push(HO), OO.sort(((OO, DO) => OO.gradient < DO.gradient ? -1 : OO.gradient > DO.gradient ? 1 : 0))
      }
      _removeFactorGradient(OO, DO) {
        if (!OO) return;
        let MO = 0;
        for (const TO of OO) {
          if (TO.gradient === DO) {
            OO.splice(MO, 1);
            break
          }
          MO++
        }
      }
      _removeGradientAndTexture(OO, DO, MO) {
        if (!DO) return this;
        let TO = 0;
        for (const SO of DO) {
          if (SO.gradient === OO) {
            DO.splice(TO, 1);
            break
          }
          TO++
        }
        return MO && MO.dispose(), this
      }
      constructor(OO) {
        this.animations = [], this.renderingGroupId = 0, this.emitter = HO.p.Zero(), this.emitRate = 10, this.manualEmitCount = -1, this.updateSpeed = .01, this._targetStopDuration = 0, this.disposeOnStop = !1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minSize = 1, this.maxSize = 1, this.minScaleX = 1, this.maxScaleX = 1, this.minScaleY = 1, this.maxScaleY = 1, this.minInitialRotation = 0, this.maxInitialRotation = 0, this.minAngularSpeed = 0, this.maxAngularSpeed = 0, this.layerMask = 268435455, this.customShader = null, this.preventAutoStart = !1, this.applyFog = !1, this._wasDispatched = !1, this._rootUrl = "", this.noiseStrength = new HO.p(10, 10, 10), this._attractors = [], this.onAnimationEnd = null, this.blendMode = UO.BLENDMODE_ONEONE, this.forceDepthWrite = !1, this.preWarmCycles = 0, this.preWarmStepOffset = 1, this.spriteCellChangeSpeed = 1, this.startSpriteCellID = 0, this.endSpriteCellID = 0, this.spriteCellWidth = 0, this.spriteCellHeight = 0, this.spriteCellLoop = !0, this.spriteRandomStartCell = !1, this.translationPivot = new HO.m(0, 0), this._animationSheetEnabled = !1, this.beginAnimationOnStart = !1, this.beginAnimationFrom = 0, this.beginAnimationTo = 60, this.beginAnimationLoop = !1, this.worldOffset = new HO.p(0, 0, 0), this._useLogarithmicDepth = !1, this.gravity = HO.p.Zero(), this._colorGradients = null, this._sizeGradients = null, this._lifeTimeGradients = null, this._angularSpeedGradients = null, this._velocityGradients = null, this._limitVelocityGradients = null, this._dragGradients = null, this._emitRateGradients = null, this._startSizeGradients = null, this._rampGradients = null, this._colorRemapGradients = null, this._alphaRemapGradients = null, this.startDelay = 0, this.limitVelocityDamping = .4, this.color1 = new QO.e(1, 1, 1, 1), this.color2 = new QO.e(1, 1, 1, 1), this.colorDead = new QO.e(0, 0, 0, 1), this.textureMask = new QO.e(1, 1, 1, 1), this._isSubEmitter = !1, this._billboardMode = 7, this._isBillboardBased = !0, this._imageProcessingConfigurationDefines = new aO.e, this.id = OO, this.name = OO
      }
      createPointEmitter(OO, DO) {
        const MO = function(OO, DO) {
          const MO = new EO;
          return MO.direction1 = OO, MO.direction2 = DO, MO
        }(OO, DO);
        return this.particleEmitterType = MO, MO
      }
      createHemisphericEmitter() {
        const OO = function() {
          return new PO(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = OO, OO
      }
      createSphereEmitter() {
        const OO = function() {
          return new xO(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = OO, OO
      }
      createDirectedSphereEmitter() {
        const OO = function() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new HO.p(0, 1, 0),
            MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new HO.p(0, 1, 0);
          return new XO(OO, DO, MO)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new HO.p(0, 1, 0), arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new HO.p(0, 1, 0));
        return this.particleEmitterType = OO, OO
      }
      createCylinderEmitter() {
        const OO = function() {
          return new pO(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
        return this.particleEmitterType = OO, OO
      }
      createDirectedCylinderEmitter() {
        const OO = function() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
            MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new HO.p(0, 1, 0),
            SO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new HO.p(0, 1, 0);
          return new wO(OO, DO, MO, TO, SO)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new HO.p(0, 1, 0), arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new HO.p(0, 1, 0));
        return this.particleEmitterType = OO, OO
      }
      createConeEmitter() {
        const OO = function() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4;
          return new CO(OO, DO)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4);
        return this.particleEmitterType = OO, OO
      }
      createDirectedConeEmitter() {
        const OO = function() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4,
            MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new HO.p(0, 1, 0),
            TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new HO.p(0, 1, 0);
          return new ZO(OO, DO, MO, TO)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new HO.p(0, 1, 0), arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new HO.p(0, 1, 0));
        return this.particleEmitterType = OO, OO
      }
      createBoxEmitter(OO, DO, MO, TO) {
        const SO = new LO.c;
        return this.particleEmitterType = SO, this.direction1 = OO, this.direction2 = DO, this.minEmitBox = MO, this.maxEmitBox = TO, SO
      }
      createMeshEmitter() {
        const OO = function() {
          return new KO(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null);
        return this.particleEmitterType = OO, OO
      }
    }
    UO.BLENDMODE_ONEONE = 0, UO.BLENDMODE_STANDARD = 1, UO.BLENDMODE_ADD = 2, UO.BLENDMODE_MULTIPLY = 3, UO.BLENDMODE_MULTIPLYADD = 4, UO.BLENDMODE_SUBTRACT = -1;
    class sO {
      constructor() {
        this.attachedSubEmitters = null, this.currentColor1 = new QO.e(0, 0, 0, 0), this.currentColor2 = new QO.e(0, 0, 0, 0), this.currentSize1 = 0, this.currentSize2 = 0, this.currentAngularSpeed1 = 0, this.currentAngularSpeed2 = 0, this.currentVelocity1 = 0, this.currentVelocity2 = 0, this.scaledDirection = HO.p.Zero(), this.currentLimitVelocity1 = 0, this.currentLimitVelocity2 = 0, this.currentDrag1 = 0, this.currentDrag2 = 0
      }
      reset() {
        this.currentColorGradient = null, this.currentSizeGradient = null, this.currentAngularSpeedGradient = null, this.currentVelocityGradient = null, this.currentLimitVelocityGradient = null, this.currentDragGradient = null, this.randomCellOffset = void 0, this.randomNoiseCoordinates1 = null, this.randomNoiseCoordinates2 = null
      }
    }
    class AO {
      constructor(OO) {
        this.particleSystem = OO, this.position = HO.p.Zero(), this.direction = HO.p.Zero(), this.color = new QO.e(0, 0, 0, 0), this.colorStep = new QO.e(0, 0, 0, 0), this.initialColor = new QO.e(0, 0, 0, 0), this.colorDead = new QO.e(0, 0, 0, 0), this.lifeTime = 1, this.age = 0, this.size = 0, this.scale = new HO.m(1, 1), this.angle = 0, this.angularSpeed = 0, this.cellIndex = 0, this.metadata = null, this._properties = new sO, this.id = AO._Count++, this.particleSystem.isAnimationSheetEnabled && this._updateCellInfoFromSystem()
      }
      _updateCellInfoFromSystem() {
        this.cellIndex = this.particleSystem.startSpriteCellID
      }
      updateCellIndex() {
        let OO = this.age,
          DO = this.particleSystem.spriteCellChangeSpeed;
        this.particleSystem.spriteRandomStartCell && (void 0 === this._properties.randomCellOffset && (this._properties.randomCellOffset = Math.random() * this.lifeTime), 0 === DO ? (DO = 1, OO = this._properties.randomCellOffset) : OO += this._properties.randomCellOffset);
        const MO = this._properties.initialEndSpriteCellId - this._properties.initialStartSpriteCellId + 1;
        let TO;
        TO = this._properties.initialSpriteCellLoop ? (0, zO.e)(OO * DO % this.lifeTime / this.lifeTime) : (0, zO.e)(OO * DO / this.lifeTime), this.cellIndex = this._properties.initialStartSpriteCellId + TO * MO | 0
      }
      _inheritParticleInfoToSubEmitter(OO) {
        if (OO.particleSystem.emitter.position) {
          const DO = OO.particleSystem.emitter;
          if (DO.position.lF(this.position), OO.inheritDirection) {
            const OO = HO.i.rK[0];
            this.direction.normalizeToRef(OO), DO.setDirection(OO, 0, Math.PI / 2)
          }
        } else {
          OO.particleSystem.emitter.lF(this.position)
        }
        this.direction.scaleToRef(OO.inheritedVelocityAmount / 2, HO.i.rK[0]), OO.particleSystem._inheritedVelocityOffset.lF(HO.i.rK[0])
      }
      _inheritParticleInfoToSubEmitters() {
        if (this._properties.attachedSubEmitters && this._properties.attachedSubEmitters.length > 0)
          for (const OO of this._properties.attachedSubEmitters) this._inheritParticleInfoToSubEmitter(OO)
      }
      _reset() {
        this._properties.onReset && this._properties.onReset(), this.age = 0, this.id = AO._Count++, this._properties.reset(), this.metadata = null, this.cellIndex = this.particleSystem.startSpriteCellID
      }
      copyTo(OO) {
        OO.position.lF(this.position), this._properties.initialDirection ? OO._properties.initialDirection ? OO._properties.initialDirection.lF(this._properties.initialDirection) : OO._properties.initialDirection = this._properties.initialDirection.clone() : OO._properties.initialDirection = null, OO.direction.lF(this.direction), this._properties.localPosition && (OO._properties.localPosition ? OO._properties.localPosition.lF(this._properties.localPosition) : OO._properties.localPosition = this._properties.localPosition.clone()), OO.color.lF(this.color), OO.colorStep.lF(this.colorStep), OO.initialColor.lF(this.initialColor), OO.colorDead.lF(this.colorDead), OO.lifeTime = this.lifeTime, OO.age = this.age, OO._properties.randomCellOffset = this._properties.randomCellOffset, OO.size = this.size, OO.scale.lF(this.scale), OO.angle = this.angle, OO.angularSpeed = this.angularSpeed, OO.particleSystem = this.particleSystem, OO.cellIndex = this.cellIndex, OO.id = this.id, OO._properties.attachedSubEmitters = this._properties.attachedSubEmitters, this._properties.currentColorGradient && (OO._properties.currentColorGradient = this._properties.currentColorGradient, OO._properties.currentColor1.lF(this._properties.currentColor1), OO._properties.currentColor2.lF(this._properties.currentColor2)), this._properties.currentSizeGradient && (OO._properties.currentSizeGradient = this._properties.currentSizeGradient, OO._properties.currentSize1 = this._properties.currentSize1, OO._properties.currentSize2 = this._properties.currentSize2), this._properties.currentAngularSpeedGradient && (OO._properties.currentAngularSpeedGradient = this._properties.currentAngularSpeedGradient, OO._properties.currentAngularSpeed1 = this._properties.currentAngularSpeed1, OO._properties.currentAngularSpeed2 = this._properties.currentAngularSpeed2), this._properties.currentVelocityGradient && (OO._properties.currentVelocityGradient = this._properties.currentVelocityGradient, OO._properties.currentVelocity1 = this._properties.currentVelocity1, OO._properties.currentVelocity2 = this._properties.currentVelocity2), this._properties.currentLimitVelocityGradient && (OO._properties.currentLimitVelocityGradient = this._properties.currentLimitVelocityGradient, OO._properties.currentLimitVelocity1 = this._properties.currentLimitVelocity1, OO._properties.currentLimitVelocity2 = this._properties.currentLimitVelocity2), this._properties.currentDragGradient && (OO._properties.currentDragGradient = this._properties.currentDragGradient, OO._properties.currentDrag1 = this._properties.currentDrag1, OO._properties.currentDrag2 = this._properties.currentDrag2), this.particleSystem.isAnimationSheetEnabled && (OO._properties.initialStartSpriteCellId = this._properties.initialStartSpriteCellId, OO._properties.initialEndSpriteCellId = this._properties.initialEndSpriteCellId, OO._properties.initialSpriteCellLoop = this._properties.initialSpriteCellLoop), this.particleSystem.useRampGradients && (OO.remapData && this.remapData ? OO.remapData.lF(this.remapData) : OO.remapData = new HO.q(0, 0, 0, 0)), this._properties.randomNoiseCoordinates1 && this._properties.randomNoiseCoordinates2 && (OO._properties.randomNoiseCoordinates1 && OO._properties.randomNoiseCoordinates2 ? (OO._properties.randomNoiseCoordinates1.lF(this._properties.randomNoiseCoordinates1), OO._properties.randomNoiseCoordinates2.lF(this._properties.randomNoiseCoordinates2)) : (OO._properties.randomNoiseCoordinates1 = this._properties.randomNoiseCoordinates1.clone(), OO._properties.randomNoiseCoordinates2 = this._properties.randomNoiseCoordinates2.clone())), OO.metadata = this.metadata
      }
    }
    AO._Count = 0;
    var RO = MO(44731);
    class jO {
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
      constructor(OO, DO, MO, TO) {
        if (this._events = new Array, this._currentFrame = 0, this._originalValue = new Array, this._originalBlendValue = null, this._offsetsCache = {}, this._highLimitsCache = {}, this._stopped = !1, this._blendingFactor = 0, this._currentValue = null, this._currentActiveTarget = null, this._directTarget = null, this._targetPath = "", this._weight = 1, this._absoluteFrameOffset = 0, this._previousElapsedTime = 0, this._yoyoDirection = 1, this._previousAbsoluteFrame = 0, this._playbackFrom = 0, this._playbackTo = 0, this._playbackFrames = 0, this._playbackProgress = 0, this._playbackSyncRoot = null, this._playbackJumped = !1, this._playbackSyncMasterPlayed = 0, this._playbackSyncMasterFrame = 0, this._targetIsArray = !1, this._coreRuntimeAnimation = null, this._animation = DO, this.NL = OO, this._scene = MO, this._host = TO, this._activeTargets = [], DO._runtimeAnimations.push(this), this._animationState = {
            key: 0,
            repeatCount: 0,
            kT: this._getCorrectLoopMode()
          }, this._animation.dataType === RO.b.ANIMATIONTYPE_MATRIX && (this._animationState.workValue = HO.d.Zero()), this._keys = this._animation.getKeys(), this._minFrame = this._keys[0].frame, this._maxFrame = this._keys[this._keys.length - 1].frame, 0 !== this._minFrame) {
          const OO = {
            frame: 0,
            value: this._keys[0].value
          };
          this._keys.splice(0, 0, OO)
        }
        if (this.NL instanceof Array) {
          let OO = 0;
          for (const DO of this.NL) this._preparePath(DO, OO), this._getOriginalValues(OO), OO++;
          this._targetIsArray = !0
        } else this._preparePath(this.NL), this._getOriginalValues(), this._targetIsArray = !1, this._directTarget = this._activeTargets[0];
        const SO = DO.getEvents();
        if (SO && SO.length > 0)
          for (const HO of SO) this._events.push(HO._clone());
        this._enableBlending = OO && OO.animationPropertiesOverride ? OO.animationPropertiesOverride.enableBlending : this._animation.enableBlending
      }
      _preparePath(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const MO = this._animation.targetPropertyPath;
        if (MO.length > 1) {
          let TO = OO;
          for (let OO = 0; OO < MO.length - 1; OO++) {
            const DO = MO[OO];
            if (TO = TO[DO], void 0 === TO) throw new Error(`Invalid property (${DO}) in property path (${MO.join(".")})`)
          }
          this._targetPath = MO[MO.length - 1], this._activeTargets[DO] = TO
        } else this._targetPath = MO[0], this._activeTargets[DO] = OO;
        if (void 0 === this._activeTargets[DO][this._targetPath]) throw new Error(`Invalid property (${this._targetPath}) in property path (${MO.join(".")})`)
      }
      get animation() {
        return this._animation
      }
      reset() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
          if (this.NL instanceof Array) {
            let OO = 0;
            for (const DO of this.NL) void 0 !== this._originalValue[OO] && this._setValue(DO, this._activeTargets[OO], this._originalValue[OO], -1, OO), OO++
          } else void 0 !== this._originalValue[0] && this._setValue(this.NL, this._directTarget, this._originalValue[0], -1, 0);
        this._offsetsCache = {}, this._highLimitsCache = {}, this._currentFrame = 0, this._blendingFactor = 0;
        for (let OO = 0; OO < this._events.length; OO++) this._events[OO].isDone = !1
      }
      isStopped() {
        return this._stopped
      }
      dispose() {
        const OO = this._animation.runtimeAnimations.indexOf(this);
        OO > -1 && this._animation.runtimeAnimations.splice(OO, 1)
      }
      setValue(OO, DO) {
        if (this._targetIsArray)
          for (let MO = 0; MO < this.NL.length; MO++) {
            const TO = this.NL[MO];
            this._setValue(TO, this._activeTargets[MO], OO, DO, MO)
          } else this._setValue(this.NL, this._directTarget, OO, DO, 0)
      }
      _getOriginalValues() {
        let OO, DO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        const MO = this._activeTargets[DO];
        if (RO.b.InheritOriginalValueFromActiveAnimations) {
          const OO = this._scene._activeAnimatables;
          for (let TO = 0; TO < OO.length; TO++) {
            const SO = OO[TO]._runtimeAnimations;
            for (let OO = 0; OO < SO.length; OO++) {
              const TO = SO[OO];
              if (TO !== this && TO._targetPath === this._targetPath)
                for (let OO = 0; OO < TO._activeTargets.length; OO++)
                  if (TO._activeTargets[OO] === MO && void 0 !== TO._originalValue[OO]) return void(TO._originalValue[OO] && TO._originalValue[OO].clone ? this._originalValue[DO] = TO._originalValue[OO].clone() : this._originalValue[DO] = TO._originalValue[OO])
            }
          }
        }
        OO = MO.getLocalMatrix && "_matrix" === this._targetPath ? MO.getLocalMatrix() : MO[this._targetPath], OO && OO.clone ? this._originalValue[DO] = OO.clone() : this._originalValue[DO] = OO
      }
      _registerTargetForLateAnimationBinding(OO, DO) {
        const MO = OO.target;
        this._scene._registeredForLateAnimationBindings.pushNoDuplicate(MO), MO._lateAnimationHolders || (MO._lateAnimationHolders = {}), MO._lateAnimationHolders[OO.targetPath] || (MO._lateAnimationHolders[OO.targetPath] = {
          totalWeight: 0,
          totalAdditiveWeight: 0,
          animations: [],
          additiveAnimations: [],
          originalValue: DO
        }), OO.isAdditive ? (MO._lateAnimationHolders[OO.targetPath].additiveAnimations.push(OO), MO._lateAnimationHolders[OO.targetPath].totalAdditiveWeight += OO.weight) : (MO._lateAnimationHolders[OO.targetPath].animations.push(OO), MO._lateAnimationHolders[OO.targetPath].totalWeight += OO.weight)
      }
      _setValue(OO, DO, MO, TO, SO) {
        const IO = this._scene._animationWrites,
          uO = this._scene._animationWriteCount++;
        let kO = IO[uO];
        if (kO || (kO = IO[uO] = {
            runtimeAnimation: this,
            target: OO,
            weight: TO,
            additive: !1,
            blendingFactor: 1,
            Jg: !1
          }), kO.runtimeAnimation = this, kO.target = OO, kO.weight = TO, kO.additive = this.isAdditive, kO.Jg = !1, this._currentActiveTarget = DO, this._weight = TO, this._enableBlending && this._blendingFactor <= 1) {
          if (!this._originalBlendValue) {
            const OO = DO[this._targetPath];
            OO.clone ? this._originalBlendValue = OO.clone() : this._originalBlendValue = OO
          }
          this._originalBlendValue.m ? RO.b.AllowMatrixDecomposeForInterpolation ? this._currentValue ? HO.d.DecomposeLerpToRef(this._originalBlendValue, MO, this._blendingFactor, this._currentValue) : this._currentValue = HO.d.DecomposeLerp(this._originalBlendValue, MO, this._blendingFactor) : this._currentValue ? HO.d.LerpToRef(this._originalBlendValue, MO, this._blendingFactor, this._currentValue) : this._currentValue = HO.d.Lerp(this._originalBlendValue, MO, this._blendingFactor) : this._currentValue = RO.b._UniversalLerp(this._originalBlendValue, MO, this._blendingFactor);
          const TO = OO && OO.animationPropertiesOverride ? OO.animationPropertiesOverride.blendingSpeed : this._animation.blendingSpeed;
          kO.blendingFactor = this._blendingFactor, this._blendingFactor += TO
        } else kO.blendingFactor = 1, this._currentValue ? this._currentValue.lF ? this._currentValue.lF(MO) : this._currentValue = MO : this._currentValue = MO?.clone ? MO.clone() : MO; - 1 !== TO ? this._registerTargetForLateAnimationBinding(this, this._originalValue[SO]) : this._animationState.kT === RO.b.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT ? this._currentValue.addToRef ? this._currentValue.addToRef(this._originalValue[SO], DO[this._targetPath]) : DO[this._targetPath] = this._originalValue[SO] + this._currentValue : DO[this._targetPath] = this._currentValue, OO.iTO && OO.iTO(this._animation.targetProperty)
      }
      _getCorrectLoopMode() {
        if (this.NL && this.NL.animationPropertiesOverride) {
          return "MorphTarget" === this.NL.getClassName?.() && null == this.NL._animationPropertiesOverride ? this._animation.kT : this.NL.animationPropertiesOverride.kT
        }
        return this._animation.kT
      }
      goToFrame(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        const MO = this._animation.getKeys();
        OO < MO[0].frame ? OO = MO[0].frame : OO > MO[MO.length - 1].frame && (OO = MO[MO.length - 1].frame);
        const TO = this._events;
        if (TO.length)
          for (let HO = 0; HO < TO.length; HO++) TO[HO].onlyOnce || (TO[HO].isDone = TO[HO].frame < OO);
        this._currentFrame = OO;
        const SO = this._animation._interpolate(OO, this._animationState);
        this.setValue(SO, DO)
      }
      _prepareForSpeedRatioChange(OO) {
        const DO = this._previousElapsedTime * (this._animation.framePerSecond * OO) / 1e3;
        this._absoluteFrameOffset = this._previousAbsoluteFrame - DO
      }
      animate(OO, DO, MO, TO, SO) {
        let HO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : -1;
        const IO = this._animation,
          uO = IO.targetPropertyPath;
        if (!uO || uO.length < 1) return this._stopped = !0, !1;
        let kO, aO = !0;
        const QO = this._events;
        let LO;
        if (this._coreRuntimeAnimation) LO = MO - DO, kO = this._coreRuntimeAnimation.currentFrame, this._currentFrame = kO, this._animationState.repeatCount = this._coreRuntimeAnimation._animationState.repeatCount, this._animationState.highLimitValue = this._coreRuntimeAnimation._animationState.highLimitValue, this._animationState.offsetValue = this._coreRuntimeAnimation._animationState.offsetValue, this._playbackFrom = this._coreRuntimeAnimation._playbackFrom, this._playbackTo = this._coreRuntimeAnimation._playbackTo, this._playbackFrames = this._coreRuntimeAnimation._playbackFrames, this._playbackProgress = this._coreRuntimeAnimation._playbackProgress, this._playbackJumped = this._coreRuntimeAnimation._playbackJumped, this._playbackSyncRoot = this._coreRuntimeAnimation._playbackSyncRoot;
        else {
          let HO;
          (DO < this._minFrame || DO > this._maxFrame) && (DO = this._minFrame), (MO < this._minFrame || MO > this._maxFrame) && (MO = this._maxFrame), LO = MO - DO;
          let uO = OO * (IO.framePerSecond * SO) / 1e3 + this._absoluteFrameOffset,
            gO = 0,
            zO = !1;
          const EO = TO && this._animationState.kT === RO.b.ANIMATIONLOOPMODE_YOYO;
          if (EO) {
            const OO = (uO - DO) / LO,
              MO = Math.sin(OO * Math.PI);
            uO = Math.abs(MO) * LO + DO;
            const TO = MO >= 0 ? 1 : -1;
            this._yoyoDirection !== TO && (zO = !0), this._yoyoDirection = TO
          }
          if (this._previousElapsedTime = OO, this._previousAbsoluteFrame = uO, !TO && MO >= DO && (uO >= LO && SO > 0 || uO <= 0 && SO < 0)) aO = !1, gO = IO.evaluate(MO);
          else if (!TO && DO >= MO && (uO <= LO && SO < 0 || uO >= 0 && SO > 0)) aO = !1, gO = IO.evaluate(DO);
          else if (this._animationState.kT !== RO.b.ANIMATIONLOOPMODE_CYCLE) {
            const OO = MO.toString() + DO.toString();
            if (!this._offsetsCache[OO]) {
              this._animationState.repeatCount = 0, this._animationState.kT = RO.b.ANIMATIONLOOPMODE_CYCLE;
              const TO = IO._interpolate(DO, this._animationState),
                SO = IO._interpolate(MO, this._animationState);
              switch (this._animationState.kT = this._getCorrectLoopMode(), IO.dataType) {
                case RO.b.ANIMATIONTYPE_FLOAT:
                  this._offsetsCache[OO] = SO - TO;
                  break;
                case RO.b.ANIMATIONTYPE_QUATERNION:
                case RO.b.ANIMATIONTYPE_VECTOR3:
                case RO.b.ANIMATIONTYPE_VECTOR2:
                case RO.b.ANIMATIONTYPE_SIZE:
                case RO.b.ANIMATIONTYPE_COLOR3:
                case RO.b.ANIMATIONTYPE_COLOR4:
                  this._offsetsCache[OO] = SO.subtract(TO)
              }
              this._highLimitsCache[OO] = SO
            }
            gO = this._highLimitsCache[OO], HO = this._offsetsCache[OO]
          }
          if (void 0 === HO) switch (IO.dataType) {
            case RO.b.ANIMATIONTYPE_FLOAT:
              HO = 0;
              break;
            case RO.b.ANIMATIONTYPE_QUATERNION:
              HO = RO.j;
              break;
            case RO.b.ANIMATIONTYPE_VECTOR3:
              HO = RO.s;
              break;
            case RO.b.ANIMATIONTYPE_VECTOR2:
              HO = RO.o;
              break;
            case RO.b.ANIMATIONTYPE_SIZE:
              HO = RO.n;
              break;
            case RO.b.ANIMATIONTYPE_COLOR3:
              HO = RO.f;
              break;
            case RO.b.ANIMATIONTYPE_COLOR4:
              HO = RO.h
          }
          const PO = this._host ? this._host.syncRoot : null;
          let xO, XO = this._playbackFrames,
            pO = !1;
          if (PO) {
            const OO = PO.toFrame - PO.fromFrame,
              MO = PO.masterFrame,
              TO = (MO - PO.fromFrame) / OO;
            kO = DO + LO * TO;
            const SO = PO.getAnimations()[0];
            if (SO && 0 !== OO) {
              const OO = LO * TO,
                DO = SO._playbackTo - SO._playbackFrom;
              if (0 !== DO && SO._playbackFrom <= PO.fromFrame && SO._playbackTo >= PO.toFrame) {
                XO = LO * Math.round((SO._playbackFrames - (SO._currentFrame - SO._playbackFrom)) / DO) + OO
              } else pO = (MO - this._playbackSyncMasterFrame) * (SO._playbackFrames - this._playbackSyncMasterPlayed) < 0, XO = OO;
              pO = pO || SO._playbackJumped, this._playbackSyncMasterPlayed = SO._playbackFrames, this._playbackSyncMasterFrame = MO
            }
          } else kO = uO > 0 && DO > MO || uO < 0 && DO < MO ? aO && 0 !== LO ? MO + uO % LO : DO : aO && 0 !== LO ? DO + uO % LO : MO;
          if (!EO && (SO > 0 && this.currentFrame > kO || SO < 0 && this.currentFrame < kO) || EO && zO) {
            this._onLoop();
            for (let OO = 0; OO < QO.length; OO++) QO[OO].onlyOnce || (QO[OO].isDone = !1);
            this._animationState.key = SO > 0 ? 0 : IO.getKeys().length - 1
          }
          if (this._currentFrame = kO, this._animationState.repeatCount = 0 === LO ? 0 : uO / LO | 0, this._animationState.highLimitValue = gO, this._animationState.offsetValue = HO, this._playbackFrom = DO, this._playbackTo = MO, this._playbackJumped = pO, this._playbackSyncRoot = PO, PO) xO = XO;
          else if (aO) xO = EO ? kO === DO && uO === MO ? LO : kO - DO : uO;
          else {
            const OO = 0 !== LO ? Math.floor(this._playbackFrames / LO) : 0;
            xO = (kO === MO ? OO + 1 : OO) * LO
          }
          this._playbackFrames = xO, this._playbackProgress = this._animationState.kT === RO.b.ANIMATIONLOOPMODE_CONSTANT && this._animationState.repeatCount > 0 ? LO : xO
        }
        const gO = IO._interpolate(kO, this._animationState);
        if (this.setValue(gO, HO), QO.length)
          for (let zO = 0; zO < QO.length; zO++)
            if (LO >= 0 && kO >= QO[zO].frame && QO[zO].frame >= DO || LO < 0 && kO <= QO[zO].frame && QO[zO].frame <= DO) {
              const OO = QO[zO];
              OO.isDone || (OO.onlyOnce && (QO.splice(zO, 1), zO--), OO.isDone = !0, OO.action(kO))
            } return aO || (this._stopped = !0), aO
      }
    }
    var eO = MO(43093);
    class yO {
      get syncRoot() {
        return this._syncRoot
      }
      get masterFrame() {
        return 0 === this._runtimeAnimations.length ? 0 : this._runtimeAnimations[0].currentFrame
      }
      get weight() {
        return this._weight
      }
      set weight(OO) {
        this._weight = -1 !== OO ? Math.min(Math.max(OO, 0), 1) : -1
      }
      get speedRatio() {
        return this._speedRatio
      }
      set speedRatio(OO) {
        for (let DO = 0; DO < this._runtimeAnimations.length; DO++) {
          this._runtimeAnimations[DO]._prepareForSpeedRatioChange(OO)
        }
        this._speedRatio = OO, null !== this._goToFrame && this.goToFrame(this._goToFrame)
      }
      get elapsedTime() {
        return null === this._localDelayOffset ? 0 : this._scene._animationTime - this._localDelayOffset
      }
      constructor(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 100,
          HO = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          IO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          uO = arguments.length > 6 ? arguments[6] : void 0,
          kO = arguments.length > 7 ? arguments[7] : void 0,
          aO = arguments.length > 8 ? arguments[8] : void 0,
          QO = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          LO = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0;
        this.target = DO, this.fromFrame = MO, this.toFrame = TO, this.loopAnimation = HO, this.onAnimationEnd = uO, this.onAnimationLoop = aO, this.isAdditive = QO, this.playOrder = LO, this._localDelayOffset = null, this._pausedDelay = null, this._manualJumpDelay = null, this._runtimeAnimations = new Array, this.WL = !1, this._speedRatio = 1, this._weight = -1, this._previousWeight = -1, this._syncRoot = null, this._frameToSyncFromJump = null, this._goToFrame = null, this.disposeOnEnd = !0, this.animationStarted = !1, this.onAnimationEndObservable = new SO.b, this.onAnimationLoopObservable = new SO.b, this._scene = OO, kO && this.appendAnimations(DO, kO), this._speedRatio = IO, OO._activeAnimatables.push(this)
      }
      syncWith(OO) {
        if (this._syncRoot = OO, OO) {
          const OO = this._scene._activeAnimatables.indexOf(this);
          OO > -1 && (this._scene._activeAnimatables.splice(OO, 1), this._scene._activeAnimatables.push(this))
        }
        return this
      }
      getAnimations() {
        return this._runtimeAnimations
      }
      appendAnimations(OO, DO) {
        for (let MO = 0; MO < DO.length; MO++) {
          const TO = DO[MO],
            SO = new jO(OO, TO, this._scene, this);
          SO._onLoop = () => {
            this.onAnimationLoopObservable.notifyObservers(this), this.onAnimationLoop && this.onAnimationLoop()
          }, this._runtimeAnimations.push(SO)
        }
      }
      getAnimationByTargetProperty(OO) {
        const DO = this._runtimeAnimations;
        for (let MO = 0; MO < DO.length; MO++)
          if (DO[MO].animation.targetProperty === OO) return DO[MO].animation;
        return null
      }
      getRuntimeAnimationByTargetProperty(OO) {
        const DO = this._runtimeAnimations;
        for (let MO = 0; MO < DO.length; MO++)
          if (DO[MO].animation.targetProperty === OO) return DO[MO];
        return null
      }
      reset() {
        const OO = this._runtimeAnimations;
        for (let DO = 0; DO < OO.length; DO++) OO[DO].reset(!0);
        this._localDelayOffset = null, this._pausedDelay = null
      }
      enableBlending(OO) {
        const DO = this._runtimeAnimations;
        for (let MO = 0; MO < DO.length; MO++) DO[MO].animation.enableBlending = !0, DO[MO].animation.blendingSpeed = OO
      }
      disableBlending() {
        const OO = this._runtimeAnimations;
        for (let DO = 0; DO < OO.length; DO++) OO[DO].animation.enableBlending = !1
      }
      goToFrame(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const MO = this._runtimeAnimations;
        if (MO[0]) {
          const DO = MO[0].animation.framePerSecond;
          this._frameToSyncFromJump = this._frameToSyncFromJump ?? MO[0].currentFrame;
          const TO = 0 === this.speedRatio ? 0 : (OO - this._frameToSyncFromJump) / DO * 1e3 / this.speedRatio;
          this._manualJumpDelay = -TO
        }
        for (let TO = 0; TO < MO.length; TO++) MO[TO].goToFrame(OO, DO ? this._weight : -1);
        this._goToFrame = OO
      }
      get paused() {
        return this.WL
      }
      pause() {
        this.WL || (this.WL = !0)
      }
      restart() {
        this.WL = !1
      }
      _raiseOnAnimationEnd() {
        this.onAnimationEnd && this.onAnimationEnd(), this.onAnimationEndObservable.notifyObservers(this)
      }
      stop(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          TO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (OO || DO) {
          const SO = this._scene._activeAnimatables.indexOf(this);
          if (SO > -1) {
            const HO = this._runtimeAnimations;
            for (let MO = HO.length - 1; MO >= 0; MO--) {
              const TO = HO[MO];
              OO && TO.animation.name != OO || (DO && !DO(TO.target) || (TO.dispose(), HO.splice(MO, 1)))
            }
            0 == HO.length && (MO || this._scene._activeAnimatables.splice(SO, 1), TO || this._raiseOnAnimationEnd())
          }
        } else {
          const OO = this._scene._activeAnimatables.indexOf(this);
          if (OO > -1) {
            MO || this._scene._activeAnimatables.splice(OO, 1);
            const DO = this._runtimeAnimations;
            for (let OO = 0; OO < DO.length; OO++) DO[OO].dispose();
            this._runtimeAnimations.length = 0, TO || this._raiseOnAnimationEnd()
          }
        }
      }
      async waitAsync() {
        return await new Promise((OO => {
          this.onAnimationEndObservable.add((() => {
            OO(this)
          }), void 0, void 0, this, !0)
        }))
      }
      _animate(OO) {
        if (this.WL) return this.animationStarted = !1, null === this._pausedDelay && (this._pausedDelay = OO), !0;
        if (null === this._localDelayOffset ? (this._localDelayOffset = OO, this._pausedDelay = null) : null !== this._pausedDelay && (this._localDelayOffset += OO - this._pausedDelay, this._pausedDelay = null), null !== this._manualJumpDelay && (this._localDelayOffset += this.speedRatio < 0 ? -this._manualJumpDelay : this._manualJumpDelay, this._manualJumpDelay = null, this._frameToSyncFromJump = null), this._goToFrame = null, !yO.ProcessPausedAnimatables && 0 === this._weight && 0 === this._previousWeight) return !0;
        this._previousWeight = this._weight;
        let DO = !1;
        const MO = this._runtimeAnimations;
        let TO;
        for (TO = 0; TO < MO.length; TO++) {
          const SO = MO[TO].animate(OO - this._localDelayOffset, this.fromFrame, this.toFrame, this.loopAnimation, this._speedRatio, this._weight);
          DO = DO || SO
        }
        if (this.animationStarted = DO, !DO) {
          if (this.disposeOnEnd)
            for (TO = this._scene._activeAnimatables.indexOf(this), this._scene._activeAnimatables.splice(TO, 1), TO = 0; TO < MO.length; TO++) MO[TO].dispose();
          this._raiseOnAnimationEnd(), this.disposeOnEnd && (this.onAnimationEnd = null, this.onAnimationLoop = null, this.onAnimationLoopObservable.clear(), this.onAnimationEndObservable.clear())
        }
        return DO
      }
    }

    function iO(OO) {
      if (0 === OO.totalWeight && 0 === OO.totalAdditiveWeight) return OO.originalValue;
      let DO = 1;
      const MO = HO.i.rK[0],
        TO = HO.i.rK[1],
        SO = HO.i.Quaternion[0];
      let IO = 0;
      const uO = OO.animations[0],
        kO = OO.originalValue;
      let aO, QO = !1;
      if (OO.totalWeight < 1) aO = 1 - OO.totalWeight, kO.decompose(TO, SO, MO);
      else {
        if (IO = 1, DO = OO.totalWeight, aO = uO.weight / DO, 1 == aO) {
          if (!OO.totalAdditiveWeight) return uO.currentValue;
          QO = !0
        }
        uO.currentValue.decompose(TO, SO, MO)
      }
      if (!QO) {
        TO.scaleInPlace(aO), MO.scaleInPlace(aO), SO.scaleInPlace(aO);
        for (let uO = IO; uO < OO.animations.length; uO++) {
          const IO = OO.animations[uO];
          if (0 === IO.weight) continue;
          aO = IO.weight / DO;
          const kO = HO.i.rK[2],
            QO = HO.i.rK[3],
            LO = HO.i.Quaternion[1];
          IO.currentValue.decompose(QO, LO, kO), QO.scaleAndAddToRef(aO, TO), LO.scaleAndAddToRef(HO.g.Dot(SO, LO) > 0 ? aO : -aO, SO), kO.scaleAndAddToRef(aO, MO)
        }
        SO.normalize()
      }
      for (let gO = 0; gO < OO.additiveAnimations.length; gO++) {
        const DO = OO.additiveAnimations[gO];
        if (0 === DO.weight) continue;
        const IO = HO.i.rK[2],
          uO = HO.i.rK[3],
          kO = HO.i.Quaternion[1];
        DO.currentValue.decompose(uO, kO, IO), uO.multiplyToRef(TO, uO), HO.p.LerpToRef(TO, uO, DO.weight, TO), SO.multiplyToRef(kO, kO), HO.g.SlerpToRef(SO, kO, DO.weight, SO), IO.scaleAndAddToRef(DO.weight, MO)
      }
      const LO = uO ? uO._animationState.workValue : HO.i.Matrix[0].clone();
      return HO.d.ComposeToRef(TO, SO, MO, LO), LO
    }

    function YO(OO, DO) {
      if (0 === OO.totalWeight && 0 === OO.totalAdditiveWeight) return DO;
      const MO = OO.animations[0],
        TO = OO.originalValue;
      let SO = DO;
      if (0 === OO.totalWeight && OO.totalAdditiveWeight > 0) SO.lF(TO);
      else if (1 === OO.animations.length) {
        if (HO.g.SlerpToRef(TO, MO.currentValue, Math.min(1, OO.totalWeight), SO), 0 === OO.totalAdditiveWeight) return SO
      } else if (OO.animations.length > 1) {
        let MO, IO, uO = 1;
        if (OO.totalWeight < 1) {
          const DO = 1 - OO.totalWeight;
          MO = [], IO = [], MO.push(TO), IO.push(DO)
        } else {
          if (2 === OO.animations.length && (HO.g.SlerpToRef(OO.animations[0].currentValue, OO.animations[1].currentValue, OO.animations[1].weight / OO.totalWeight, DO), 0 === OO.totalAdditiveWeight)) return DO;
          MO = [], IO = [], uO = OO.totalWeight
        }
        for (let DO = 0; DO < OO.animations.length; DO++) {
          const TO = OO.animations[DO];
          MO.push(TO.currentValue), IO.push(TO.weight / uO)
        }
        let kO = 0;
        for (let OO = 0; OO < MO.length;) OO ? (kO += IO[OO], HO.g.SlerpToRef(SO, MO[OO], IO[OO] / kO, SO), OO++) : (HO.g.SlerpToRef(MO[OO], MO[OO + 1], IO[OO + 1] / (IO[OO] + IO[OO + 1]), DO), SO = DO, kO = IO[OO] + IO[OO + 1], OO += 2)
      }
      for (let IO = 0; IO < OO.additiveAnimations.length; IO++) {
        const DO = OO.additiveAnimations[IO];
        0 !== DO.weight && (SO.multiplyToRef(DO.currentValue, HO.i.Quaternion[0]), HO.g.SlerpToRef(SO, HO.i.Quaternion[0], DO.weight, SO))
      }
      return SO
    }

    function WO(OO, DO) {
      DO && (DO.prototype.copyAnimationRange = function(OO, DO, MO) {
        let TO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          SO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        0 === this.animations.length && (this.animations.push(new RO.b(this.name, "_matrix", OO.animations[0].framePerSecond, RO.b.ANIMATIONTYPE_MATRIX, 0)), this.animations[0].setKeys([]));
        const HO = OO.animations[0].getRange(DO);
        if (!HO) return !1;
        const IO = HO.from,
          uO = HO.to,
          kO = OO.animations[0].getKeys(),
          aO = OO.length,
          QO = OO.getParent(),
          LO = this.getParent(),
          gO = TO && QO && aO && this.length && aO !== this.length,
          zO = gO && LO && QO ? LO.length / QO.length : 1,
          EO = TO && !LO && SO && (1 !== SO.x || 1 !== SO.y || 1 !== SO.z),
          PO = this.animations[0].getKeys();
        let xO, XO, pO;
        for (let wO = 0, CO = kO.length; wO < CO; wO++) xO = kO[wO], xO.frame >= IO && xO.frame <= uO && (TO ? (pO = xO.value.clone(), gO ? (XO = pO.getTranslation(), pO.setTranslation(XO.scaleInPlace(zO))) : EO && SO ? (XO = pO.getTranslation(), pO.setTranslation(XO.multiplyInPlace(SO))) : pO = xO.value) : pO = xO.value, PO.push({
          frame: xO.frame + MO,
          value: pO
        }));
        return this.animations[0].createRange(DO, IO + MO, uO + MO), !0
      }), OO && (OO.prototype._animate = function(OO) {
        const DO = this._animationWrites,
          MO = this._animationWriteCount;
        let TO = 0;
        for (let HO = this._animationStepWriteCount; HO < MO; HO++) {
          const OO = DO[HO];
          OO.Jg && -1 === OO.weight || (OO.Jg = !0, DO[HO] = DO[TO], DO[TO] = OO, TO++)
        }
        for (let HO = TO; HO < MO; HO++) {
          const OO = DO[HO];
          OO.runtimeAnimation = null, OO.target = null
        }
        if (this._animationWriteCount = TO, this._animationStepWriteCount = 0, this._animationStepEvaluated = !1, !this.animationsEnabled) return;
        const SO = eO.d.Now;
        if (!this._animationTimeLast) {
          if (this._pendingData.length > 0) return;
          this._animationTimeLast = SO
        }
        this.deltaTime = void 0 !== OO ? OO : this.useConstantAnimationDeltaTime ? 16 : (SO - this._animationTimeLast) * this.animationTimeScale, this._animationTimeLast = SO;
        const IO = this._activeAnimatables;
        if (0 === IO.length) return;
        this._animationTime += this.deltaTime;
        const uO = this._animationTime;
        this._animationStepEvaluated = !0;
        for (let HO = 0; HO < IO.length; HO++) {
          const OO = IO[HO];
          !OO._animate(uO) && OO.disposeOnEnd && HO--
        }! function(OO) {
          if (OO._registeredForLateAnimationBindings.length) {
            for (let DO = 0; DO < OO._registeredForLateAnimationBindings.length; DO++) {
              const MO = OO._registeredForLateAnimationBindings.data[DO];
              for (const OO in MO._lateAnimationHolders) {
                const DO = MO._lateAnimationHolders[OO],
                  TO = DO.animations[0],
                  SO = DO.originalValue;
                if (void 0 === SO || null === SO) continue;
                const IO = RO.b.AllowMatrixDecomposeForInterpolation && SO.m;
                let uO = MO[OO];
                if (IO) uO = iO(DO);
                else if (void 0 !== SO.w) uO = YO(DO, uO || HO.g.Identity());
                else {
                  let OO = 0,
                    MO = 1;
                  const HO = TO && TO._animationState.kT === RO.b.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT;
                  if (DO.totalWeight < 1) uO = HO ? SO.clone ? SO.clone() : SO : TO && SO.scale ? SO.scale(1 - DO.totalWeight) : TO ? SO * (1 - DO.totalWeight) : SO.clone ? SO.clone() : SO;
                  else if (TO) {
                    MO = DO.totalWeight;
                    const IO = TO.weight / MO;
                    uO = 1 !== IO ? TO.currentValue.scale ? TO.currentValue.scale(IO) : TO.currentValue * IO : (DO.animations.length > 1 || DO.additiveAnimations.length > 0) && TO.currentValue.clone ? TO.currentValue.clone() : TO.currentValue, HO && (uO.addToRef ? uO.addToRef(SO, uO) : uO += SO), OO = 1
                  }
                  for (let TO = OO; TO < DO.animations.length; TO++) {
                    const OO = DO.animations[TO],
                      SO = OO.weight / MO;
                    SO && (OO.currentValue.scaleAndAddToRef ? OO.currentValue.scaleAndAddToRef(SO, uO) : uO += OO.currentValue * SO)
                  }
                  for (let TO = 0; TO < DO.additiveAnimations.length; TO++) {
                    const OO = DO.additiveAnimations[TO],
                      MO = OO.weight;
                    MO && (OO.currentValue.scaleAndAddToRef ? OO.currentValue.scaleAndAddToRef(MO, uO) : uO += OO.currentValue * MO)
                  }
                }
                MO[OO] = uO
              }
              MO._lateAnimationHolders = {}
            }
            OO._registeredForLateAnimationBindings.reset()
          }
        }(this), this._animationStepWriteCount = this._animationWriteCount
      }, OO.prototype.sortActiveAnimatables = function() {
        this._activeAnimatables.sort(((OO, DO) => OO.playOrder - DO.playOrder))
      }, OO.prototype.beginWeightedAnimation = function(OO, DO, MO) {
        let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          SO = arguments.length > 4 ? arguments[4] : void 0,
          HO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          IO = arguments.length > 6 ? arguments[6] : void 0,
          uO = arguments.length > 7 ? arguments[7] : void 0,
          kO = arguments.length > 8 ? arguments[8] : void 0,
          aO = arguments.length > 9 ? arguments[9] : void 0,
          QO = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const LO = this.beginAnimation(OO, DO, MO, SO, HO, IO, uO, !1, kO, aO, QO);
        return LO.weight = TO, LO
      }, OO.prototype.beginAnimation = function(OO, DO, MO, TO) {
        let SO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
          HO = arguments.length > 5 ? arguments[5] : void 0,
          IO = arguments.length > 6 ? arguments[6] : void 0,
          uO = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          kO = arguments.length > 8 ? arguments[8] : void 0,
          aO = arguments.length > 9 ? arguments[9] : void 0,
          QO = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        if (SO < 0) {
          const OO = DO;
          DO = MO, MO = OO, SO = -SO
        }
        DO > MO && (SO = -SO), uO && this.stopAnimation(OO, void 0, kO), IO || (IO = new yO(this, OO, DO, MO, TO, SO, HO, void 0, aO, QO));
        const LO = !kO || kO(OO);
        if (OO.animations && LO && IO.appendAnimations(OO, OO.animations), OO.getAnimatables) {
          const QO = OO.getAnimatables();
          for (let OO = 0; OO < QO.length; OO++) this.beginAnimation(QO[OO], DO, MO, TO, SO, HO, IO, uO, kO, aO)
        }
        return IO.reset(), IO
      }, OO.prototype.beginHierarchyAnimation = function(OO, DO, MO, TO, SO) {
        let HO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          IO = arguments.length > 6 ? arguments[6] : void 0,
          uO = arguments.length > 7 ? arguments[7] : void 0,
          kO = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          aO = arguments.length > 9 ? arguments[9] : void 0,
          QO = arguments.length > 11 && void 0 !== arguments[11] && arguments[11];
        const LO = OO.getDescendants(DO),
          gO = [];
        gO.push(this.beginAnimation(OO, MO, TO, SO, HO, IO, uO, kO, aO, void 0, QO));
        for (const zO of LO) gO.push(this.beginAnimation(zO, MO, TO, SO, HO, IO, uO, kO, aO, void 0, QO));
        return gO
      }, OO.prototype.beginDirectAnimation = function(OO, DO, MO, TO, SO) {
        let HO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1;
        if (HO < 0) {
          const OO = MO;
          MO = TO, TO = OO, HO = -HO
        }
        MO > TO && (HO = -HO);
        return new yO(this, OO, MO, TO, SO, HO, arguments.length > 6 ? arguments[6] : void 0, DO, arguments.length > 7 ? arguments[7] : void 0, arguments.length > 8 && void 0 !== arguments[8] && arguments[8])
      }, OO.prototype.beginDirectHierarchyAnimation = function(OO, DO, MO, TO, SO, HO, IO, uO, kO) {
        let aO = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
        const QO = OO.getDescendants(DO),
          LO = [];
        LO.push(this.beginDirectAnimation(OO, MO, TO, SO, HO, IO, uO, kO, aO));
        for (const gO of QO) LO.push(this.beginDirectAnimation(gO, MO, TO, SO, HO, IO, uO, kO, aO));
        return LO
      }, OO.prototype.getAnimatableByTarget = function(OO) {
        for (let DO = 0; DO < this._activeAnimatables.length; DO++)
          if (this._activeAnimatables[DO].target === OO) return this._activeAnimatables[DO];
        return null
      }, OO.prototype.getAllAnimatablesByTarget = function(OO) {
        const DO = [];
        for (let MO = 0; MO < this._activeAnimatables.length; MO++) this._activeAnimatables[MO].target === OO && DO.push(this._activeAnimatables[MO]);
        return DO
      }, OO.prototype.stopAnimation = function(OO, DO, MO) {
        const TO = this.getAllAnimatablesByTarget(OO);
        for (const SO of TO) SO.stop(DO, MO)
      }, OO.prototype.stopAllAnimations = function() {
        if (this._activeAnimatables) {
          for (let OO = 0; OO < this._activeAnimatables.length; OO++) this._activeAnimatables[OO].stop(void 0, void 0, !0);
          this._activeAnimatables.length = 0
        }
        for (const OO of this.animationGroups) OO.stop()
      })
    }
    yO.ProcessPausedAnimatables = !1;
    var fO, NO = MO(43198),
      lO = MO(43467),
      dO = MO(43074);
    class qO extends lO.d {
      get _matrix() {
        return this._compose(), this._localMatrix
      }
      set _matrix(OO) {
        (OO.updateFlag !== this._localMatrix.updateFlag || this._needToCompose) && (this._needToCompose = !1, this._localMatrix.lF(OO), this._markAsDirtyAndDecompose())
      }
      constructor(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          SO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          IO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          uO = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        super(OO, DO.iG(), !1), this.name = OO, this.children = [], this.animations = [], this._index = null, this._scalingDeterminant = 1, this._needToDecompose = !0, this._needToCompose = !1, this._linkedTransformNode = null, this._waitingTransformNodeId = null, this._waitingTransformNodeUniqueId = null, this._skeleton = DO, this._localMatrix = TO?.clone() ?? HO.d.Identity(), this._restMatrix = SO ?? this._localMatrix.clone(), this._bindMatrix = IO ?? this._localMatrix.clone(), this._index = uO, this._absoluteMatrix = new HO.d, this._absoluteBindMatrix = new HO.d, this._absoluteInverseBindMatrix = new HO.d, this._finalMatrix = new HO.d, DO.bones.push(this), this.setParent(MO, !1), this._updateAbsoluteBindMatrices()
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
      set parent(OO) {
        this.setParent(OO)
      }
      setParent(OO) {
        let DO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (this.parent !== OO) {
          if (this.parent) {
            const OO = this.parent.children.indexOf(this); - 1 !== OO && this.parent.children.splice(OO, 1)
          }
          this._parentNode = OO, this.parent && this.parent.children.push(this), DO && this._updateAbsoluteBindMatrices(), this.iTO()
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
      setRestMatrix(OO) {
        this._restMatrix.lF(OO)
      }
      setRestPose(OO) {
        this.setRestMatrix(OO)
      }
      getBindPose() {
        return this.getBindMatrix()
      }
      setBindMatrix(OO) {
        this.qTO(OO)
      }
      setBindPose(OO) {
        this.setBindMatrix(OO)
      }
      getFinalMatrix() {
        return this._finalMatrix
      }
      getWorldMatrix() {
        return this.getFinalMatrix()
      }
      returnToRest() {
        if (this._linkedTransformNode) {
          const OO = HO.i.rK[0],
            DO = HO.i.Quaternion[0],
            MO = HO.i.rK[1];
          this.getRestMatrix().decompose(OO, DO, MO), this._linkedTransformNode.position.lF(MO), this._linkedTransformNode.rotationQuaternion = this._linkedTransformNode.rotationQuaternion ?? HO.g.Identity(), this._linkedTransformNode.rotationQuaternion.lF(DO), this._linkedTransformNode.yL.lF(OO)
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
      linkTransformNode(OO) {
        this._linkedTransformNode && this._skeleton._numBonesWithLinkedTransformNode--, this._linkedTransformNode = OO, this._linkedTransformNode && this._skeleton._numBonesWithLinkedTransformNode++
      }
      getTransformNode() {
        return this._linkedTransformNode
      }
      get position() {
        return this._decompose(), this.XSO
      }
      set position(OO) {
        this._decompose(), this.XSO.lF(OO), this._markAsDirtyAndCompose()
      }
      get rotation() {
        return this.getRotation()
      }
      set rotation(OO) {
        this.setRotation(OO)
      }
      get rotationQuaternion() {
        return this._decompose(), this._localRotation
      }
      set rotationQuaternion(OO) {
        this.setRotationQuaternion(OO)
      }
      get yL() {
        return this.getScale()
      }
      set yL(OO) {
        this.setScale(OO)
      }
      get animationPropertiesOverride() {
        return this._skeleton.animationPropertiesOverride
      }
      _decompose() {
        this._needToDecompose && (this._needToDecompose = !1, this._localScaling || (this._localScaling = HO.p.Zero(), this._localRotation = HO.g.Zero(), this.XSO = HO.p.Zero()), this._localMatrix.decompose(this._localScaling, this._localRotation, this.XSO))
      }
      _compose() {
        this._needToCompose && (this._localScaling ? (this._needToCompose = !1, HO.d.ComposeToRef(this._localScaling, this._localRotation, this.XSO, this._localMatrix)) : this._needToCompose = !1)
      }
      qTO(OO) {
        let DO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          MO = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._bindMatrix.lF(OO), DO && this._updateAbsoluteBindMatrices(), MO ? this._matrix = OO : this.iTO()
      }
      _updateAbsoluteBindMatrices(OO) {
        let DO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (OO || (OO = this._bindMatrix), this.parent ? OO.multiplyToRef(this.parent._absoluteBindMatrix, this._absoluteBindMatrix) : this._absoluteBindMatrix.lF(OO), this._absoluteBindMatrix.invertToRef(this._absoluteInverseBindMatrix), DO)
          for (let MO = 0; MO < this.children.length; MO++) this.children[MO]._updateAbsoluteBindMatrices();
        this._scalingDeterminant = this._absoluteBindMatrix.determinant() < 0 ? -1 : 1
      }
      iTO() {
        return this._currentRenderId++, this._childUpdateId++, this._skeleton._markAsDirty(), this
      }
      _markAsDirtyAndCompose() {
        this.iTO(), this._needToCompose = !0
      }
      _markAsDirtyAndDecompose() {
        this.iTO(), this._needToDecompose = !0
      }
      _updatePosition(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          MO = arguments.length > 2 ? arguments[2] : void 0,
          TO = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const SO = this.getLocalMatrix();
        if (0 == DO) TO ? (SO.addAtIndex(12, OO.x), SO.addAtIndex(13, OO.y), SO.addAtIndex(14, OO.z)) : SO.setTranslationFromFloats(OO.x, OO.y, OO.z);
        else {
          const DO = qO._TmpMats[0],
            IO = qO._TmpVecs[0];
          this.parent ? (DO.lF(this.parent.getAbsoluteMatrix()), MO && DO.multiplyToRef(MO.getWorldMatrix(), DO)) : HO.d.IdentityToRef(DO), TO && DO.setTranslationFromFloats(0, 0, 0), DO.invert(), HO.p.TransformCoordinatesToRef(OO, DO, IO), TO ? (SO.addAtIndex(12, IO.x), SO.addAtIndex(13, IO.y), SO.addAtIndex(14, IO.z)) : SO.setTranslationFromFloats(IO.x, IO.y, IO.z)
        }
        this._markAsDirtyAndDecompose()
      }
      translate(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          MO = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(OO, DO, MO, !0)
      }
      setPosition(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          MO = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(OO, DO, MO, !1)
      }
      setAbsolutePosition(OO, DO) {
        this.setPosition(OO, 1, DO)
      }
      scale(OO, DO, MO) {
        let TO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const SO = this.getLocalMatrix(),
          IO = qO._TmpMats[0];
        HO.d.ScalingToRef(OO, DO, MO, IO), IO.multiplyToRef(SO, SO), IO.invert();
        for (const HO of this.children) {
          const TO = HO.getLocalMatrix();
          TO.multiplyToRef(IO, TO), TO.multiplyAtIndex(12, OO), TO.multiplyAtIndex(13, DO), TO.multiplyAtIndex(14, MO), HO._markAsDirtyAndDecompose()
        }
        if (this._markAsDirtyAndDecompose(), TO)
          for (const HO of this.children) HO.scale(OO, DO, MO, TO)
      }
      setScale(OO) {
        this._decompose(), this._localScaling.lF(OO), this._markAsDirtyAndCompose()
      }
      getScale() {
        return this._decompose(), this._localScaling
      }
      getScaleToRef(OO) {
        this._decompose(), OO.lF(this._localScaling)
      }
      setYawPitchRoll(OO, DO, MO) {
        let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          SO = arguments.length > 4 ? arguments[4] : void 0;
        if (0 === TO) {
          const IO = qO._TmpQuat;
          return HO.g.RotationYawPitchRollToRef(OO, DO, MO, IO), void this.setRotationQuaternion(IO, TO, SO)
        }
        const IO = qO._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(IO, SO)) return;
        const uO = qO._TmpMats[1];
        HO.d.RotationYawPitchRollToRef(OO, DO, MO, uO), IO.multiplyToRef(uO, uO), this._rotateWithMatrix(uO, TO, SO)
      }
      rotate(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          TO = arguments.length > 3 ? arguments[3] : void 0;
        const SO = qO._TmpMats[0];
        SO.setTranslationFromFloats(0, 0, 0), HO.d.RotationAxisToRef(OO, DO, SO), this._rotateWithMatrix(SO, MO, TO)
      }
      setAxisAngle(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          TO = arguments.length > 3 ? arguments[3] : void 0;
        if (0 === MO) {
          const SO = qO._TmpQuat;
          return HO.g.RotationAxisToRef(OO, DO, SO), void this.setRotationQuaternion(SO, MO, TO)
        }
        const SO = qO._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(SO, TO)) return;
        const IO = qO._TmpMats[1];
        HO.d.RotationAxisToRef(OO, DO, IO), SO.multiplyToRef(IO, IO), this._rotateWithMatrix(IO, MO, TO)
      }
      setRotation(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          MO = arguments.length > 2 ? arguments[2] : void 0;
        this.setYawPitchRoll(OO.y, OO.x, OO.z, DO, MO)
      }
      setRotationQuaternion(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          MO = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === DO) return this._decompose(), this._localRotation.lF(OO), void this._markAsDirtyAndCompose();
        const TO = qO._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(TO, MO)) return;
        const SO = qO._TmpMats[1];
        HO.d.FromQuaternionToRef(OO, SO), TO.multiplyToRef(SO, SO), this._rotateWithMatrix(SO, DO, MO)
      }
      setRotationMatrix(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          MO = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === DO) {
          const TO = qO._TmpQuat;
          return HO.g.FromRotationMatrixToRef(OO, TO), void this.setRotationQuaternion(TO, DO, MO)
        }
        const TO = qO._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(TO, MO)) return;
        const SO = qO._TmpMats[1];
        SO.lF(OO), TO.multiplyToRef(OO, SO), this._rotateWithMatrix(SO, DO, MO)
      }
      _rotateWithMatrix(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          MO = arguments.length > 2 ? arguments[2] : void 0;
        const TO = this.getLocalMatrix(),
          SO = TO.m[12],
          HO = TO.m[13],
          IO = TO.m[14],
          uO = this.getParent(),
          kO = qO._TmpMats[3],
          aO = qO._TmpMats[4];
        uO && 1 == DO ? (MO ? (kO.lF(MO.getWorldMatrix()), uO.getAbsoluteMatrix().multiplyToRef(kO, kO)) : kO.lF(uO.getAbsoluteMatrix()), aO.lF(kO), aO.invert(), TO.multiplyToRef(kO, TO), TO.multiplyToRef(OO, TO), TO.multiplyToRef(aO, TO)) : 1 == DO && MO ? (kO.lF(MO.getWorldMatrix()), aO.lF(kO), aO.invert(), TO.multiplyToRef(kO, TO), TO.multiplyToRef(OO, TO), TO.multiplyToRef(aO, TO)) : TO.multiplyToRef(OO, TO), TO.setTranslationFromFloats(SO, HO, IO), this._markAsDirtyAndDecompose()
      }
      _getAbsoluteInverseMatrixUnscaledToRef(OO, DO) {
        const MO = qO._TmpMats[2];
        return OO.lF(this.getAbsoluteMatrix()), DO ? (OO.multiplyToRef(DO.getWorldMatrix(), OO), HO.d.ScalingToRef(DO.yL.x, DO.yL.y, DO.yL.z, MO)) : HO.d.IdentityToRef(MO), OO.invert(), !isNaN(OO.m[0]) && (MO.multiplyAtIndex(0, this._scalingDeterminant), OO.multiplyToRef(MO, OO), !0)
      }
      gC() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const MO = HO.p.Zero();
        return this.getPositionToRef(OO, DO, MO), MO
      }
      getPositionToRef() {
        let OO = arguments.length > 1 ? arguments[1] : void 0,
          DO = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) {
          const OO = this.getLocalMatrix();
          DO.x = OO.m[12], DO.y = OO.m[13], DO.z = OO.m[14]
        } else {
          const MO = qO._TmpMats[0].lF(this.getAbsoluteMatrix());
          OO && MO.multiplyToRef(OO.getWorldMatrix(), MO), DO.x = MO.m[12], DO.y = MO.m[13], DO.z = MO.m[14]
        }
      }
      getAbsolutePosition() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        const DO = HO.p.Zero();
        return this.getPositionToRef(1, OO, DO), DO
      }
      getAbsolutePositionToRef(OO, DO) {
        this.getPositionToRef(1, OO, DO)
      }
      computeAbsoluteMatrices() {
        if (this._compose(), this.parent) this._localMatrix.multiplyToRef(this.parent._absoluteMatrix, this._absoluteMatrix);
        else {
          this._absoluteMatrix.lF(this._localMatrix);
          const OO = this._skeleton.getPoseMatrix();
          OO && this._absoluteMatrix.multiplyToRef(OO, this._absoluteMatrix)
        }
        const OO = this.children,
          DO = OO.length;
        for (let MO = 0; MO < DO; MO++) OO[MO].computeAbsoluteMatrices()
      }
      computeAbsoluteTransforms() {
        this.computeAbsoluteMatrices()
      }
      fTO(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const MO = HO.p.Zero();
        return this.getDirectionToRef(OO, DO, MO), MO
      }
      getDirectionToRef(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          MO = arguments.length > 2 ? arguments[2] : void 0;
        const TO = qO._TmpMats[0].lF(this.getAbsoluteMatrix());
        DO && TO.multiplyToRef(DO.getWorldMatrix(), TO), HO.p.TransformNormalToRef(OO, TO, MO), MO.normalize()
      }
      getRotation() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const MO = HO.p.Zero();
        return this.getRotationToRef(OO, DO, MO), MO
      }
      getRotationToRef() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          MO = arguments.length > 2 ? arguments[2] : void 0;
        const TO = qO._TmpQuat;
        this.getRotationQuaternionToRef(OO, DO, TO), TO.toEulerAnglesToRef(MO)
      }
      getRotationQuaternion() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const MO = HO.g.Identity();
        return this.getRotationQuaternionToRef(OO, DO, MO), MO
      }
      getRotationQuaternionToRef() {
        let OO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          DO = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this._decompose(), DO.lF(this._localRotation);
        else {
          const MO = qO._TmpMats[0],
            TO = this.getAbsoluteMatrix();
          OO ? TO.multiplyToRef(OO.getWorldMatrix(), MO) : MO.lF(TO), MO.multiplyAtIndex(0, this._scalingDeterminant), MO.multiplyAtIndex(1, this._scalingDeterminant), MO.multiplyAtIndex(2, this._scalingDeterminant), MO.decompose(void 0, DO, void 0)
        }
      }
      getRotationMatrix() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          DO = arguments.length > 1 ? arguments[1] : void 0;
        const MO = HO.d.Identity();
        return this.getRotationMatrixToRef(OO, DO, MO), MO
      }
      getRotationMatrixToRef() {
        let OO = arguments.length > 1 ? arguments[1] : void 0,
          DO = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this.getLocalMatrix().getRotationMatrixToRef(DO);
        else {
          const MO = qO._TmpMats[0],
            TO = this.getAbsoluteMatrix();
          OO ? TO.multiplyToRef(OO.getWorldMatrix(), MO) : MO.lF(TO), MO.multiplyAtIndex(0, this._scalingDeterminant), MO.multiplyAtIndex(1, this._scalingDeterminant), MO.multiplyAtIndex(2, this._scalingDeterminant), MO.getRotationMatrixToRef(DO)
        }
      }
      getAbsolutePositionFromLocal(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const MO = HO.p.Zero();
        return this.getAbsolutePositionFromLocalToRef(OO, DO, MO), MO
      }
      getAbsolutePositionFromLocalToRef(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          MO = arguments.length > 2 ? arguments[2] : void 0;
        const TO = qO._TmpMats[0].lF(this.getAbsoluteMatrix());
        DO && TO.multiplyToRef(DO.getWorldMatrix(), TO), HO.p.TransformCoordinatesToRef(OO, TO, MO)
      }
      getLocalPositionFromAbsolute(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const MO = HO.p.Zero();
        return this.getLocalPositionFromAbsoluteToRef(OO, DO, MO), MO
      }
      getLocalPositionFromAbsoluteToRef(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          MO = arguments.length > 2 ? arguments[2] : void 0;
        const TO = qO._TmpMats[0].lF(this.getAbsoluteMatrix());
        DO && TO.multiplyToRef(DO.getWorldMatrix(), TO), TO.invert(), HO.p.TransformCoordinatesToRef(OO, TO, MO)
      }
      setCurrentPoseAsRest() {
        this.setRestMatrix(this.getLocalMatrix())
      }
      dispose() {
        this._linkedTransformNode = null;
        const OO = this._skeleton.bones.indexOf(this);
        if (-1 !== OO && this._skeleton.bones.splice(OO, 1), this._parentNode && this._parentNode.children) {
          const OO = this._parentNode.children,
            DO = OO.indexOf(this); - 1 !== DO && OO.splice(DO, 1)
        }
        super.dispose()
      }
    }
    qO._TmpVecs = (0, NO.b)(2, HO.p.Zero), qO._TmpQuat = HO.g.Identity(), qO._TmpMats = (0, NO.b)(5, HO.d.Identity), (fO = qO.prototype).copyAnimationRange ?? (fO.copyAnimationRange = (0, dO.h)("Bone", "copyAnimationRange"));
    var hO = MO(43316);
    let rO = !1;
    var cO = MO(43155),
      JO = MO(43566),
      BO = MO(43580),
      mO = MO(43571),
      FO = MO(43346);

    function tO(OO, DO) {
      const MO = (0, zO.s)(0, 1);
      QO.e.LerpToRef(DO.color1, DO.color2, MO, OO.color)
    }

    function oO(OO, DO) {
      DO.colorDead.subtractToRef(OO.color, DO._colorDiff), DO._colorDiff.scaleToRef(1 / OO.lifeTime, OO.colorStep)
    }

    function vO(OO, DO) {
      OO._properties.currentColorGradient = DO._colorGradients[0], OO._properties.currentColorGradient.getColorToRef(OO.color), OO._properties.currentColor1.lF(OO.color), DO._colorGradients.length > 1 ? DO._colorGradients[1].getColorToRef(OO._properties.currentColor2) : OO._properties.currentColor2.lF(OO.color)
    }

    function VO(OO, DO) {
      const MO = DO._colorGradients;
      TO.m.GetCurrentGradient(DO._ratio, MO, ((DO, MO, TO) => {
        DO !== OO._properties.currentColorGradient && (OO._properties.currentColor1.lF(OO._properties.currentColor2), MO.getColorToRef(OO._properties.currentColor2), OO._properties.currentColorGradient = DO), QO.e.LerpToRef(OO._properties.currentColor1, OO._properties.currentColor2, TO, OO.color), OO.color.a < 0 && (OO.color.a = 0)
      }))
    }

    function bO(OO, DO) {
      OO.colorStep.scaleToRef(DO._scaledUpdateSpeed, DO._scaledColorStep), OO.color.addInPlace(DO._scaledColorStep), OO.color.a < 0 && (OO.color.a = 0)
    }

    function GO(OO, DO) {
      TO.m.GetCurrentGradient(DO._ratio, DO._angularSpeedGradients, ((DO, MO, TO) => {
        DO !== OO._properties.currentAngularSpeedGradient && (OO._properties.currentAngularSpeed1 = OO._properties.currentAngularSpeed2, OO._properties.currentAngularSpeed2 = MO.getFactor(), OO._properties.currentAngularSpeedGradient = DO), OO.angularSpeed = (0, zO.l)(OO._properties.currentAngularSpeed1, OO._properties.currentAngularSpeed2, TO)
      }))
    }

    function nO(OO, DO) {
      OO.angle += OO.angularSpeed * DO._scaledUpdateSpeed
    }

    function OD(OO, DO) {
      DO.particleEmitterType.startDirectionFunction(DO._emitterWorldMatrix, OO.direction, OO, DO.isLocal, DO._emitterInverseWorldMatrix)
    }

    function DD(OO, DO) {
      DO.startDirectionFunction(DO._emitterWorldMatrix, OO.direction, OO, DO.isLocal)
    }

    function MD(OO, DO) {
      OO._properties.currentVelocityGradient = DO._velocityGradients[0], OO._properties.currentVelocity1 = OO._properties.currentVelocityGradient.getFactor(), DO._velocityGradients.length > 1 ? OO._properties.currentVelocity2 = DO._velocityGradients[1].getFactor() : OO._properties.currentVelocity2 = OO._properties.currentVelocity1
    }

    function TD(OO, DO) {
      OO._properties.currentLimitVelocityGradient = DO._limitVelocityGradients[0], OO._properties.currentLimitVelocity1 = OO._properties.currentLimitVelocityGradient.getFactor(), DO._limitVelocityGradients.length > 1 ? OO._properties.currentLimitVelocity2 = DO._limitVelocityGradients[1].getFactor() : OO._properties.currentLimitVelocity2 = OO._properties.currentLimitVelocity1
    }

    function SD(OO, DO) {
      TO.m.GetCurrentGradient(DO._ratio, DO._velocityGradients, ((DO, MO, TO) => {
        DO !== OO._properties.currentVelocityGradient && (OO._properties.currentVelocity1 = OO._properties.currentVelocity2, OO._properties.currentVelocity2 = MO.getFactor(), OO._properties.currentVelocityGradient = DO), OO._properties.directionScale *= (0, zO.l)(OO._properties.currentVelocity1, OO._properties.currentVelocity2, TO)
      }))
    }

    function HD(OO, DO) {
      TO.m.GetCurrentGradient(DO._ratio, DO._limitVelocityGradients, ((MO, TO, SO) => {
        MO !== OO._properties.currentLimitVelocityGradient && (OO._properties.currentLimitVelocity1 = OO._properties.currentLimitVelocity2, OO._properties.currentLimitVelocity2 = TO.getFactor(), OO._properties.currentLimitVelocityGradient = MO);
        const HO = (0, zO.l)(OO._properties.currentLimitVelocity1, OO._properties.currentLimitVelocity2, SO);
        OO.direction.length() > HO && OO.direction.scaleInPlace(DO.limitVelocityDamping)
      }))
    }

    function ID(OO) {
      OO.direction.scaleToRef(OO._properties.directionScale, OO._properties.scaledDirection)
    }

    function uD(OO, DO) {
      DO.particleEmitterType.startPositionFunction(DO._emitterWorldMatrix, OO.position, OO, DO.isLocal)
    }

    function kD(OO, DO) {
      DO.startPositionFunction(DO._emitterWorldMatrix, OO.position, OO, DO.isLocal)
    }

    function aD(OO, DO) {
      OO._properties.localPosition ? OO._properties.localPosition.lF(OO.position) : OO._properties.localPosition = OO.position.clone(), HO.p.TransformCoordinatesToRef(OO._properties.localPosition, DO._emitterWorldMatrix, OO.position)
    }

    function QD(OO, DO) {
      DO.isLocal && OO._properties.localPosition ? (OO._properties.localPosition.addInPlace(OO._properties.scaledDirection), HO.p.TransformCoordinatesToRef(OO._properties.localPosition, DO._emitterWorldMatrix, OO.position)) : OO.position.addInPlace(OO._properties.scaledDirection)
    }

    function LD(OO, DO) {
      OO._properties.currentDragGradient = DO._dragGradients[0], OO._properties.currentDrag1 = OO._properties.currentDragGradient.getFactor(), DO._dragGradients.length > 1 ? OO._properties.currentDrag2 = DO._dragGradients[1].getFactor() : OO._properties.currentDrag2 = OO._properties.currentDrag1
    }

    function gD(OO, DO) {
      TO.m.GetCurrentGradient(DO._ratio, DO._dragGradients, ((DO, MO, TO) => {
        DO !== OO._properties.currentDragGradient && (OO._properties.currentDrag1 = OO._properties.currentDrag2, OO._properties.currentDrag2 = MO.getFactor(), OO._properties.currentDragGradient = DO);
        const SO = (0, zO.l)(OO._properties.currentDrag1, OO._properties.currentDrag2, TO);
        OO._properties.scaledDirection.scaleInPlace(1 - SO)
      }))
    }

    function zD(OO, DO) {
      OO._properties.randomNoiseCoordinates1 && OO._properties.randomNoiseCoordinates2 ? (OO._properties.randomNoiseCoordinates1.EMO(Math.random(), Math.random(), Math.random()), OO._properties.randomNoiseCoordinates2.EMO(Math.random(), Math.random(), Math.random())) : (OO._properties.randomNoiseCoordinates1 = new HO.p(Math.random(), Math.random(), Math.random()), OO._properties.randomNoiseCoordinates2 = new HO.p(Math.random(), Math.random(), Math.random()))
    }

    function ED(OO, DO) {
      const MO = DO._noiseTextureData,
        TO = DO._noiseTextureSize;
      if (MO && TO && OO._properties.randomNoiseCoordinates1 && OO._properties.randomNoiseCoordinates2) {
        const SO = DO._fetchR(OO._properties.randomNoiseCoordinates1.x, OO._properties.randomNoiseCoordinates1.y, TO.width, TO.height, MO),
          IO = DO._fetchR(OO._properties.randomNoiseCoordinates1.z, OO._properties.randomNoiseCoordinates2.x, TO.width, TO.height, MO),
          uO = DO._fetchR(OO._properties.randomNoiseCoordinates2.y, OO._properties.randomNoiseCoordinates2.z, TO.width, TO.height, MO),
          kO = HO.i.rK[0],
          aO = HO.i.rK[1];
        kO.EMO((2 * SO - 1) * DO.noiseStrength.x, (2 * IO - 1) * DO.noiseStrength.y, (2 * uO - 1) * DO.noiseStrength.z), kO.scaleToRef(DO._tempScaledUpdateSpeed, aO), OO.direction.addInPlace(aO)
      }
    }

    function PD(OO, DO) {
      DO.gravity.scaleToRef(DO._tempScaledUpdateSpeed, DO._scaledGravity), OO.direction.addInPlace(DO._scaledGravity)
    }

    function xD(OO, DO) {
      OO.size = (0, zO.s)(DO.minSize, DO.maxSize), OO.scale.EMO((0, zO.s)(DO.minScaleX, DO.maxScaleX), (0, zO.s)(DO.minScaleY, DO.maxScaleY))
    }

    function XD(OO, DO) {
      OO._properties.currentSizeGradient = DO._sizeGradients[0], OO._properties.currentSize1 = OO._properties.currentSizeGradient.getFactor(), OO.size = OO._properties.currentSize1, DO._sizeGradients.length > 1 ? OO._properties.currentSize2 = DO._sizeGradients[1].getFactor() : OO._properties.currentSize2 = OO._properties.currentSize1, OO.scale.EMO((0, zO.s)(DO.minScaleX, DO.maxScaleX), (0, zO.s)(DO.minScaleY, DO.maxScaleY))
    }

    function pD(OO, DO) {
      const MO = DO._actualFrame / DO.targetStopDuration;
      TO.m.GetCurrentGradient(MO, DO._startSizeGradients, ((MO, TO, SO) => {
        MO !== DO._currentStartSizeGradient && (DO._currentStartSize1 = DO._currentStartSize2, DO._currentStartSize2 = TO.getFactor(), DO._currentStartSizeGradient = MO);
        const HO = (0, zO.l)(DO._currentStartSize1, DO._currentStartSize2, SO);
        OO.scale.scaleInPlace(HO)
      }))
    }

    function wD(OO, DO) {
      TO.m.GetCurrentGradient(DO._ratio, DO._sizeGradients, ((DO, MO, TO) => {
        DO !== OO._properties.currentSizeGradient && (OO._properties.currentSize1 = OO._properties.currentSize2, OO._properties.currentSize2 = MO.getFactor(), OO._properties.currentSizeGradient = DO), OO.size = (0, zO.l)(OO._properties.currentSize1, OO._properties.currentSize2, TO)
      }))
    }

    function CD(OO, DO) {
      OO.remapData = new HO.q(0, 1, 0, 1)
    }

    function ZD(OO, DO) {
      DO._colorRemapGradients && DO._colorRemapGradients.length > 0 && TO.m.GetCurrentGradient(DO._ratio, DO._colorRemapGradients, ((DO, MO, TO) => {
        const SO = (0, zO.l)(DO.factor1, MO.factor1, TO),
          HO = (0, zO.l)(DO.factor2, MO.factor2, TO);
        OO.remapData.x = SO, OO.remapData.y = HO - SO
      })), DO._alphaRemapGradients && DO._alphaRemapGradients.length > 0 && TO.m.GetCurrentGradient(DO._ratio, DO._alphaRemapGradients, ((DO, MO, TO) => {
        const SO = (0, zO.l)(DO.factor1, MO.factor1, TO),
          HO = (0, zO.l)(DO.factor2, MO.factor2, TO);
        OO.remapData.z = SO, OO.remapData.w = HO - SO
      }))
    }

    function KD(OO, DO) {
      const MO = (0, zO.e)(DO._actualFrame / DO.targetStopDuration);
      TO.m.GetCurrentGradient(MO, DO._lifeTimeGradients, ((DO, TO) => {
        const SO = DO,
          HO = TO,
          IO = SO.getFactor(),
          uO = HO.getFactor(),
          kO = (MO - SO.gradient) / (HO.gradient - SO.gradient);
        OO.lifeTime = (0, zO.l)(IO, uO, kO)
      })), DO._emitPower = (0, zO.s)(DO.minEmitPower, DO.maxEmitPower)
    }

    function UD(OO, DO) {
      OO.lifeTime = (0, zO.s)(DO.minLifeTime, DO.maxLifeTime), DO._emitPower = (0, zO.s)(DO.minEmitPower, DO.maxEmitPower)
    }

    function sD(OO, DO) {
      0 === DO._emitPower ? (OO._properties.initialDirection ? OO._properties.initialDirection.lF(OO.direction) : OO._properties.initialDirection = OO.direction.clone(), OO.direction.set(0, 0, 0)) : (OO._properties.initialDirection = null, OO.direction.scaleInPlace(DO._emitPower)), OO.direction.addInPlace(DO._inheritedVelocityOffset)
    }

    function AD(OO, DO) {
      OO.angularSpeed = (0, zO.s)(DO.minAngularSpeed, DO.maxAngularSpeed), OO.angle = (0, zO.s)(DO.minInitialRotation, DO.maxInitialRotation)
    }

    function RD(OO, DO) {
      OO._properties.currentAngularSpeedGradient = DO._angularSpeedGradients[0], OO.angularSpeed = OO._properties.currentAngularSpeedGradient.getFactor(), OO._properties.currentAngularSpeed1 = OO.angularSpeed, DO._angularSpeedGradients.length > 1 ? OO._properties.currentAngularSpeed2 = DO._angularSpeedGradients[1].getFactor() : OO._properties.currentAngularSpeed2 = OO._properties.currentAngularSpeed1, OO.angle = (0, zO.s)(DO.minInitialRotation, DO.maxInitialRotation)
    }

    function jD(OO, DO) {
      OO._properties.initialStartSpriteCellId = DO.startSpriteCellID, OO._properties.initialEndSpriteCellId = DO.endSpriteCellID, OO._properties.initialSpriteCellLoop = DO.spriteCellLoop
    }

    function eD(OO, DO) {
      OO.previousItem = DO.previousItem, OO.nextItem = DO, DO.previousItem && (DO.previousItem.nextItem = OO), DO.previousItem = OO
    }

    function yD(OO, DO) {
      OO.previousItem = DO, OO.nextItem = DO.nextItem, DO.nextItem && (DO.nextItem.previousItem = OO), DO.nextItem = OO
    }

    function iD(OO) {
      OO.previousItem && (OO.previousItem.nextItem = OO.nextItem), OO.nextItem && (OO.nextItem.previousItem = OO.previousItem)
    }
    var YD = MO(43617);
    class WD extends UO {
      get startDirectionFunction() {
        return this._startDirectionFunction
      }
      set startDirectionFunction(OO) {
        this._startDirectionFunction !== OO && (this._startDirectionFunction = OO, this._directionCreation.process = OO ? DD : OD)
      }
      get startPositionFunction() {
        return this._startPositionFunction
      }
      set startPositionFunction(OO) {
        this._startPositionFunction !== OO && (this._startPositionFunction = OO, this._positionCreation.process = OO ? kD : uD)
      }
      set onDispose(OO) {
        this._onDisposeObserver && this.mG.remove(this._onDisposeObserver), this._onDisposeObserver = this.mG.add(OO)
      }
      get mF() {
        return this._isDisposed
      }
      get useRampGradients() {
        return this._useRampGradients
      }
      set useRampGradients(OO) {
        this._useRampGradients !== OO && (this._useRampGradients = OO, this._resetEffect(), OO ? (this._rampCreation = {
          process: CD,
          previousItem: null,
          nextItem: null
        }, yD(this._rampCreation, this._colorDeadCreation), this._gravityProcessing && (this._remapGradientProcessing = {
          process: ZD,
          previousItem: null,
          nextItem: null
        }, yD(this._remapGradientProcessing, this._gravityProcessing))) : (iD(this._rampCreation), iD(this._remapGradientProcessing)))
      }
      get isLocal() {
        return this._isLocal
      }
      set isLocal(OO) {
        this._isLocal !== OO && (this._isLocal = OO, OO ? (this._isLocalCreation = {
          process: aD,
          previousItem: null,
          nextItem: null
        }, yD(this._isLocalCreation, this._positionCreation)) : iD(this._isLocalCreation))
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
      set _isAnimationSheetEnabled(OO) {
        this._animationSheetEnabled !== OO && (this._animationSheetEnabled = OO, OO ? (this._sheetCreation = {
          process: jD,
          previousItem: null,
          nextItem: null
        }, yD(this._sheetCreation, this._colorDeadCreation)) : iD(this._sheetCreation), this._reset())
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
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._customWrappers[OO]?.effect ?? this._customWrappers[0].effect
      }
      _getCustomDrawWrapper() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._customWrappers[OO] ?? this._customWrappers[0]
      }
      setCustomEffect(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this._customWrappers[DO] = new JO.b(this._engine), this._customWrappers[DO].effect = OO, this._customWrappers[DO].drawContext && (this._customWrappers[DO].drawContext.useInstancing = this._useInstancing)
      }
      get onBeforeDrawParticlesObservable() {
        return this._onBeforeDrawParticlesObservable || (this._onBeforeDrawParticlesObservable = new SO.b), this._onBeforeDrawParticlesObservable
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
      set noiseTexture(OO) {
        if (this.noiseTexture !== OO) {
          if (this._noiseTexture = OO, !OO) return iD(this._noiseCreation), void iD(this._noiseProcessing);
          this._noiseCreation = {
            process: zD,
            previousItem: null,
            nextItem: null
          }, yD(this._noiseCreation, this._colorDeadCreation), this._noiseProcessing = {
            process: ED,
            previousItem: null,
            nextItem: null
          }, yD(this._noiseProcessing, this._positionProcessing)
        }
      }
      constructor(OO, DO, MO) {
        let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          IO = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          uO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .01,
          aO = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        rO || (rO = !0, WO(hO.f, qO)), (0, cO.c)(), super(OO), this._emitterInverseWorldMatrix = HO.d.Identity(), this._startDirectionFunction = null, this._startPositionFunction = null, this._inheritedVelocityOffset = new HO.p, this.mG = new SO.b, this.onStoppedObservable = new SO.b, this.onStartedObservable = new SO.b, this._noiseTextureSize = null, this._noiseTextureData = null, this._particles = new Array, this._stockParticles = new Array, this._newPartsExcess = 0, this._vertexBuffers = {}, this._renderPassObserver = null, this._scaledColorStep = new QO.e(0, 0, 0, 0), this._colorDiff = new QO.e(0, 0, 0, 0), this._scaledGravity = HO.p.Zero(), this._currentRenderId = -1, this._useInstancing = !1, this._useFixedCapacityForSnapshot = !1, this._fixedCapacityHighWaterMark = 0, this._isDisposed = !1, this._started = !1, this._stopped = !1, this._actualFrame = 0, this._currentEmitRate1 = 0, this._currentEmitRate2 = 0, this._currentStartSize1 = 0, this._currentStartSize2 = 0, this.updateInAnimate = !0, this._rawTextureWidth = 256, this._useRampGradients = !1, this._updateQueueStart = null, this._startSizeCreation = null, this._createQueueStart = null, this._isLocal = !1, this.isGPU = !1, this._shaderLanguage = 0, this._onBeforeDrawParticlesObservable = null, this._emitFromParticle = OO => {}, this.recycleParticle = OO => {
          const DO = this._particles.pop();
          DO !== OO && DO.copyTo(OO), DO.metadata = null, this._stockParticles.push(DO)
        }, this._createParticle = () => {
          let OO;
          return 0 !== this._stockParticles.length ? (OO = this._stockParticles.pop(), OO._reset()) : OO = new AO(this), this._prepareParticle(OO), OO
        }, this.paused = !1, this._shadersLoaded = !1, this._capacity = DO, this._epsilon = uO, MO && "Scene" !== MO.getClassName() ? (this._engine = MO, this.defaultProjectionMatrix = HO.d.PerspectiveFovLH(.8, 1, .1, 100, this._engine.isNDCHalfZRange)) : (this._scene = MO || kO.b.LastCreatedScene, this._engine = this._scene.Dp(), this.uniqueId = this._scene.getUniqueId(), this.layerMask = this._scene.defaultRenderableLayerMask, this._scene.kU.push(this)), this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._initShaderSourceAsync(), this._lifeTimeCreation = {
          process: UD,
          previousItem: null,
          nextItem: null
        }, this._positionCreation = {
          process: uD,
          previousItem: null,
          nextItem: null
        }, yD(this._positionCreation, this._lifeTimeCreation), this._directionCreation = {
          process: OD,
          previousItem: null,
          nextItem: null
        }, yD(this._directionCreation, this._positionCreation), this._emitPowerCreation = {
          process: sD,
          previousItem: null,
          nextItem: null
        }, yD(this._emitPowerCreation, this._directionCreation), this._sizeCreation = {
          process: xD,
          previousItem: null,
          nextItem: null
        }, yD(this._sizeCreation, this._emitPowerCreation), this._angleCreation = {
          process: AD,
          previousItem: null,
          nextItem: null
        }, yD(this._angleCreation, this._sizeCreation), this._colorCreation = {
          process: tO,
          previousItem: null,
          nextItem: null
        }, yD(this._colorCreation, this._angleCreation), this._colorDeadCreation = {
          process: oO,
          previousItem: null,
          nextItem: null
        }, yD(this._colorDeadCreation, this._colorCreation), this._createQueueStart = this._lifeTimeCreation, aO || (this._colorProcessing = {
          process: bO,
          previousItem: null,
          nextItem: null
        }, this._angularSpeedProcessing = {
          process: nO,
          previousItem: null,
          nextItem: null
        }, yD(this._angularSpeedProcessing, this._colorProcessing), this._directionProcessing = {
          process: ID,
          previousItem: null,
          nextItem: null
        }, yD(this._directionProcessing, this._angularSpeedProcessing), this._positionProcessing = {
          process: QD,
          previousItem: null,
          nextItem: null
        }, yD(this._positionProcessing, this._directionProcessing), this._gravityProcessing = {
          process: PD,
          previousItem: null,
          nextItem: null
        }, yD(this._gravityProcessing, this._positionProcessing), this._updateQueueStart = this._colorProcessing), this._isAnimationSheetEnabled = IO, this._attachImageProcessingConfiguration(null), this._customWrappers = {
          0: new JO.b(this._engine)
        }, this._customWrappers[0].effect = TO, this._drawWrappers = [], this._useInstancing = this._engine.getCaps().instancedArrays, this._createIndexBuffer(), this._createVertexBuffers(), this.particleEmitterType = new LO.c, this.updateFunction = OO => {
          this.noiseTexture && (this._noiseTextureSize = this.noiseTexture.getSize(), this.noiseTexture.getContent()?.then((OO => {
            this._noiseTextureData = OO
          })));
          const DO = OO === this._particles;
          for (let MO = 0; MO < OO.length; MO++) {
            const TO = OO[MO];
            this._tempScaledUpdateSpeed = this._scaledUpdateSpeed;
            const SO = TO.age;
            if (TO.age += this._tempScaledUpdateSpeed, TO.age > TO.lifeTime) {
              const OO = TO.age - SO,
                DO = TO.lifeTime - SO;
              this._tempScaledUpdateSpeed = DO * this._tempScaledUpdateSpeed / OO, TO.age = TO.lifeTime
            }
            this._ratio = TO.age / TO.lifeTime, TO._properties.directionScale = this._tempScaledUpdateSpeed;
            let HO = this._updateQueueStart;
            for (; HO;) HO.process(TO, this), HO = HO.nextItem;
            if (this._isAnimationSheetEnabled && !aO && TO.updateCellIndex(), TO._inheritParticleInfoToSubEmitters(), TO.age >= TO.lifeTime) {
              if (this._emitFromParticle(TO), TO._properties.attachedSubEmitters) {
                for (const OO of TO._properties.attachedSubEmitters) OO.particleSystem.disposeOnStop = !0, OO.particleSystem.stop();
                TO._properties.attachedSubEmitters = null
              }
              this.recycleParticle(TO), DO && MO--
            } else;
          }
        }
      }
      serialize(OO) {
        throw new Error("Method not implemented.")
      }
      clone(OO, DO) {
        throw new Error("Method not implemented.")
      }
      _syncLifeTimeCreation() {
        this.targetStopDuration && this._lifeTimeGradients && this._lifeTimeGradients.length > 0 ? this._lifeTimeCreation.process = KD : this._lifeTimeCreation.process = UD
      }
      _syncStartSizeCreation() {
        this._startSizeGradients && this._startSizeGradients[0] && this.targetStopDuration ? this._startSizeCreation || (this._startSizeCreation = {
          process: pD,
          previousItem: null,
          nextItem: null
        }, yD(this._startSizeCreation, this._sizeCreation)) : this._startSizeCreation && (iD(this._startSizeCreation), this._startSizeCreation = null)
      }
      get targetStopDuration() {
        return this._targetStopDuration
      }
      set targetStopDuration(OO) {
        this.targetStopDuration !== OO && (this._targetStopDuration = OO, this._syncLifeTimeCreation(), this._syncStartSizeCreation())
      }
      addLifeTimeGradient(OO, DO, MO) {
        return this._lifeTimeGradients || (this._lifeTimeGradients = []), this._addFactorGradient(this._lifeTimeGradients, OO, DO, MO), this._syncLifeTimeCreation(), this
      }
      removeLifeTimeGradient(OO) {
        return this._removeFactorGradient(this._lifeTimeGradients, OO), this._syncLifeTimeCreation(), this
      }
      addSizeGradient(OO, DO, MO) {
        return this._sizeGradients || (this._sizeGradients = []), 0 === this._sizeGradients.length && (this._sizeCreation.process = XD, this._sizeGradientProcessing = {
          process: wD,
          previousItem: null,
          nextItem: null
        }, eD(this._sizeGradientProcessing, this._gravityProcessing)), this._addFactorGradient(this._sizeGradients, OO, DO, MO), this
      }
      removeSizeGradient(OO) {
        return this._removeFactorGradient(this._sizeGradients, OO), 0 === this._sizeGradients?.length && (iD(this._sizeGradientProcessing), this._sizeCreation.process = xD), this
      }
      addColorRemapGradient(OO, DO, MO) {
        return this._colorRemapGradients || (this._colorRemapGradients = []), this._addFactorGradient(this._colorRemapGradients, OO, DO, MO), this
      }
      removeColorRemapGradient(OO) {
        return this._removeFactorGradient(this._colorRemapGradients, OO), this
      }
      addAlphaRemapGradient(OO, DO, MO) {
        return this._alphaRemapGradients || (this._alphaRemapGradients = []), this._addFactorGradient(this._alphaRemapGradients, OO, DO, MO), this
      }
      removeAlphaRemapGradient(OO) {
        return this._removeFactorGradient(this._alphaRemapGradients, OO), this
      }
      addAngularSpeedGradient(OO, DO, MO) {
        return this._angularSpeedGradients || (this._angularSpeedGradients = []), 0 === this._angularSpeedGradients.length && (this._angleCreation.process = RD, this._angularSpeedGradientProcessing = {
          process: GO,
          previousItem: null,
          nextItem: null
        }, eD(this._angularSpeedGradientProcessing, this._angularSpeedProcessing)), this._addFactorGradient(this._angularSpeedGradients, OO, DO, MO), this
      }
      removeAngularSpeedGradient(OO) {
        return this._removeFactorGradient(this._angularSpeedGradients, OO), 0 === this._angularSpeedGradients?.length && (this._angleCreation.process = AD, iD(this._angularSpeedGradientProcessing)), this
      }
      addVelocityGradient(OO, DO, MO) {
        return this._velocityGradients || (this._velocityGradients = []), 0 === this._velocityGradients.length && (this._velocityCreation = {
          process: MD,
          previousItem: null,
          nextItem: null
        }, yD(this._velocityCreation, this._angleCreation), this._velocityGradientProcessing = {
          process: SD,
          previousItem: null,
          nextItem: null
        }, eD(this._velocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._velocityGradients, OO, DO, MO), this
      }
      removeVelocityGradient(OO) {
        return this._removeFactorGradient(this._velocityGradients, OO), 0 === this._velocityGradients?.length && (iD(this._velocityCreation), iD(this._velocityGradientProcessing)), this
      }
      addLimitVelocityGradient(OO, DO, MO) {
        return this._limitVelocityGradients || (this._limitVelocityGradients = []), 0 === this._limitVelocityGradients.length && (this._limitVelocityCreation = {
          process: TD,
          previousItem: null,
          nextItem: null
        }, yD(this._limitVelocityCreation, this._angleCreation), this._limitVelocityGradientProcessing = {
          process: HD,
          previousItem: null,
          nextItem: null
        }, yD(this._limitVelocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._limitVelocityGradients, OO, DO, MO), this
      }
      removeLimitVelocityGradient(OO) {
        return this._removeFactorGradient(this._limitVelocityGradients, OO), 0 === this._limitVelocityGradients?.length && (iD(this._limitVelocityCreation), iD(this._limitVelocityGradientProcessing)), this
      }
      addDragGradient(OO, DO, MO) {
        return this._dragGradients || (this._dragGradients = []), 0 === this._dragGradients.length && (this._dragCreation = {
          process: LD,
          previousItem: null,
          nextItem: null
        }, eD(this._dragCreation, this._colorDeadCreation), this._dragGradientProcessing = {
          process: gD,
          previousItem: null,
          nextItem: null
        }, eD(this._dragGradientProcessing, this._positionProcessing)), this._addFactorGradient(this._dragGradients, OO, DO, MO), this
      }
      removeDragGradient(OO) {
        return this._removeFactorGradient(this._dragGradients, OO), 0 === this._dragGradients?.length && (iD(this._dragCreation), iD(this._dragGradientProcessing)), this
      }
      addStartSizeGradient(OO, DO, MO) {
        return this._startSizeGradients || (this._startSizeGradients = []), this._addFactorGradient(this._startSizeGradients, OO, DO, MO), this._syncStartSizeCreation(), this
      }
      removeStartSizeGradient(OO) {
        return this._removeFactorGradient(this._startSizeGradients, OO), this._syncStartSizeCreation(), this
      }
      _createRampGradientTexture() {
        if (!this._rampGradients || !this._rampGradients.length || this._rampGradientsTexture || !this._scene) return;
        const OO = new Uint8Array(4 * this._rawTextureWidth),
          DO = QO.j.Color3[0];
        for (let MO = 0; MO < this._rawTextureWidth; MO++) {
          const SO = MO / this._rawTextureWidth;
          TO.m.GetCurrentGradient(SO, this._rampGradients, ((TO, SO, HO) => {
            QO.c.LerpToRef(TO.color, SO.color, HO, DO), OO[4 * MO] = 255 * DO.r, OO[4 * MO + 1] = 255 * DO.g, OO[4 * MO + 2] = 255 * DO.b, OO[4 * MO + 3] = 255
          }))
        }
        this._rampGradientsTexture = uO.d.CreateRGBATexture(OO, this._rawTextureWidth, 1, this._scene, !1, !1, 1)
      }
      getRampGradients() {
        return this._rampGradients
      }
      forceRefreshGradients() {
        this._syncRampGradientTexture()
      }
      _syncRampGradientTexture() {
        this._rampGradients && (this._rampGradients.sort(((OO, DO) => OO.gradient < DO.gradient ? -1 : OO.gradient > DO.gradient ? 1 : 0)), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._createRampGradientTexture())
      }
      addRampGradient(OO, DO) {
        this._rampGradients || (this._rampGradients = []);
        const MO = new TO.e(OO, DO);
        return this._rampGradients.push(MO), this._syncRampGradientTexture(), this
      }
      removeRampGradient(OO) {
        return this._removeGradientAndTexture(OO, this._rampGradients, this._rampGradientsTexture), this._rampGradientsTexture = null, this._rampGradients && this._rampGradients.length > 0 && this._createRampGradientTexture(), this
      }
      addColorGradient(OO, DO, MO) {
        this._colorGradients || (this._colorGradients = []), 0 === this._colorGradients.length && (this._colorCreation.process = vO, this._colorProcessing.process = VO);
        const SO = new TO.d(OO, DO, MO);
        return this._colorGradients.push(SO), this._colorGradients.sort(((OO, DO) => OO.gradient < DO.gradient ? -1 : OO.gradient > DO.gradient ? 1 : 0)), this
      }
      removeColorGradient(OO) {
        if (!this._colorGradients) return this;
        let DO = 0;
        for (const MO of this._colorGradients) {
          if (MO.gradient === OO) {
            this._colorGradients.splice(DO, 1);
            break
          }
          DO++
        }
        return 0 === this._colorGradients.length && (this._colorCreation.process = tO, this._colorProcessing.process = bO), this
      }
      resetDrawCache() {
        if (this._drawWrappers) {
          for (const OO of this._drawWrappers)
            if (OO)
              for (const DO of OO) DO?.dispose();
          this._drawWrappers = []
        }
      }
      _fetchR(OO, DO, MO, TO, SO) {
        return SO[4 * (((OO = .5 * Math.abs(OO) + .5) * MO % MO | 0) + ((DO = .5 * Math.abs(DO) + .5) * TO % TO | 0) * MO)] / 255
      }
      _reset() {
        this._resetEffect()
      }
      _resetEffect() {
        this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayObject = null), this._createVertexBuffers()
      }
      _createVertexBuffers() {
        this._vertexBufferSize = this._useInstancing ? 10 : 12, this._isAnimationSheetEnabled && (this._vertexBufferSize += 1), this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexBufferSize += 3), this._useRampGradients && (this._vertexBufferSize += 4);
        const OO = this._engine,
          DO = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
        this._vertexData = new Float32Array(this._capacity * DO), this._vertexBuffer = new IO.e(OO, this._vertexData, !0, DO);
        let MO = 0;
        const TO = this._vertexBuffer.createVertexBuffer(IO.l.PositionKind, MO, 3, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[IO.l.PositionKind] = TO, MO += 3;
        const SO = this._vertexBuffer.createVertexBuffer(IO.l.ColorKind, MO, 4, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[IO.l.ColorKind] = SO, MO += 4;
        const HO = this._vertexBuffer.createVertexBuffer("angle", MO, 1, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.angle = HO, MO += 1;
        const uO = this._vertexBuffer.createVertexBuffer("size", MO, 2, this._vertexBufferSize, this._useInstancing);
        if (this._vertexBuffers.size = uO, MO += 2, this._isAnimationSheetEnabled) {
          const OO = this._vertexBuffer.createVertexBuffer("cellIndex", MO, 1, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.cellIndex = OO, MO += 1
        }
        if (!this._isBillboardBased || 8 === this.billboardMode || 9 === this.billboardMode) {
          const OO = this._vertexBuffer.createVertexBuffer("direction", MO, 3, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.direction = OO, MO += 3
        }
        if (this._useRampGradients) {
          const OO = this._vertexBuffer.createVertexBuffer("remapData", MO, 4, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.remapData = OO, MO += 4
        }
        let kO;
        if (this._useInstancing) {
          const DO = new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]);
          this._spriteBuffer = new IO.e(OO, DO, !1, 2), kO = this._spriteBuffer.createVertexBuffer("offset", 0, 2)
        } else kO = this._vertexBuffer.createVertexBuffer("offset", MO, 2, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.offset = kO, this.resetDrawCache()
      }
      _createIndexBuffer() {
        if (this._useInstancing) return void(this._linesIndexBufferUseInstancing = this._engine.createIndexBuffer(new Uint32Array([0, 1, 1, 3, 3, 2, 2, 0, 0, 3])));
        const OO = [],
          DO = [];
        let MO = 0;
        for (let TO = 0; TO < this._capacity; TO++) OO.push(MO), OO.push(MO + 1), OO.push(MO + 2), OO.push(MO), OO.push(MO + 2), OO.push(MO + 3), DO.push(MO, MO + 1, MO + 1, MO + 2, MO + 2, MO + 3, MO + 3, MO, MO, MO + 3), MO += 4;
        this._indexBuffer = this._engine.createIndexBuffer(OO), this._linesIndexBuffer = this._engine.createIndexBuffer(DO)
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
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
        if (!this.targetStopDuration && this._hasTargetStopDurationDependantGradient()) throw "Particle system started with a targetStopDuration dependant gradient (eg. startSizeGradients) but no targetStopDuration set";
        if (OO) return this.startDelay = OO, void setTimeout((() => {
          this.start(0)
        }), OO);
        if (this._started = !0, this._stopped = !1, this._actualFrame = 0, this._preStart(), this._emitRateGradients && (this._emitRateGradients.length > 0 && (this._currentEmitRateGradient = this._emitRateGradients[0], this._currentEmitRate1 = this._currentEmitRateGradient.getFactor(), this._currentEmitRate2 = this._currentEmitRate1), this._emitRateGradients.length > 1 && (this._currentEmitRate2 = this._emitRateGradients[1].getFactor())), this._startSizeGradients && (this._startSizeGradients.length > 0 && (this._currentStartSizeGradient = this._startSizeGradients[0], this._currentStartSize1 = this._currentStartSizeGradient.getFactor(), this._currentStartSize2 = this._currentStartSize1), this._startSizeGradients.length > 1 && (this._currentStartSize2 = this._startSizeGradients[1].getFactor())), this.preWarmCycles) {
          -1 !== this.emitter?.getClassName().indexOf("Mesh") && this.emitter.computeWorldMatrix(!0), this._scene?.updateTransformMatrix();
          const OO = this.noiseTexture;
          if (OO && OO.onGeneratedObservable) OO.onGeneratedObservable.addOnce((() => {
            setTimeout((() => {
              for (let DO = 0; DO < this.preWarmCycles; DO++) this.animate(!0), OO.render()
            }))
          }));
          else
            for (let DO = 0; DO < this.preWarmCycles; DO++) this.animate(!0)
        }
        this.beginAnimationOnStart && this.animations && this.animations.length > 0 && this._scene && this._scene.beginAnimation(this, this.beginAnimationFrom, this.beginAnimationTo, this.beginAnimationLoop), this.onStartedObservable.notifyObservers(this)
      }
      stop() {
        let OO = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._stopped || (this.onStoppedObservable.notifyObservers(this), this._stopped = !0, this._postStop(OO))
      }
      _postStop(OO) {}
      reset() {
        this._stockParticles.length = 0, this._particles.length = 0
      }
      _appendParticleVertex(OO, DO, MO, TO) {
        let SO = OO * this._vertexBufferSize;
        const IO = HO.i.rK[0].lF(this._scene?.floatingOriginOffset || HO.p.ZeroReadOnly);
        if (this._vertexData[SO++] = DO.position.x + this.worldOffset.x - IO.x, this._vertexData[SO++] = DO.position.y + this.worldOffset.y - IO.y, this._vertexData[SO++] = DO.position.z + this.worldOffset.z - IO.z, this._vertexData[SO++] = DO.color.r, this._vertexData[SO++] = DO.color.g, this._vertexData[SO++] = DO.color.b, this._vertexData[SO++] = DO.color.a, this._vertexData[SO++] = DO.angle, this._vertexData[SO++] = DO.scale.x * DO.size, this._vertexData[SO++] = DO.scale.y * DO.size, this._isAnimationSheetEnabled && (this._vertexData[SO++] = DO.cellIndex), this._isBillboardBased) 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexData[SO++] = DO.direction.x, this._vertexData[SO++] = DO.direction.y, this._vertexData[SO++] = DO.direction.z);
        else if (DO._properties.initialDirection) {
          let OO = DO._properties.initialDirection;
          this.isLocal && (HO.p.TransformNormalToRef(OO, this._emitterWorldMatrix, HO.i.rK[0]), OO = HO.i.rK[0]), 0 === OO.x && 0 === OO.z && (OO.x = .001), this._vertexData[SO++] = OO.x, this._vertexData[SO++] = OO.y, this._vertexData[SO++] = OO.z
        } else {
          let OO = DO.direction;
          this.isLocal && (HO.p.TransformNormalToRef(OO, this._emitterWorldMatrix, HO.i.rK[0]), OO = HO.i.rK[0]), 0 === OO.x && 0 === OO.z && (OO.x = .001), this._vertexData[SO++] = OO.x, this._vertexData[SO++] = OO.y, this._vertexData[SO++] = OO.z
        }
        this._useRampGradients && DO.remapData && (this._vertexData[SO++] = DO.remapData.x, this._vertexData[SO++] = DO.remapData.y, this._vertexData[SO++] = DO.remapData.z, this._vertexData[SO++] = DO.remapData.w), this._useInstancing || (this._isAnimationSheetEnabled && (0 === MO ? MO = this._epsilon : 1 === MO && (MO = 1 - this._epsilon), 0 === TO ? TO = this._epsilon : 1 === TO && (TO = 1 - this._epsilon)), this._vertexData[SO++] = MO, this._vertexData[SO] = TO)
      }
      _prepareParticle(OO) {}
      _createNewOnes(OO) {
        let DO;
        for (let MO = 0; MO < OO && this._particles.length !== this._capacity; MO++) {
          DO = this._createParticle(), this._particles.push(DO);
          let OO = this._createQueueStart;
          for (; OO;) OO.process(DO, this), OO = OO.nextItem;
          DO._inheritParticleInfoToSubEmitters()
        }
      }
      _update(OO) {
        if (this._alive = this._particles.length > 0, this.emitter.position) {
          const OO = this.emitter;
          this._emitterWorldMatrix = OO.getWorldMatrix()
        } else {
          const OO = this.emitter;
          this._emitterWorldMatrix = HO.d.Translation(OO.x, OO.y, OO.z)
        }
        this._emitterWorldMatrix.invertToRef(this._emitterInverseWorldMatrix), this.updateFunction(this._particles), this._createNewOnes(OO)
      }
      static _GetAttributeNamesOrOptions() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          MO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const TO = [IO.l.PositionKind, IO.l.ColorKind, "angle", "offset", "size"];
        return OO && TO.push("cellIndex"), DO || TO.push("direction"), MO && TO.push("remapData"), TO
      }
      static _GetEffectCreationOptions() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          MO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const TO = ["invView", "view", "projection", "textureMask", "translationPivot", "eyePosition"];
        return (0, BO.c)(TO), OO && TO.push("particlesInfos"), DO && TO.push("logarithmicDepthConstant"), MO && (TO.push("vFogInfos"), TO.push("vFogColor")), TO
      }
      fillDefines(OO, DO) {
        let MO = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._scene && ((0, BO.m)(this, this._scene, OO), this.applyFog && this._scene.fogEnabled && 0 !== this._scene.fogMode && OO.push("#define FOG")), this._isAnimationSheetEnabled && OO.push("#define ANIMATESHEET"), this.useLogarithmicDepth && OO.push("#define LOGARITHMICDEPTH"), DO === UO.BLENDMODE_MULTIPLY && OO.push("#define BLENDMULTIPLYMODE"), this.isLocal && OO.push("#define LOCAL"), this._useRampGradients && OO.push("#define RAMPGRADIENT"), this._isBillboardBased) switch (OO.push("#define BILLBOARD"), this.billboardMode) {
          case 2:
            OO.push("#define BILLBOARDY");
            break;
          case 8:
          case 9:
            OO.push("#define BILLBOARDSTRETCHED"), 9 === this.billboardMode && OO.push("#define BILLBOARDSTRETCHED_LOCAL");
            break;
          case 7:
            OO.push("#define BILLBOARDMODE_ALL")
        }
        MO && this._imageProcessingConfiguration && (this._imageProcessingConfiguration.prepareDefines(this._imageProcessingConfigurationDefines), OO.push(this._imageProcessingConfigurationDefines.toString()))
      }
      fillUniformsAttributesAndSamplerNames(OO, DO, MO) {
        DO.push(...WD._GetAttributeNamesOrOptions(this._isAnimationSheetEnabled, this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode, this._useRampGradients)), OO.push(...WD._GetEffectCreationOptions(this._isAnimationSheetEnabled, this.useLogarithmicDepth, this.applyFog)), MO.push("diffuseSampler", "rampSampler"), this._imageProcessingConfiguration && ((0, FO.f)(OO, this._imageProcessingConfigurationDefines), (0, FO.e)(MO, this._imageProcessingConfigurationDefines))
      }
      _getWrapper(OO) {
        var DO;
        const MO = this._getCustomDrawWrapper(OO);
        if (MO?.effect) return MO;
        const TO = [];
        this.fillDefines(TO, OO);
        const HO = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          IO = YD.d._PrepareStringDefines(HO, TO),
          uO = IO ? YD.d.GetConfiguration(HO) : void 0;
        let kO = this._drawWrappers[HO];
        kO || (kO = this._drawWrappers[HO] = [], 0 === HO || this._renderPassObserver || (this._renderPassObserver = ((DO = this._engine)._onReleaseRenderPassObservable ?? (DO._onReleaseRenderPassObservable = new SO.b)).add((OO => {
          const DO = this._drawWrappers[OO];
          if (DO) {
            for (const OO of DO) OO?.dispose();
            delete this._drawWrappers[OO]
          }
        }))));
        let aO = kO[OO];
        aO || (aO = new JO.b(this._engine), aO.drawContext && (aO.drawContext.useInstancing = this._useInstancing), kO[OO] = aO);
        const QO = TO.join("\n");
        if (aO.defines !== QO) {
          const OO = [],
            DO = [],
            MO = [];
          this.fillUniformsAttributesAndSamplerNames(DO, OO, MO), IO && (DO.push("cameraInfo", "objectId", "meshBlendTag", "geometryZeroAlphaDiscard"), this.isLocal && void 0 !== uO?.defines.PREPASS_LOCAL_POSITION_INDEX && DO.push("inverseEmitterWM", "geometryWorldOffset")), aO.setEffect(this._engine.createEffect("particles", {
            attributes: OO,
            uniformsNames: DO,
            samplers: MO,
            defines: QO,
            shaderLanguage: this._shaderLanguage,
            multiTarget: IO,
            indexParameters: IO ? {
              buffersCount: uO?._mrtCount ?? 0
            } : void 0
          }, this._engine), QO)
        }
        return aO
      }
      _bindGeometryRendering(OO) {
        const DO = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          MO = YD.d.GetConfiguration(DO);
        if (!MO?._defines) return;
        OO.setFloat("objectId", 0), OO.setInt("meshBlendTag", 0);
        const TO = this._scene?.activeCamera;
        if (OO.setFloat2("cameraInfo", TO?.minZ ?? 0, TO?.maxZ ?? 1), this.isLocal && void 0 !== MO.defines.PREPASS_LOCAL_POSITION_INDEX) {
          OO.setMatrix("inverseEmitterWM", this._emitterInverseWorldMatrix);
          const DO = this.worldOffset.subtractToRef(this._scene?.floatingOriginOffset || HO.p.ZeroReadOnly, HO.i.rK[0]);
          OO.setVector3("geometryWorldOffset", DO)
        }
      }
      animate() {
        let OO, DO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._started && !this.paused) {
          if (!DO && this._scene) {
            if (!this.isReady()) return;
            if (this._currentRenderId === this._scene.getFrameId()) return;
            this._currentRenderId = this._scene.getFrameId()
          }
          if (this._scaledUpdateSpeed = this.updateSpeed * (DO ? this.preWarmStepOffset : this._scene?.getAnimationRatio() || 1), this.manualEmitCount > -1) OO = this.manualEmitCount, this._newPartsExcess = 0, this.manualEmitCount = 0;
          else {
            const DO = this._calculateEmitRate();
            OO = DO * this._scaledUpdateSpeed | 0, this._newPartsExcess += DO * this._scaledUpdateSpeed - OO
          }
          if (this._newPartsExcess > 1 && (OO += this._newPartsExcess | 0, this._newPartsExcess -= this._newPartsExcess | 0), this._alive = !1, this._stopped ? OO = 0 : (this._actualFrame += this._scaledUpdateSpeed, this.targetStopDuration && this._actualFrame >= this.targetStopDuration && this.stop()), this._update(OO), this._stopped && (this._alive || (this._started = !1, this.onAnimationEnd && this.onAnimationEnd(), this.disposeOnStop && this._scene && this._scene._toBeDisposed.push(this))), !DO) {
            let OO = 0;
            for (let DO = 0; DO < this._particles.length; DO++) {
              const MO = this._particles[DO];
              this._appendParticleVertices(OO, MO), OO += this._useInstancing ? 1 : 4
            }
            if (this._vertexBuffer)
              if (this._useFixedCapacityForSnapshot) {
                const OO = this._vertexBufferSize * (this._useInstancing ? 1 : 4),
                  DO = this._particles.length;
                DO < this._fixedCapacityHighWaterMark && this._vertexData.fill(0, DO * OO, this._fixedCapacityHighWaterMark * OO), this._fixedCapacityHighWaterMark = DO, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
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
        const OO = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
        this._vertexData.fill(0, 0, this._fixedCapacityHighWaterMark * OO), this._fixedCapacityHighWaterMark = 0, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
      }
      _calculateEmitRate() {
        let OO = this.emitRate;
        if (this._emitRateGradients && this._emitRateGradients.length > 0 && this.targetStopDuration) {
          const DO = this._actualFrame / this.targetStopDuration;
          TO.m.GetCurrentGradient(DO, this._emitRateGradients, ((DO, MO, TO) => {
            DO !== this._currentEmitRateGradient && (this._currentEmitRate1 = this._currentEmitRate2, this._currentEmitRate2 = MO.getFactor(), this._currentEmitRateGradient = DO), OO = (0, zO.l)(this._currentEmitRate1, this._currentEmitRate2, TO)
          }))
        }
        return OO
      }
      _appendParticleVertices(OO, DO) {
        this._appendParticleVertex(OO++, DO, 0, 0), this._useInstancing || (this._appendParticleVertex(OO++, DO, 1, 0), this._appendParticleVertex(OO++, DO, 1, 1), this._appendParticleVertex(OO, DO, 0, 1))
      }
      rebuild() {
        this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._createIndexBuffer(), this._spriteBuffer?._rebuild(), this._createVertexBuffers(), this.resetDrawCache()
      }
      async _initShaderSourceAsync() {
        this._engine.isWebGPU && !WD.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([MO.e(402).then((() => MO(68925))), MO.e(397).then((() => MO(68930)))])) : await Promise.all([MO.e(392).then((() => MO(68939))), Promise.all([MO.e(387), MO.e(724)]).then((() => MO(68944)))]), this._shadersLoaded = !0
      }
      isReady() {
        if (!this._shadersLoaded) return !1;
        if (!this.emitter || this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady() || !this.particleTexture || !this.particleTexture.isReady()) return !1;
        if (this.blendMode !== UO.BLENDMODE_MULTIPLYADD) {
          if (!this._getWrapper(this.blendMode).effect.isReady()) return !1
        } else {
          if (!this._getWrapper(UO.BLENDMODE_MULTIPLY).effect.isReady()) return !1;
          if (!this._getWrapper(UO.BLENDMODE_ADD).effect.isReady()) return !1
        }
        return !0
      }
      _render(OO) {
        const DO = this._getWrapper(OO),
          MO = DO.effect,
          TO = this._engine;
        TO.enableEffect(DO);
        const SO = this.defaultViewMatrix ?? this._scene.getViewMatrix();
        MO.setTexture("diffuseSampler", this.particleTexture), MO.setMatrix("view", SO);
        const IO = this.defaultProjectionMatrix ?? this._scene.getProjectionMatrix();
        if (MO.setMatrix("projection", IO), this._isAnimationSheetEnabled && this.particleTexture) {
          const OO = this.particleTexture.getBaseSize();
          MO.setFloat3("particlesInfos", this.spriteCellWidth / OO.width, this.spriteCellHeight / OO.height, this.spriteCellWidth / OO.width)
        }
        if (MO.setVector2("translationPivot", this.translationPivot), MO.setFloat4("textureMask", this.textureMask.r, this.textureMask.g, this.textureMask.b, this.textureMask.a), this._isBillboardBased && this._scene) {
          const OO = this._scene.activeCamera;
          MO.setVector3("eyePosition", OO.globalPosition)
        }
        this._rampGradientsTexture && (this._rampGradients && this._rampGradients.length || (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), MO.setTexture("rampSampler", this._rampGradientsTexture));
        const uO = MO.defines;
        this._scene && ((0, BO.g)(MO, this, this._scene), this.applyFog && (0, mO.i)(this._scene, void 0, MO)), uO.indexOf("#define BILLBOARDMODE_ALL") >= 0 && (SO.invertToRef(HO.i.Matrix[0]), MO.setMatrix("invView", HO.i.Matrix[0])), MO._multiTarget && this._bindGeometryRendering(MO), void 0 !== this._vertexArrayObject ? this._scene?.forceWireframe ? TO.bindBuffers(this._vertexBuffers, this._linesIndexBufferUseInstancing, MO) : (this._vertexArrayObject || (this._vertexArrayObject = this._engine.recordVertexArrayObject(this._vertexBuffers, this._indexBuffer, MO)), this._engine.bindVertexArrayObject(this._vertexArrayObject, this._indexBuffer)) : this._indexBuffer ? TO.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBuffer : this._indexBuffer, MO) : TO.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBufferUseInstancing : null, MO), this.useLogarithmicDepth && this._scene && (0, mO.r)(uO, MO, this._scene), this._imageProcessingConfiguration && !this._imageProcessingConfiguration.applyByPostProcess && this._imageProcessingConfiguration.bind(MO), this._setEngineBasedOnBlendMode(OO), MO._multiTarget && YD.d._BindZeroAlphaDiscard(TO, MO);
        let kO = !1;
        try {
          YD.d._BindAttachmentsForEffect(TO, MO) && (this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.notifyObservers(MO), this._useInstancing ? this._scene?.forceWireframe ? TO.drawElementsType(6, 0, 10, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : TO.drawArraysType(7, 0, 4, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : this._scene?.forceWireframe ? TO.drawElementsType(1, 0, 10 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)) : TO.drawElementsType(0, 0, 6 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)), kO = !0)
        } finally {
          YD.d._RestoreAttachments(TO)
        }
        return kO ? this._particles.length : 0
      }
      render() {
        if (!this.isReady() || !this._particles.length && !this._useFixedCapacityForSnapshot) return 0;
        const OO = this._engine;
        let DO;
        return OO.setState && (OO.setState(!1), this.forceDepthWrite && OO.setDepthWrite(!0)), DO = this.blendMode === UO.BLENDMODE_MULTIPLYADD ? this._render(UO.BLENDMODE_MULTIPLY) + this._render(UO.BLENDMODE_ADD) : this._render(this.blendMode), this._engine.unbindInstanceAttributes(), this._engine.setAlphaMode(0), DO
      }
      _onDispose() {}
      dispose() {
        let OO = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          MO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this._engine._onReleaseRenderPassObservable?.remove(this._renderPassObserver), this._renderPassObserver = null, this.resetDrawCache(), this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._indexBuffer && (this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null), this._linesIndexBuffer && (this._engine._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null), this._linesIndexBufferUseInstancing && (this._engine._releaseBuffer(this._linesIndexBufferUseInstancing), this._linesIndexBufferUseInstancing = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayObject = null), OO && this.particleTexture && (this.particleTexture.dispose(), this.particleTexture = null), OO && this.noiseTexture && (this.noiseTexture.dispose(), this.noiseTexture = null), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._onDispose(DO, MO), this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.clear(), this._scene) {
          const OO = this._scene.kU.indexOf(this);
          OO > -1 && this._scene.kU.splice(OO, 1), this._scene._activeParticleSystems.dispose()
        }
        this.mG.notifyObservers(this), this.mG.clear(), this.onStoppedObservable.clear(), this.onStartedObservable.clear(), this.reset(), this._isDisposed = !0
      }
    }
    WD.ForceGLSL = !1;
    var fD, ND = MO(43214);
    ! function(OO) {
      OO[OO.ATTACHED = 0] = "ATTACHED", OO[OO.END = 1] = "END"
    }(fD || (fD = {}));
    class lD {
      constructor(OO) {
        if (this.particleSystem = OO, this.type = 1, this.inheritDirection = !1, this.inheritedVelocityAmount = 0, !OO.emitter || !OO.emitter.dispose) {
          const DO = (0, ND.b)("BABYLON.AbstractMesh");
          OO.emitter = new DO("SubemitterSystemEmitter", OO.iG()), OO._disposeEmitterOnDispose = !0
        }
      }
      clone() {
        let OO = this.particleSystem.emitter;
        if (OO) {
          if (OO instanceof HO.p) OO = OO.clone();
          else if (-1 !== OO.getClassName().indexOf("Mesh")) {
            OO = new((0, ND.b)("BABYLON.Mesh"))("", OO.iG()), OO.isVisible = !1
          }
        } else OO = new HO.p;
        const DO = new lD(this.particleSystem.clone(this.particleSystem.name, OO));
        return DO.particleSystem.name += "Clone", DO.type = this.type, DO.inheritDirection = this.inheritDirection, DO.inheritedVelocityAmount = this.inheritedVelocityAmount, DO.particleSystem._disposeEmitterOnDispose = !0, DO.particleSystem.disposeOnStop = !0, DO
      }
      serialize() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const DO = {};
        return DO.type = this.type, DO.inheritDirection = this.inheritDirection, DO.inheritedVelocityAmount = this.inheritedVelocityAmount, DO.particleSystem = this.particleSystem.serialize(OO), DO
      }
      static _ParseParticleSystem(OO, DO, MO) {
        throw (0, dO.j)("ParseParticle")
      }
      static Parse(OO, DO, MO) {
        const TO = OO.particleSystem,
          SO = new lD(lD._ParseParticleSystem(TO, DO, MO, !0));
        return SO.type = OO.type, SO.inheritDirection = OO.inheritDirection, SO.inheritedVelocityAmount = OO.inheritedVelocityAmount, SO.particleSystem._isSubEmitter = !0, SO
      }
      dispose() {
        this.particleSystem.dispose()
      }
    }
    var dD = MO(43088),
      qD = MO(43247);
    const hD = () => {};
    class rD {
      constructor() {
        this.particlePositionGenerator = hD, this.particleDestinationGenerator = hD, this.particleDirectionGenerator = hD
      }
      startDirectionFunction(OO, DO, MO, TO) {
        const SO = HO.i.rK[0];
        if (this.particleDirectionGenerator && this.particleDirectionGenerator !== hD) this.particleDirectionGenerator(-1, MO, SO);
        else if (this.particleDestinationGenerator && this.particleDestinationGenerator !== hD) {
          this.particleDestinationGenerator(-1, MO, SO);
          const OO = HO.i.rK[1];
          SO.subtractToRef(MO.position, OO), OO.scaleToRef(1 / MO.lifeTime, SO)
        } else SO.set(0, 0, 0);
        TO ? DO.lF(SO) : HO.p.TransformNormalToRef(SO, OO, DO)
      }
      startPositionFunction(OO, DO, MO, TO) {
        const SO = HO.i.rK[0];
        this.particlePositionGenerator && this.particlePositionGenerator !== hD ? this.particlePositionGenerator(-1, MO, SO) : SO.set(0, 0, 0), TO ? DO.lF(SO) : HO.p.TransformCoordinatesToRef(SO, OO, DO)
      }
      clone() {
        const OO = new rD;
        return gO.e.DeepCopy(this, OO), OO
      }
      applyToShader(OO) {}
      buildUniformLayout(OO) {}
      getEffectDefines() {
        return "#define CUSTOMEMITTER"
      }
      getClassName() {
        return "CustomParticleEmitter"
      }
      serialize() {
        const OO = {};
        return OO.type = this.getClassName(), OO.particlePositionGenerator = this.particlePositionGenerator, OO.particleDestinationGenerator = this.particleDestinationGenerator, OO
      }
      parse(OO) {
        OO.particlePositionGenerator && (this.particlePositionGenerator = OO.particlePositionGenerator), OO.particleDestinationGenerator && (this.particleDestinationGenerator = OO.particleDestinationGenerator)
      }
    }
    const cD = HO.p.Zero(),
      JD = HO.p.Zero(),
      BD = HO.p.Zero();
    class mD {
      constructor() {
        this.strength = 0, this.position = HO.p.Zero()
      }
      _processParticle(OO, DO) {
        this.position.subtractToRef(OO.position, cD);
        const MO = cD.lengthSquared() + 1;
        cD.normalize().scaleToRef(this.strength / MO, JD), JD.scaleToRef(DO._tempScaledUpdateSpeed, BD), OO.direction.addInPlace(BD)
      }
      serialize() {
        return {
          position: this.position.QMO(),
          strength: this.strength
        }
      }
    }
    const FD = ["level", "hasAlpha", "getAlphaFromRGB", "gammaSpace", "coordinatesIndex", "coordinatesMode", "wrapU", "wrapV", "wrapR", "anisotropicFilteringLevel", "uOffset", "vOffset", "uScale", "vScale", "uAng", "vAng", "wAng", "uRotationCenter", "vRotationCenter", "wRotationCenter"];
    class tD extends WD {
      constructor() {
        super(...arguments), this._disposeEmitterOnDispose = !1, this.doNotSerialize = !1, this.canStart = () => !0, this._flowMap = null, this._flowMapUpdate = null, this._source = null, this._blockReference = 0, this.flowMapStrength = 1, this._attractorUpdate = null, this.metadata = null, this._emitFromParticle = OO => {
          if (!this._subEmitters || 0 === this._subEmitters.length) return;
          const DO = Math.floor(Math.random() * this._subEmitters.length);
          for (const MO of this._subEmitters[DO])
            if (1 === MO.type) {
              const DO = MO.clone();
              OO._inheritParticleInfoToSubEmitter(DO), DO.particleSystem._rootParticleSystem = this, this.activeSubSystems.push(DO.particleSystem), DO.particleSystem.start()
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
      set flowMap(OO) {
        this._flowMap !== OO && (this._flowMap = OO, this._flowMapUpdate && (iD(this._flowMapUpdate), this._flowMapUpdate = null), OO && (this._flowMapUpdate = {
          process: OO => {
            const DO = this.iG()?.getTransformMatrix();
            this._flowMap._processParticle(OO, this.flowMapStrength * this._tempScaledUpdateSpeed, DO)
          },
          previousItem: null,
          nextItem: null
        }, yD(this._flowMapUpdate, this._directionProcessing)))
      }
      addAttractor(OO) {
        super.addAttractor(OO), 1 === this._attractors.length && (this._attractorUpdate = {
          process: OO => {
            for (const DO of this._attractors) DO._processParticle(OO, this)
          },
          previousItem: null,
          nextItem: null
        }, yD(this._attractorUpdate, this._directionProcessing))
      }
      removeAttractor(OO) {
        super.removeAttractor(OO), 0 === this._attractors.length && this._attractorUpdate && iD(this._attractorUpdate)
      }
      start() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
        this.canStart() && super.start(OO)
      }
      _prepareSubEmitterInternalArray() {
        if (this._subEmitters = new Array, this.subEmitters)
          for (const OO of this.subEmitters) OO instanceof tD ? this._subEmitters.push([new lD(OO)]) : OO instanceof lD ? this._subEmitters.push([OO]) : OO instanceof Array && this._subEmitters.push(OO)
      }
      _stopSubEmitters() {
        if (this.activeSubSystems) {
          for (const OO of this.activeSubSystems) OO.stop(!0);
          this.activeSubSystems = []
        }
      }
      _removeFromRoot() {
        if (!this._rootParticleSystem) return;
        const OO = this._rootParticleSystem.activeSubSystems.indexOf(this); - 1 !== OO && this._rootParticleSystem.activeSubSystems.splice(OO, 1), this._rootParticleSystem = null
      }
      _preStart() {
        this._prepareSubEmitterInternalArray(), this._subEmitters && 0 != this._subEmitters.length && (this.activeSubSystems = [])
      }
      _postStop(OO) {
        OO && this._stopSubEmitters()
      }
      _prepareParticle(OO) {
        if (this._subEmitters && this._subEmitters.length > 0) {
          const DO = this._subEmitters[Math.floor(Math.random() * this._subEmitters.length)];
          OO._properties.attachedSubEmitters = [];
          for (const MO of DO)
            if (0 === MO.type) {
              const DO = MO.clone();
              OO._properties.attachedSubEmitters.push(DO), DO.particleSystem.start()
            }
        }
      }
      _onDispose() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._removeFromRoot(), this.subEmitters && !this._subEmitters && this._prepareSubEmitterInternalArray(), OO && this.particles)
          for (const MO of this.particles)
            if (MO._properties.attachedSubEmitters)
              for (let OO = MO._properties.attachedSubEmitters.length - 1; OO >= 0; OO -= 1) MO._properties.attachedSubEmitters[OO].dispose();
        if (DO && this.activeSubSystems)
          for (let MO = this.activeSubSystems.length - 1; MO >= 0; MO -= 1) this.activeSubSystems[MO].dispose();
        if (this._subEmitters && this._subEmitters.length) {
          for (let OO = 0; OO < this._subEmitters.length; OO++)
            for (const DO of this._subEmitters[OO]) DO.dispose();
          this._subEmitters = [], this.subEmitters = []
        }
        this._disposeEmitterOnDispose && this.emitter && this.emitter.dispose && this.emitter.dispose(!0)
      }
      static _Parse(OO, DO, MO, TO) {
        let SO;
        SO = MO instanceof dD.d ? null : MO;
        const IO = (0, ND.b)("BABYLON.Texture");
        if (IO && SO)
          if (OO.texture) DO.particleTexture = IO.Parse(OO.texture, SO, TO);
          else if (OO.textureName) {
          const MO = OO.textureSettings;
          if (DO.particleTexture = new IO(TO + OO.textureName, SO, !1, void 0 === OO.invertY || OO.invertY, MO ? MO.samplingMode : void 0), DO.particleTexture.name = OO.textureName, MO) {
            const OO = DO.particleTexture;
            for (const DO of FD) void 0 !== MO[DO] && (OO[DO] = MO[DO])
          }
        }
        if (OO.emitterId || 0 === OO.emitterId || void 0 !== OO.emitter ? (OO.emitterId || 0 === OO.emitterId) && SO ? (DO.emitter = SO.getLastMeshById(OO.emitterId), DO.emitter || (DO.emitter = HO.p.Zero())) : DO.emitter = HO.p.FromArray(OO.emitter) : DO.emitter = HO.p.Zero(), DO.isLocal = !!OO.isLocal, void 0 !== OO.renderingGroupId && (DO.renderingGroupId = OO.renderingGroupId), void 0 !== OO.isBillboardBased && (DO.isBillboardBased = OO.isBillboardBased), void 0 !== OO.billboardMode && (DO.billboardMode = OO.billboardMode), void 0 !== OO.useLogarithmicDepth && (DO.useLogarithmicDepth = OO.useLogarithmicDepth), OO.animations) {
          for (let MO = 0; MO < OO.animations.length; MO++) {
            const TO = OO.animations[MO],
              SO = (0, ND.b)("BABYLON.Animation");
            SO && DO.animations.push(SO.Parse(TO))
          }
          DO.beginAnimationOnStart = OO.beginAnimationOnStart, DO.beginAnimationFrom = OO.beginAnimationFrom, DO.beginAnimationTo = OO.beginAnimationTo, DO.beginAnimationLoop = OO.beginAnimationLoop
        }
        if (OO.autoAnimate && SO && SO.beginAnimation(DO, OO.autoAnimateFrom, OO.autoAnimateTo, OO.autoAnimateLoop, OO.autoAnimateSpeed || 1), DO.startDelay = 0 | OO.startDelay, DO.minAngularSpeed = OO.minAngularSpeed, DO.maxAngularSpeed = OO.maxAngularSpeed, DO.minSize = OO.minSize, DO.maxSize = OO.maxSize, OO.minScaleX && (DO.minScaleX = OO.minScaleX, DO.maxScaleX = OO.maxScaleX, DO.minScaleY = OO.minScaleY, DO.maxScaleY = OO.maxScaleY), void 0 !== OO.preWarmCycles && (DO.preWarmCycles = OO.preWarmCycles, DO.preWarmStepOffset = OO.preWarmStepOffset), void 0 !== OO.minInitialRotation && (DO.minInitialRotation = OO.minInitialRotation, DO.maxInitialRotation = OO.maxInitialRotation), DO.minLifeTime = OO.minLifeTime, DO.maxLifeTime = OO.maxLifeTime, DO.minEmitPower = OO.minEmitPower, DO.maxEmitPower = OO.maxEmitPower, DO.emitRate = OO.emitRate, DO.gravity = HO.p.FromArray(OO.gravity), OO.noiseStrength && (DO.noiseStrength = HO.p.FromArray(OO.noiseStrength)), DO.color1 = QO.e.FromArray(OO.color1), DO.color2 = QO.e.FromArray(OO.color2), DO.colorDead = QO.e.FromArray(OO.colorDead), DO.updateSpeed = OO.updateSpeed, DO.targetStopDuration = OO.targetStopDuration, DO.blendMode = OO.blendMode, OO.colorGradients)
          for (const HO of OO.colorGradients) DO.addColorGradient(HO.gradient, QO.e.FromArray(HO.color1), HO.color2 ? QO.e.FromArray(HO.color2) : void 0);
        if (OO.rampGradients) {
          for (const MO of OO.rampGradients) DO.addRampGradient(MO.gradient, QO.c.FromArray(MO.color));
          DO.useRampGradients = OO.useRampGradients
        }
        if (OO.colorRemapGradients)
          for (const HO of OO.colorRemapGradients) DO.addColorRemapGradient(HO.gradient, void 0 !== HO.factor1 ? HO.factor1 : HO.factor, HO.factor2);
        if (OO.alphaRemapGradients)
          for (const HO of OO.alphaRemapGradients) DO.addAlphaRemapGradient(HO.gradient, void 0 !== HO.factor1 ? HO.factor1 : HO.factor, HO.factor2);
        if (OO.sizeGradients)
          for (const HO of OO.sizeGradients) DO.addSizeGradient(HO.gradient, void 0 !== HO.factor1 ? HO.factor1 : HO.factor, HO.factor2);
        if (OO.angularSpeedGradients)
          for (const HO of OO.angularSpeedGradients) DO.addAngularSpeedGradient(HO.gradient, void 0 !== HO.factor1 ? HO.factor1 : HO.factor, HO.factor2);
        if (OO.velocityGradients)
          for (const HO of OO.velocityGradients) DO.addVelocityGradient(HO.gradient, void 0 !== HO.factor1 ? HO.factor1 : HO.factor, HO.factor2);
        if (OO.dragGradients)
          for (const HO of OO.dragGradients) DO.addDragGradient(HO.gradient, void 0 !== HO.factor1 ? HO.factor1 : HO.factor, HO.factor2);
        if (OO.emitRateGradients)
          for (const HO of OO.emitRateGradients) DO.addEmitRateGradient(HO.gradient, void 0 !== HO.factor1 ? HO.factor1 : HO.factor, HO.factor2);
        if (OO.startSizeGradients)
          for (const HO of OO.startSizeGradients) DO.addStartSizeGradient(HO.gradient, void 0 !== HO.factor1 ? HO.factor1 : HO.factor, HO.factor2);
        if (OO.lifeTimeGradients)
          for (const HO of OO.lifeTimeGradients) DO.addLifeTimeGradient(HO.gradient, void 0 !== HO.factor1 ? HO.factor1 : HO.factor, HO.factor2);
        if (OO.limitVelocityGradients) {
          for (const MO of OO.limitVelocityGradients) DO.addLimitVelocityGradient(MO.gradient, void 0 !== MO.factor1 ? MO.factor1 : MO.factor, MO.factor2);
          DO.limitVelocityDamping = OO.limitVelocityDamping
        }
        if (OO.noiseTexture && SO) {
          const MO = (0, ND.b)("BABYLON.ProceduralTexture");
          DO.noiseTexture = MO.Parse(OO.noiseTexture, SO, TO)
        }
        let uO;
        if (OO.particleEmitterType) {
          switch (OO.particleEmitterType.type) {
            case "SphereParticleEmitter":
              uO = new xO;
              break;
            case "SphereDirectedParticleEmitter":
              uO = new XO;
              break;
            case "ConeEmitter":
            case "ConeParticleEmitter":
              uO = new CO;
              break;
            case "ConeDirectedParticleEmitter":
              uO = new ZO;
              break;
            case "CylinderParticleEmitter":
              uO = new pO;
              break;
            case "CylinderDirectedParticleEmitter":
              uO = new wO;
              break;
            case "HemisphericParticleEmitter":
              uO = new PO;
              break;
            case "PointParticleEmitter":
              uO = new EO;
              break;
            case "MeshParticleEmitter":
              uO = new KO;
              break;
            case "CustomParticleEmitter":
              uO = new rD;
              break;
            default:
              uO = new LO.c
          }
          uO.parse(OO.particleEmitterType, SO)
        } else uO = new LO.c, uO.parse(OO, SO);
        DO.particleEmitterType = uO, DO.startSpriteCellID = OO.startSpriteCellID, DO.endSpriteCellID = OO.endSpriteCellID, DO.spriteCellLoop = OO.spriteCellLoop ?? !0, DO.spriteCellWidth = OO.spriteCellWidth, DO.spriteCellHeight = OO.spriteCellHeight, DO.spriteCellChangeSpeed = OO.spriteCellChangeSpeed, DO.spriteRandomStartCell = OO.spriteRandomStartCell, DO.disposeOnStop = OO.disposeOnStop ?? !1, DO.manualEmitCount = OO.manualEmitCount ?? -1
      }
      static Parse(OO, DO, MO) {
        let TO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          SO = arguments.length > 4 ? arguments[4] : void 0;
        const IO = OO.name;
        let uO, kO, aO = null,
          LO = null;
        if (DO instanceof dD.d ? uO = DO : (kO = DO, uO = kO.Dp()), OO.customShader && (0, dO.b)(uO.createEffectForParticles)) {
          LO = OO.customShader;
          const DO = LO.shaderOptions.defines.length > 0 ? LO.shaderOptions.defines.join("\n") : "";
          aO = uO.createEffectForParticles(LO.shaderPath.fragmentElement, LO.shaderOptions.uniforms, LO.shaderOptions.samplers, DO)
        }
        const gO = new tD(IO, SO || OO.capacity, DO, aO, OO.isAnimationSheetEnabled);
        if (gO.customShader = LO, gO._rootUrl = MO, OO.id && (gO.id = OO.id), OO.subEmitters) {
          gO.subEmitters = [];
          for (const TO of OO.subEmitters) {
            const OO = [];
            for (const SO of TO) OO.push(lD.Parse(SO, DO, MO));
            gO.subEmitters.push(OO)
          }
        }
        if (OO.attractors)
          for (const QO of OO.attractors) {
            const OO = new mD;
            OO.position = HO.p.FromArray(QO.position), OO.strength = QO.strength, gO.addAttractor(OO)
          }
        return tD._Parse(OO, gO, DO, MO), OO.textureMask && (gO.textureMask = QO.e.FromArray(OO.textureMask)), OO.worldOffset && (gO.worldOffset = HO.p.FromArray(OO.worldOffset)), OO.preventAutoStart && (gO.preventAutoStart = OO.preventAutoStart), OO.metadata && (gO.metadata = OO.metadata), TO || gO.preventAutoStart || gO.start(), gO
      }
      serialize() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const DO = {};
        if (tD._Serialize(DO, this, OO), DO.textureMask = this.textureMask.QMO(), DO.customShader = this.customShader, DO.preventAutoStart = this.preventAutoStart, DO.worldOffset = this.worldOffset.QMO(), this.metadata && (DO.metadata = this.metadata), this.subEmitters) {
          DO.subEmitters = [], this._subEmitters || this._prepareSubEmitterInternalArray();
          for (const MO of this._subEmitters) {
            const TO = [];
            for (const DO of MO) DO.particleSystem.doNotSerialize || TO.push(DO.serialize(OO));
            DO.subEmitters.push(TO)
          }
        }
        if (this._attractors && this._attractors.length) {
          DO.attractors = [];
          for (const OO of this._attractors) DO.attractors.push(OO.serialize())
        }
        return DO
      }
      static _Serialize(OO, DO, MO) {
        if (OO.name = DO.name, OO.id = DO.id, OO.capacity = DO.getCapacity(), OO.disposeOnStop = DO.disposeOnStop, OO.manualEmitCount = DO.manualEmitCount, DO.emitter.position) {
          const MO = DO.emitter;
          OO.emitterId = MO.id
        } else {
          const MO = DO.emitter;
          OO.emitter = MO.QMO()
        }
        if (DO.particleEmitterType && (OO.particleEmitterType = DO.particleEmitterType.serialize()), DO.particleTexture)
          if (MO) OO.texture = DO.particleTexture.serialize();
          else {
            const MO = DO.particleTexture;
            OO.textureName = DO.particleTexture.name, OO.invertY = !!MO._invertY;
            const TO = {};
            for (const OO of FD) TO[OO] = MO[OO];
            TO.samplingMode = MO.samplingMode, OO.textureSettings = TO
          } OO.isLocal = DO.isLocal, qD.d.AppendSerializedAnimations(DO, OO), OO.beginAnimationOnStart = DO.beginAnimationOnStart, OO.beginAnimationFrom = DO.beginAnimationFrom, OO.beginAnimationTo = DO.beginAnimationTo, OO.beginAnimationLoop = DO.beginAnimationLoop, OO.startDelay = DO.startDelay, OO.renderingGroupId = DO.renderingGroupId, OO.isBillboardBased = DO.isBillboardBased, OO.billboardMode = DO.billboardMode, OO.minAngularSpeed = DO.minAngularSpeed, OO.maxAngularSpeed = DO.maxAngularSpeed, OO.minSize = DO.minSize, OO.maxSize = DO.maxSize, OO.minScaleX = DO.minScaleX, OO.maxScaleX = DO.maxScaleX, OO.minScaleY = DO.minScaleY, OO.maxScaleY = DO.maxScaleY, OO.minEmitPower = DO.minEmitPower, OO.maxEmitPower = DO.maxEmitPower, OO.minLifeTime = DO.minLifeTime, OO.maxLifeTime = DO.maxLifeTime, OO.emitRate = DO.emitRate, OO.gravity = DO.gravity.QMO(), OO.noiseStrength = DO.noiseStrength.QMO(), OO.color1 = DO.color1.QMO(), OO.color2 = DO.color2.QMO(), OO.colorDead = DO.colorDead.QMO(), OO.updateSpeed = DO.updateSpeed, OO.targetStopDuration = DO.targetStopDuration, OO.blendMode = DO.blendMode, OO.preWarmCycles = DO.preWarmCycles, OO.preWarmStepOffset = DO.preWarmStepOffset, OO.minInitialRotation = DO.minInitialRotation, OO.maxInitialRotation = DO.maxInitialRotation, OO.startSpriteCellID = DO.startSpriteCellID, OO.spriteCellLoop = DO.spriteCellLoop, OO.endSpriteCellID = DO.endSpriteCellID, OO.spriteCellChangeSpeed = DO.spriteCellChangeSpeed, OO.spriteCellWidth = DO.spriteCellWidth, OO.spriteCellHeight = DO.spriteCellHeight, OO.spriteRandomStartCell = DO.spriteRandomStartCell, OO.isAnimationSheetEnabled = DO.isAnimationSheetEnabled, OO.useLogarithmicDepth = DO.useLogarithmicDepth;
        const TO = DO.getColorGradients();
        if (TO) {
          OO.colorGradients = [];
          for (const DO of TO) {
            const MO = {
              gradient: DO.gradient,
              color1: DO.color1.QMO()
            };
            DO.color2 ? MO.color2 = DO.color2.QMO() : MO.color2 = DO.color1.QMO(), OO.colorGradients.push(MO)
          }
        }
        const SO = DO.getRampGradients();
        if (SO) {
          OO.rampGradients = [];
          for (const DO of SO) {
            const MO = {
              gradient: DO.gradient,
              color: DO.color.QMO()
            };
            OO.rampGradients.push(MO)
          }
          OO.useRampGradients = DO.useRampGradients
        }
        const HO = DO.getColorRemapGradients();
        if (HO) {
          OO.colorRemapGradients = [];
          for (const DO of HO) {
            const MO = {
              gradient: DO.gradient,
              factor1: DO.factor1
            };
            void 0 !== DO.factor2 ? MO.factor2 = DO.factor2 : MO.factor2 = DO.factor1, OO.colorRemapGradients.push(MO)
          }
        }
        const IO = DO.getAlphaRemapGradients();
        if (IO) {
          OO.alphaRemapGradients = [];
          for (const DO of IO) {
            const MO = {
              gradient: DO.gradient,
              factor1: DO.factor1
            };
            void 0 !== DO.factor2 ? MO.factor2 = DO.factor2 : MO.factor2 = DO.factor1, OO.alphaRemapGradients.push(MO)
          }
        }
        const uO = DO.getSizeGradients();
        if (uO) {
          OO.sizeGradients = [];
          for (const DO of uO) {
            const MO = {
              gradient: DO.gradient,
              factor1: DO.factor1
            };
            void 0 !== DO.factor2 ? MO.factor2 = DO.factor2 : MO.factor2 = DO.factor1, OO.sizeGradients.push(MO)
          }
        }
        const kO = DO.getAngularSpeedGradients();
        if (kO) {
          OO.angularSpeedGradients = [];
          for (const DO of kO) {
            const MO = {
              gradient: DO.gradient,
              factor1: DO.factor1
            };
            void 0 !== DO.factor2 ? MO.factor2 = DO.factor2 : MO.factor2 = DO.factor1, OO.angularSpeedGradients.push(MO)
          }
        }
        const aO = DO.getVelocityGradients();
        if (aO) {
          OO.velocityGradients = [];
          for (const DO of aO) {
            const MO = {
              gradient: DO.gradient,
              factor1: DO.factor1
            };
            void 0 !== DO.factor2 ? MO.factor2 = DO.factor2 : MO.factor2 = DO.factor1, OO.velocityGradients.push(MO)
          }
        }
        const QO = DO.getDragGradients();
        if (QO) {
          OO.dragGradients = [];
          for (const DO of QO) {
            const MO = {
              gradient: DO.gradient,
              factor1: DO.factor1
            };
            void 0 !== DO.factor2 ? MO.factor2 = DO.factor2 : MO.factor2 = DO.factor1, OO.dragGradients.push(MO)
          }
        }
        const LO = DO.getEmitRateGradients();
        if (LO) {
          OO.emitRateGradients = [];
          for (const DO of LO) {
            const MO = {
              gradient: DO.gradient,
              factor1: DO.factor1
            };
            void 0 !== DO.factor2 ? MO.factor2 = DO.factor2 : MO.factor2 = DO.factor1, OO.emitRateGradients.push(MO)
          }
        }
        const gO = DO.getStartSizeGradients();
        if (gO) {
          OO.startSizeGradients = [];
          for (const DO of gO) {
            const MO = {
              gradient: DO.gradient,
              factor1: DO.factor1
            };
            void 0 !== DO.factor2 ? MO.factor2 = DO.factor2 : MO.factor2 = DO.factor1, OO.startSizeGradients.push(MO)
          }
        }
        const zO = DO.getLifeTimeGradients();
        if (zO) {
          OO.lifeTimeGradients = [];
          for (const DO of zO) {
            const MO = {
              gradient: DO.gradient,
              factor1: DO.factor1
            };
            void 0 !== DO.factor2 ? MO.factor2 = DO.factor2 : MO.factor2 = DO.factor1, OO.lifeTimeGradients.push(MO)
          }
        }
        const EO = DO.getLimitVelocityGradients();
        if (EO) {
          OO.limitVelocityGradients = [];
          for (const DO of EO) {
            const MO = {
              gradient: DO.gradient,
              factor1: DO.factor1
            };
            void 0 !== DO.factor2 ? MO.factor2 = DO.factor2 : MO.factor2 = DO.factor1, OO.limitVelocityGradients.push(MO)
          }
          OO.limitVelocityDamping = DO.limitVelocityDamping
        }
        DO.noiseTexture && (OO.noiseTexture = DO.noiseTexture.serialize())
      }
      clone(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const TO = {
          ...this._customWrappers
        };
        let SO = null;
        const HO = this._engine;
        if ((0, dO.b)(HO.createEffectForParticles) && null != this.customShader) {
          SO = this.customShader;
          const OO = SO.shaderOptions.defines.length > 0 ? SO.shaderOptions.defines.join("\n") : "",
            DO = HO.createEffectForParticles(SO.shaderPath.fragmentElement, SO.shaderOptions.uniforms, SO.shaderOptions.samplers, OO);
          TO[0] ? TO[0].effect = DO : this.setCustomEffect(DO, 0)
        }
        const IO = this.serialize(MO),
          uO = !1 === MO && this.particleTexture ? this.particleTexture.clone() : null;
        uO && (IO.textureName = void 0);
        const kO = tD.Parse(IO, this._scene || this._engine, this._rootUrl);
        return kO.name = OO, kO.customShader = SO, kO._customWrappers = TO, uO && (kO.particleTexture = uO), void 0 === DO && (DO = this.emitter), this.noiseTexture && (kO.noiseTexture = this.noiseTexture.clone()), kO.emitter = DO, this.preventAutoStart || kO.start(), kO
      }
    }
    tD.BILLBOARDMODE_Y = 2, tD.BILLBOARDMODE_ALL = 7, tD.BILLBOARDMODE_STRETCHED = 8, tD.BILLBOARDMODE_STRETCHED_LOCAL = 9;
    let oD = !1;
    oD || (oD = !0, lD._ParseParticleSystem = tD.Parse)
  },
  66423: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      SkyMaterial: () => wO,
      _MaxColorValueForRenderTarget: () => pO
    });
    var TO = MO(43223),
      SO = MO(43227),
      HO = MO(43247),
      IO = MO(43627),
      uO = MO(43526),
      kO = MO(43592),
      aO = MO(66397),
      QO = MO(45701),
      LO = MO(43310),
      gO = MO(43214),
      zO = MO(43610),
      EO = MO(43599),
      PO = MO(43580),
      xO = MO(43571);
    class XO extends uO.e {
      constructor() {
        super(), this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.VERTEXCOLOR = !1, this.VERTEXALPHA = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.SKIPFINALCOLORCLAMP = !1, this.DITHER = !1, this.LOGARITHMICDEPTH = !1, this.SKY_RAW_HDR_OUTPUT = !1, this.rebuild()
      }
    }

    function pO(OO) {
      switch (OO) {
        case aO.b.TEXTURETYPE_HALF_FLOAT:
          return 65504;
        case aO.b.TEXTURETYPE_FLOAT:
          return 3e38;
        default:
          return 1
      }
    }
    let wO = (() => {
      var OO;
      let DO, uO, aO, gO, wO, CO, ZO, KO, UO, sO, AO, RO, jO, eO, yO, iO = kO.e,
        YO = [],
        WO = [],
        fO = [],
        NO = [],
        lO = [],
        dO = [],
        qO = [],
        hO = [],
        rO = [],
        cO = [],
        JO = [],
        BO = [],
        mO = [],
        FO = [],
        tO = [],
        oO = [],
        vO = [],
        VO = [],
        bO = [],
        GO = [],
        nO = [],
        OD = [],
        DD = [],
        MD = [],
        TD = [],
        SD = [],
        HD = [],
        ID = [],
        uD = [],
        kD = [];
      return OO = class extends iO {
        constructor(OO, DO) {
          super(OO, DO, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.luminance = (0, TO.m)(this, YO, 1), this.turbidity = ((0, TO.m)(this, WO), (0, TO.m)(this, fO, 10)), this.rayleigh = ((0, TO.m)(this, NO), (0, TO.m)(this, lO, 2)), this.mieCoefficient = ((0, TO.m)(this, dO), (0, TO.m)(this, qO, .005)), this.mieDirectionalG = ((0, TO.m)(this, hO), (0, TO.m)(this, rO, .8)), this.distance = ((0, TO.m)(this, cO), (0, TO.m)(this, JO, 500)), this.inclination = ((0, TO.m)(this, BO), (0, TO.m)(this, mO, .49)), this.azimuth = ((0, TO.m)(this, FO), (0, TO.m)(this, tO, .25)), this.sunPosition = ((0, TO.m)(this, oO), (0, TO.m)(this, vO, new IO.k(0, 100, 0))), this.useSunPosition = ((0, TO.m)(this, VO), (0, TO.m)(this, bO, !1)), this.cameraOffset = ((0, TO.m)(this, GO), (0, TO.m)(this, nO, IO.k.Zero())), this.up = ((0, TO.m)(this, OD), (0, TO.m)(this, DD, IO.k.Up())), this.dithering = ((0, TO.m)(this, MD), (0, TO.m)(this, TD, !1)), this.rawHdrOutput = ((0, TO.m)(this, SD), (0, TO.m)(this, HD, !1)), this.cloudiness = ((0, TO.m)(this, ID), (0, TO.m)(this, uD, 0)), this._cameraPosition = ((0, TO.m)(this, kD), IO.k.Zero()), this._skyOrientation = new IO.g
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
        isReadyForSubMesh(DO, MO) {
          const TO = MO._drawWrapper;
          if (this.isFrozen && TO.effect && TO._wasPreviouslyReady) return !0;
          MO.materialDefines || (MO.materialDefines = new XO);
          const SO = MO.materialDefines,
            HO = this.iG();
          if (this._isReadyForSubMesh(MO)) return !0;
          if ((0, xO.$)(DO, HO, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, !1, SO, void 0, void 0, void 0, this._isVertexOutputInvariant), (0, xO.S)(DO, SO, !0, !1), SO.IMAGEPROCESSINGPOSTPROCESS !== HO.imageProcessingConfiguration.applyByPostProcess && SO.markAsMiscDirty(), SO.DITHER !== this.dithering && SO.markAsMiscDirty(), SO.SKY_RAW_HDR_OUTPUT !== this.rawHdrOutput && SO.markAsMiscDirty(), SO.isDirty) {
            SO.markAsProcessed(), HO.resetCachedMaterial();
            const DO = new EO.b;
            SO.FOG && DO.addFallback(1, "FOG"), SO.IMAGEPROCESSINGPOSTPROCESS = HO.imageProcessingConfiguration.applyByPostProcess, SO.DITHER = this.dithering, SO.SKY_RAW_HDR_OUTPUT = this.rawHdrOutput;
            const TO = [QO.f.PositionKind];
            SO.VERTEXCOLOR && TO.push(QO.f.ColorKind);
            const IO = "sky",
              uO = ["world", "viewProjection", "view", "vFogInfos", "vFogColor", "logarithmicDepthConstant", "pointSize", "luminance", "turbidity", "rayleigh", "mieCoefficient", "mieDirectionalG", "sunPosition", "cameraPosition", "cameraOffset", "up", "cloudiness", "maxColorValue"];
            (0, PO.c)(uO);
            const kO = SO.toString();
            MO.setEffect(HO.Dp().createEffect(IO, {
              attributes: TO,
              uniformsNames: uO,
              uniformBuffersNames: [],
              samplers: [],
              defines: kO,
              fallbacks: DO,
              onCompiled: this.onCompiled,
              onError: this.onError,
              shaderLanguage: this._shaderLanguage,
              extraInitializationsAsync: OO._ShaderLoader.getLoadCallback(this._shaderLanguage)
            }, HO.Dp()), SO, this._materialContext)
          }
          return !(!MO.effect || !MO.effect.isReady()) && (SO._renderId = HO.getRenderId(), TO._wasPreviouslyReady = !0, !0)
        }
        bindForSubMesh(OO, DO, MO) {
          const TO = this.iG(),
            SO = MO.materialDefines;
          if (!SO) return;
          const HO = MO.effect;
          if (!HO) return;
          this._activeEffect = HO, this.bindOnlyWorldMatrix(OO), this._activeEffect.setMatrix("viewProjection", TO.getTransformMatrix()), this._mustRebind(TO, HO, MO) && ((0, PO.g)(HO, this, TO), this.pointsCloud && this._activeEffect.setFloat("pointSize", this.pointSize), this._useLogarithmicDepth && (0, xO.r)(SO, HO, TO)), TO.fogEnabled && DO.applyFog && TO.fogMode !== LO.e.FOGMODE_NONE && this._activeEffect.setMatrix("view", TO.getViewMatrix()), (0, xO.i)(TO, DO, this._activeEffect, this.rawHdrOutput);
          const uO = TO.activeCamera;
          if (uO) {
            const OO = uO.getWorldMatrix();
            this._cameraPosition.x = OO.m[12], this._cameraPosition.y = OO.m[13], this._cameraPosition.z = OO.m[14], this._activeEffect.setVector3("cameraPosition", IO.j.rK[0].lF(this._cameraPosition).GMO(TO.floatingOriginOffset))
          }
          if (this._activeEffect.setVector3("cameraOffset", this.cameraOffset), this._activeEffect.setVector3("up", this.up), (this.rawHdrOutput || this.luminance > 0) && this._activeEffect.setFloat("luminance", this.luminance), this._activeEffect.setFloat("turbidity", this.turbidity), this._activeEffect.setFloat("rayleigh", this.rayleigh), this._activeEffect.setFloat("mieCoefficient", this.mieCoefficient), this._activeEffect.setFloat("mieDirectionalG", this.mieDirectionalG), this._activeEffect.setFloat("cloudiness", this.cloudiness), this.rawHdrOutput) {
            const OO = TO.Dp()._currentRenderTarget;
            this._activeEffect.setFloat("maxColorValue", pO(OO?.texture?.type))
          }
          if (!this.useSunPosition) {
            const OO = Math.PI * (this.inclination - .5),
              DO = 2 * Math.PI * (this.azimuth - .5);
            this.sunPosition.x = this.distance * Math.cos(DO) * Math.cos(OO), this.sunPosition.y = this.distance * Math.sin(-OO), this.sunPosition.z = this.distance * Math.sin(DO) * Math.cos(OO), IO.g.FromUnitVectorsToRef(IO.k.UpReadOnly, this.up, this._skyOrientation), this.sunPosition.rotateByQuaternionToRef(this._skyOrientation, this.sunPosition)
          }
          this._activeEffect.setVector3("sunPosition", this.sunPosition), this._afterBind(DO, this._activeEffect, MO)
        }
        getAnimatables() {
          return []
        }
        dispose(OO) {
          super.dispose(OO)
        }
        clone(DO) {
          return HO.d.Clone((() => new OO(DO, this.iG())), this)
        }
        serialize() {
          const OO = super.serialize();
          return OO.customType = "BABYLON.SkyMaterial", OO
        }
        getClassName() {
          return "SkyMaterial"
        }
        static Parse(DO, MO, TO) {
          return HO.d.Parse((() => new OO(DO.name, MO)), DO, MO, TO)
        }
      }, (() => {
        const MO = "function" === typeof Symbol && Symbol.metadata ? Object.create(iO[Symbol.metadata] ?? null) : void 0;
        DO = [(0, SO.J)()], uO = [(0, SO.J)()], aO = [(0, SO.J)()], gO = [(0, SO.J)()], wO = [(0, SO.J)()], CO = [(0, SO.J)()], ZO = [(0, SO.J)()], KO = [(0, SO.J)()], UO = [(0, SO.I)()], sO = [(0, SO.J)()], AO = [(0, SO.I)()], RO = [(0, SO.I)()], jO = [(0, SO.J)()], eO = [(0, SO.J)()], yO = [(0, SO.J)()], (0, TO.j)(null, null, DO, {
          kind: "field",
          name: "luminance",
          static: !1,
          private: !1,
          access: {
            has: OO => "luminance" in OO,
            get: OO => OO.luminance,
            set: (OO, DO) => {
              OO.luminance = DO
            }
          },
          metadata: MO
        }, YO, WO), (0, TO.j)(null, null, uO, {
          kind: "field",
          name: "turbidity",
          static: !1,
          private: !1,
          access: {
            has: OO => "turbidity" in OO,
            get: OO => OO.turbidity,
            set: (OO, DO) => {
              OO.turbidity = DO
            }
          },
          metadata: MO
        }, fO, NO), (0, TO.j)(null, null, aO, {
          kind: "field",
          name: "rayleigh",
          static: !1,
          private: !1,
          access: {
            has: OO => "rayleigh" in OO,
            get: OO => OO.rayleigh,
            set: (OO, DO) => {
              OO.rayleigh = DO
            }
          },
          metadata: MO
        }, lO, dO), (0, TO.j)(null, null, gO, {
          kind: "field",
          name: "mieCoefficient",
          static: !1,
          private: !1,
          access: {
            has: OO => "mieCoefficient" in OO,
            get: OO => OO.mieCoefficient,
            set: (OO, DO) => {
              OO.mieCoefficient = DO
            }
          },
          metadata: MO
        }, qO, hO), (0, TO.j)(null, null, wO, {
          kind: "field",
          name: "mieDirectionalG",
          static: !1,
          private: !1,
          access: {
            has: OO => "mieDirectionalG" in OO,
            get: OO => OO.mieDirectionalG,
            set: (OO, DO) => {
              OO.mieDirectionalG = DO
            }
          },
          metadata: MO
        }, rO, cO), (0, TO.j)(null, null, CO, {
          kind: "field",
          name: "distance",
          static: !1,
          private: !1,
          access: {
            has: OO => "distance" in OO,
            get: OO => OO.distance,
            set: (OO, DO) => {
              OO.distance = DO
            }
          },
          metadata: MO
        }, JO, BO), (0, TO.j)(null, null, ZO, {
          kind: "field",
          name: "inclination",
          static: !1,
          private: !1,
          access: {
            has: OO => "inclination" in OO,
            get: OO => OO.inclination,
            set: (OO, DO) => {
              OO.inclination = DO
            }
          },
          metadata: MO
        }, mO, FO), (0, TO.j)(null, null, KO, {
          kind: "field",
          name: "azimuth",
          static: !1,
          private: !1,
          access: {
            has: OO => "azimuth" in OO,
            get: OO => OO.azimuth,
            set: (OO, DO) => {
              OO.azimuth = DO
            }
          },
          metadata: MO
        }, tO, oO), (0, TO.j)(null, null, UO, {
          kind: "field",
          name: "sunPosition",
          static: !1,
          private: !1,
          access: {
            has: OO => "sunPosition" in OO,
            get: OO => OO.sunPosition,
            set: (OO, DO) => {
              OO.sunPosition = DO
            }
          },
          metadata: MO
        }, vO, VO), (0, TO.j)(null, null, sO, {
          kind: "field",
          name: "useSunPosition",
          static: !1,
          private: !1,
          access: {
            has: OO => "useSunPosition" in OO,
            get: OO => OO.useSunPosition,
            set: (OO, DO) => {
              OO.useSunPosition = DO
            }
          },
          metadata: MO
        }, bO, GO), (0, TO.j)(null, null, AO, {
          kind: "field",
          name: "cameraOffset",
          static: !1,
          private: !1,
          access: {
            has: OO => "cameraOffset" in OO,
            get: OO => OO.cameraOffset,
            set: (OO, DO) => {
              OO.cameraOffset = DO
            }
          },
          metadata: MO
        }, nO, OD), (0, TO.j)(null, null, RO, {
          kind: "field",
          name: "up",
          static: !1,
          private: !1,
          access: {
            has: OO => "up" in OO,
            get: OO => OO.up,
            set: (OO, DO) => {
              OO.up = DO
            }
          },
          metadata: MO
        }, DD, MD), (0, TO.j)(null, null, jO, {
          kind: "field",
          name: "dithering",
          static: !1,
          private: !1,
          access: {
            has: OO => "dithering" in OO,
            get: OO => OO.dithering,
            set: (OO, DO) => {
              OO.dithering = DO
            }
          },
          metadata: MO
        }, TD, SD), (0, TO.j)(null, null, eO, {
          kind: "field",
          name: "rawHdrOutput",
          static: !1,
          private: !1,
          access: {
            has: OO => "rawHdrOutput" in OO,
            get: OO => OO.rawHdrOutput,
            set: (OO, DO) => {
              OO.rawHdrOutput = DO
            }
          },
          metadata: MO
        }, HD, ID), (0, TO.j)(null, null, yO, {
          kind: "field",
          name: "cloudiness",
          static: !1,
          private: !1,
          access: {
            has: OO => "cloudiness" in OO,
            get: OO => OO.cloudiness,
            set: (OO, DO) => {
              OO.cloudiness = DO
            }
          },
          metadata: MO
        }, uD, kD), MO && Object.defineProperty(OO, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: MO
        })
      })(), OO._ShaderLoader = new zO.c((() => [MO.e(393).then((() => MO(68947))), MO.e(388).then((() => MO(68951)))]), (() => [MO.e(403).then((() => MO(68954))), MO.e(398).then((() => MO(68957)))])), OO
    })();
    (0, gO.d)("BABYLON.SkyMaterial", wO)
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);