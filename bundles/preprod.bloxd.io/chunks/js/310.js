export const id = 310;
export const ids = [310];
export const modules = {
  57234: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Hb
    });
    var Yb = Qb(44306),
      Vb = Qb(57241);
    class Hb {
      constructor(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.maxDepth = Qb, this.pAb = [], this._maxBlockCapacity = Lb || 64, this._selectionContent = new Yb.e(1024), this._creationFunc = bb
      }
      update(bb, Lb, Qb) {
        Vb.d._CreateBlocks(bb, Lb, Qb, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
      }
      Mrb(bb) {
        for (let Lb = 0; Lb < this.blocks.length; Lb++) {
          this.blocks[Lb].addEntry(bb)
        }
      }
      h_(bb) {
        for (let Lb = 0; Lb < this.blocks.length; Lb++) {
          this.blocks[Lb].removeEntry(bb)
        }
      }
      select(bb, Lb) {
        this._selectionContent.reset();
        for (let Qb = 0; Qb < this.blocks.length; Qb++) {
          this.blocks[Qb].select(bb, this._selectionContent, Lb)
        }
        return Lb ? this._selectionContent.concat(this.pAb) : this._selectionContent.concatWithNoDuplicate(this.pAb), this._selectionContent
      }
      intersects(bb, Lb, Qb) {
        this._selectionContent.reset();
        for (let Yb = 0; Yb < this.blocks.length; Yb++) {
          this.blocks[Yb].intersects(bb, Lb, this._selectionContent, Qb)
        }
        return Qb ? this._selectionContent.concat(this.pAb) : this._selectionContent.concatWithNoDuplicate(this.pAb), this._selectionContent
      }
      intersectsRay(bb) {
        this._selectionContent.reset();
        for (let Lb = 0; Lb < this.blocks.length; Lb++) {
          this.blocks[Lb].intersectsRay(bb, this._selectionContent)
        }
        return this._selectionContent.concatWithNoDuplicate(this.pAb), this._selectionContent
      }
    }
    Hb.CreationFuncForMeshes = (bb, Lb) => {
      const Qb = bb.W9();
      !bb.isBlocked && Qb.boundingBox.intersectsMinMax(Lb.xAb, Lb.sAb) && Lb.entries.push(bb)
    }, Hb.CreationFuncForSubMeshes = (bb, Lb) => {
      bb.W9().boundingBox.intersectsMinMax(Lb.xAb, Lb.sAb) && Lb.entries.push(bb)
    }
  },
  57241: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Hb
    });
    var Yb = Qb(40628),
      Vb = Qb(44500);
    class Hb {
      constructor(bb, Lb, Qb, Yb, Vb, Hb) {
        this.entries = [], this.MAb = new Array, this._capacity = Qb, this._depth = Yb, this._maxDepth = Vb, this._creationFunc = Hb, this._minPoint = bb, this._maxPoint = Lb, this.MAb.push(bb.clone()), this.MAb.push(Lb.clone()), this.MAb.push(bb.clone()), this.MAb[2].x = Lb.x, this.MAb.push(bb.clone()), this.MAb[3].y = Lb.y, this.MAb.push(bb.clone()), this.MAb[4].z = Lb.z, this.MAb.push(Lb.clone()), this.MAb[5].z = bb.z, this.MAb.push(Lb.clone()), this.MAb[6].x = bb.x, this.MAb.push(Lb.clone()), this.MAb[7].y = bb.y
      }
      get capacity() {
        return this._capacity
      }
      get xAb() {
        return this._minPoint
      }
      get sAb() {
        return this._maxPoint
      }
      addEntry(bb) {
        if (this.blocks)
          for (let Lb = 0; Lb < this.blocks.length; Lb++) {
            this.blocks[Lb].addEntry(bb)
          } else this._creationFunc(bb, this), this.entries.length > this.capacity && this._depth < this._maxDepth && this.createInnerBlocks()
      }
      removeEntry(bb) {
        if (this.blocks) {
          for (let Lb = 0; Lb < this.blocks.length; Lb++) {
            this.blocks[Lb].removeEntry(bb)
          }
          return
        }
        const Lb = this.entries.indexOf(bb);
        Lb > -1 && this.entries.splice(Lb, 1)
      }
      addEntries(bb) {
        for (let Lb = 0; Lb < bb.length; Lb++) {
          const Qb = bb[Lb];
          this.addEntry(Qb)
        }
      }
      select(bb, Lb, Qb) {
        if (Vb.e.IsInFrustum(this.MAb, bb)) {
          if (this.blocks) {
            for (let Yb = 0; Yb < this.blocks.length; Yb++) {
              this.blocks[Yb].select(bb, Lb, Qb)
            }
            return
          }
          Qb ? Lb.concat(this.entries) : Lb.concatWithNoDuplicate(this.entries)
        }
      }
      intersects(bb, Lb, Qb, Yb) {
        if (Vb.e.IntersectsSphere(this._minPoint, this._maxPoint, bb, Lb)) {
          if (this.blocks) {
            for (let Vb = 0; Vb < this.blocks.length; Vb++) {
              this.blocks[Vb].intersects(bb, Lb, Qb, Yb)
            }
            return
          }
          Yb ? Qb.concat(this.entries) : Qb.concatWithNoDuplicate(this.entries)
        }
      }
      intersectsRay(bb, Lb) {
        if (bb.intersectsBoxMinMax(this._minPoint, this._maxPoint)) {
          if (this.blocks) {
            for (let Qb = 0; Qb < this.blocks.length; Qb++) {
              this.blocks[Qb].intersectsRay(bb, Lb)
            }
            return
          }
          Lb.concatWithNoDuplicate(this.entries)
        }
      }
      createInnerBlocks() {
        Hb._CreateBlocks(this._minPoint, this._maxPoint, this.entries, this._capacity, this._depth, this._maxDepth, this, this._creationFunc), this.entries.splice(0)
      }
      static _CreateBlocks(bb, Lb, Qb, Vb, Sb, rb, fb, mb) {
        fb.blocks = new Array;
        const Ab = new Yb.l((Lb.x - bb.x) / 2, (Lb.y - bb.y) / 2, (Lb.z - bb.z) / 2);
        for (let Yb = 0; Yb < 2; Yb++)
          for (let Lb = 0; Lb < 2; Lb++)
            for (let Fb = 0; Fb < 2; Fb++) {
              const wb = bb.add(Ab.multiplyByFloats(Yb, Lb, Fb)),
                Xb = bb.add(Ab.multiplyByFloats(Yb + 1, Lb + 1, Fb + 1)),
                Gb = new Hb(wb, Xb, Vb, Sb + 1, rb, mb);
              Gb.addEntries(Qb), fb.blocks.push(Gb)
            }
      }
    }
  },
  57249: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Ab
    });
    var Yb = Qb(44283),
      Vb = Qb(40628),
      Hb = Qb(44630),
      Sb = Qb(57193),
      rb = Qb(44373),
      fb = Qb(40647),
      mb = Qb(57234);
    class Ab {
      constructor(bb) {
        this.name = rb.b.NAME_OCTREE, this.checksIsEnabled = !0, this._tempRay = new Sb.A(Vb.l.Zero(), new Vb.l(1, 1, 1)), (bb = bb || fb.e.LastCreatedScene) && (this.hT = bb, this.hT.getActiveMeshCandidates = () => this.getActiveMeshCandidates(), this.hT.getActiveSubMeshCandidates = bb => this.getActiveSubMeshCandidates(bb), this.hT.getCollidingSubMeshCandidates = (bb, Lb) => this.getCollidingSubMeshCandidates(bb, Lb), this.hT.getIntersectingSubMeshCandidates = (bb, Lb) => this.getIntersectingSubMeshCandidates(bb, Lb))
      }
      register() {
        this.hT.onMeshRemovedObservable.add((bb => {
          const Lb = this.hT.selectionOctree;
          if (void 0 !== Lb && null !== Lb) {
            const Qb = Lb.pAb.indexOf(bb); - 1 !== Qb && Lb.pAb.splice(Qb, 1)
          }
        })), this.hT.onMeshImportedObservable.add((bb => {
          const Lb = this.hT.selectionOctree;
          void 0 !== Lb && null !== Lb && Lb.Mrb(bb)
        }))
      }
      getActiveMeshCandidates() {
        return this.hT.BAb?.select(this.hT.frustumPlanes) || this.hT._getDefaultMeshCandidates()
      }
      getActiveSubMeshCandidates(bb) {
        if (bb._submeshesOctree && bb.useOctreeForRenderingSelection) {
          return bb._submeshesOctree.select(this.hT.frustumPlanes)
        }
        return this.hT._getDefaultSubMeshCandidates(bb)
      }
      getIntersectingSubMeshCandidates(bb, Lb) {
        if (bb._submeshesOctree && bb.useOctreeForPicking) {
          Sb.A.TransformToRef(Lb, bb.getWorldMatrix(), this._tempRay);
          return bb._submeshesOctree.intersectsRay(this._tempRay)
        }
        return this.hT._getDefaultSubMeshCandidates(bb)
      }
      getCollidingSubMeshCandidates(bb, Lb) {
        if (bb._submeshesOctree && bb.useOctreeForCollisions) {
          const Qb = Lb._velocityWorldLength + Math.max(Lb._radius.x, Lb._radius.y, Lb._radius.z);
          return bb._submeshesOctree.intersects(Lb._basePointWorld, Qb)
        }
        return this.hT._getDefaultSubMeshCandidates(bb)
      }
      rebuild() {}
      dispose() {}
    }
    let Fb = !1;
    Fb || (Fb = !0, Yb.g.prototype.createOrUpdateSelectionOctree = function() {
      let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2,
        Qb = this._getComponent(rb.b.NAME_OCTREE);
      Qb || (Qb = new Ab(this), this.Hrb(Qb)), this.BAb || (this.BAb = new mb.e(mb.e.CreationFuncForMeshes, bb, Lb));
      const Yb = this.getWorldExtends();
      return this.BAb.update(Yb.min, Yb.max, this.meshes), this.BAb
    }, Object.defineProperty(Yb.g.prototype, "selectionOctree", {
      get: function() {
        return this.BAb
      },
      enumerable: !0,
      configurable: !0
    }), Hb.d.prototype.createOrUpdateSubmeshesOctree = function() {
      let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
      const Qb = this.N_();
      let Yb = Qb._getComponent(rb.b.NAME_OCTREE);
      Yb || (Yb = new Ab(Qb), Qb.Hrb(Yb)), this._submeshesOctree || (this._submeshesOctree = new mb.e(mb.e.CreationFuncForSubMeshes, bb, Lb)), this.computeWorldMatrix(!0);
      const Vb = this.W9().boundingBox;
      return this._submeshesOctree.update(Vb.minimumWorld, Vb.maximumWorld, this.bC), this._submeshesOctree
    })
  },
  57193: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      A: () => Fb,
      b: () => pb,
      e: () => Tb,
      h: () => Gb,
      j: () => Xb,
      l: () => eb,
      o: () => Jb,
      s: () => zb,
      t: () => gb,
      w: () => Pb
    });
    var Yb = Qb(40630),
      Vb = Qb(40628),
      Hb = Qb(40638),
      Sb = Qb(44487),
      rb = Qb(44333),
      fb = Qb(40647),
      mb = Qb(44393);
    const Ab = {
      internalPickerForMesh: void 0
    };
    class Fb {
      constructor(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Number.MAX_VALUE,
          Vb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Yb.b;
        this.origin = bb, this.direction = Lb, this.length = Qb, this.epsilon = Vb
      }
      clone() {
        return new Fb(this.origin.clone(), this.direction.clone(), this.length)
      }
      intersectsBoxMinMax(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const Yb = Fb._TmpVector3[0].vYb(bb.x - Qb, bb.y - Qb, bb.z - Qb),
          Vb = Fb._TmpVector3[1].vYb(Lb.x + Qb, Lb.y + Qb, Lb.z + Qb);
        let Hb, Sb, rb, fb, mb = 0,
          Ab = Number.MAX_VALUE;
        if (Math.abs(this.direction.x) < 1e-7) {
          if (this.origin.x < Yb.x || this.origin.x > Vb.x) return !1
        } else if (Hb = 1 / this.direction.x, Sb = (Yb.x - this.origin.x) * Hb, rb = (Vb.x - this.origin.x) * Hb, rb === -1 / 0 && (rb = 1 / 0), Sb > rb && (fb = Sb, Sb = rb, rb = fb), mb = Math.max(Sb, mb), Ab = Math.min(rb, Ab), mb > Ab) return !1;
        if (Math.abs(this.direction.y) < 1e-7) {
          if (this.origin.y < Yb.y || this.origin.y > Vb.y) return !1
        } else if (Hb = 1 / this.direction.y, Sb = (Yb.y - this.origin.y) * Hb, rb = (Vb.y - this.origin.y) * Hb, rb === -1 / 0 && (rb = 1 / 0), Sb > rb && (fb = Sb, Sb = rb, rb = fb), mb = Math.max(Sb, mb), Ab = Math.min(rb, Ab), mb > Ab) return !1;
        if (Math.abs(this.direction.z) < 1e-7) {
          if (this.origin.z < Yb.z || this.origin.z > Vb.z) return !1
        } else if (Hb = 1 / this.direction.z, Sb = (Yb.z - this.origin.z) * Hb, rb = (Vb.z - this.origin.z) * Hb, rb === -1 / 0 && (rb = 1 / 0), Sb > rb && (fb = Sb, Sb = rb, rb = fb), mb = Math.max(Sb, mb), Ab = Math.min(rb, Ab), mb > Ab) return !1;
        return !0
      }
      intersectsBox(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.intersectsBoxMinMax(bb.minimum, bb.maximum, Lb)
      }
      intersectsSphere(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Qb = bb.center.x - this.origin.x,
          Yb = bb.center.y - this.origin.y,
          Vb = bb.center.z - this.origin.z,
          Hb = Qb * Qb + Yb * Yb + Vb * Vb,
          Sb = bb.radius + Lb,
          rb = Sb * Sb;
        if (Hb <= rb) return !0;
        const fb = Qb * this.direction.x + Yb * this.direction.y + Vb * this.direction.z;
        if (fb < 0) return !1;
        return Hb - fb * fb <= rb
      }
      intersectsTriangle(bb, Lb, Qb) {
        const Yb = Fb._TmpVector3[0],
          Hb = Fb._TmpVector3[1],
          rb = Fb._TmpVector3[2],
          fb = Fb._TmpVector3[3],
          mb = Fb._TmpVector3[4];
        Lb.subtractToRef(bb, Yb), Qb.subtractToRef(bb, Hb), Vb.l.CrossToRef(this.direction, Hb, rb);
        const Ab = Vb.l.Dot(Yb, rb);
        if (0 === Ab) return null;
        const wb = 1 / Ab;
        this.origin.subtractToRef(bb, fb);
        const Xb = Vb.l.Dot(fb, rb) * wb;
        if (Xb < -this.epsilon || Xb > 1 + this.epsilon) return null;
        Vb.l.CrossToRef(fb, Yb, mb);
        const Gb = Vb.l.Dot(this.direction, mb) * wb;
        if (Gb < -this.epsilon || Xb + Gb > 1 + this.epsilon) return null;
        const Tb = Vb.l.Dot(Hb, mb) * wb;
        return Tb > this.length || Tb < 0 ? null : new Sb.b(1 - Xb - Gb, Xb, Tb)
      }
      intersectsPlane(bb) {
        let Lb;
        const Qb = Vb.l.Dot(bb.normal, this.direction);
        if (Math.abs(Qb) < 9.99999997475243e-7) return null;
        {
          const Yb = Vb.l.Dot(bb.normal, this.origin);
          return Lb = (-bb.d - Yb) / Qb, Lb < 0 ? Lb < -9.99999997475243e-7 ? null : 0 : Lb
        }
      }
      intersectsAxis(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        switch (bb) {
          case "y": {
            const bb = (this.origin.y - Lb) / this.direction.y;
            return bb > 0 ? null : new Vb.l(this.origin.x + this.direction.x * -bb, Lb, this.origin.z + this.direction.z * -bb)
          }
          case "x": {
            const bb = (this.origin.x - Lb) / this.direction.x;
            return bb > 0 ? null : new Vb.l(Lb, this.origin.y + this.direction.y * -bb, this.origin.z + this.direction.z * -bb)
          }
          case "z": {
            const bb = (this.origin.z - Lb) / this.direction.z;
            return bb > 0 ? null : new Vb.l(this.origin.x + this.direction.x * -bb, this.origin.y + this.direction.y * -bb, Lb)
          }
          default:
            return null
        }
      }
      QFb(bb, Lb, Qb) {
        let Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Hb = arguments.length > 4 ? arguments[4] : void 0,
          Sb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const rb = Vb.h.Matrix[0];
        return bb.getWorldMatrix().invertToRef(rb), this._tmpRay ? Fb.TransformToRef(this, rb, this._tmpRay) : this._tmpRay = Fb.Transform(this, rb), bb.intersects(this._tmpRay, Lb, Qb, Yb, Hb, Sb)
      }
      intersectsMeshes(bb, Lb, Qb) {
        Qb ? Qb.length = 0 : Qb = [];
        for (let Yb = 0; Yb < bb.length; Yb++) {
          const Vb = this.QFb(bb[Yb], Lb);
          Vb.hit && Qb.push(Vb)
        }
        return Qb.sort(this._comparePickingInfo), Qb
      }
      _comparePickingInfo(bb, Lb) {
        return bb.distance < Lb.distance ? -1 : bb.distance > Lb.distance ? 1 : 0
      }
      intersectionSegment(bb, Lb, Qb) {
        const Yb = this.origin,
          Hb = Vb.h.jG[0],
          Sb = Vb.h.jG[1],
          rb = Vb.h.jG[2],
          fb = Vb.h.jG[3];
        Lb.subtractToRef(bb, Hb), this.direction.scaleToRef(Fb._Rayl, rb), Yb.addToRef(rb, Sb), bb.subtractToRef(Yb, fb);
        const mb = Vb.l.Dot(Hb, Hb),
          Ab = Vb.l.Dot(Hb, rb),
          wb = Vb.l.Dot(rb, rb),
          Xb = Vb.l.Dot(Hb, fb),
          Gb = Vb.l.Dot(rb, fb),
          Tb = mb * wb - Ab * Ab;
        let kb, ib, ab = Tb,
          lb = Tb;
        Tb < Fb._Smallnum ? (kb = 0, ab = 1, ib = Gb, lb = wb) : (kb = Ab * Gb - wb * Xb, ib = mb * Gb - Ab * Xb, kb < 0 ? (kb = 0, ib = Gb, lb = wb) : kb > ab && (kb = ab, ib = Gb + Ab, lb = wb)), ib < 0 ? (ib = 0, -Xb < 0 ? kb = 0 : -Xb > mb ? kb = ab : (kb = -Xb, ab = mb)) : ib > lb && (ib = lb, -Xb + Ab < 0 ? kb = 0 : -Xb + Ab > mb ? kb = ab : (kb = -Xb + Ab, ab = mb));
        const Nb = Math.abs(kb) < Fb._Smallnum ? 0 : kb / ab,
          sb = Math.abs(ib) < Fb._Smallnum ? 0 : ib / lb,
          xb = Vb.h.jG[4];
        rb.scaleToRef(sb, xb);
        const zb = Vb.h.jG[5];
        Hb.scaleToRef(Nb, zb), zb.addInPlace(fb);
        const Pb = Vb.h.jG[6];
        zb.subtractToRef(xb, Pb);
        return sb > 0 && sb <= this.length && Pb.lengthSquared() < Qb * Qb ? zb.length() : -1
      }
      update(bb, Lb, Qb, Yb, Hb, Sb, rb) {
        if (arguments.length > 7 && void 0 !== arguments[7] && arguments[7]) {
          Fb._RayDistant || (Fb._RayDistant = Fb.Zero()), Fb._RayDistant.unprojectRayToRef(bb, Lb, Qb, Yb, Vb.c.IdentityReadOnly, Sb, rb);
          const fb = Vb.h.Matrix[0];
          Hb.invertToRef(fb), Fb.TransformToRef(Fb._RayDistant, fb, this)
        } else this.unprojectRayToRef(bb, Lb, Qb, Yb, Hb, Sb, rb);
        return this
      }
      static Zero() {
        return new Fb(Vb.l.Zero(), Vb.l.Zero())
      }
      static CreateNew(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
        return Fb.Zero().update(bb, Lb, Qb, Yb, Vb, Hb, Sb)
      }
      static CreateNewFromTo(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Vb.c.IdentityReadOnly;
        const Yb = new Fb(new Vb.l(0, 0, 0), new Vb.l(0, 0, 0));
        return Fb.CreateFromToToRef(bb, Lb, Yb, Qb)
      }
      static CreateFromToToRef(bb, Lb, Qb) {
        let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Vb.c.IdentityReadOnly;
        Qb.origin.qD(bb);
        const Hb = Lb.subtractToRef(bb, Qb.direction),
          Sb = Math.sqrt(Hb.x * Hb.x + Hb.y * Hb.y + Hb.z * Hb.z);
        return Qb.length = Sb, Qb.direction.normalize(), Fb.TransformToRef(Qb, Yb, Qb)
      }
      static Transform(bb, Lb) {
        const Qb = new Fb(new Vb.l(0, 0, 0), new Vb.l(0, 0, 0));
        return Fb.TransformToRef(bb, Lb, Qb), Qb
      }
      static TransformToRef(bb, Lb, Qb) {
        Vb.l.TransformCoordinatesToRef(bb.origin, Lb, Qb.origin), Vb.l.TransformNormalToRef(bb.direction, Lb, Qb.direction), Qb.length = bb.length, Qb.epsilon = bb.epsilon;
        const Yb = Qb.direction,
          Hb = Yb.length();
        if (0 !== Hb && 1 !== Hb) {
          const bb = 1 / Hb;
          Yb.x *= bb, Yb.y *= bb, Yb.z *= bb, Qb.length *= Hb
        }
        return Qb
      }
      unprojectRayToRef(bb, Lb, Qb, Yb, Hb, Sb, rb) {
        const mb = Vb.h.Matrix[0];
        Hb.multiplyToRef(Sb, mb), mb.multiplyToRef(rb, mb), mb.invert();
        const Ab = fb.e.LastCreatedEngine,
          Fb = Vb.h.jG[0];
        Fb.x = bb / Qb * 2 - 1, Fb.y = -(Lb / Yb * 2 - 1), Fb.z = Ab?.Irb ? 1 : Ab?.isNDCHalfZRange ? 0 : -1;
        const wb = Vb.h.jG[1].vYb(Fb.x, Fb.y, 1 - 1e-8),
          Xb = Vb.h.jG[2],
          Gb = Vb.h.jG[3];
        Vb.l.TransformCoordinatesToRef(Fb, mb, Xb), Vb.l.TransformCoordinatesToRef(wb, mb, Gb), this.origin.qD(Xb), Gb.subtractToRef(Xb, this.direction), this.direction.normalize()
      }
    }

    function wb(bb, Lb, Qb, Yb, Vb) {
      let Hb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const Sb = Fb.Zero();
      return Xb(bb, Lb, Qb, Yb, Sb, Vb, Hb), Sb
    }

    function Xb(bb, Lb, Qb, Yb, Hb, Sb) {
      let rb = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        fb = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      const mb = bb.MG();
      if (!Sb && !(Sb = bb.activeCamera) && !(Sb = bb.cameraToUseForPointers)) return bb;
      const Ab = Sb.viewport,
        Fb = mb.getRenderHeight(),
        {
          x: wb,
          y: Xb,
          width: Gb,
          height: Tb
        } = Ab.toGlobal(mb.getRenderWidth(), Fb),
        kb = 1 / mb.getHardwareScalingLevel();
      return Lb = Lb * kb - wb, Qb = Qb * kb - (Fb - Xb - Tb), Hb.update(Lb, Qb, Gb, Tb, Yb || Vb.c.IdentityReadOnly, rb ? Vb.c.IdentityReadOnly : Sb.getViewMatrix(), Sb.getProjectionMatrix(), fb), bb
    }

    function Gb(bb, Lb, Qb, Yb) {
      const Vb = Fb.Zero();
      return Tb(bb, Lb, Qb, Vb, Yb), Vb
    }

    function Tb(bb, Lb, Qb, Yb, Hb) {
      if (!rb.d) return bb;
      const Sb = bb.MG();
      if (!Hb && !(Hb = bb.activeCamera) && !(Hb = bb.cameraToUseForPointers)) throw new Error("Active camera not set");
      const fb = Hb.viewport,
        mb = Sb.getRenderHeight(),
        {
          x: Ab,
          y: Fb,
          width: wb,
          height: Xb
        } = fb.toGlobal(Sb.getRenderWidth(), mb),
        Gb = Vb.c.Identity(),
        Tb = 1 / Sb.getHardwareScalingLevel();
      return Lb = Lb * Tb - Ab, Qb = Qb * Tb - (mb - Fb - Xb), Yb.update(Lb, Qb, wb, Xb, Gb, Gb, Hb.getProjectionMatrix()), bb
    }

    function kb(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb) {
      return ib(bb, Qb, Yb, Lb(Yb, Qb.enableDistantPicking), Vb, Hb, Sb, rb)
    }

    function ib(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb) {
      const fb = Lb.intersects(Yb, Vb, Sb, Hb, Qb, rb);
      return fb && fb.hit ? !Vb && null != bb && fb.distance >= bb.distance ? null : fb : null
    }

    function ab(bb, Lb) {
      return "InstancedLinesMesh" === bb || "LinesMesh" === bb ? Lb.intersectionThreshold : 0
    }

    function lb(bb) {
      const Lb = bb.getClassName();
      if ("GreasedLineMesh" === Lb) return {
        rawBoundingInfo: null,
        intersectionThreshold: 0
      };
      const Qb = bb.rawBoundingInfo;
      return {
        rawBoundingInfo: Qb,
        intersectionThreshold: Qb ? ab(Lb, bb) : 0
      }
    }

    function Nb(bb, Lb, Qb, Yb, Vb) {
      const Hb = bb(Qb, Lb.enableDistantPicking);
      return Hb.intersectsSphere(Yb.tAb, Vb) && Hb.intersectsBox(Yb.boundingBox, Vb) ? Hb : null
    }

    function sb(bb, Lb, Qb, Yb, Hb, Sb) {
      let fb = null;
      const mb = !!(bb.activeCameras && bb.activeCameras.length > 1 && bb.cameraToUseForPointers !== bb.activeCamera),
        Fb = bb.cameraToUseForPointers || bb.activeCamera,
        wb = Ab.internalPickerForMesh || kb,
        Xb = wb === kb;
      for (let rb = 0; rb < bb.meshes.length; rb++) {
        const Ab = bb.meshes[rb];
        if (Qb) {
          if (!Qb(Ab, -1)) continue
        } else if (!Ab.isEnabled() || !Ab.isVisible || !Ab.CT) continue;
        const Gb = mb && Ab.isWorldMatrixCameraDependent(),
          Tb = Ab.computeWorldMatrix(Gb, Fb);
        if (Ab.hasThinInstances && Ab.oHb) {
          const bb = wb(fb, Lb, Ab, Tb, !0, !0, Sb);
          if (bb) {
            if (Hb) return bb;
            const {
              rawBoundingInfo: rb,
              intersectionThreshold: mb
            } = lb(Ab), Fb = Ab._thinInstanceDataStorage.matrixData;
            if (Fb) {
              const bb = Vb.h.Matrix[0],
                Gb = Vb.h.Matrix[1],
                kb = Math.min(Ab.KYb, Fb.length >> 4);
              for (let ab = 0; ab < kb; ab++) {
                if (Qb && !Qb(Ab, ab)) continue;
                Vb.c.FromArrayToRef(Fb, ab << 4, bb), bb.multiplyToRef(Tb, Gb);
                const kb = Xb && rb ? Nb(Lb, Ab, Gb, rb, mb) : null;
                if (Xb && rb && !kb) continue;
                const lb = Xb && kb ? ib(fb, Ab, Gb, kb, Yb, Hb, Sb, !0) : wb(fb, Lb, Ab, Gb, Yb, Hb, Sb, !0);
                if (lb && (fb = lb, fb.thinInstanceIndex = ab, Yb)) return fb
              }
            }
          }
        } else {
          const bb = wb(fb, Lb, Ab, Tb, Yb, Hb, Sb);
          if (bb && (fb = bb, Yb)) return fb
        }
      }
      return fb || new rb.d
    }

    function xb(bb, Lb, Qb, Yb) {
      if (!rb.d) return null;
      const Hb = [],
        Sb = !!(bb.activeCameras && bb.activeCameras.length > 1 && bb.cameraToUseForPointers !== bb.activeCamera),
        fb = bb.cameraToUseForPointers || bb.activeCamera,
        mb = Ab.internalPickerForMesh || kb,
        Fb = mb === kb;
      for (let rb = 0; rb < bb.meshes.length; rb++) {
        const Ab = bb.meshes[rb];
        if (Qb) {
          if (!Qb(Ab, -1)) continue
        } else if (!Ab.isEnabled() || !Ab.isVisible || !Ab.CT) continue;
        const wb = Sb && Ab.isWorldMatrixCameraDependent(),
          Xb = Ab.computeWorldMatrix(wb, fb);
        if (Ab.hasThinInstances && Ab.oHb) {
          if (mb(null, Lb, Ab, Xb, !0, !0, Yb)) {
            const {
              rawBoundingInfo: bb,
              intersectionThreshold: Sb
            } = lb(Ab), rb = Ab._thinInstanceDataStorage.matrixData;
            if (rb) {
              const fb = Vb.h.Matrix[0],
                wb = Vb.h.Matrix[1],
                Gb = Math.min(Ab.KYb, rb.length >> 4);
              for (let Tb = 0; Tb < Gb; Tb++) {
                if (Qb && !Qb(Ab, Tb)) continue;
                Vb.c.FromArrayToRef(rb, Tb << 4, fb), fb.multiplyToRef(Xb, wb);
                const Gb = Fb && bb ? Nb(Lb, Ab, wb, bb, Sb) : null;
                if (Fb && bb && !Gb) continue;
                const kb = Fb && Gb ? ib(null, Ab, wb, Gb, !1, !1, Yb, !0) : mb(null, Lb, Ab, wb, !1, !1, Yb, !0);
                kb && (kb.thinInstanceIndex = Tb, Hb.push(kb))
              }
            }
          }
        } else {
          const bb = mb(null, Lb, Ab, Xb, !1, !1, Yb);
          bb && Hb.push(bb)
        }
      }
      return Hb
    }

    function zb(bb, Lb, Qb, Yb, Hb, Sb) {
      if (!rb.d) return null;
      const fb = sb(bb, (Yb => (bb._tempPickingRay || (bb._tempPickingRay = Fb.Zero()), Xb(bb, Lb, Qb, Yb, bb._tempPickingRay, Sb || null), bb._tempPickingRay)), Yb, Hb, !0);
      return fb && (fb.ray = wb(bb, Lb, Qb, Vb.c.Identity(), Sb || null)), fb
    }

    function Pb(bb, Lb, Qb, Yb, Hb, Sb, rb) {
      const fb = sb(bb, ((Yb, Vb) => (bb._tempPickingRay || (bb._tempPickingRay = Fb.Zero()), Xb(bb, Lb, Qb, Yb, bb._tempPickingRay, Sb || null, !1, Vb), bb._tempPickingRay)), Yb, Hb, !1, rb);
      return fb && (fb.ray = wb(bb, Lb, Qb, Vb.c.Identity(), Sb || null)), fb
    }

    function gb(bb, Lb, Qb, Yb, Hb) {
      const Sb = sb(bb, (Qb => (bb._pickWithRayInverseMatrix || (bb._pickWithRayInverseMatrix = Vb.c.Identity()), Qb.invertToRef(bb._pickWithRayInverseMatrix), bb._cachedRayForTransform || (bb._cachedRayForTransform = Fb.Zero()), Fb.TransformToRef(Lb, bb._pickWithRayInverseMatrix, bb._cachedRayForTransform), bb._cachedRayForTransform)), Qb, Yb, !1, Hb);
      return Sb && (Sb.ray = Lb), Sb
    }

    function Jb(bb, Lb, Qb, Yb, Vb, Hb) {
      return xb(bb, (Yb => wb(bb, Lb, Qb, Yb, Vb || null)), Yb, Hb)
    }

    function eb(bb, Lb, Qb, Yb) {
      return xb(bb, (Qb => (bb._pickWithRayInverseMatrix || (bb._pickWithRayInverseMatrix = Vb.c.Identity()), Qb.invertToRef(bb._pickWithRayInverseMatrix), bb._cachedRayForTransform || (bb._cachedRayForTransform = Fb.Zero()), Fb.TransformToRef(Lb, bb._pickWithRayInverseMatrix, bb._cachedRayForTransform), bb._cachedRayForTransform)), Qb, Yb)
    }

    function Kb(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        Yb = arguments.length > 3 ? arguments[3] : void 0,
        Hb = arguments.length > 4 ? arguments[4] : void 0;
      Yb || (Yb = bb.getWorldMatrix()), Lb.length = Qb, Hb ? Lb.origin.qD(Hb) : Lb.origin.qD(bb.position);
      const Sb = Vb.h.jG[2];
      Sb.set(0, 0, bb._scene.useRightHandedSystem ? -1 : 1);
      const rb = Vb.h.jG[3];
      return Vb.l.TransformNormalToRef(Sb, Yb, rb), Vb.l.NormalizeToRef(rb, Lb.direction), Lb
    }

    function pb(bb, Lb) {
      Lb && (Lb.prototype.getForwardRay = function() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 100,
          Lb = arguments.length > 1 ? arguments[1] : void 0,
          Qb = arguments.length > 2 ? arguments[2] : void 0;
        return Kb(this, new Fb(Vb.l.Zero(), Vb.l.Zero(), bb), bb, Lb, Qb)
      }, Lb.prototype.getForwardRayToRef = function(bb) {
        return Kb(this, bb, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100, arguments.length > 2 ? arguments[2] : void 0, arguments.length > 3 ? arguments[3] : void 0)
      }), bb && (mb.e._IsPickingAvailable = !0, bb.prototype.createPickingRay = function(bb, Lb, Qb, Yb) {
        return wb(this, bb, Lb, Qb, Yb, arguments.length > 4 && void 0 !== arguments[4] && arguments[4])
      })
    }
    Fb._TmpVector3 = (0, Hb.b)(6, Vb.l.Zero), Fb._RayDistant = Fb.Zero(), Fb._Smallnum = 1e-8, Fb._Rayl = 1e9
  },
  57189: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Hb.A
    });
    var Yb = Qb(44283),
      Vb = Qb(44413),
      Hb = Qb(57193);
    let Sb = !1;
    Sb || (Sb = !0, (0, Hb.b)(Yb.g, Vb.d), Yb.g.prototype.createPickingRayToRef = function(bb, Lb, Qb, Yb, Vb) {
      let Sb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        rb = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, Hb.j)(this, bb, Lb, Qb, Yb, Vb, Sb, rb)
    }, Yb.g.prototype.createPickingRayInCameraSpace = function(bb, Lb, Qb) {
      return (0, Hb.h)(this, bb, Lb, Qb)
    }, Yb.g.prototype.createPickingRayInCameraSpaceToRef = function(bb, Lb, Qb, Yb) {
      return (0, Hb.e)(this, bb, Lb, Qb, Yb)
    }, Yb.g.prototype.pickWithBoundingInfo = function(bb, Lb, Qb, Yb, Vb) {
      return (0, Hb.s)(this, bb, Lb, Qb, Yb, Vb)
    }, Yb.g.prototype.wX = function(bb, Lb, Qb, Yb, Vb, Sb) {
      let rb = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, Hb.w)(this, bb, Lb, Qb, Yb, Vb, Sb, rb)
    }, Yb.g.prototype.pickWithRay = function(bb, Lb, Qb, Yb) {
      return (0, Hb.t)(this, bb, Lb, Qb, Yb)
    }, Yb.g.prototype.multiPick = function(bb, Lb, Qb, Yb, Vb) {
      return (0, Hb.o)(this, bb, Lb, Qb, Yb, Vb)
    }, Yb.g.prototype.multiPickWithRay = function(bb, Lb, Qb) {
      return (0, Hb.l)(this, bb, Lb, Qb)
    })
  },
  57197: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Ab
    });
    var Yb = Qb(44185),
      Vb = Qb(44189),
      Hb = Qb(40628),
      Sb = Qb(44450),
      rb = Qb(57200),
      fb = Qb(44415),
      mb = Qb(40674);
    let Ab = (() => {
        var bb;
        let Lb, Qb, fb, mb, Ab, Fb, wb, Xb, Gb = rb.e,
          Tb = [],
          kb = [],
          ib = [],
          ab = [],
          lb = [],
          Nb = [],
          sb = [],
          xb = [],
          zb = [],
          Pb = [],
          gb = [],
          Jb = [],
          eb = [];
        return bb = class extends Gb {
          get shadowFrustumSize() {
            return this._shadowFrustumSize
          }
          set shadowFrustumSize(bb) {
            this._shadowFrustumSize = bb, this.forceProjectionMatrixCompute()
          }
          get shadowOrthoScale() {
            return this._shadowOrthoScale
          }
          set shadowOrthoScale(bb) {
            this._shadowOrthoScale = bb, this.forceProjectionMatrixCompute()
          }
          get orthoLeft() {
            return this._orthoLeft
          }
          set orthoLeft(bb) {
            this._orthoLeft = bb
          }
          get orthoRight() {
            return this._orthoRight
          }
          set orthoRight(bb) {
            this._orthoRight = bb
          }
          get orthoTop() {
            return this._orthoTop
          }
          set orthoTop(bb) {
            this._orthoTop = bb
          }
          get orthoBottom() {
            return this._orthoBottom
          }
          set orthoBottom(bb) {
            this._orthoBottom = bb
          }
          constructor(bb, Lb, Qb, Vb) {
            super(bb, Qb, Vb), this._shadowFrustumSize = ((0, Yb.l)(this, Tb), 0), this._shadowOrthoScale = .1, this.autoUpdateExtends = (0, Yb.l)(this, kb, !0), this.autoCalcShadowZBounds = ((0, Yb.l)(this, ib), (0, Yb.l)(this, ab, !1)), this._orthoLeft = ((0, Yb.l)(this, lb), (0, Yb.l)(this, Nb, Number.MAX_VALUE)), this._orthoRight = ((0, Yb.l)(this, sb), (0, Yb.l)(this, xb, Number.MIN_VALUE)), this._orthoTop = ((0, Yb.l)(this, zb), (0, Yb.l)(this, Pb, Number.MIN_VALUE)), this._orthoBottom = ((0, Yb.l)(this, gb), (0, Yb.l)(this, Jb, Number.MAX_VALUE)), (0, Yb.l)(this, eb), this.position = Lb.scale(-1), this.direction = Lb
          }
          getClassName() {
            return "DirectionalLight"
          }
          getTypeID() {
            return Sb.e.LIGHTTYPEID_DIRECTIONALLIGHT
          }
          _setDefaultShadowProjectionMatrix(bb, Lb, Qb) {
            this.shadowFrustumSize > 0 ? this._setDefaultFixedFrustumShadowProjectionMatrix(bb) : this._setDefaultAutoExtendShadowProjectionMatrix(bb, Lb, Qb)
          }
          _setDefaultFixedFrustumShadowProjectionMatrix(bb) {
            const Lb = this.N_().activeCamera;
            Hb.c.OrthoLHToRef(this.shadowFrustumSize, this.shadowFrustumSize, void 0 !== this.shadowMinZ ? this.shadowMinZ : Lb ? Lb.minZ : 0, void 0 !== this.shadowMaxZ ? this.shadowMaxZ : Lb ? Lb.maxZ : 1e4, bb, this.N_().MG().isNDCHalfZRange)
          }
          _setDefaultAutoExtendShadowProjectionMatrix(bb, Lb, Qb) {
            const Yb = this.N_().activeCamera;
            if (this.autoUpdateExtends || this._orthoLeft === Number.MAX_VALUE) {
              const bb = Hb.l.Zero();
              this._orthoLeft = Number.MAX_VALUE, this._orthoRight = -Number.MAX_VALUE, this._orthoTop = -Number.MAX_VALUE, this._orthoBottom = Number.MAX_VALUE;
              let Yb = Number.MAX_VALUE,
                Vb = -Number.MAX_VALUE;
              for (let Sb = 0; Sb < Qb.length; Sb++) {
                const rb = Qb[Sb];
                if (!rb) continue;
                const fb = rb.W9().boundingBox;
                for (let Qb = 0; Qb < fb.vectorsWorld.length; Qb++) Hb.l.TransformCoordinatesToRef(fb.vectorsWorld[Qb], Lb, bb), bb.x < this._orthoLeft && (this._orthoLeft = bb.x), bb.y < this._orthoBottom && (this._orthoBottom = bb.y), bb.x > this._orthoRight && (this._orthoRight = bb.x), bb.y > this._orthoTop && (this._orthoTop = bb.y), this.autoCalcShadowZBounds && (bb.z < Yb && (Yb = bb.z), bb.z > Vb && (Vb = bb.z))
              }
              this.autoCalcShadowZBounds && (this._shadowMinZ = Yb, this._shadowMaxZ = Vb)
            }
            const Vb = this._orthoRight - this._orthoLeft,
              Sb = this._orthoTop - this._orthoBottom,
              rb = void 0 !== this.shadowMinZ ? this.shadowMinZ : Yb?.minZ || 0,
              fb = void 0 !== this.shadowMaxZ ? this.shadowMaxZ : Yb?.maxZ || 1e4,
              mb = this.N_().MG().Irb;
            Hb.c.OrthoOffCenterLHToRef(this._orthoLeft - Vb * this.shadowOrthoScale, this._orthoRight + Vb * this.shadowOrthoScale, this._orthoBottom - Sb * this.shadowOrthoScale, this._orthoTop + Sb * this.shadowOrthoScale, mb ? fb : rb, mb ? rb : fb, bb, this.N_().MG().isNDCHalfZRange)
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          transferToEffect(bb, Lb) {
            return this.computeTransformedInformation() ? (this._uniformBuffer.updateFloat4("vLightData", this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z, 1, Lb), this) : (this._uniformBuffer.updateFloat4("vLightData", this.direction.x, this.direction.y, this.direction.z, 1, Lb), this)
          }
          transferToNodeMaterialEffect(bb, Lb) {
            return this.computeTransformedInformation() ? (bb.setFloat3(Lb, this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z), this) : (bb.setFloat3(Lb, this.direction.x, this.direction.y, this.direction.z), this)
          }
          getDepthMinZ(bb) {
            const Lb = this._scene.MG();
            return !Lb.Irb && Lb.isNDCHalfZRange ? 0 : 1
          }
          getDepthMaxZ(bb) {
            const Lb = this._scene.MG();
            return Lb.Irb && Lb.isNDCHalfZRange ? 0 : 1
          }
          prepareLightSpecificDefines(bb, Lb) {
            bb["DIRLIGHT" + Lb] = !0
          }
        }, (() => {
          const Hb = "function" === typeof Symbol && Symbol.metadata ? Object.create(Gb[Symbol.metadata] ?? null) : void 0;
          Lb = [(0, Vb.E)()], Qb = [(0, Vb.E)()], fb = [(0, Vb.E)()], mb = [(0, Vb.E)()], Ab = [(0, Vb.E)("orthoLeft")], Fb = [(0, Vb.E)("orthoRight")], wb = [(0, Vb.E)("orthoTop")], Xb = [(0, Vb.E)("orthoBottom")], (0, Yb.i)(bb, null, Lb, {
            kind: "getter",
            name: "shadowFrustumSize",
            static: !1,
            private: !1,
            access: {
              has: bb => "shadowFrustumSize" in bb,
              get: bb => bb.shadowFrustumSize
            },
            metadata: Hb
          }, null, Tb), (0, Yb.i)(bb, null, Qb, {
            kind: "getter",
            name: "shadowOrthoScale",
            static: !1,
            private: !1,
            access: {
              has: bb => "shadowOrthoScale" in bb,
              get: bb => bb.shadowOrthoScale
            },
            metadata: Hb
          }, null, Tb), (0, Yb.i)(null, null, fb, {
            kind: "field",
            name: "autoUpdateExtends",
            static: !1,
            private: !1,
            access: {
              has: bb => "autoUpdateExtends" in bb,
              get: bb => bb.autoUpdateExtends,
              set: (bb, Lb) => {
                bb.autoUpdateExtends = Lb
              }
            },
            metadata: Hb
          }, kb, ib), (0, Yb.i)(null, null, mb, {
            kind: "field",
            name: "autoCalcShadowZBounds",
            static: !1,
            private: !1,
            access: {
              has: bb => "autoCalcShadowZBounds" in bb,
              get: bb => bb.autoCalcShadowZBounds,
              set: (bb, Lb) => {
                bb.autoCalcShadowZBounds = Lb
              }
            },
            metadata: Hb
          }, ab, lb), (0, Yb.i)(null, null, Ab, {
            kind: "field",
            name: "_orthoLeft",
            static: !1,
            private: !1,
            access: {
              has: bb => "_orthoLeft" in bb,
              get: bb => bb._orthoLeft,
              set: (bb, Lb) => {
                bb._orthoLeft = Lb
              }
            },
            metadata: Hb
          }, Nb, sb), (0, Yb.i)(null, null, Fb, {
            kind: "field",
            name: "_orthoRight",
            static: !1,
            private: !1,
            access: {
              has: bb => "_orthoRight" in bb,
              get: bb => bb._orthoRight,
              set: (bb, Lb) => {
                bb._orthoRight = Lb
              }
            },
            metadata: Hb
          }, xb, zb), (0, Yb.i)(null, null, wb, {
            kind: "field",
            name: "_orthoTop",
            static: !1,
            private: !1,
            access: {
              has: bb => "_orthoTop" in bb,
              get: bb => bb._orthoTop,
              set: (bb, Lb) => {
                bb._orthoTop = Lb
              }
            },
            metadata: Hb
          }, Pb, gb), (0, Yb.i)(null, null, Xb, {
            kind: "field",
            name: "_orthoBottom",
            static: !1,
            private: !1,
            access: {
              has: bb => "_orthoBottom" in bb,
              get: bb => bb._orthoBottom,
              set: (bb, Lb) => {
                bb._orthoBottom = Lb
              }
            },
            metadata: Hb
          }, Jb, eb), Hb && Object.defineProperty(bb, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Hb
          })
        })(), bb
      })(),
      Fb = !1;
    Fb || (Fb = !0, fb.d.AddNodeConstructor("Light_Type_1", ((bb, Lb) => () => new Ab(bb, Hb.l.Zero(), Lb))), (0, mb.e)("BABYLON.DirectionalLight", Ab))
  },
  42390: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Vb,
      d: () => Hb,
      f: () => Sb,
      j: () => rb
    });
    var Yb = Qb(40749);
    class Vb {
      constructor(bb, Lb, Qb) {
        this.gradient = bb, this.color1 = Lb, this.color2 = Qb
      }
      getColorToRef(bb) {
        this.color2 ? Yb.e.LerpToRef(this.color1, this.color2, Math.random(), bb) : bb.qD(this.color1)
      }
    }
    class Hb {
      constructor(bb, Lb) {
        this.gradient = bb, this.color = Lb
      }
    }
    class Sb {
      constructor(bb, Lb, Qb) {
        this.gradient = bb, this.factor1 = Lb, this.factor2 = Qb
      }
      getFactor() {
        return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
      }
    }
    class rb {
      static GetCurrentGradient(bb, Lb, Qb) {
        if (Lb[0].gradient > bb) return void Qb(Lb[0], Lb[0], 1);
        for (let Vb = 0; Vb < Lb.length - 1; Vb++) {
          const Yb = Lb[Vb],
            Hb = Lb[Vb + 1];
          if (bb >= Yb.gradient && bb <= Hb.gradient) {
            return void Qb(Yb, Hb, (bb - Yb.gradient) / (Hb.gradient - Yb.gradient))
          }
        }
        const Yb = Lb.length - 1;
        Qb(Lb[Yb], Lb[Yb], 1)
      }
    }
  },
  42392: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Sb
    });
    var Yb = Qb(40628),
      Vb = Qb(40659),
      Hb = Qb(42357);
    class Sb {
      constructor() {
        this.direction1 = new Yb.l(0, 1, 0), this.direction2 = new Yb.l(0, 1, 0), this.minEmitBox = new Yb.l(-.5, -.5, -.5), this.maxEmitBox = new Yb.l(.5, .5, .5)
      }
      startDirectionFunction(bb, Lb, Qb, Hb) {
        const Sb = (0, Vb.RandomRange)(this.direction1.x, this.direction2.x),
          rb = (0, Vb.RandomRange)(this.direction1.y, this.direction2.y),
          fb = (0, Vb.RandomRange)(this.direction1.z, this.direction2.z);
        if (Hb) return Lb.x = Sb, Lb.y = rb, void(Lb.z = fb);
        Yb.l.TransformNormalFromFloatsToRef(Sb, rb, fb, bb, Lb)
      }
      startPositionFunction(bb, Lb, Qb, Hb) {
        const Sb = (0, Vb.RandomRange)(this.minEmitBox.x, this.maxEmitBox.x),
          rb = (0, Vb.RandomRange)(this.minEmitBox.y, this.maxEmitBox.y),
          fb = (0, Vb.RandomRange)(this.minEmitBox.z, this.maxEmitBox.z);
        if (Hb) return Lb.x = Sb, Lb.y = rb, void(Lb.z = fb);
        Yb.l.TransformCoordinatesFromFloatsToRef(Sb, rb, fb, bb, Lb)
      }
      clone() {
        const bb = new Sb;
        return Hb.d.DeepCopy(this, bb), bb
      }
      applyToShader(bb) {
        bb.setVector3("direction1", this.direction1), bb.setVector3("direction2", this.direction2), bb.setVector3("minEmitBox", this.minEmitBox), bb.setVector3("maxEmitBox", this.maxEmitBox)
      }
      buildUniformLayout(bb) {
        bb.addUniform("direction1", 3), bb.addUniform("direction2", 3), bb.addUniform("minEmitBox", 3), bb.addUniform("maxEmitBox", 3)
      }
      getEffectDefines() {
        return "#define BOXEMITTER"
      }
      getClassName() {
        return "BoxParticleEmitter"
      }
      serialize() {
        const bb = {};
        return bb.type = this.getClassName(), bb.direction1 = this.direction1.hrb(), bb.direction2 = this.direction2.hrb(), bb.minEmitBox = this.minEmitBox.hrb(), bb.maxEmitBox = this.maxEmitBox.hrb(), bb
      }
      parse(bb) {
        Yb.l.FromArrayToRef(bb.direction1, 0, this.direction1), Yb.l.FromArrayToRef(bb.direction2, 0, this.direction2), Yb.l.FromArrayToRef(bb.minEmitBox, 0, this.minEmitBox), Yb.l.FromArrayToRef(bb.maxEmitBox, 0, this.maxEmitBox)
      }
    }
  },
  42354: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => rb,
      h: () => Sb
    });
    var Yb = Qb(40628),
      Vb = Qb(40659),
      Hb = Qb(42357);
    class Sb {
      constructor() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          Vb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.radius = bb, this.height = Lb, this.radiusRange = Qb, this.directionRandomizer = Vb, this._tempVector = Yb.l.Zero()
      }
      startDirectionFunction(bb, Lb, Qb, Hb, Sb) {
        Qb.position.subtractToRef(bb.getTranslation(), this._tempVector), this._tempVector.normalize(), Yb.l.TransformNormalToRef(this._tempVector, Sb, this._tempVector);
        const rb = (0, Vb.RandomRange)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
        let fb = Math.atan2(this._tempVector.x, this._tempVector.z);
        fb += (0, Vb.RandomRange)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = rb, this._tempVector.x = Math.sin(fb), this._tempVector.z = Math.cos(fb), this._tempVector.normalize(), Hb ? Lb.qD(this._tempVector) : Yb.l.TransformNormalFromFloatsToRef(this._tempVector.x, this._tempVector.y, this._tempVector.z, bb, Lb)
      }
      startPositionFunction(bb, Lb, Qb, Hb) {
        const Sb = (0, Vb.RandomRange)(-this.height / 2, this.height / 2),
          rb = (0, Vb.RandomRange)(0, 2 * Math.PI),
          fb = (0, Vb.RandomRange)((1 - this.radiusRange) * (1 - this.radiusRange), 1),
          mb = Math.sqrt(fb) * this.radius,
          Ab = mb * Math.cos(rb),
          Fb = mb * Math.sin(rb);
        Hb ? Lb.vYb(Ab, Sb, Fb) : Yb.l.TransformCoordinatesFromFloatsToRef(Ab, Sb, Fb, bb, Lb)
      }
      clone() {
        const bb = new Sb(this.radius, this.directionRandomizer);
        return Hb.d.DeepCopy(this, bb), bb
      }
      applyToShader(bb) {
        bb.setFloat("radius", this.radius), bb.setFloat("height", this.height), bb.setFloat("radiusRange", this.radiusRange), bb.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(bb) {
        bb.addUniform("radius", 1), bb.addUniform("height", 1), bb.addUniform("radiusRange", 1), bb.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderParticleEmitter"
      }
      serialize() {
        const bb = {};
        return bb.type = this.getClassName(), bb.radius = this.radius, bb.height = this.height, bb.radiusRange = this.radiusRange, bb.directionRandomizer = this.directionRandomizer, bb
      }
      parse(bb) {
        this.radius = bb.radius, this.height = bb.height, this.radiusRange = bb.radiusRange, this.directionRandomizer = bb.directionRandomizer
      }
    }
    class rb extends Sb {
      constructor() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          Vb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Yb.l(0, 1, 0),
          Hb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Yb.l(0, 1, 0);
        super(bb, Lb, Qb), this.direction1 = Vb, this.direction2 = Hb
      }
      startDirectionFunction(bb, Lb, Qb, Hb) {
        const Sb = (0, Vb.RandomRange)(this.direction1.x, this.direction2.x),
          rb = (0, Vb.RandomRange)(this.direction1.y, this.direction2.y),
          fb = (0, Vb.RandomRange)(this.direction1.z, this.direction2.z);
        Hb ? Lb.vYb(Sb, rb, fb) : Yb.l.TransformNormalFromFloatsToRef(Sb, rb, fb, bb, Lb)
      }
      clone() {
        const bb = new rb(this.radius, this.height, this.radiusRange, this.direction1, this.direction2);
        return Hb.d.DeepCopy(this, bb), bb
      }
      applyToShader(bb) {
        bb.setFloat("radius", this.radius), bb.setFloat("height", this.height), bb.setFloat("radiusRange", this.radiusRange), bb.setVector3("direction1", this.direction1), bb.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(bb) {
        bb.addUniform("radius", 1), bb.addUniform("height", 1), bb.addUniform("radiusRange", 1), bb.addUniform("direction1", 3), bb.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER\n#define DIRECTEDCYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderDirectedParticleEmitter"
      }
      serialize() {
        const bb = super.serialize();
        return bb.direction1 = this.direction1.hrb(), bb.direction2 = this.direction2.hrb(), bb
      }
      parse(bb) {
        super.parse(bb), Yb.l.FromArrayToRef(bb.direction1, 0, this.direction1), Yb.l.FromArrayToRef(bb.direction2, 0, this.direction2)
      }
    }
  },
  57211: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => WL
    });
    var Yb = Qb(42390),
      Vb = Qb(40655),
      Hb = Qb(40628),
      Sb = Qb(44337),
      rb = Qb(57213),
      fb = Qb(40647),
      mb = Qb(44465),
      Ab = Qb(40749),
      Fb = Qb(42392),
      wb = Qb(42357),
      Xb = Qb(40659);
    class Gb {
      constructor() {
        this.direction1 = new Hb.l(0, 1, 0), this.direction2 = new Hb.l(0, 1, 0)
      }
      startDirectionFunction(bb, Lb, Qb, Yb) {
        const Vb = (0, Xb.RandomRange)(this.direction1.x, this.direction2.x),
          Sb = (0, Xb.RandomRange)(this.direction1.y, this.direction2.y),
          rb = (0, Xb.RandomRange)(this.direction1.z, this.direction2.z);
        Yb ? Lb.vYb(Vb, Sb, rb) : Hb.l.TransformNormalFromFloatsToRef(Vb, Sb, rb, bb, Lb)
      }
      startPositionFunction(bb, Lb, Qb, Yb) {
        Yb ? Lb.vYb(0, 0, 0) : Hb.l.TransformCoordinatesFromFloatsToRef(0, 0, 0, bb, Lb)
      }
      clone() {
        const bb = new Gb;
        return wb.d.DeepCopy(this, bb), bb
      }
      applyToShader(bb) {
        bb.setVector3("direction1", this.direction1), bb.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(bb) {
        bb.addUniform("direction1", 3), bb.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define POINTEMITTER"
      }
      getClassName() {
        return "PointParticleEmitter"
      }
      serialize() {
        const bb = {};
        return bb.type = this.getClassName(), bb.direction1 = this.direction1.hrb(), bb.direction2 = this.direction2.hrb(), bb
      }
      parse(bb) {
        Hb.l.FromArrayToRef(bb.direction1, 0, this.direction1), Hb.l.FromArrayToRef(bb.direction2, 0, this.direction2)
      }
    }
    class Tb {
      constructor() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = bb, this.radiusRange = Lb, this.directionRandomizer = Qb
      }
      startDirectionFunction(bb, Lb, Qb, Yb) {
        const Vb = Qb.position.subtract(bb.getTranslation()).normalize(),
          Sb = (0, Xb.RandomRange)(0, this.directionRandomizer),
          rb = (0, Xb.RandomRange)(0, this.directionRandomizer),
          fb = (0, Xb.RandomRange)(0, this.directionRandomizer);
        Vb.x += Sb, Vb.y += rb, Vb.z += fb, Vb.normalize(), Yb ? Lb.qD(Vb) : Hb.l.TransformNormalFromFloatsToRef(Vb.x, Vb.y, Vb.z, bb, Lb)
      }
      startPositionFunction(bb, Lb, Qb, Yb) {
        const Vb = this.radius - (0, Xb.RandomRange)(0, this.radius * this.radiusRange),
          Sb = (0, Xb.RandomRange)(0, 1),
          rb = (0, Xb.RandomRange)(0, 2 * Math.PI),
          fb = Math.acos(2 * Sb - 1),
          mb = Vb * Math.cos(rb) * Math.sin(fb),
          Ab = Vb * Math.cos(fb),
          Fb = Vb * Math.sin(rb) * Math.sin(fb);
        Yb ? Lb.vYb(mb, Math.abs(Ab), Fb) : Hb.l.TransformCoordinatesFromFloatsToRef(mb, Math.abs(Ab), Fb, bb, Lb)
      }
      clone() {
        const bb = new Tb(this.radius, this.directionRandomizer);
        return wb.d.DeepCopy(this, bb), bb
      }
      applyToShader(bb) {
        bb.setFloat("radius", this.radius), bb.setFloat("radiusRange", this.radiusRange), bb.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(bb) {
        bb.addUniform("radius", 1), bb.addUniform("radiusRange", 1), bb.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define HEMISPHERICEMITTER"
      }
      getClassName() {
        return "HemisphericParticleEmitter"
      }
      serialize() {
        const bb = {};
        return bb.type = this.getClassName(), bb.radius = this.radius, bb.radiusRange = this.radiusRange, bb.directionRandomizer = this.directionRandomizer, bb
      }
      parse(bb) {
        this.radius = bb.radius, this.radiusRange = bb.radiusRange, this.directionRandomizer = bb.directionRandomizer
      }
    }
    class kb {
      constructor() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = bb, this.radiusRange = Lb, this.directionRandomizer = Qb
      }
      startDirectionFunction(bb, Lb, Qb, Yb) {
        const Vb = Qb.position.subtract(bb.getTranslation()).normalize(),
          Sb = (0, Xb.RandomRange)(0, this.directionRandomizer),
          rb = (0, Xb.RandomRange)(0, this.directionRandomizer),
          fb = (0, Xb.RandomRange)(0, this.directionRandomizer);
        Vb.x += Sb, Vb.y += rb, Vb.z += fb, Vb.normalize(), Yb ? Lb.qD(Vb) : Hb.l.TransformNormalFromFloatsToRef(Vb.x, Vb.y, Vb.z, bb, Lb)
      }
      startPositionFunction(bb, Lb, Qb, Yb) {
        const Vb = this.radius - (0, Xb.RandomRange)(0, this.radius * this.radiusRange),
          Sb = (0, Xb.RandomRange)(0, 1),
          rb = (0, Xb.RandomRange)(0, 2 * Math.PI),
          fb = Math.acos(2 * Sb - 1),
          mb = Vb * Math.cos(rb) * Math.sin(fb),
          Ab = Vb * Math.cos(fb),
          Fb = Vb * Math.sin(rb) * Math.sin(fb);
        Yb ? Lb.vYb(mb, Ab, Fb) : Hb.l.TransformCoordinatesFromFloatsToRef(mb, Ab, Fb, bb, Lb)
      }
      clone() {
        const bb = new kb(this.radius, this.directionRandomizer);
        return wb.d.DeepCopy(this, bb), bb
      }
      applyToShader(bb) {
        bb.setFloat("radius", this.radius), bb.setFloat("radiusRange", this.radiusRange), bb.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(bb) {
        bb.addUniform("radius", 1), bb.addUniform("radiusRange", 1), bb.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define SPHEREEMITTER"
      }
      getClassName() {
        return "SphereParticleEmitter"
      }
      serialize() {
        const bb = {};
        return bb.type = this.getClassName(), bb.radius = this.radius, bb.radiusRange = this.radiusRange, bb.directionRandomizer = this.directionRandomizer, bb
      }
      parse(bb) {
        this.radius = bb.radius, this.radiusRange = bb.radiusRange, this.directionRandomizer = bb.directionRandomizer
      }
    }
    class ib extends kb {
      constructor() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Hb.l(0, 1, 0),
          Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Hb.l(0, 1, 0);
        super(bb), this.direction1 = Lb, this.direction2 = Qb
      }
      startDirectionFunction(bb, Lb, Qb, Yb) {
        const Vb = (0, Xb.RandomRange)(this.direction1.x, this.direction2.x),
          Sb = (0, Xb.RandomRange)(this.direction1.y, this.direction2.y),
          rb = (0, Xb.RandomRange)(this.direction1.z, this.direction2.z);
        Yb ? Lb.vYb(Vb, Sb, rb) : Hb.l.TransformNormalFromFloatsToRef(Vb, Sb, rb, bb, Lb)
      }
      clone() {
        const bb = new ib(this.radius, this.direction1, this.direction2);
        return wb.d.DeepCopy(this, bb), bb
      }
      applyToShader(bb) {
        bb.setFloat("radius", this.radius), bb.setFloat("radiusRange", this.radiusRange), bb.setVector3("direction1", this.direction1), bb.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(bb) {
        bb.addUniform("radius", 1), bb.addUniform("radiusRange", 1), bb.addUniform("direction1", 3), bb.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define SPHEREEMITTER\n#define DIRECTEDSPHEREEMITTER"
      }
      getClassName() {
        return "SphereDirectedParticleEmitter"
      }
      serialize() {
        const bb = super.serialize();
        return bb.direction1 = this.direction1.hrb(), bb.direction2 = this.direction2.hrb(), bb
      }
      parse(bb) {
        super.parse(bb), Hb.l.FromArrayToRef(bb.direction1, 0, this.direction1), Hb.l.FromArrayToRef(bb.direction2, 0, this.direction2)
      }
    }
    var ab = Qb(42354);
    class lb {
      get radius() {
        return this._radius
      }
      set radius(bb) {
        this._radius = bb, this._buildHeight()
      }
      get angle() {
        return this._angle
      }
      set angle(bb) {
        this._angle = bb, this._buildHeight()
      }
      _buildHeight() {
        0 !== this._angle ? this._height = this._radius / Math.tan(this._angle / 2) : this._height = 1
      }
      constructor() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.directionRandomizer = Qb, this.radiusRange = 1, this.heightRange = 1, this.emitFromSpawnPointOnly = !1, this.angle = Lb, this.radius = bb
      }
      startDirectionFunction(bb, Lb, Qb, Yb) {
        const Vb = Qb.position.subtract(bb.getTranslation()).normalize(),
          Sb = (0, Xb.RandomRange)(0, this.directionRandomizer),
          rb = (0, Xb.RandomRange)(0, this.directionRandomizer),
          fb = (0, Xb.RandomRange)(0, this.directionRandomizer);
        Vb.x += Sb, Vb.y += rb, Vb.z += fb, Vb.normalize(), Yb ? Lb.qD(Vb) : Hb.l.TransformNormalFromFloatsToRef(Vb.x, Vb.y, Vb.z, bb, Lb)
      }
      startPositionFunction(bb, Lb, Qb, Yb) {
        const Vb = (0, Xb.RandomRange)(0, 2 * Math.PI);
        let Sb;
        this.emitFromSpawnPointOnly ? Sb = 1e-4 : (Sb = (0, Xb.RandomRange)(0, this.heightRange), Sb = 1 - Sb * Sb);
        let rb = this._radius - (0, Xb.RandomRange)(0, this._radius * this.radiusRange);
        rb *= Sb;
        const fb = rb * Math.sin(Vb),
          mb = rb * Math.cos(Vb),
          Ab = Sb * this._height;
        if (Yb) return Lb.x = fb, Lb.y = Ab, void(Lb.z = mb);
        Hb.l.TransformCoordinatesFromFloatsToRef(fb, Ab, mb, bb, Lb)
      }
      clone() {
        const bb = new lb(this._radius, this._angle, this.directionRandomizer);
        return wb.d.DeepCopy(this, bb), bb
      }
      applyToShader(bb) {
        bb.setFloat2("radius", this._radius, this.radiusRange), bb.setFloat("coneAngle", this._angle), bb.setFloat2("height", this._height, this.heightRange), bb.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(bb) {
        bb.addUniform("radius", 2), bb.addUniform("coneAngle", 1), bb.addUniform("height", 2), bb.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        let bb = "#define CONEEMITTER";
        return this.emitFromSpawnPointOnly && (bb += "\n#define CONEEMITTERSPAWNPOINT"), bb
      }
      getClassName() {
        return "ConeParticleEmitter"
      }
      serialize() {
        const bb = {};
        return bb.type = this.getClassName(), bb.radius = this._radius, bb.angle = this._angle, bb.directionRandomizer = this.directionRandomizer, bb.radiusRange = this.radiusRange, bb.heightRange = this.heightRange, bb.emitFromSpawnPointOnly = this.emitFromSpawnPointOnly, bb
      }
      parse(bb) {
        this.radius = bb.radius, this.angle = bb.angle, this.directionRandomizer = bb.directionRandomizer, this.radiusRange = void 0 !== bb.radiusRange ? bb.radiusRange : 1, this.heightRange = void 0 !== bb.heightRange ? bb.heightRange : 1, this.emitFromSpawnPointOnly = void 0 !== bb.emitFromSpawnPointOnly && bb.emitFromSpawnPointOnly
      }
    }
    class Nb extends lb {
      constructor() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Hb.l(0, 1, 0),
          Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Hb.l(0, 1, 0);
        super(bb, Lb), this.direction1 = Qb, this.direction2 = Yb
      }
      startDirectionFunction(bb, Lb, Qb, Yb) {
        const Vb = (0, Xb.RandomRange)(this.direction1.x, this.direction2.x),
          Sb = (0, Xb.RandomRange)(this.direction1.y, this.direction2.y),
          rb = (0, Xb.RandomRange)(this.direction1.z, this.direction2.z);
        Yb ? Lb.vYb(Vb, Sb, rb) : Hb.l.TransformNormalFromFloatsToRef(Vb, Sb, rb, bb, Lb)
      }
      clone() {
        const bb = new Nb(this.radius, this.angle, this.direction1, this.direction2);
        return wb.d.DeepCopy(this, bb), bb
      }
      applyToShader(bb) {
        super.applyToShader(bb), bb.setVector3("direction1", this.direction1), bb.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(bb) {
        super.buildUniformLayout(bb), bb.addUniform("direction1", 3), bb.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CONEEMITTER\n#define DIRECTEDCONEEMITTER"
      }
      getClassName() {
        return "ConeDirectedParticleEmitter"
      }
      serialize() {
        const bb = super.serialize();
        return bb.direction1 = this.direction1.hrb(), bb.direction2 = this.direction2.hrb(), bb
      }
      parse(bb) {
        super.parse(bb), Hb.l.FromArrayToRef(bb.direction1, 0, this.direction1), Hb.l.FromArrayToRef(bb.direction2, 0, this.direction2)
      }
    }
    class sb {
      get mesh() {
        return this._mesh
      }
      set mesh(bb) {
        this._mesh !== bb && (this._mesh = bb, bb ? (this._indices = bb.trb(), this._positions = bb.getVerticesData(Sb.j.PositionKind), this._normals = bb.getVerticesData(Sb.j.NormalKind)) : (this._indices = null, this._positions = null, this._normals = null))
      }
      constructor() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this._indices = null, this._positions = null, this._normals = null, this._storedNormal = Hb.l.Zero(), this._mesh = null, this.direction1 = new Hb.l(0, 1, 0), this.direction2 = new Hb.l(0, 1, 0), this.useMeshNormalsForDirection = !0, this.mesh = bb
      }
      startDirectionFunction(bb, Lb, Qb, Yb) {
        if (this.useMeshNormalsForDirection && this._normals) return void Hb.l.TransformNormalToRef(this._storedNormal, bb, Lb);
        const Vb = (0, Xb.RandomRange)(this.direction1.x, this.direction2.x),
          Sb = (0, Xb.RandomRange)(this.direction1.y, this.direction2.y),
          rb = (0, Xb.RandomRange)(this.direction1.z, this.direction2.z);
        Yb ? Lb.vYb(Vb, Sb, rb) : Hb.l.TransformNormalFromFloatsToRef(Vb, Sb, rb, bb, Lb)
      }
      startPositionFunction(bb, Lb, Qb, Yb) {
        if (!this._indices || !this._positions) return;
        const Vb = 3 * (Math.random() * (this._indices.length / 3) | 0),
          Sb = Math.random(),
          rb = Math.random() * (1 - Sb),
          fb = 1 - Sb - rb,
          mb = this._indices[Vb],
          Ab = this._indices[Vb + 1],
          Fb = this._indices[Vb + 2],
          wb = Hb.h.jG[0],
          Xb = Hb.h.jG[1],
          Gb = Hb.h.jG[2],
          Tb = Hb.h.jG[3];
        Hb.l.FromArrayToRef(this._positions, 3 * mb, wb), Hb.l.FromArrayToRef(this._positions, 3 * Ab, Xb), Hb.l.FromArrayToRef(this._positions, 3 * Fb, Gb), Tb.x = Sb * wb.x + rb * Xb.x + fb * Gb.x, Tb.y = Sb * wb.y + rb * Xb.y + fb * Gb.y, Tb.z = Sb * wb.z + rb * Xb.z + fb * Gb.z, Yb ? Lb.vYb(Tb.x, Tb.y, Tb.z) : Hb.l.TransformCoordinatesFromFloatsToRef(Tb.x, Tb.y, Tb.z, bb, Lb), this.useMeshNormalsForDirection && this._normals && (Hb.l.FromArrayToRef(this._normals, 3 * mb, wb), Hb.l.FromArrayToRef(this._normals, 3 * Ab, Xb), Hb.l.FromArrayToRef(this._normals, 3 * Fb, Gb), this._storedNormal.x = Sb * wb.x + rb * Xb.x + fb * Gb.x, this._storedNormal.y = Sb * wb.y + rb * Xb.y + fb * Gb.y, this._storedNormal.z = Sb * wb.z + rb * Xb.z + fb * Gb.z)
      }
      clone() {
        const bb = new sb(this.mesh);
        return wb.d.DeepCopy(this, bb), bb
      }
      applyToShader(bb) {
        bb.setVector3("direction1", this.direction1), bb.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(bb) {
        bb.addUniform("direction1", 3), bb.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return ""
      }
      getClassName() {
        return "MeshParticleEmitter"
      }
      serialize() {
        const bb = {};
        return bb.type = this.getClassName(), bb.direction1 = this.direction1.hrb(), bb.direction2 = this.direction2.hrb(), bb.meshId = this.mesh?.id, bb.useMeshNormalsForDirection = this.useMeshNormalsForDirection, bb
      }
      parse(bb, Lb) {
        Hb.l.FromArrayToRef(bb.direction1, 0, this.direction1), Hb.l.FromArrayToRef(bb.direction2, 0, this.direction2), bb.meshId && Lb && (this.mesh = Lb.getLastMeshById(bb.meshId)), this.useMeshNormalsForDirection = bb.useMeshNormalsForDirection
      }
    }
    class xb {
      get targetStopDuration() {
        return this._targetStopDuration
      }
      set targetStopDuration(bb) {
        this._targetStopDuration !== bb && (this._targetStopDuration = bb)
      }
      get isNodeGenerated() {
        return !1
      }
      get noiseTexture() {
        return this._noiseTexture
      }
      set noiseTexture(bb) {
        this._noiseTexture !== bb && (this._noiseTexture = bb, this._reset())
      }
      get attractors() {
        return this._attractors.slice(0)
      }
      addAttractor(bb) {
        this._attractors.push(bb)
      }
      removeAttractor(bb) {
        const Lb = this._attractors.indexOf(bb); - 1 !== Lb && this._attractors.splice(Lb, 1)
      }
      get _isAnimationSheetEnabled() {
        return this._animationSheetEnabled
      }
      set _isAnimationSheetEnabled(bb) {
        this._animationSheetEnabled !== bb && (this._animationSheetEnabled = bb)
      }
      get isAnimationSheetEnabled() {
        return this._isAnimationSheetEnabled
      }
      set isAnimationSheetEnabled(bb) {
        this._isAnimationSheetEnabled != bb && (this._isAnimationSheetEnabled = bb, this._reset())
      }
      get useLogarithmicDepth() {
        return this._useLogarithmicDepth
      }
      set useLogarithmicDepth(bb) {
        this._useLogarithmicDepth = bb && this.N_().MG().getCaps().fragmentDepthSupported
      }
      N_() {
        return this._scene
      }
      _hasTargetStopDurationDependantGradient() {
        return this._startSizeGradients && this._startSizeGradients.length > 0 || this._emitRateGradients && this._emitRateGradients.length > 0 || this._lifeTimeGradients && this._lifeTimeGradients.length > 0
      }
      _setEngineBasedOnBlendMode(bb) {
        switch (bb) {
          case xb.BLENDMODE_MULTIPLYADD:
            return;
          case xb.BLENDMODE_ADD:
            bb = 1;
            break;
          case xb.BLENDMODE_ONEONE:
            bb = 6;
            break;
          case xb.BLENDMODE_STANDARD:
            bb = 2;
            break;
          case xb.BLENDMODE_MULTIPLY:
            bb = 4;
            break;
          case xb.BLENDMODE_SUBTRACT:
            bb = 3
        }
        this._engine.setAlphaMode(bb)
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
      addEmitRateGradient(bb, Lb, Qb) {
        return this._emitRateGradients || (this._emitRateGradients = []), this._addFactorGradient(this._emitRateGradients, bb, Lb, Qb), this
      }
      removeEmitRateGradient(bb) {
        return this._removeFactorGradient(this._emitRateGradients, bb), this
      }
      get direction1() {
        return this.particleEmitterType.direction1 ? this.particleEmitterType.direction1 : Hb.l.Zero()
      }
      set direction1(bb) {
        this.particleEmitterType.direction1 && (this.particleEmitterType.direction1 = bb)
      }
      get direction2() {
        return this.particleEmitterType.direction2 ? this.particleEmitterType.direction2 : Hb.l.Zero()
      }
      set direction2(bb) {
        this.particleEmitterType.direction2 && (this.particleEmitterType.direction2 = bb)
      }
      get minEmitBox() {
        return this.particleEmitterType.minEmitBox ? this.particleEmitterType.minEmitBox : Hb.l.Zero()
      }
      set minEmitBox(bb) {
        this.particleEmitterType.minEmitBox && (this.particleEmitterType.minEmitBox = bb)
      }
      get maxEmitBox() {
        return this.particleEmitterType.maxEmitBox ? this.particleEmitterType.maxEmitBox : Hb.l.Zero()
      }
      set maxEmitBox(bb) {
        this.particleEmitterType.maxEmitBox && (this.particleEmitterType.maxEmitBox = bb)
      }
      get billboardMode() {
        return this._billboardMode
      }
      set billboardMode(bb) {
        this._billboardMode !== bb && (this._billboardMode = bb, this._reset())
      }
      get isBillboardBased() {
        return this._isBillboardBased
      }
      set isBillboardBased(bb) {
        this._isBillboardBased !== bb && (this._isBillboardBased = bb, this._reset())
      }
      get imageProcessingConfiguration() {
        return this._imageProcessingConfiguration
      }
      set imageProcessingConfiguration(bb) {
        this._attachImageProcessingConfiguration(bb)
      }
      _attachImageProcessingConfiguration(bb) {
        bb !== this._imageProcessingConfiguration && (!bb && this._scene ? this._imageProcessingConfiguration = this._scene.imageProcessingConfiguration : this._imageProcessingConfiguration = bb)
      }
      _reset() {}
      _addFactorGradient(bb, Lb, Qb, Vb) {
        const Hb = new Yb.f(Lb, Qb, Vb);
        bb.push(Hb), bb.sort(((bb, Lb) => bb.gradient < Lb.gradient ? -1 : bb.gradient > Lb.gradient ? 1 : 0))
      }
      _removeFactorGradient(bb, Lb) {
        if (!bb) return;
        let Qb = 0;
        for (const Yb of bb) {
          if (Yb.gradient === Lb) {
            bb.splice(Qb, 1);
            break
          }
          Qb++
        }
      }
      _removeGradientAndTexture(bb, Lb, Qb) {
        if (!Lb) return this;
        let Yb = 0;
        for (const Vb of Lb) {
          if (Vb.gradient === bb) {
            Lb.splice(Yb, 1);
            break
          }
          Yb++
        }
        return Qb && Qb.dispose(), this
      }
      constructor(bb) {
        this.animations = [], this.renderingGroupId = 0, this.emitter = Hb.l.Zero(), this.emitRate = 10, this.manualEmitCount = -1, this.updateSpeed = .01, this._targetStopDuration = 0, this.disposeOnStop = !1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minSize = 1, this.maxSize = 1, this.minScaleX = 1, this.maxScaleX = 1, this.minScaleY = 1, this.maxScaleY = 1, this.minInitialRotation = 0, this.maxInitialRotation = 0, this.minAngularSpeed = 0, this.maxAngularSpeed = 0, this.layerMask = 268435455, this.customShader = null, this.preventAutoStart = !1, this.applyFog = !1, this._wasDispatched = !1, this._rootUrl = "", this.noiseStrength = new Hb.l(10, 10, 10), this._attractors = [], this.onAnimationEnd = null, this.blendMode = xb.BLENDMODE_ONEONE, this.forceDepthWrite = !1, this.preWarmCycles = 0, this.preWarmStepOffset = 1, this.spriteCellChangeSpeed = 1, this.startSpriteCellID = 0, this.endSpriteCellID = 0, this.spriteCellWidth = 0, this.spriteCellHeight = 0, this.spriteCellLoop = !0, this.spriteRandomStartCell = !1, this.translationPivot = new Hb.i(0, 0), this._animationSheetEnabled = !1, this.beginAnimationOnStart = !1, this.beginAnimationFrom = 0, this.beginAnimationTo = 60, this.beginAnimationLoop = !1, this.worldOffset = new Hb.l(0, 0, 0), this._useLogarithmicDepth = !1, this.gravity = Hb.l.Zero(), this._colorGradients = null, this._sizeGradients = null, this._lifeTimeGradients = null, this._angularSpeedGradients = null, this._velocityGradients = null, this._limitVelocityGradients = null, this._dragGradients = null, this._emitRateGradients = null, this._startSizeGradients = null, this._rampGradients = null, this._colorRemapGradients = null, this._alphaRemapGradients = null, this.startDelay = 0, this.limitVelocityDamping = .4, this.color1 = new Ab.e(1, 1, 1, 1), this.color2 = new Ab.e(1, 1, 1, 1), this.colorDead = new Ab.e(0, 0, 0, 1), this.textureMask = new Ab.e(1, 1, 1, 1), this._isSubEmitter = !1, this._billboardMode = 7, this._isBillboardBased = !0, this._imageProcessingConfigurationDefines = new mb.c, this.id = bb, this.name = bb
      }
      createPointEmitter(bb, Lb) {
        const Qb = function(bb, Lb) {
          const Qb = new Gb;
          return Qb.direction1 = bb, Qb.direction2 = Lb, Qb
        }(bb, Lb);
        return this.particleEmitterType = Qb, Qb
      }
      createHemisphericEmitter() {
        const bb = function() {
          return new Tb(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = bb, bb
      }
      createSphereEmitter() {
        const bb = function() {
          return new kb(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = bb, bb
      }
      createDirectedSphereEmitter() {
        const bb = function() {
          let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Hb.l(0, 1, 0),
            Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Hb.l(0, 1, 0);
          return new ib(bb, Lb, Qb)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Hb.l(0, 1, 0), arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Hb.l(0, 1, 0));
        return this.particleEmitterType = bb, bb
      }
      createCylinderEmitter() {
        const bb = function() {
          let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
            Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
          return new ab.h(bb, Lb, Qb, Yb)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
        return this.particleEmitterType = bb, bb
      }
      createDirectedCylinderEmitter() {
        const bb = function() {
          let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
            Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Hb.l(0, 1, 0),
            Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Hb.l(0, 1, 0);
          return new ab.e(bb, Lb, Qb, Yb, Vb)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Hb.l(0, 1, 0), arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Hb.l(0, 1, 0));
        return this.particleEmitterType = bb, bb
      }
      createConeEmitter() {
        const bb = function() {
          let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4;
          return new lb(bb, Lb)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4);
        return this.particleEmitterType = bb, bb
      }
      createDirectedConeEmitter() {
        const bb = function() {
          let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4,
            Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Hb.l(0, 1, 0),
            Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Hb.l(0, 1, 0);
          return new Nb(bb, Lb, Qb, Yb)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Hb.l(0, 1, 0), arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Hb.l(0, 1, 0));
        return this.particleEmitterType = bb, bb
      }
      createBoxEmitter(bb, Lb, Qb, Yb) {
        const Vb = new Fb.d;
        return this.particleEmitterType = Vb, this.direction1 = bb, this.direction2 = Lb, this.minEmitBox = Qb, this.maxEmitBox = Yb, Vb
      }
      createMeshEmitter() {
        const bb = function() {
          return new sb(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null);
        return this.particleEmitterType = bb, bb
      }
    }
    xb.BLENDMODE_ONEONE = 0, xb.BLENDMODE_STANDARD = 1, xb.BLENDMODE_ADD = 2, xb.BLENDMODE_MULTIPLY = 3, xb.BLENDMODE_MULTIPLYADD = 4, xb.BLENDMODE_SUBTRACT = -1;
    class zb {
      constructor() {
        this.attachedSubEmitters = null, this.currentColor1 = new Ab.e(0, 0, 0, 0), this.currentColor2 = new Ab.e(0, 0, 0, 0), this.currentSize1 = 0, this.currentSize2 = 0, this.currentAngularSpeed1 = 0, this.currentAngularSpeed2 = 0, this.currentVelocity1 = 0, this.currentVelocity2 = 0, this.scaledDirection = Hb.l.Zero(), this.currentLimitVelocity1 = 0, this.currentLimitVelocity2 = 0, this.currentDrag1 = 0, this.currentDrag2 = 0
      }
      reset() {
        this.currentColorGradient = null, this.currentSizeGradient = null, this.currentAngularSpeedGradient = null, this.currentVelocityGradient = null, this.currentLimitVelocityGradient = null, this.currentDragGradient = null, this.randomCellOffset = void 0, this.randomNoiseCoordinates1 = null, this.randomNoiseCoordinates2 = null
      }
    }
    class Pb {
      constructor(bb) {
        this.particleSystem = bb, this.position = Hb.l.Zero(), this.direction = Hb.l.Zero(), this.color = new Ab.e(0, 0, 0, 0), this.colorStep = new Ab.e(0, 0, 0, 0), this.initialColor = new Ab.e(0, 0, 0, 0), this.colorDead = new Ab.e(0, 0, 0, 0), this.lifeTime = 1, this.age = 0, this.size = 0, this.scale = new Hb.i(1, 1), this.angle = 0, this.angularSpeed = 0, this.cellIndex = 0, this.metadata = null, this._properties = new zb, this.id = Pb._Count++, this.particleSystem.isAnimationSheetEnabled && this._updateCellInfoFromSystem()
      }
      _updateCellInfoFromSystem() {
        this.cellIndex = this.particleSystem.startSpriteCellID
      }
      updateCellIndex() {
        let bb = this.age,
          Lb = this.particleSystem.spriteCellChangeSpeed;
        this.particleSystem.spriteRandomStartCell && (void 0 === this._properties.randomCellOffset && (this._properties.randomCellOffset = Math.random() * this.lifeTime), 0 === Lb ? (Lb = 1, bb = this._properties.randomCellOffset) : bb += this._properties.randomCellOffset);
        const Qb = this._properties.initialEndSpriteCellId - this._properties.initialStartSpriteCellId + 1;
        let Yb;
        Yb = this._properties.initialSpriteCellLoop ? (0, Xb.Clamp)(bb * Lb % this.lifeTime / this.lifeTime) : (0, Xb.Clamp)(bb * Lb / this.lifeTime), this.cellIndex = this._properties.initialStartSpriteCellId + Yb * Qb | 0
      }
      _inheritParticleInfoToSubEmitter(bb) {
        if (bb.particleSystem.emitter.position) {
          const Lb = bb.particleSystem.emitter;
          if (Lb.position.qD(this.position), bb.inheritDirection) {
            const bb = Hb.h.jG[0];
            this.direction.normalizeToRef(bb), Lb.setDirection(bb, 0, Math.PI / 2)
          }
        } else {
          bb.particleSystem.emitter.qD(this.position)
        }
        this.direction.scaleToRef(bb.inheritedVelocityAmount / 2, Hb.h.jG[0]), bb.particleSystem._inheritedVelocityOffset.qD(Hb.h.jG[0])
      }
      _inheritParticleInfoToSubEmitters() {
        if (this._properties.attachedSubEmitters && this._properties.attachedSubEmitters.length > 0)
          for (const bb of this._properties.attachedSubEmitters) this._inheritParticleInfoToSubEmitter(bb)
      }
      _reset() {
        this._properties.onReset && this._properties.onReset(), this.age = 0, this.id = Pb._Count++, this._properties.reset(), this.metadata = null, this.cellIndex = this.particleSystem.startSpriteCellID
      }
      copyTo(bb) {
        bb.position.qD(this.position), this._properties.initialDirection ? bb._properties.initialDirection ? bb._properties.initialDirection.qD(this._properties.initialDirection) : bb._properties.initialDirection = this._properties.initialDirection.clone() : bb._properties.initialDirection = null, bb.direction.qD(this.direction), this._properties.localPosition && (bb._properties.localPosition ? bb._properties.localPosition.qD(this._properties.localPosition) : bb._properties.localPosition = this._properties.localPosition.clone()), bb.color.qD(this.color), bb.colorStep.qD(this.colorStep), bb.initialColor.qD(this.initialColor), bb.colorDead.qD(this.colorDead), bb.lifeTime = this.lifeTime, bb.age = this.age, bb._properties.randomCellOffset = this._properties.randomCellOffset, bb.size = this.size, bb.scale.qD(this.scale), bb.angle = this.angle, bb.angularSpeed = this.angularSpeed, bb.particleSystem = this.particleSystem, bb.cellIndex = this.cellIndex, bb.id = this.id, bb._properties.attachedSubEmitters = this._properties.attachedSubEmitters, this._properties.currentColorGradient && (bb._properties.currentColorGradient = this._properties.currentColorGradient, bb._properties.currentColor1.qD(this._properties.currentColor1), bb._properties.currentColor2.qD(this._properties.currentColor2)), this._properties.currentSizeGradient && (bb._properties.currentSizeGradient = this._properties.currentSizeGradient, bb._properties.currentSize1 = this._properties.currentSize1, bb._properties.currentSize2 = this._properties.currentSize2), this._properties.currentAngularSpeedGradient && (bb._properties.currentAngularSpeedGradient = this._properties.currentAngularSpeedGradient, bb._properties.currentAngularSpeed1 = this._properties.currentAngularSpeed1, bb._properties.currentAngularSpeed2 = this._properties.currentAngularSpeed2), this._properties.currentVelocityGradient && (bb._properties.currentVelocityGradient = this._properties.currentVelocityGradient, bb._properties.currentVelocity1 = this._properties.currentVelocity1, bb._properties.currentVelocity2 = this._properties.currentVelocity2), this._properties.currentLimitVelocityGradient && (bb._properties.currentLimitVelocityGradient = this._properties.currentLimitVelocityGradient, bb._properties.currentLimitVelocity1 = this._properties.currentLimitVelocity1, bb._properties.currentLimitVelocity2 = this._properties.currentLimitVelocity2), this._properties.currentDragGradient && (bb._properties.currentDragGradient = this._properties.currentDragGradient, bb._properties.currentDrag1 = this._properties.currentDrag1, bb._properties.currentDrag2 = this._properties.currentDrag2), this.particleSystem.isAnimationSheetEnabled && (bb._properties.initialStartSpriteCellId = this._properties.initialStartSpriteCellId, bb._properties.initialEndSpriteCellId = this._properties.initialEndSpriteCellId, bb._properties.initialSpriteCellLoop = this._properties.initialSpriteCellLoop), this.particleSystem.useRampGradients && (bb.remapData && this.remapData ? bb.remapData.qD(this.remapData) : bb.remapData = new Hb.m(0, 0, 0, 0)), this._properties.randomNoiseCoordinates1 && this._properties.randomNoiseCoordinates2 && (bb._properties.randomNoiseCoordinates1 && bb._properties.randomNoiseCoordinates2 ? (bb._properties.randomNoiseCoordinates1.qD(this._properties.randomNoiseCoordinates1), bb._properties.randomNoiseCoordinates2.qD(this._properties.randomNoiseCoordinates2)) : (bb._properties.randomNoiseCoordinates1 = this._properties.randomNoiseCoordinates1.clone(), bb._properties.randomNoiseCoordinates2 = this._properties.randomNoiseCoordinates2.clone())), bb.metadata = this.metadata
      }
    }
    Pb._Count = 0;
    var gb = Qb(45199);
    class Jb {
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
      constructor(bb, Lb, Qb, Yb) {
        if (this._events = new Array, this._currentFrame = 0, this._originalValue = new Array, this._originalBlendValue = null, this._offsetsCache = {}, this._highLimitsCache = {}, this._stopped = !1, this._blendingFactor = 0, this._currentValue = null, this._currentActiveTarget = null, this._directTarget = null, this._targetPath = "", this._weight = 1, this._absoluteFrameOffset = 0, this._previousElapsedTime = 0, this._yoyoDirection = 1, this._previousAbsoluteFrame = 0, this._playbackFrom = 0, this._playbackTo = 0, this._playbackFrames = 0, this._playbackProgress = 0, this._playbackSyncRoot = null, this._playbackJumped = !1, this._playbackSyncMasterPlayed = 0, this._playbackSyncMasterFrame = 0, this._targetIsArray = !1, this._coreRuntimeAnimation = null, this._animation = Lb, this.MF = bb, this._scene = Qb, this._host = Yb, this._activeTargets = [], Lb._runtimeAnimations.push(this), this._animationState = {
            key: 0,
            repeatCount: 0,
            SV: this._getCorrectLoopMode()
          }, this._animation.dataType === gb.d.ANIMATIONTYPE_MATRIX && (this._animationState.workValue = Hb.c.Zero()), this._keys = this._animation.getKeys(), this._minFrame = this._keys[0].frame, this._maxFrame = this._keys[this._keys.length - 1].frame, 0 !== this._minFrame) {
          const bb = {
            frame: 0,
            value: this._keys[0].value
          };
          this._keys.splice(0, 0, bb)
        }
        if (this.MF instanceof Array) {
          let bb = 0;
          for (const Lb of this.MF) this._preparePath(Lb, bb), this._getOriginalValues(bb), bb++;
          this._targetIsArray = !0
        } else this._preparePath(this.MF), this._getOriginalValues(), this._targetIsArray = !1, this._directTarget = this._activeTargets[0];
        const Vb = Lb.getEvents();
        if (Vb && Vb.length > 0)
          for (const Hb of Vb) this._events.push(Hb._clone());
        this._enableBlending = bb && bb.animationPropertiesOverride ? bb.animationPropertiesOverride.enableBlending : this._animation.enableBlending
      }
      _preparePath(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Qb = this._animation.targetPropertyPath;
        if (Qb.length > 1) {
          let Yb = bb;
          for (let bb = 0; bb < Qb.length - 1; bb++) {
            const Lb = Qb[bb];
            if (Yb = Yb[Lb], void 0 === Yb) throw new Error(`Invalid property (${Lb}) in property path (${Qb.join(".")})`)
          }
          this._targetPath = Qb[Qb.length - 1], this._activeTargets[Lb] = Yb
        } else this._targetPath = Qb[0], this._activeTargets[Lb] = bb;
        if (void 0 === this._activeTargets[Lb][this._targetPath]) throw new Error(`Invalid property (${this._targetPath}) in property path (${Qb.join(".")})`)
      }
      get animation() {
        return this._animation
      }
      reset() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
          if (this.MF instanceof Array) {
            let bb = 0;
            for (const Lb of this.MF) void 0 !== this._originalValue[bb] && this._setValue(Lb, this._activeTargets[bb], this._originalValue[bb], -1, bb), bb++
          } else void 0 !== this._originalValue[0] && this._setValue(this.MF, this._directTarget, this._originalValue[0], -1, 0);
        this._offsetsCache = {}, this._highLimitsCache = {}, this._currentFrame = 0, this._blendingFactor = 0;
        for (let bb = 0; bb < this._events.length; bb++) this._events[bb].isDone = !1
      }
      isStopped() {
        return this._stopped
      }
      dispose() {
        const bb = this._animation.runtimeAnimations.indexOf(this);
        bb > -1 && this._animation.runtimeAnimations.splice(bb, 1)
      }
      setValue(bb, Lb) {
        if (this._targetIsArray)
          for (let Qb = 0; Qb < this.MF.length; Qb++) {
            const Yb = this.MF[Qb];
            this._setValue(Yb, this._activeTargets[Qb], bb, Lb, Qb)
          } else this._setValue(this.MF, this._directTarget, bb, Lb, 0)
      }
      _getOriginalValues() {
        let bb, Lb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        const Qb = this._activeTargets[Lb];
        if (gb.d.InheritOriginalValueFromActiveAnimations) {
          const bb = this._scene._activeAnimatables;
          for (let Yb = 0; Yb < bb.length; Yb++) {
            const Vb = bb[Yb]._runtimeAnimations;
            for (let bb = 0; bb < Vb.length; bb++) {
              const Yb = Vb[bb];
              if (Yb !== this && Yb._targetPath === this._targetPath)
                for (let bb = 0; bb < Yb._activeTargets.length; bb++)
                  if (Yb._activeTargets[bb] === Qb && void 0 !== Yb._originalValue[bb]) return void(Yb._originalValue[bb] && Yb._originalValue[bb].clone ? this._originalValue[Lb] = Yb._originalValue[bb].clone() : this._originalValue[Lb] = Yb._originalValue[bb])
            }
          }
        }
        bb = Qb.getLocalMatrix && "_matrix" === this._targetPath ? Qb.getLocalMatrix() : Qb[this._targetPath], bb && bb.clone ? this._originalValue[Lb] = bb.clone() : this._originalValue[Lb] = bb
      }
      _registerTargetForLateAnimationBinding(bb, Lb) {
        const Qb = bb.target;
        this._scene._registeredForLateAnimationBindings.pushNoDuplicate(Qb), Qb._lateAnimationHolders || (Qb._lateAnimationHolders = {}), Qb._lateAnimationHolders[bb.targetPath] || (Qb._lateAnimationHolders[bb.targetPath] = {
          totalWeight: 0,
          totalAdditiveWeight: 0,
          animations: [],
          additiveAnimations: [],
          originalValue: Lb
        }), bb.isAdditive ? (Qb._lateAnimationHolders[bb.targetPath].additiveAnimations.push(bb), Qb._lateAnimationHolders[bb.targetPath].totalAdditiveWeight += bb.weight) : (Qb._lateAnimationHolders[bb.targetPath].animations.push(bb), Qb._lateAnimationHolders[bb.targetPath].totalWeight += bb.weight)
      }
      _setValue(bb, Lb, Qb, Yb, Vb) {
        const Sb = this._scene._animationWrites,
          rb = this._scene._animationWriteCount++;
        let fb = Sb[rb];
        if (fb || (fb = Sb[rb] = {
            runtimeAnimation: this,
            target: bb,
            weight: Yb,
            additive: !1,
            blendingFactor: 1,
            Gk: !1
          }), fb.runtimeAnimation = this, fb.target = bb, fb.weight = Yb, fb.additive = this.isAdditive, fb.Gk = !1, this._currentActiveTarget = Lb, this._weight = Yb, this._enableBlending && this._blendingFactor <= 1) {
          if (!this._originalBlendValue) {
            const bb = Lb[this._targetPath];
            bb.clone ? this._originalBlendValue = bb.clone() : this._originalBlendValue = bb
          }
          this._originalBlendValue.m ? gb.d.AllowMatrixDecomposeForInterpolation ? this._currentValue ? Hb.c.DecomposeLerpToRef(this._originalBlendValue, Qb, this._blendingFactor, this._currentValue) : this._currentValue = Hb.c.DecomposeLerp(this._originalBlendValue, Qb, this._blendingFactor) : this._currentValue ? Hb.c.LerpToRef(this._originalBlendValue, Qb, this._blendingFactor, this._currentValue) : this._currentValue = Hb.c.Lerp(this._originalBlendValue, Qb, this._blendingFactor) : this._currentValue = gb.d._UniversalLerp(this._originalBlendValue, Qb, this._blendingFactor);
          const Yb = bb && bb.animationPropertiesOverride ? bb.animationPropertiesOverride.blendingSpeed : this._animation.blendingSpeed;
          fb.blendingFactor = this._blendingFactor, this._blendingFactor += Yb
        } else fb.blendingFactor = 1, this._currentValue ? this._currentValue.qD ? this._currentValue.qD(Qb) : this._currentValue = Qb : this._currentValue = Qb?.clone ? Qb.clone() : Qb; - 1 !== Yb ? this._registerTargetForLateAnimationBinding(this, this._originalValue[Vb]) : this._animationState.SV === gb.d.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT ? this._currentValue.addToRef ? this._currentValue.addToRef(this._originalValue[Vb], Lb[this._targetPath]) : Lb[this._targetPath] = this._originalValue[Vb] + this._currentValue : Lb[this._targetPath] = this._currentValue, bb.qHb && bb.qHb(this._animation.targetProperty)
      }
      _getCorrectLoopMode() {
        if (this.MF && this.MF.animationPropertiesOverride) {
          return "MorphTarget" === this.MF.getClassName?.() && null == this.MF._animationPropertiesOverride ? this._animation.SV : this.MF.animationPropertiesOverride.SV
        }
        return this._animation.SV
      }
      goToFrame(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        const Qb = this._animation.getKeys();
        bb < Qb[0].frame ? bb = Qb[0].frame : bb > Qb[Qb.length - 1].frame && (bb = Qb[Qb.length - 1].frame);
        const Yb = this._events;
        if (Yb.length)
          for (let Hb = 0; Hb < Yb.length; Hb++) Yb[Hb].onlyOnce || (Yb[Hb].isDone = Yb[Hb].frame < bb);
        this._currentFrame = bb;
        const Vb = this._animation._interpolate(bb, this._animationState);
        this.setValue(Vb, Lb)
      }
      _prepareForSpeedRatioChange(bb) {
        const Lb = this._previousElapsedTime * (this._animation.framePerSecond * bb) / 1e3;
        this._absoluteFrameOffset = this._previousAbsoluteFrame - Lb
      }
      animate(bb, Lb, Qb, Yb, Vb) {
        let Hb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : -1;
        const Sb = this._animation,
          rb = Sb.targetPropertyPath;
        if (!rb || rb.length < 1) return this._stopped = !0, !1;
        let fb, mb = !0;
        const Ab = this._events;
        let Fb;
        if (this._coreRuntimeAnimation) Fb = Qb - Lb, fb = this._coreRuntimeAnimation.currentFrame, this._currentFrame = fb, this._animationState.repeatCount = this._coreRuntimeAnimation._animationState.repeatCount, this._animationState.highLimitValue = this._coreRuntimeAnimation._animationState.highLimitValue, this._animationState.offsetValue = this._coreRuntimeAnimation._animationState.offsetValue, this._playbackFrom = this._coreRuntimeAnimation._playbackFrom, this._playbackTo = this._coreRuntimeAnimation._playbackTo, this._playbackFrames = this._coreRuntimeAnimation._playbackFrames, this._playbackProgress = this._coreRuntimeAnimation._playbackProgress, this._playbackJumped = this._coreRuntimeAnimation._playbackJumped, this._playbackSyncRoot = this._coreRuntimeAnimation._playbackSyncRoot;
        else {
          let Hb;
          (Lb < this._minFrame || Lb > this._maxFrame) && (Lb = this._minFrame), (Qb < this._minFrame || Qb > this._maxFrame) && (Qb = this._maxFrame), Fb = Qb - Lb;
          let rb = bb * (Sb.framePerSecond * Vb) / 1e3 + this._absoluteFrameOffset,
            wb = 0,
            Xb = !1;
          const Gb = Yb && this._animationState.SV === gb.d.ANIMATIONLOOPMODE_YOYO;
          if (Gb) {
            const bb = (rb - Lb) / Fb,
              Qb = Math.sin(bb * Math.PI);
            rb = Math.abs(Qb) * Fb + Lb;
            const Yb = Qb >= 0 ? 1 : -1;
            this._yoyoDirection !== Yb && (Xb = !0), this._yoyoDirection = Yb
          }
          if (this._previousElapsedTime = bb, this._previousAbsoluteFrame = rb, !Yb && Qb >= Lb && (rb >= Fb && Vb > 0 || rb <= 0 && Vb < 0)) mb = !1, wb = Sb.evaluate(Qb);
          else if (!Yb && Lb >= Qb && (rb <= Fb && Vb < 0 || rb >= 0 && Vb > 0)) mb = !1, wb = Sb.evaluate(Lb);
          else if (this._animationState.SV !== gb.d.ANIMATIONLOOPMODE_CYCLE) {
            const bb = Qb.toString() + Lb.toString();
            if (!this._offsetsCache[bb]) {
              this._animationState.repeatCount = 0, this._animationState.SV = gb.d.ANIMATIONLOOPMODE_CYCLE;
              const Yb = Sb._interpolate(Lb, this._animationState),
                Vb = Sb._interpolate(Qb, this._animationState);
              switch (this._animationState.SV = this._getCorrectLoopMode(), Sb.dataType) {
                case gb.d.ANIMATIONTYPE_FLOAT:
                  this._offsetsCache[bb] = Vb - Yb;
                  break;
                case gb.d.ANIMATIONTYPE_QUATERNION:
                case gb.d.ANIMATIONTYPE_VECTOR3:
                case gb.d.ANIMATIONTYPE_VECTOR2:
                case gb.d.ANIMATIONTYPE_SIZE:
                case gb.d.ANIMATIONTYPE_COLOR3:
                case gb.d.ANIMATIONTYPE_COLOR4:
                  this._offsetsCache[bb] = Vb.subtract(Yb)
              }
              this._highLimitsCache[bb] = Vb
            }
            wb = this._highLimitsCache[bb], Hb = this._offsetsCache[bb]
          }
          if (void 0 === Hb) switch (Sb.dataType) {
            case gb.d.ANIMATIONTYPE_FLOAT:
              Hb = 0;
              break;
            case gb.d.ANIMATIONTYPE_QUATERNION:
              Hb = gb.q;
              break;
            case gb.d.ANIMATIONTYPE_VECTOR3:
              Hb = gb.w;
              break;
            case gb.d.ANIMATIONTYPE_VECTOR2:
              Hb = gb.s;
              break;
            case gb.d.ANIMATIONTYPE_SIZE:
              Hb = gb.r;
              break;
            case gb.d.ANIMATIONTYPE_COLOR3:
              Hb = gb.l;
              break;
            case gb.d.ANIMATIONTYPE_COLOR4:
              Hb = gb.m
          }
          const Tb = this._host ? this._host.syncRoot : null;
          let kb, ib = this._playbackFrames,
            ab = !1;
          if (Tb) {
            const bb = Tb.toFrame - Tb.fromFrame,
              Qb = Tb.masterFrame,
              Yb = (Qb - Tb.fromFrame) / bb;
            fb = Lb + Fb * Yb;
            const Vb = Tb.getAnimations()[0];
            if (Vb && 0 !== bb) {
              const bb = Fb * Yb,
                Lb = Vb._playbackTo - Vb._playbackFrom;
              if (0 !== Lb && Vb._playbackFrom <= Tb.fromFrame && Vb._playbackTo >= Tb.toFrame) {
                ib = Fb * Math.round((Vb._playbackFrames - (Vb._currentFrame - Vb._playbackFrom)) / Lb) + bb
              } else ab = (Qb - this._playbackSyncMasterFrame) * (Vb._playbackFrames - this._playbackSyncMasterPlayed) < 0, ib = bb;
              ab = ab || Vb._playbackJumped, this._playbackSyncMasterPlayed = Vb._playbackFrames, this._playbackSyncMasterFrame = Qb
            }
          } else fb = rb > 0 && Lb > Qb || rb < 0 && Lb < Qb ? mb && 0 !== Fb ? Qb + rb % Fb : Lb : mb && 0 !== Fb ? Lb + rb % Fb : Qb;
          if (!Gb && (Vb > 0 && this.currentFrame > fb || Vb < 0 && this.currentFrame < fb) || Gb && Xb) {
            this._onLoop();
            for (let bb = 0; bb < Ab.length; bb++) Ab[bb].onlyOnce || (Ab[bb].isDone = !1);
            this._animationState.key = Vb > 0 ? 0 : Sb.getKeys().length - 1
          }
          if (this._currentFrame = fb, this._animationState.repeatCount = 0 === Fb ? 0 : rb / Fb | 0, this._animationState.highLimitValue = wb, this._animationState.offsetValue = Hb, this._playbackFrom = Lb, this._playbackTo = Qb, this._playbackJumped = ab, this._playbackSyncRoot = Tb, Tb) kb = ib;
          else if (mb) kb = Gb ? fb === Lb && rb === Qb ? Fb : fb - Lb : rb;
          else {
            const bb = 0 !== Fb ? Math.floor(this._playbackFrames / Fb) : 0;
            kb = (fb === Qb ? bb + 1 : bb) * Fb
          }
          this._playbackFrames = kb, this._playbackProgress = this._animationState.SV === gb.d.ANIMATIONLOOPMODE_CONSTANT && this._animationState.repeatCount > 0 ? Fb : kb
        }
        const wb = Sb._interpolate(fb, this._animationState);
        if (this.setValue(wb, Hb), Ab.length)
          for (let Xb = 0; Xb < Ab.length; Xb++)
            if (Fb >= 0 && fb >= Ab[Xb].frame && Ab[Xb].frame >= Lb || Fb < 0 && fb <= Ab[Xb].frame && Ab[Xb].frame <= Lb) {
              const bb = Ab[Xb];
              bb.isDone || (bb.onlyOnce && (Ab.splice(Xb, 1), Xb--), bb.isDone = !0, bb.action(fb))
            } return mb || (this._stopped = !0), mb
      }
    }
    var eb = Qb(44091);
    class Kb {
      get syncRoot() {
        return this._syncRoot
      }
      get masterFrame() {
        return 0 === this._runtimeAnimations.length ? 0 : this._runtimeAnimations[0].currentFrame
      }
      get weight() {
        return this._weight
      }
      set weight(bb) {
        this._weight = -1 !== bb ? Math.min(Math.max(bb, 0), 1) : -1
      }
      get speedRatio() {
        return this._speedRatio
      }
      set speedRatio(bb) {
        for (let Lb = 0; Lb < this._runtimeAnimations.length; Lb++) {
          this._runtimeAnimations[Lb]._prepareForSpeedRatioChange(bb)
        }
        this._speedRatio = bb, null !== this._goToFrame && this.goToFrame(this._goToFrame)
      }
      get elapsedTime() {
        return null === this._localDelayOffset ? 0 : this._scene._animationTime - this._localDelayOffset
      }
      constructor(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 100,
          Hb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Sb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          rb = arguments.length > 6 ? arguments[6] : void 0,
          fb = arguments.length > 7 ? arguments[7] : void 0,
          mb = arguments.length > 8 ? arguments[8] : void 0,
          Ab = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          Fb = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0;
        this.target = Lb, this.fromFrame = Qb, this.toFrame = Yb, this.loopAnimation = Hb, this.onAnimationEnd = rb, this.onAnimationLoop = mb, this.isAdditive = Ab, this.playOrder = Fb, this._localDelayOffset = null, this._pausedDelay = null, this._manualJumpDelay = null, this._runtimeAnimations = new Array, this.KF = !1, this._speedRatio = 1, this._weight = -1, this._previousWeight = -1, this._syncRoot = null, this._frameToSyncFromJump = null, this._goToFrame = null, this.disposeOnEnd = !0, this.animationStarted = !1, this.onAnimationEndObservable = new Vb.c, this.onAnimationLoopObservable = new Vb.c, this._scene = bb, fb && this.appendAnimations(Lb, fb), this._speedRatio = Sb, bb._activeAnimatables.push(this)
      }
      syncWith(bb) {
        if (this._syncRoot = bb, bb) {
          const bb = this._scene._activeAnimatables.indexOf(this);
          bb > -1 && (this._scene._activeAnimatables.splice(bb, 1), this._scene._activeAnimatables.push(this))
        }
        return this
      }
      getAnimations() {
        return this._runtimeAnimations
      }
      appendAnimations(bb, Lb) {
        for (let Qb = 0; Qb < Lb.length; Qb++) {
          const Yb = Lb[Qb],
            Vb = new Jb(bb, Yb, this._scene, this);
          Vb._onLoop = () => {
            this.onAnimationLoopObservable.notifyObservers(this), this.onAnimationLoop && this.onAnimationLoop()
          }, this._runtimeAnimations.push(Vb)
        }
      }
      getAnimationByTargetProperty(bb) {
        const Lb = this._runtimeAnimations;
        for (let Qb = 0; Qb < Lb.length; Qb++)
          if (Lb[Qb].animation.targetProperty === bb) return Lb[Qb].animation;
        return null
      }
      getRuntimeAnimationByTargetProperty(bb) {
        const Lb = this._runtimeAnimations;
        for (let Qb = 0; Qb < Lb.length; Qb++)
          if (Lb[Qb].animation.targetProperty === bb) return Lb[Qb];
        return null
      }
      reset() {
        const bb = this._runtimeAnimations;
        for (let Lb = 0; Lb < bb.length; Lb++) bb[Lb].reset(!0);
        this._localDelayOffset = null, this._pausedDelay = null
      }
      enableBlending(bb) {
        const Lb = this._runtimeAnimations;
        for (let Qb = 0; Qb < Lb.length; Qb++) Lb[Qb].animation.enableBlending = !0, Lb[Qb].animation.blendingSpeed = bb
      }
      disableBlending() {
        const bb = this._runtimeAnimations;
        for (let Lb = 0; Lb < bb.length; Lb++) bb[Lb].animation.enableBlending = !1
      }
      goToFrame(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Qb = this._runtimeAnimations;
        if (Qb[0]) {
          const Lb = Qb[0].animation.framePerSecond;
          this._frameToSyncFromJump = this._frameToSyncFromJump ?? Qb[0].currentFrame;
          const Yb = 0 === this.speedRatio ? 0 : (bb - this._frameToSyncFromJump) / Lb * 1e3 / this.speedRatio;
          this._manualJumpDelay = -Yb
        }
        for (let Yb = 0; Yb < Qb.length; Yb++) Qb[Yb].goToFrame(bb, Lb ? this._weight : -1);
        this._goToFrame = bb
      }
      get paused() {
        return this.KF
      }
      pause() {
        this.KF || (this.KF = !0)
      }
      restart() {
        this.KF = !1
      }
      _raiseOnAnimationEnd() {
        this.onAnimationEnd && this.onAnimationEnd(), this.onAnimationEndObservable.notifyObservers(this)
      }
      stop(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (bb || Lb) {
          const Vb = this._scene._activeAnimatables.indexOf(this);
          if (Vb > -1) {
            const Hb = this._runtimeAnimations;
            for (let Qb = Hb.length - 1; Qb >= 0; Qb--) {
              const Yb = Hb[Qb];
              bb && Yb.animation.name != bb || (Lb && !Lb(Yb.target) || (Yb.dispose(), Hb.splice(Qb, 1)))
            }
            0 == Hb.length && (Qb || this._scene._activeAnimatables.splice(Vb, 1), Yb || this._raiseOnAnimationEnd())
          }
        } else {
          const bb = this._scene._activeAnimatables.indexOf(this);
          if (bb > -1) {
            Qb || this._scene._activeAnimatables.splice(bb, 1);
            const Lb = this._runtimeAnimations;
            for (let bb = 0; bb < Lb.length; bb++) Lb[bb].dispose();
            this._runtimeAnimations.length = 0, Yb || this._raiseOnAnimationEnd()
          }
        }
      }
      async waitAsync() {
        return await new Promise((bb => {
          this.onAnimationEndObservable.add((() => {
            bb(this)
          }), void 0, void 0, this, !0)
        }))
      }
      _animate(bb) {
        if (this.KF) return this.animationStarted = !1, null === this._pausedDelay && (this._pausedDelay = bb), !0;
        if (null === this._localDelayOffset ? (this._localDelayOffset = bb, this._pausedDelay = null) : null !== this._pausedDelay && (this._localDelayOffset += bb - this._pausedDelay, this._pausedDelay = null), null !== this._manualJumpDelay && (this._localDelayOffset += this.speedRatio < 0 ? -this._manualJumpDelay : this._manualJumpDelay, this._manualJumpDelay = null, this._frameToSyncFromJump = null), this._goToFrame = null, !Kb.ProcessPausedAnimatables && 0 === this._weight && 0 === this._previousWeight) return !0;
        this._previousWeight = this._weight;
        let Lb = !1;
        const Qb = this._runtimeAnimations;
        let Yb;
        for (Yb = 0; Yb < Qb.length; Yb++) {
          const Vb = Qb[Yb].animate(bb - this._localDelayOffset, this.fromFrame, this.toFrame, this.loopAnimation, this._speedRatio, this._weight);
          Lb = Lb || Vb
        }
        if (this.animationStarted = Lb, !Lb) {
          if (this.disposeOnEnd)
            for (Yb = this._scene._activeAnimatables.indexOf(this), this._scene._activeAnimatables.splice(Yb, 1), Yb = 0; Yb < Qb.length; Yb++) Qb[Yb].dispose();
          this._raiseOnAnimationEnd(), this.disposeOnEnd && (this.onAnimationEnd = null, this.onAnimationLoop = null, this.onAnimationLoopObservable.clear(), this.onAnimationEndObservable.clear())
        }
        return Lb
      }
    }

    function pb(bb) {
      if (0 === bb.totalWeight && 0 === bb.totalAdditiveWeight) return bb.originalValue;
      let Lb = 1;
      const Qb = Hb.h.jG[0],
        Yb = Hb.h.jG[1],
        Vb = Hb.h.Quaternion[0];
      let Sb = 0;
      const rb = bb.animations[0],
        fb = bb.originalValue;
      let mb, Ab = !1;
      if (bb.totalWeight < 1) mb = 1 - bb.totalWeight, fb.decompose(Yb, Vb, Qb);
      else {
        if (Sb = 1, Lb = bb.totalWeight, mb = rb.weight / Lb, 1 == mb) {
          if (!bb.totalAdditiveWeight) return rb.currentValue;
          Ab = !0
        }
        rb.currentValue.decompose(Yb, Vb, Qb)
      }
      if (!Ab) {
        Yb.scaleInPlace(mb), Qb.scaleInPlace(mb), Vb.scaleInPlace(mb);
        for (let rb = Sb; rb < bb.animations.length; rb++) {
          const Sb = bb.animations[rb];
          if (0 === Sb.weight) continue;
          mb = Sb.weight / Lb;
          const fb = Hb.h.jG[2],
            Ab = Hb.h.jG[3],
            Fb = Hb.h.Quaternion[1];
          Sb.currentValue.decompose(Ab, Fb, fb), Ab.scaleAndAddToRef(mb, Yb), Fb.scaleAndAddToRef(Hb.d.Dot(Vb, Fb) > 0 ? mb : -mb, Vb), fb.scaleAndAddToRef(mb, Qb)
        }
        Vb.normalize()
      }
      for (let wb = 0; wb < bb.additiveAnimations.length; wb++) {
        const Lb = bb.additiveAnimations[wb];
        if (0 === Lb.weight) continue;
        const Sb = Hb.h.jG[2],
          rb = Hb.h.jG[3],
          fb = Hb.h.Quaternion[1];
        Lb.currentValue.decompose(rb, fb, Sb), rb.multiplyToRef(Yb, rb), Hb.l.LerpToRef(Yb, rb, Lb.weight, Yb), Vb.multiplyToRef(fb, fb), Hb.d.SlerpToRef(Vb, fb, Lb.weight, Vb), Sb.scaleAndAddToRef(Lb.weight, Qb)
      }
      const Fb = rb ? rb._animationState.workValue : Hb.h.Matrix[0].clone();
      return Hb.c.ComposeToRef(Yb, Vb, Qb, Fb), Fb
    }

    function Mb(bb, Lb) {
      if (0 === bb.totalWeight && 0 === bb.totalAdditiveWeight) return Lb;
      const Qb = bb.animations[0],
        Yb = bb.originalValue;
      let Vb = Lb;
      if (0 === bb.totalWeight && bb.totalAdditiveWeight > 0) Vb.qD(Yb);
      else if (1 === bb.animations.length) {
        if (Hb.d.SlerpToRef(Yb, Qb.currentValue, Math.min(1, bb.totalWeight), Vb), 0 === bb.totalAdditiveWeight) return Vb
      } else if (bb.animations.length > 1) {
        let Qb, Sb, rb = 1;
        if (bb.totalWeight < 1) {
          const Lb = 1 - bb.totalWeight;
          Qb = [], Sb = [], Qb.push(Yb), Sb.push(Lb)
        } else {
          if (2 === bb.animations.length && (Hb.d.SlerpToRef(bb.animations[0].currentValue, bb.animations[1].currentValue, bb.animations[1].weight / bb.totalWeight, Lb), 0 === bb.totalAdditiveWeight)) return Lb;
          Qb = [], Sb = [], rb = bb.totalWeight
        }
        for (let Lb = 0; Lb < bb.animations.length; Lb++) {
          const Yb = bb.animations[Lb];
          Qb.push(Yb.currentValue), Sb.push(Yb.weight / rb)
        }
        let fb = 0;
        for (let bb = 0; bb < Qb.length;) bb ? (fb += Sb[bb], Hb.d.SlerpToRef(Vb, Qb[bb], Sb[bb] / fb, Vb), bb++) : (Hb.d.SlerpToRef(Qb[bb], Qb[bb + 1], Sb[bb + 1] / (Sb[bb] + Sb[bb + 1]), Lb), Vb = Lb, fb = Sb[bb] + Sb[bb + 1], bb += 2)
      }
      for (let Sb = 0; Sb < bb.additiveAnimations.length; Sb++) {
        const Lb = bb.additiveAnimations[Sb];
        0 !== Lb.weight && (Vb.multiplyToRef(Lb.currentValue, Hb.h.Quaternion[0]), Hb.d.SlerpToRef(Vb, Hb.h.Quaternion[0], Lb.weight, Vb))
      }
      return Vb
    }

    function ob(bb, Lb) {
      Lb && (Lb.prototype.copyAnimationRange = function(bb, Lb, Qb) {
        let Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        0 === this.animations.length && (this.animations.push(new gb.d(this.name, "_matrix", bb.animations[0].framePerSecond, gb.d.ANIMATIONTYPE_MATRIX, 0)), this.animations[0].setKeys([]));
        const Hb = bb.animations[0].getRange(Lb);
        if (!Hb) return !1;
        const Sb = Hb.from,
          rb = Hb.to,
          fb = bb.animations[0].getKeys(),
          mb = bb.length,
          Ab = bb.getParent(),
          Fb = this.getParent(),
          wb = Yb && Ab && mb && this.length && mb !== this.length,
          Xb = wb && Fb && Ab ? Fb.length / Ab.length : 1,
          Gb = Yb && !Fb && Vb && (1 !== Vb.x || 1 !== Vb.y || 1 !== Vb.z),
          Tb = this.animations[0].getKeys();
        let kb, ib, ab;
        for (let lb = 0, Nb = fb.length; lb < Nb; lb++) kb = fb[lb], kb.frame >= Sb && kb.frame <= rb && (Yb ? (ab = kb.value.clone(), wb ? (ib = ab.getTranslation(), ab.setTranslation(ib.scaleInPlace(Xb))) : Gb && Vb ? (ib = ab.getTranslation(), ab.setTranslation(ib.multiplyInPlace(Vb))) : ab = kb.value) : ab = kb.value, Tb.push({
          frame: kb.frame + Qb,
          value: ab
        }));
        return this.animations[0].createRange(Lb, Sb + Qb, rb + Qb), !0
      }), bb && (bb.prototype._animate = function(bb) {
        const Lb = this._animationWrites,
          Qb = this._animationWriteCount;
        let Yb = 0;
        for (let Hb = this._animationStepWriteCount; Hb < Qb; Hb++) {
          const bb = Lb[Hb];
          bb.Gk && -1 === bb.weight || (bb.Gk = !0, Lb[Hb] = Lb[Yb], Lb[Yb] = bb, Yb++)
        }
        for (let Hb = Yb; Hb < Qb; Hb++) {
          const bb = Lb[Hb];
          bb.runtimeAnimation = null, bb.target = null
        }
        if (this._animationWriteCount = Yb, this._animationStepWriteCount = 0, this._animationStepEvaluated = !1, !this.animationsEnabled) return;
        const Vb = eb.b.Now;
        if (!this._animationTimeLast) {
          if (this._pendingData.length > 0) return;
          this._animationTimeLast = Vb
        }
        this.deltaTime = void 0 !== bb ? bb : this.useConstantAnimationDeltaTime ? 16 : (Vb - this._animationTimeLast) * this.animationTimeScale, this._animationTimeLast = Vb;
        const Sb = this._activeAnimatables;
        if (0 === Sb.length) return;
        this._animationTime += this.deltaTime;
        const rb = this._animationTime;
        this._animationStepEvaluated = !0;
        for (let Hb = 0; Hb < Sb.length; Hb++) {
          const bb = Sb[Hb];
          !bb._animate(rb) && bb.disposeOnEnd && Hb--
        }! function(bb) {
          if (bb._registeredForLateAnimationBindings.length) {
            for (let Lb = 0; Lb < bb._registeredForLateAnimationBindings.length; Lb++) {
              const Qb = bb._registeredForLateAnimationBindings.data[Lb];
              for (const bb in Qb._lateAnimationHolders) {
                const Lb = Qb._lateAnimationHolders[bb],
                  Yb = Lb.animations[0],
                  Vb = Lb.originalValue;
                if (void 0 === Vb || null === Vb) continue;
                const Sb = gb.d.AllowMatrixDecomposeForInterpolation && Vb.m;
                let rb = Qb[bb];
                if (Sb) rb = pb(Lb);
                else if (void 0 !== Vb.w) rb = Mb(Lb, rb || Hb.d.Identity());
                else {
                  let bb = 0,
                    Qb = 1;
                  const Hb = Yb && Yb._animationState.SV === gb.d.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT;
                  if (Lb.totalWeight < 1) rb = Hb ? Vb.clone ? Vb.clone() : Vb : Yb && Vb.scale ? Vb.scale(1 - Lb.totalWeight) : Yb ? Vb * (1 - Lb.totalWeight) : Vb.clone ? Vb.clone() : Vb;
                  else if (Yb) {
                    Qb = Lb.totalWeight;
                    const Sb = Yb.weight / Qb;
                    rb = 1 !== Sb ? Yb.currentValue.scale ? Yb.currentValue.scale(Sb) : Yb.currentValue * Sb : (Lb.animations.length > 1 || Lb.additiveAnimations.length > 0) && Yb.currentValue.clone ? Yb.currentValue.clone() : Yb.currentValue, Hb && (rb.addToRef ? rb.addToRef(Vb, rb) : rb += Vb), bb = 1
                  }
                  for (let Yb = bb; Yb < Lb.animations.length; Yb++) {
                    const bb = Lb.animations[Yb],
                      Vb = bb.weight / Qb;
                    Vb && (bb.currentValue.scaleAndAddToRef ? bb.currentValue.scaleAndAddToRef(Vb, rb) : rb += bb.currentValue * Vb)
                  }
                  for (let Yb = 0; Yb < Lb.additiveAnimations.length; Yb++) {
                    const bb = Lb.additiveAnimations[Yb],
                      Qb = bb.weight;
                    Qb && (bb.currentValue.scaleAndAddToRef ? bb.currentValue.scaleAndAddToRef(Qb, rb) : rb += bb.currentValue * Qb)
                  }
                }
                Qb[bb] = rb
              }
              Qb._lateAnimationHolders = {}
            }
            bb._registeredForLateAnimationBindings.reset()
          }
        }(this), this._animationStepWriteCount = this._animationWriteCount
      }, bb.prototype.sortActiveAnimatables = function() {
        this._activeAnimatables.sort(((bb, Lb) => bb.playOrder - Lb.playOrder))
      }, bb.prototype.beginWeightedAnimation = function(bb, Lb, Qb) {
        let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          Vb = arguments.length > 4 ? arguments[4] : void 0,
          Hb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          Sb = arguments.length > 6 ? arguments[6] : void 0,
          rb = arguments.length > 7 ? arguments[7] : void 0,
          fb = arguments.length > 8 ? arguments[8] : void 0,
          mb = arguments.length > 9 ? arguments[9] : void 0,
          Ab = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const Fb = this.beginAnimation(bb, Lb, Qb, Vb, Hb, Sb, rb, !1, fb, mb, Ab);
        return Fb.weight = Yb, Fb
      }, bb.prototype.beginAnimation = function(bb, Lb, Qb, Yb) {
        let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
          Hb = arguments.length > 5 ? arguments[5] : void 0,
          Sb = arguments.length > 6 ? arguments[6] : void 0,
          rb = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          fb = arguments.length > 8 ? arguments[8] : void 0,
          mb = arguments.length > 9 ? arguments[9] : void 0,
          Ab = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        if (Vb < 0) {
          const bb = Lb;
          Lb = Qb, Qb = bb, Vb = -Vb
        }
        Lb > Qb && (Vb = -Vb), rb && this.stopAnimation(bb, void 0, fb), Sb || (Sb = new Kb(this, bb, Lb, Qb, Yb, Vb, Hb, void 0, mb, Ab));
        const Fb = !fb || fb(bb);
        if (bb.animations && Fb && Sb.appendAnimations(bb, bb.animations), bb.getAnimatables) {
          const Ab = bb.getAnimatables();
          for (let bb = 0; bb < Ab.length; bb++) this.beginAnimation(Ab[bb], Lb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb)
        }
        return Sb.reset(), Sb
      }, bb.prototype.beginHierarchyAnimation = function(bb, Lb, Qb, Yb, Vb) {
        let Hb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          Sb = arguments.length > 6 ? arguments[6] : void 0,
          rb = arguments.length > 7 ? arguments[7] : void 0,
          fb = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          mb = arguments.length > 9 ? arguments[9] : void 0,
          Ab = arguments.length > 11 && void 0 !== arguments[11] && arguments[11];
        const Fb = bb.getDescendants(Lb),
          wb = [];
        wb.push(this.beginAnimation(bb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb, void 0, Ab));
        for (const Xb of Fb) wb.push(this.beginAnimation(Xb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb, void 0, Ab));
        return wb
      }, bb.prototype.beginDirectAnimation = function(bb, Lb, Qb, Yb, Vb) {
        let Hb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1;
        if (Hb < 0) {
          const bb = Qb;
          Qb = Yb, Yb = bb, Hb = -Hb
        }
        Qb > Yb && (Hb = -Hb);
        return new Kb(this, bb, Qb, Yb, Vb, Hb, arguments.length > 6 ? arguments[6] : void 0, Lb, arguments.length > 7 ? arguments[7] : void 0, arguments.length > 8 && void 0 !== arguments[8] && arguments[8])
      }, bb.prototype.beginDirectHierarchyAnimation = function(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb) {
        let mb = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
        const Ab = bb.getDescendants(Lb),
          Fb = [];
        Fb.push(this.beginDirectAnimation(bb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb));
        for (const wb of Ab) Fb.push(this.beginDirectAnimation(wb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb));
        return Fb
      }, bb.prototype.getAnimatableByTarget = function(bb) {
        for (let Lb = 0; Lb < this._activeAnimatables.length; Lb++)
          if (this._activeAnimatables[Lb].target === bb) return this._activeAnimatables[Lb];
        return null
      }, bb.prototype.getAllAnimatablesByTarget = function(bb) {
        const Lb = [];
        for (let Qb = 0; Qb < this._activeAnimatables.length; Qb++) this._activeAnimatables[Qb].target === bb && Lb.push(this._activeAnimatables[Qb]);
        return Lb
      }, bb.prototype.stopAnimation = function(bb, Lb, Qb) {
        const Yb = this.getAllAnimatablesByTarget(bb);
        for (const Vb of Yb) Vb.stop(Lb, Qb)
      }, bb.prototype.stopAllAnimations = function() {
        if (this._activeAnimatables) {
          for (let bb = 0; bb < this._activeAnimatables.length; bb++) this._activeAnimatables[bb].stop(void 0, void 0, !0);
          this._activeAnimatables.length = 0
        }
        for (const bb of this.animationGroups) bb.stop()
      })
    }
    Kb.ProcessPausedAnimatables = !1;
    var jb, Ib = Qb(40638),
      Eb = Qb(44415),
      Ob = Qb(44066);
    class Bb extends Eb.d {
      get _matrix() {
        return this._compose(), this._localMatrix
      }
      set _matrix(bb) {
        (bb.updateFlag !== this._localMatrix.updateFlag || this._needToCompose) && (this._needToCompose = !1, this._localMatrix.qD(bb), this._markAsDirtyAndDecompose())
      }
      constructor(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          Sb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          rb = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        super(bb, Lb.N_(), !1), this.name = bb, this.children = [], this.animations = [], this._index = null, this._scalingDeterminant = 1, this._needToDecompose = !0, this._needToCompose = !1, this._linkedTransformNode = null, this._waitingTransformNodeId = null, this._waitingTransformNodeUniqueId = null, this._skeleton = Lb, this._localMatrix = Yb?.clone() ?? Hb.c.Identity(), this._restMatrix = Vb ?? this._localMatrix.clone(), this._bindMatrix = Sb ?? this._localMatrix.clone(), this._index = rb, this._absoluteMatrix = new Hb.c, this._absoluteBindMatrix = new Hb.c, this._absoluteInverseBindMatrix = new Hb.c, this._finalMatrix = new Hb.c, Lb.bones.push(this), this.setParent(Qb, !1), this._updateAbsoluteBindMatrices()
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
      set parent(bb) {
        this.setParent(bb)
      }
      setParent(bb) {
        let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (this.parent !== bb) {
          if (this.parent) {
            const bb = this.parent.children.indexOf(this); - 1 !== bb && this.parent.children.splice(bb, 1)
          }
          this._parentNode = bb, this.parent && this.parent.children.push(this), Lb && this._updateAbsoluteBindMatrices(), this.qHb()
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
      setRestMatrix(bb) {
        this._restMatrix.qD(bb)
      }
      setRestPose(bb) {
        this.setRestMatrix(bb)
      }
      getBindPose() {
        return this.getBindMatrix()
      }
      setBindMatrix(bb) {
        this.OYb(bb)
      }
      setBindPose(bb) {
        this.setBindMatrix(bb)
      }
      getFinalMatrix() {
        return this._finalMatrix
      }
      getWorldMatrix() {
        return this.getFinalMatrix()
      }
      returnToRest() {
        if (this._linkedTransformNode) {
          const bb = Hb.h.jG[0],
            Lb = Hb.h.Quaternion[0],
            Qb = Hb.h.jG[1];
          this.getRestMatrix().decompose(bb, Lb, Qb), this._linkedTransformNode.position.qD(Qb), this._linkedTransformNode.rotationQuaternion = this._linkedTransformNode.rotationQuaternion ?? Hb.d.Identity(), this._linkedTransformNode.rotationQuaternion.qD(Lb), this._linkedTransformNode.gF.qD(bb)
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
      linkTransformNode(bb) {
        this._linkedTransformNode && this._skeleton._numBonesWithLinkedTransformNode--, this._linkedTransformNode = bb, this._linkedTransformNode && this._skeleton._numBonesWithLinkedTransformNode++
      }
      getTransformNode() {
        return this._linkedTransformNode
      }
      get position() {
        return this._decompose(), this.LHb
      }
      set position(bb) {
        this._decompose(), this.LHb.qD(bb), this._markAsDirtyAndCompose()
      }
      get rotation() {
        return this.getRotation()
      }
      set rotation(bb) {
        this.setRotation(bb)
      }
      get rotationQuaternion() {
        return this._decompose(), this._localRotation
      }
      set rotationQuaternion(bb) {
        this.setRotationQuaternion(bb)
      }
      get gF() {
        return this.getScale()
      }
      set gF(bb) {
        this.setScale(bb)
      }
      get animationPropertiesOverride() {
        return this._skeleton.animationPropertiesOverride
      }
      _decompose() {
        this._needToDecompose && (this._needToDecompose = !1, this._localScaling || (this._localScaling = Hb.l.Zero(), this._localRotation = Hb.d.Zero(), this.LHb = Hb.l.Zero()), this._localMatrix.decompose(this._localScaling, this._localRotation, this.LHb))
      }
      _compose() {
        this._needToCompose && (this._localScaling ? (this._needToCompose = !1, Hb.c.ComposeToRef(this._localScaling, this._localRotation, this.LHb, this._localMatrix)) : this._needToCompose = !1)
      }
      OYb(bb) {
        let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Qb = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._bindMatrix.qD(bb), Lb && this._updateAbsoluteBindMatrices(), Qb ? this._matrix = bb : this.qHb()
      }
      _updateAbsoluteBindMatrices(bb) {
        let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (bb || (bb = this._bindMatrix), this.parent ? bb.multiplyToRef(this.parent._absoluteBindMatrix, this._absoluteBindMatrix) : this._absoluteBindMatrix.qD(bb), this._absoluteBindMatrix.invertToRef(this._absoluteInverseBindMatrix), Lb)
          for (let Qb = 0; Qb < this.children.length; Qb++) this.children[Qb]._updateAbsoluteBindMatrices();
        this._scalingDeterminant = this._absoluteBindMatrix.determinant() < 0 ? -1 : 1
      }
      qHb() {
        return this._currentRenderId++, this._childUpdateId++, this._skeleton._markAsDirty(), this
      }
      _markAsDirtyAndCompose() {
        this.qHb(), this._needToCompose = !0
      }
      _markAsDirtyAndDecompose() {
        this.qHb(), this._needToDecompose = !0
      }
      _updatePosition(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Qb = arguments.length > 2 ? arguments[2] : void 0,
          Yb = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const Vb = this.getLocalMatrix();
        if (0 == Lb) Yb ? (Vb.addAtIndex(12, bb.x), Vb.addAtIndex(13, bb.y), Vb.addAtIndex(14, bb.z)) : Vb.setTranslationFromFloats(bb.x, bb.y, bb.z);
        else {
          const Lb = Bb._TmpMats[0],
            Sb = Bb._TmpVecs[0];
          this.parent ? (Lb.qD(this.parent.getAbsoluteMatrix()), Qb && Lb.multiplyToRef(Qb.getWorldMatrix(), Lb)) : Hb.c.IdentityToRef(Lb), Yb && Lb.setTranslationFromFloats(0, 0, 0), Lb.invert(), Hb.l.TransformCoordinatesToRef(bb, Lb, Sb), Yb ? (Vb.addAtIndex(12, Sb.x), Vb.addAtIndex(13, Sb.y), Vb.addAtIndex(14, Sb.z)) : Vb.setTranslationFromFloats(Sb.x, Sb.y, Sb.z)
        }
        this._markAsDirtyAndDecompose()
      }
      translate(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Qb = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(bb, Lb, Qb, !0)
      }
      setPosition(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Qb = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(bb, Lb, Qb, !1)
      }
      setAbsolutePosition(bb, Lb) {
        this.setPosition(bb, 1, Lb)
      }
      scale(bb, Lb, Qb) {
        let Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const Vb = this.getLocalMatrix(),
          Sb = Bb._TmpMats[0];
        Hb.c.ScalingToRef(bb, Lb, Qb, Sb), Sb.multiplyToRef(Vb, Vb), Sb.invert();
        for (const Hb of this.children) {
          const Yb = Hb.getLocalMatrix();
          Yb.multiplyToRef(Sb, Yb), Yb.multiplyAtIndex(12, bb), Yb.multiplyAtIndex(13, Lb), Yb.multiplyAtIndex(14, Qb), Hb._markAsDirtyAndDecompose()
        }
        if (this._markAsDirtyAndDecompose(), Yb)
          for (const Hb of this.children) Hb.scale(bb, Lb, Qb, Yb)
      }
      setScale(bb) {
        this._decompose(), this._localScaling.qD(bb), this._markAsDirtyAndCompose()
      }
      getScale() {
        return this._decompose(), this._localScaling
      }
      getScaleToRef(bb) {
        this._decompose(), bb.qD(this._localScaling)
      }
      setYawPitchRoll(bb, Lb, Qb) {
        let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Vb = arguments.length > 4 ? arguments[4] : void 0;
        if (0 === Yb) {
          const Sb = Bb._TmpQuat;
          return Hb.d.RotationYawPitchRollToRef(bb, Lb, Qb, Sb), void this.setRotationQuaternion(Sb, Yb, Vb)
        }
        const Sb = Bb._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(Sb, Vb)) return;
        const rb = Bb._TmpMats[1];
        Hb.c.RotationYawPitchRollToRef(bb, Lb, Qb, rb), Sb.multiplyToRef(rb, rb), this._rotateWithMatrix(rb, Yb, Vb)
      }
      rotate(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Yb = arguments.length > 3 ? arguments[3] : void 0;
        const Vb = Bb._TmpMats[0];
        Vb.setTranslationFromFloats(0, 0, 0), Hb.c.RotationAxisToRef(bb, Lb, Vb), this._rotateWithMatrix(Vb, Qb, Yb)
      }
      setAxisAngle(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Yb = arguments.length > 3 ? arguments[3] : void 0;
        if (0 === Qb) {
          const Vb = Bb._TmpQuat;
          return Hb.d.RotationAxisToRef(bb, Lb, Vb), void this.setRotationQuaternion(Vb, Qb, Yb)
        }
        const Vb = Bb._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(Vb, Yb)) return;
        const Sb = Bb._TmpMats[1];
        Hb.c.RotationAxisToRef(bb, Lb, Sb), Vb.multiplyToRef(Sb, Sb), this._rotateWithMatrix(Sb, Qb, Yb)
      }
      setRotation(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Qb = arguments.length > 2 ? arguments[2] : void 0;
        this.setYawPitchRoll(bb.y, bb.x, bb.z, Lb, Qb)
      }
      setRotationQuaternion(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Qb = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === Lb) return this._decompose(), this._localRotation.qD(bb), void this._markAsDirtyAndCompose();
        const Yb = Bb._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(Yb, Qb)) return;
        const Vb = Bb._TmpMats[1];
        Hb.c.FromQuaternionToRef(bb, Vb), Yb.multiplyToRef(Vb, Vb), this._rotateWithMatrix(Vb, Lb, Qb)
      }
      setRotationMatrix(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Qb = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === Lb) {
          const Yb = Bb._TmpQuat;
          return Hb.d.FromRotationMatrixToRef(bb, Yb), void this.setRotationQuaternion(Yb, Lb, Qb)
        }
        const Yb = Bb._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(Yb, Qb)) return;
        const Vb = Bb._TmpMats[1];
        Vb.qD(bb), Yb.multiplyToRef(bb, Vb), this._rotateWithMatrix(Vb, Lb, Qb)
      }
      _rotateWithMatrix(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Qb = arguments.length > 2 ? arguments[2] : void 0;
        const Yb = this.getLocalMatrix(),
          Vb = Yb.m[12],
          Hb = Yb.m[13],
          Sb = Yb.m[14],
          rb = this.getParent(),
          fb = Bb._TmpMats[3],
          mb = Bb._TmpMats[4];
        rb && 1 == Lb ? (Qb ? (fb.qD(Qb.getWorldMatrix()), rb.getAbsoluteMatrix().multiplyToRef(fb, fb)) : fb.qD(rb.getAbsoluteMatrix()), mb.qD(fb), mb.invert(), Yb.multiplyToRef(fb, Yb), Yb.multiplyToRef(bb, Yb), Yb.multiplyToRef(mb, Yb)) : 1 == Lb && Qb ? (fb.qD(Qb.getWorldMatrix()), mb.qD(fb), mb.invert(), Yb.multiplyToRef(fb, Yb), Yb.multiplyToRef(bb, Yb), Yb.multiplyToRef(mb, Yb)) : Yb.multiplyToRef(bb, Yb), Yb.setTranslationFromFloats(Vb, Hb, Sb), this._markAsDirtyAndDecompose()
      }
      _getAbsoluteInverseMatrixUnscaledToRef(bb, Lb) {
        const Qb = Bb._TmpMats[2];
        return bb.qD(this.getAbsoluteMatrix()), Lb ? (bb.multiplyToRef(Lb.getWorldMatrix(), bb), Hb.c.ScalingToRef(Lb.gF.x, Lb.gF.y, Lb.gF.z, Qb)) : Hb.c.IdentityToRef(Qb), bb.invert(), !isNaN(bb.m[0]) && (Qb.multiplyAtIndex(0, this._scalingDeterminant), bb.multiplyToRef(Qb, bb), !0)
      }
      KJ() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const Qb = Hb.l.Zero();
        return this.getPositionToRef(bb, Lb, Qb), Qb
      }
      getPositionToRef() {
        let bb = arguments.length > 1 ? arguments[1] : void 0,
          Lb = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) {
          const bb = this.getLocalMatrix();
          Lb.x = bb.m[12], Lb.y = bb.m[13], Lb.z = bb.m[14]
        } else {
          const Qb = Bb._TmpMats[0].qD(this.getAbsoluteMatrix());
          bb && Qb.multiplyToRef(bb.getWorldMatrix(), Qb), Lb.x = Qb.m[12], Lb.y = Qb.m[13], Lb.z = Qb.m[14]
        }
      }
      getAbsolutePosition() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        const Lb = Hb.l.Zero();
        return this.getPositionToRef(1, bb, Lb), Lb
      }
      getAbsolutePositionToRef(bb, Lb) {
        this.getPositionToRef(1, bb, Lb)
      }
      computeAbsoluteMatrices() {
        if (this._compose(), this.parent) this._localMatrix.multiplyToRef(this.parent._absoluteMatrix, this._absoluteMatrix);
        else {
          this._absoluteMatrix.qD(this._localMatrix);
          const bb = this._skeleton.getPoseMatrix();
          bb && this._absoluteMatrix.multiplyToRef(bb, this._absoluteMatrix)
        }
        const bb = this.children,
          Lb = bb.length;
        for (let Qb = 0; Qb < Lb; Qb++) bb[Qb].computeAbsoluteMatrices()
      }
      computeAbsoluteTransforms() {
        this.computeAbsoluteMatrices()
      }
      VQb(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const Qb = Hb.l.Zero();
        return this.getDirectionToRef(bb, Lb, Qb), Qb
      }
      getDirectionToRef(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Qb = arguments.length > 2 ? arguments[2] : void 0;
        const Yb = Bb._TmpMats[0].qD(this.getAbsoluteMatrix());
        Lb && Yb.multiplyToRef(Lb.getWorldMatrix(), Yb), Hb.l.TransformNormalToRef(bb, Yb, Qb), Qb.normalize()
      }
      getRotation() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const Qb = Hb.l.Zero();
        return this.getRotationToRef(bb, Lb, Qb), Qb
      }
      getRotationToRef() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Qb = arguments.length > 2 ? arguments[2] : void 0;
        const Yb = Bb._TmpQuat;
        this.getRotationQuaternionToRef(bb, Lb, Yb), Yb.toEulerAnglesToRef(Qb)
      }
      getRotationQuaternion() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const Qb = Hb.d.Identity();
        return this.getRotationQuaternionToRef(bb, Lb, Qb), Qb
      }
      getRotationQuaternionToRef() {
        let bb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Lb = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this._decompose(), Lb.qD(this._localRotation);
        else {
          const Qb = Bb._TmpMats[0],
            Yb = this.getAbsoluteMatrix();
          bb ? Yb.multiplyToRef(bb.getWorldMatrix(), Qb) : Qb.qD(Yb), Qb.multiplyAtIndex(0, this._scalingDeterminant), Qb.multiplyAtIndex(1, this._scalingDeterminant), Qb.multiplyAtIndex(2, this._scalingDeterminant), Qb.decompose(void 0, Lb, void 0)
        }
      }
      getRotationMatrix() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lb = arguments.length > 1 ? arguments[1] : void 0;
        const Qb = Hb.c.Identity();
        return this.getRotationMatrixToRef(bb, Lb, Qb), Qb
      }
      getRotationMatrixToRef() {
        let bb = arguments.length > 1 ? arguments[1] : void 0,
          Lb = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this.getLocalMatrix().getRotationMatrixToRef(Lb);
        else {
          const Qb = Bb._TmpMats[0],
            Yb = this.getAbsoluteMatrix();
          bb ? Yb.multiplyToRef(bb.getWorldMatrix(), Qb) : Qb.qD(Yb), Qb.multiplyAtIndex(0, this._scalingDeterminant), Qb.multiplyAtIndex(1, this._scalingDeterminant), Qb.multiplyAtIndex(2, this._scalingDeterminant), Qb.getRotationMatrixToRef(Lb)
        }
      }
      getAbsolutePositionFromLocal(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const Qb = Hb.l.Zero();
        return this.getAbsolutePositionFromLocalToRef(bb, Lb, Qb), Qb
      }
      getAbsolutePositionFromLocalToRef(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Qb = arguments.length > 2 ? arguments[2] : void 0;
        const Yb = Bb._TmpMats[0].qD(this.getAbsoluteMatrix());
        Lb && Yb.multiplyToRef(Lb.getWorldMatrix(), Yb), Hb.l.TransformCoordinatesToRef(bb, Yb, Qb)
      }
      getLocalPositionFromAbsolute(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const Qb = Hb.l.Zero();
        return this.getLocalPositionFromAbsoluteToRef(bb, Lb, Qb), Qb
      }
      getLocalPositionFromAbsoluteToRef(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Qb = arguments.length > 2 ? arguments[2] : void 0;
        const Yb = Bb._TmpMats[0].qD(this.getAbsoluteMatrix());
        Lb && Yb.multiplyToRef(Lb.getWorldMatrix(), Yb), Yb.invert(), Hb.l.TransformCoordinatesToRef(bb, Yb, Qb)
      }
      setCurrentPoseAsRest() {
        this.setRestMatrix(this.getLocalMatrix())
      }
      dispose() {
        this._linkedTransformNode = null;
        const bb = this._skeleton.bones.indexOf(this);
        if (-1 !== bb && this._skeleton.bones.splice(bb, 1), this._parentNode && this._parentNode.children) {
          const bb = this._parentNode.children,
            Lb = bb.indexOf(this); - 1 !== Lb && bb.splice(Lb, 1)
        }
        super.dispose()
      }
    }
    Bb._TmpVecs = (0, Ib.b)(2, Hb.l.Zero), Bb._TmpQuat = Hb.d.Identity(), Bb._TmpMats = (0, Ib.b)(5, Hb.c.Identity), (jb = Bb.prototype).copyAnimationRange ?? (jb.copyAnimationRange = (0, Ob.e)("Bone", "copyAnimationRange"));
    var hb = Qb(44283);
    let tb = !1;
    var Cb = Qb(44155),
      qb = Qb(44517),
      ub = Qb(44534),
      cb = Qb(44526),
      yb = Qb(44317);

    function Wb(bb, Lb) {
      const Qb = (0, Xb.RandomRange)(0, 1);
      Ab.e.LerpToRef(Lb.color1, Lb.color2, Qb, bb.color)
    }

    function Db(bb, Lb) {
      Lb.colorDead.subtractToRef(bb.color, Lb._colorDiff), Lb._colorDiff.scaleToRef(1 / bb.lifeTime, bb.colorStep)
    }

    function Ub(bb, Lb) {
      bb._properties.currentColorGradient = Lb._colorGradients[0], bb._properties.currentColorGradient.getColorToRef(bb.color), bb._properties.currentColor1.qD(bb.color), Lb._colorGradients.length > 1 ? Lb._colorGradients[1].getColorToRef(bb._properties.currentColor2) : bb._properties.currentColor2.qD(bb.color)
    }

    function Zb(bb, Lb) {
      const Qb = Lb._colorGradients;
      Yb.j.GetCurrentGradient(Lb._ratio, Qb, ((Lb, Qb, Yb) => {
        Lb !== bb._properties.currentColorGradient && (bb._properties.currentColor1.qD(bb._properties.currentColor2), Qb.getColorToRef(bb._properties.currentColor2), bb._properties.currentColorGradient = Lb), Ab.e.LerpToRef(bb._properties.currentColor1, bb._properties.currentColor2, Yb, bb.color), bb.color.a < 0 && (bb.color.a = 0)
      }))
    }

    function nb(bb, Lb) {
      bb.colorStep.scaleToRef(Lb._scaledUpdateSpeed, Lb._scaledColorStep), bb.color.addInPlace(Lb._scaledColorStep), bb.color.a < 0 && (bb.color.a = 0)
    }

    function vb(bb, Lb) {
      Yb.j.GetCurrentGradient(Lb._ratio, Lb._angularSpeedGradients, ((Lb, Qb, Yb) => {
        Lb !== bb._properties.currentAngularSpeedGradient && (bb._properties.currentAngularSpeed1 = bb._properties.currentAngularSpeed2, bb._properties.currentAngularSpeed2 = Qb.getFactor(), bb._properties.currentAngularSpeedGradient = Lb), bb.angularSpeed = (0, Xb.Lerp)(bb._properties.currentAngularSpeed1, bb._properties.currentAngularSpeed2, Yb)
      }))
    }

    function Rb(bb, Lb) {
      bb.angle += bb.angularSpeed * Lb._scaledUpdateSpeed
    }

    function db(bb, Lb) {
      Lb.particleEmitterType.startDirectionFunction(Lb._emitterWorldMatrix, bb.direction, bb, Lb.isLocal, Lb._emitterInverseWorldMatrix)
    }

    function bL(bb, Lb) {
      Lb.startDirectionFunction(Lb._emitterWorldMatrix, bb.direction, bb, Lb.isLocal)
    }

    function LL(bb, Lb) {
      bb._properties.currentVelocityGradient = Lb._velocityGradients[0], bb._properties.currentVelocity1 = bb._properties.currentVelocityGradient.getFactor(), Lb._velocityGradients.length > 1 ? bb._properties.currentVelocity2 = Lb._velocityGradients[1].getFactor() : bb._properties.currentVelocity2 = bb._properties.currentVelocity1
    }

    function QL(bb, Lb) {
      bb._properties.currentLimitVelocityGradient = Lb._limitVelocityGradients[0], bb._properties.currentLimitVelocity1 = bb._properties.currentLimitVelocityGradient.getFactor(), Lb._limitVelocityGradients.length > 1 ? bb._properties.currentLimitVelocity2 = Lb._limitVelocityGradients[1].getFactor() : bb._properties.currentLimitVelocity2 = bb._properties.currentLimitVelocity1
    }

    function YL(bb, Lb) {
      Yb.j.GetCurrentGradient(Lb._ratio, Lb._velocityGradients, ((Lb, Qb, Yb) => {
        Lb !== bb._properties.currentVelocityGradient && (bb._properties.currentVelocity1 = bb._properties.currentVelocity2, bb._properties.currentVelocity2 = Qb.getFactor(), bb._properties.currentVelocityGradient = Lb), bb._properties.directionScale *= (0, Xb.Lerp)(bb._properties.currentVelocity1, bb._properties.currentVelocity2, Yb)
      }))
    }

    function VL(bb, Lb) {
      Yb.j.GetCurrentGradient(Lb._ratio, Lb._limitVelocityGradients, ((Qb, Yb, Vb) => {
        Qb !== bb._properties.currentLimitVelocityGradient && (bb._properties.currentLimitVelocity1 = bb._properties.currentLimitVelocity2, bb._properties.currentLimitVelocity2 = Yb.getFactor(), bb._properties.currentLimitVelocityGradient = Qb);
        const Hb = (0, Xb.Lerp)(bb._properties.currentLimitVelocity1, bb._properties.currentLimitVelocity2, Vb);
        bb.direction.length() > Hb && bb.direction.scaleInPlace(Lb.limitVelocityDamping)
      }))
    }

    function HL(bb) {
      bb.direction.scaleToRef(bb._properties.directionScale, bb._properties.scaledDirection)
    }

    function SL(bb, Lb) {
      Lb.particleEmitterType.startPositionFunction(Lb._emitterWorldMatrix, bb.position, bb, Lb.isLocal)
    }

    function rL(bb, Lb) {
      Lb.startPositionFunction(Lb._emitterWorldMatrix, bb.position, bb, Lb.isLocal)
    }

    function fL(bb, Lb) {
      bb._properties.localPosition ? bb._properties.localPosition.qD(bb.position) : bb._properties.localPosition = bb.position.clone(), Hb.l.TransformCoordinatesToRef(bb._properties.localPosition, Lb._emitterWorldMatrix, bb.position)
    }

    function mL(bb, Lb) {
      Lb.isLocal && bb._properties.localPosition ? (bb._properties.localPosition.addInPlace(bb._properties.scaledDirection), Hb.l.TransformCoordinatesToRef(bb._properties.localPosition, Lb._emitterWorldMatrix, bb.position)) : bb.position.addInPlace(bb._properties.scaledDirection)
    }

    function AL(bb, Lb) {
      bb._properties.currentDragGradient = Lb._dragGradients[0], bb._properties.currentDrag1 = bb._properties.currentDragGradient.getFactor(), Lb._dragGradients.length > 1 ? bb._properties.currentDrag2 = Lb._dragGradients[1].getFactor() : bb._properties.currentDrag2 = bb._properties.currentDrag1
    }

    function FL(bb, Lb) {
      Yb.j.GetCurrentGradient(Lb._ratio, Lb._dragGradients, ((Lb, Qb, Yb) => {
        Lb !== bb._properties.currentDragGradient && (bb._properties.currentDrag1 = bb._properties.currentDrag2, bb._properties.currentDrag2 = Qb.getFactor(), bb._properties.currentDragGradient = Lb);
        const Vb = (0, Xb.Lerp)(bb._properties.currentDrag1, bb._properties.currentDrag2, Yb);
        bb._properties.scaledDirection.scaleInPlace(1 - Vb)
      }))
    }

    function wL(bb, Lb) {
      bb._properties.randomNoiseCoordinates1 && bb._properties.randomNoiseCoordinates2 ? (bb._properties.randomNoiseCoordinates1.vYb(Math.random(), Math.random(), Math.random()), bb._properties.randomNoiseCoordinates2.vYb(Math.random(), Math.random(), Math.random())) : (bb._properties.randomNoiseCoordinates1 = new Hb.l(Math.random(), Math.random(), Math.random()), bb._properties.randomNoiseCoordinates2 = new Hb.l(Math.random(), Math.random(), Math.random()))
    }

    function XL(bb, Lb) {
      const Qb = Lb._noiseTextureData,
        Yb = Lb._noiseTextureSize;
      if (Qb && Yb && bb._properties.randomNoiseCoordinates1 && bb._properties.randomNoiseCoordinates2) {
        const Vb = Lb._fetchR(bb._properties.randomNoiseCoordinates1.x, bb._properties.randomNoiseCoordinates1.y, Yb.width, Yb.height, Qb),
          Sb = Lb._fetchR(bb._properties.randomNoiseCoordinates1.z, bb._properties.randomNoiseCoordinates2.x, Yb.width, Yb.height, Qb),
          rb = Lb._fetchR(bb._properties.randomNoiseCoordinates2.y, bb._properties.randomNoiseCoordinates2.z, Yb.width, Yb.height, Qb),
          fb = Hb.h.jG[0],
          mb = Hb.h.jG[1];
        fb.vYb((2 * Vb - 1) * Lb.noiseStrength.x, (2 * Sb - 1) * Lb.noiseStrength.y, (2 * rb - 1) * Lb.noiseStrength.z), fb.scaleToRef(Lb._tempScaledUpdateSpeed, mb), bb.direction.addInPlace(mb)
      }
    }

    function GL(bb, Lb) {
      Lb.gravity.scaleToRef(Lb._tempScaledUpdateSpeed, Lb._scaledGravity), bb.direction.addInPlace(Lb._scaledGravity)
    }

    function TL(bb, Lb) {
      bb.size = (0, Xb.RandomRange)(Lb.minSize, Lb.maxSize), bb.scale.vYb((0, Xb.RandomRange)(Lb.minScaleX, Lb.maxScaleX), (0, Xb.RandomRange)(Lb.minScaleY, Lb.maxScaleY))
    }

    function kL(bb, Lb) {
      bb._properties.currentSizeGradient = Lb._sizeGradients[0], bb._properties.currentSize1 = bb._properties.currentSizeGradient.getFactor(), bb.size = bb._properties.currentSize1, Lb._sizeGradients.length > 1 ? bb._properties.currentSize2 = Lb._sizeGradients[1].getFactor() : bb._properties.currentSize2 = bb._properties.currentSize1, bb.scale.vYb((0, Xb.RandomRange)(Lb.minScaleX, Lb.maxScaleX), (0, Xb.RandomRange)(Lb.minScaleY, Lb.maxScaleY))
    }

    function iL(bb, Lb) {
      const Qb = Lb._actualFrame / Lb.targetStopDuration;
      Yb.j.GetCurrentGradient(Qb, Lb._startSizeGradients, ((Qb, Yb, Vb) => {
        Qb !== Lb._currentStartSizeGradient && (Lb._currentStartSize1 = Lb._currentStartSize2, Lb._currentStartSize2 = Yb.getFactor(), Lb._currentStartSizeGradient = Qb);
        const Hb = (0, Xb.Lerp)(Lb._currentStartSize1, Lb._currentStartSize2, Vb);
        bb.scale.scaleInPlace(Hb)
      }))
    }

    function aL(bb, Lb) {
      Yb.j.GetCurrentGradient(Lb._ratio, Lb._sizeGradients, ((Lb, Qb, Yb) => {
        Lb !== bb._properties.currentSizeGradient && (bb._properties.currentSize1 = bb._properties.currentSize2, bb._properties.currentSize2 = Qb.getFactor(), bb._properties.currentSizeGradient = Lb), bb.size = (0, Xb.Lerp)(bb._properties.currentSize1, bb._properties.currentSize2, Yb)
      }))
    }

    function lL(bb, Lb) {
      bb.remapData = new Hb.m(0, 1, 0, 1)
    }

    function NL(bb, Lb) {
      Lb._colorRemapGradients && Lb._colorRemapGradients.length > 0 && Yb.j.GetCurrentGradient(Lb._ratio, Lb._colorRemapGradients, ((Lb, Qb, Yb) => {
        const Vb = (0, Xb.Lerp)(Lb.factor1, Qb.factor1, Yb),
          Hb = (0, Xb.Lerp)(Lb.factor2, Qb.factor2, Yb);
        bb.remapData.x = Vb, bb.remapData.y = Hb - Vb
      })), Lb._alphaRemapGradients && Lb._alphaRemapGradients.length > 0 && Yb.j.GetCurrentGradient(Lb._ratio, Lb._alphaRemapGradients, ((Lb, Qb, Yb) => {
        const Vb = (0, Xb.Lerp)(Lb.factor1, Qb.factor1, Yb),
          Hb = (0, Xb.Lerp)(Lb.factor2, Qb.factor2, Yb);
        bb.remapData.z = Vb, bb.remapData.w = Hb - Vb
      }))
    }

    function sL(bb, Lb) {
      const Qb = (0, Xb.Clamp)(Lb._actualFrame / Lb.targetStopDuration);
      Yb.j.GetCurrentGradient(Qb, Lb._lifeTimeGradients, ((Lb, Yb) => {
        const Vb = Lb,
          Hb = Yb,
          Sb = Vb.getFactor(),
          rb = Hb.getFactor(),
          fb = (Qb - Vb.gradient) / (Hb.gradient - Vb.gradient);
        bb.lifeTime = (0, Xb.Lerp)(Sb, rb, fb)
      })), Lb._emitPower = (0, Xb.RandomRange)(Lb.minEmitPower, Lb.maxEmitPower)
    }

    function xL(bb, Lb) {
      bb.lifeTime = (0, Xb.RandomRange)(Lb.minLifeTime, Lb.maxLifeTime), Lb._emitPower = (0, Xb.RandomRange)(Lb.minEmitPower, Lb.maxEmitPower)
    }

    function zL(bb, Lb) {
      0 === Lb._emitPower ? (bb._properties.initialDirection ? bb._properties.initialDirection.qD(bb.direction) : bb._properties.initialDirection = bb.direction.clone(), bb.direction.set(0, 0, 0)) : (bb._properties.initialDirection = null, bb.direction.scaleInPlace(Lb._emitPower)), bb.direction.addInPlace(Lb._inheritedVelocityOffset)
    }

    function PL(bb, Lb) {
      bb.angularSpeed = (0, Xb.RandomRange)(Lb.minAngularSpeed, Lb.maxAngularSpeed), bb.angle = (0, Xb.RandomRange)(Lb.minInitialRotation, Lb.maxInitialRotation)
    }

    function gL(bb, Lb) {
      bb._properties.currentAngularSpeedGradient = Lb._angularSpeedGradients[0], bb.angularSpeed = bb._properties.currentAngularSpeedGradient.getFactor(), bb._properties.currentAngularSpeed1 = bb.angularSpeed, Lb._angularSpeedGradients.length > 1 ? bb._properties.currentAngularSpeed2 = Lb._angularSpeedGradients[1].getFactor() : bb._properties.currentAngularSpeed2 = bb._properties.currentAngularSpeed1, bb.angle = (0, Xb.RandomRange)(Lb.minInitialRotation, Lb.maxInitialRotation)
    }

    function JL(bb, Lb) {
      bb._properties.initialStartSpriteCellId = Lb.startSpriteCellID, bb._properties.initialEndSpriteCellId = Lb.endSpriteCellID, bb._properties.initialSpriteCellLoop = Lb.spriteCellLoop
    }

    function eL(bb, Lb) {
      bb.previousItem = Lb.previousItem, bb.nextItem = Lb, Lb.previousItem && (Lb.previousItem.nextItem = bb), Lb.previousItem = bb
    }

    function KL(bb, Lb) {
      bb.previousItem = Lb, bb.nextItem = Lb.nextItem, Lb.nextItem && (Lb.nextItem.previousItem = bb), Lb.nextItem = bb
    }

    function pL(bb) {
      bb.previousItem && (bb.previousItem.nextItem = bb.nextItem), bb.nextItem && (bb.nextItem.previousItem = bb.previousItem)
    }
    var ML = Qb(44576);
    class oL extends xb {
      get startDirectionFunction() {
        return this._startDirectionFunction
      }
      set startDirectionFunction(bb) {
        this._startDirectionFunction !== bb && (this._startDirectionFunction = bb, this._directionCreation.process = bb ? bL : db)
      }
      get startPositionFunction() {
        return this._startPositionFunction
      }
      set startPositionFunction(bb) {
        this._startPositionFunction !== bb && (this._startPositionFunction = bb, this._positionCreation.process = bb ? rL : SL)
      }
      set onDispose(bb) {
        this._onDisposeObserver && this.x_.remove(this._onDisposeObserver), this._onDisposeObserver = this.x_.add(bb)
      }
      get nC() {
        return this._isDisposed
      }
      get useRampGradients() {
        return this._useRampGradients
      }
      set useRampGradients(bb) {
        this._useRampGradients !== bb && (this._useRampGradients = bb, this._resetEffect(), bb ? (this._rampCreation = {
          process: lL,
          previousItem: null,
          nextItem: null
        }, KL(this._rampCreation, this._colorDeadCreation), this._gravityProcessing && (this._remapGradientProcessing = {
          process: NL,
          previousItem: null,
          nextItem: null
        }, KL(this._remapGradientProcessing, this._gravityProcessing))) : (pL(this._rampCreation), pL(this._remapGradientProcessing)))
      }
      get isLocal() {
        return this._isLocal
      }
      set isLocal(bb) {
        this._isLocal !== bb && (this._isLocal = bb, bb ? (this._isLocalCreation = {
          process: fL,
          previousItem: null,
          nextItem: null
        }, KL(this._isLocalCreation, this._positionCreation)) : pL(this._isLocalCreation))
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
      set _isAnimationSheetEnabled(bb) {
        this._animationSheetEnabled !== bb && (this._animationSheetEnabled = bb, bb ? (this._sheetCreation = {
          process: JL,
          previousItem: null,
          nextItem: null
        }, KL(this._sheetCreation, this._colorDeadCreation)) : pL(this._sheetCreation), this._reset())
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
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._customWrappers[bb]?.effect ?? this._customWrappers[0].effect
      }
      _getCustomDrawWrapper() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._customWrappers[bb] ?? this._customWrappers[0]
      }
      setCustomEffect(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this._customWrappers[Lb] = new qb.e(this._engine), this._customWrappers[Lb].effect = bb, this._customWrappers[Lb].drawContext && (this._customWrappers[Lb].drawContext.useInstancing = this._useInstancing)
      }
      get onBeforeDrawParticlesObservable() {
        return this._onBeforeDrawParticlesObservable || (this._onBeforeDrawParticlesObservable = new Vb.c), this._onBeforeDrawParticlesObservable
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
      set noiseTexture(bb) {
        if (this.noiseTexture !== bb) {
          if (this._noiseTexture = bb, !bb) return pL(this._noiseCreation), void pL(this._noiseProcessing);
          this._noiseCreation = {
            process: wL,
            previousItem: null,
            nextItem: null
          }, KL(this._noiseCreation, this._colorDeadCreation), this._noiseProcessing = {
            process: XL,
            previousItem: null,
            nextItem: null
          }, KL(this._noiseProcessing, this._positionProcessing)
        }
      }
      constructor(bb, Lb, Qb) {
        let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Sb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          rb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .01,
          mb = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        tb || (tb = !0, ob(hb.g, Bb)), (0, Cb.c)(), super(bb), this._emitterInverseWorldMatrix = Hb.c.Identity(), this._startDirectionFunction = null, this._startPositionFunction = null, this._inheritedVelocityOffset = new Hb.l, this.x_ = new Vb.c, this.onStoppedObservable = new Vb.c, this.onStartedObservable = new Vb.c, this._noiseTextureSize = null, this._noiseTextureData = null, this._particles = new Array, this._stockParticles = new Array, this._newPartsExcess = 0, this._vertexBuffers = {}, this._renderPassObserver = null, this._scaledColorStep = new Ab.e(0, 0, 0, 0), this._colorDiff = new Ab.e(0, 0, 0, 0), this._scaledGravity = Hb.l.Zero(), this._currentRenderId = -1, this._useInstancing = !1, this._useFixedCapacityForSnapshot = !1, this._fixedCapacityHighWaterMark = 0, this._isDisposed = !1, this._started = !1, this._stopped = !1, this._actualFrame = 0, this._currentEmitRate1 = 0, this._currentEmitRate2 = 0, this._currentStartSize1 = 0, this._currentStartSize2 = 0, this.updateInAnimate = !0, this._rawTextureWidth = 256, this._useRampGradients = !1, this._updateQueueStart = null, this._startSizeCreation = null, this._createQueueStart = null, this._isLocal = !1, this.isGPU = !1, this._shaderLanguage = 0, this._onBeforeDrawParticlesObservable = null, this._emitFromParticle = bb => {}, this.recycleParticle = bb => {
          const Lb = this._particles.pop();
          Lb !== bb && Lb.copyTo(bb), Lb.metadata = null, this._stockParticles.push(Lb)
        }, this._createParticle = () => {
          let bb;
          return 0 !== this._stockParticles.length ? (bb = this._stockParticles.pop(), bb._reset()) : bb = new Pb(this), this._prepareParticle(bb), bb
        }, this.paused = !1, this._shadersLoaded = !1, this._capacity = Lb, this._epsilon = rb, Qb && "Scene" !== Qb.getClassName() ? (this._engine = Qb, this.defaultProjectionMatrix = Hb.c.PerspectiveFovLH(.8, 1, .1, 100, this._engine.isNDCHalfZRange)) : (this._scene = Qb || fb.e.LastCreatedScene, this._engine = this._scene.MG(), this.uniqueId = this._scene.getUniqueId(), this.layerMask = this._scene.defaultRenderableLayerMask, this._scene.YC.push(this)), this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._initShaderSourceAsync(), this._lifeTimeCreation = {
          process: xL,
          previousItem: null,
          nextItem: null
        }, this._positionCreation = {
          process: SL,
          previousItem: null,
          nextItem: null
        }, KL(this._positionCreation, this._lifeTimeCreation), this._directionCreation = {
          process: db,
          previousItem: null,
          nextItem: null
        }, KL(this._directionCreation, this._positionCreation), this._emitPowerCreation = {
          process: zL,
          previousItem: null,
          nextItem: null
        }, KL(this._emitPowerCreation, this._directionCreation), this._sizeCreation = {
          process: TL,
          previousItem: null,
          nextItem: null
        }, KL(this._sizeCreation, this._emitPowerCreation), this._angleCreation = {
          process: PL,
          previousItem: null,
          nextItem: null
        }, KL(this._angleCreation, this._sizeCreation), this._colorCreation = {
          process: Wb,
          previousItem: null,
          nextItem: null
        }, KL(this._colorCreation, this._angleCreation), this._colorDeadCreation = {
          process: Db,
          previousItem: null,
          nextItem: null
        }, KL(this._colorDeadCreation, this._colorCreation), this._createQueueStart = this._lifeTimeCreation, mb || (this._colorProcessing = {
          process: nb,
          previousItem: null,
          nextItem: null
        }, this._angularSpeedProcessing = {
          process: Rb,
          previousItem: null,
          nextItem: null
        }, KL(this._angularSpeedProcessing, this._colorProcessing), this._directionProcessing = {
          process: HL,
          previousItem: null,
          nextItem: null
        }, KL(this._directionProcessing, this._angularSpeedProcessing), this._positionProcessing = {
          process: mL,
          previousItem: null,
          nextItem: null
        }, KL(this._positionProcessing, this._directionProcessing), this._gravityProcessing = {
          process: GL,
          previousItem: null,
          nextItem: null
        }, KL(this._gravityProcessing, this._positionProcessing), this._updateQueueStart = this._colorProcessing), this._isAnimationSheetEnabled = Sb, this._attachImageProcessingConfiguration(null), this._customWrappers = {
          0: new qb.e(this._engine)
        }, this._customWrappers[0].effect = Yb, this._drawWrappers = [], this._useInstancing = this._engine.getCaps().instancedArrays, this._createIndexBuffer(), this._createVertexBuffers(), this.particleEmitterType = new Fb.d, this.updateFunction = bb => {
          this.noiseTexture && (this._noiseTextureSize = this.noiseTexture.getSize(), this.noiseTexture.getContent()?.then((bb => {
            this._noiseTextureData = bb
          })));
          const Lb = bb === this._particles;
          for (let Qb = 0; Qb < bb.length; Qb++) {
            const Yb = bb[Qb];
            this._tempScaledUpdateSpeed = this._scaledUpdateSpeed;
            const Vb = Yb.age;
            if (Yb.age += this._tempScaledUpdateSpeed, Yb.age > Yb.lifeTime) {
              const bb = Yb.age - Vb,
                Lb = Yb.lifeTime - Vb;
              this._tempScaledUpdateSpeed = Lb * this._tempScaledUpdateSpeed / bb, Yb.age = Yb.lifeTime
            }
            this._ratio = Yb.age / Yb.lifeTime, Yb._properties.directionScale = this._tempScaledUpdateSpeed;
            let Hb = this._updateQueueStart;
            for (; Hb;) Hb.process(Yb, this), Hb = Hb.nextItem;
            if (this._isAnimationSheetEnabled && !mb && Yb.updateCellIndex(), Yb._inheritParticleInfoToSubEmitters(), Yb.age >= Yb.lifeTime) {
              if (this._emitFromParticle(Yb), Yb._properties.attachedSubEmitters) {
                for (const bb of Yb._properties.attachedSubEmitters) bb.particleSystem.disposeOnStop = !0, bb.particleSystem.stop();
                Yb._properties.attachedSubEmitters = null
              }
              this.recycleParticle(Yb), Lb && Qb--
            } else;
          }
        }
      }
      serialize(bb) {
        throw new Error("Method not implemented.")
      }
      clone(bb, Lb) {
        throw new Error("Method not implemented.")
      }
      _syncLifeTimeCreation() {
        this.targetStopDuration && this._lifeTimeGradients && this._lifeTimeGradients.length > 0 ? this._lifeTimeCreation.process = sL : this._lifeTimeCreation.process = xL
      }
      _syncStartSizeCreation() {
        this._startSizeGradients && this._startSizeGradients[0] && this.targetStopDuration ? this._startSizeCreation || (this._startSizeCreation = {
          process: iL,
          previousItem: null,
          nextItem: null
        }, KL(this._startSizeCreation, this._sizeCreation)) : this._startSizeCreation && (pL(this._startSizeCreation), this._startSizeCreation = null)
      }
      get targetStopDuration() {
        return this._targetStopDuration
      }
      set targetStopDuration(bb) {
        this.targetStopDuration !== bb && (this._targetStopDuration = bb, this._syncLifeTimeCreation(), this._syncStartSizeCreation())
      }
      addLifeTimeGradient(bb, Lb, Qb) {
        return this._lifeTimeGradients || (this._lifeTimeGradients = []), this._addFactorGradient(this._lifeTimeGradients, bb, Lb, Qb), this._syncLifeTimeCreation(), this
      }
      removeLifeTimeGradient(bb) {
        return this._removeFactorGradient(this._lifeTimeGradients, bb), this._syncLifeTimeCreation(), this
      }
      addSizeGradient(bb, Lb, Qb) {
        return this._sizeGradients || (this._sizeGradients = []), 0 === this._sizeGradients.length && (this._sizeCreation.process = kL, this._sizeGradientProcessing = {
          process: aL,
          previousItem: null,
          nextItem: null
        }, eL(this._sizeGradientProcessing, this._gravityProcessing)), this._addFactorGradient(this._sizeGradients, bb, Lb, Qb), this
      }
      removeSizeGradient(bb) {
        return this._removeFactorGradient(this._sizeGradients, bb), 0 === this._sizeGradients?.length && (pL(this._sizeGradientProcessing), this._sizeCreation.process = TL), this
      }
      addColorRemapGradient(bb, Lb, Qb) {
        return this._colorRemapGradients || (this._colorRemapGradients = []), this._addFactorGradient(this._colorRemapGradients, bb, Lb, Qb), this
      }
      removeColorRemapGradient(bb) {
        return this._removeFactorGradient(this._colorRemapGradients, bb), this
      }
      addAlphaRemapGradient(bb, Lb, Qb) {
        return this._alphaRemapGradients || (this._alphaRemapGradients = []), this._addFactorGradient(this._alphaRemapGradients, bb, Lb, Qb), this
      }
      removeAlphaRemapGradient(bb) {
        return this._removeFactorGradient(this._alphaRemapGradients, bb), this
      }
      addAngularSpeedGradient(bb, Lb, Qb) {
        return this._angularSpeedGradients || (this._angularSpeedGradients = []), 0 === this._angularSpeedGradients.length && (this._angleCreation.process = gL, this._angularSpeedGradientProcessing = {
          process: vb,
          previousItem: null,
          nextItem: null
        }, eL(this._angularSpeedGradientProcessing, this._angularSpeedProcessing)), this._addFactorGradient(this._angularSpeedGradients, bb, Lb, Qb), this
      }
      removeAngularSpeedGradient(bb) {
        return this._removeFactorGradient(this._angularSpeedGradients, bb), 0 === this._angularSpeedGradients?.length && (this._angleCreation.process = PL, pL(this._angularSpeedGradientProcessing)), this
      }
      addVelocityGradient(bb, Lb, Qb) {
        return this._velocityGradients || (this._velocityGradients = []), 0 === this._velocityGradients.length && (this._velocityCreation = {
          process: LL,
          previousItem: null,
          nextItem: null
        }, KL(this._velocityCreation, this._angleCreation), this._velocityGradientProcessing = {
          process: YL,
          previousItem: null,
          nextItem: null
        }, eL(this._velocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._velocityGradients, bb, Lb, Qb), this
      }
      removeVelocityGradient(bb) {
        return this._removeFactorGradient(this._velocityGradients, bb), 0 === this._velocityGradients?.length && (pL(this._velocityCreation), pL(this._velocityGradientProcessing)), this
      }
      addLimitVelocityGradient(bb, Lb, Qb) {
        return this._limitVelocityGradients || (this._limitVelocityGradients = []), 0 === this._limitVelocityGradients.length && (this._limitVelocityCreation = {
          process: QL,
          previousItem: null,
          nextItem: null
        }, KL(this._limitVelocityCreation, this._angleCreation), this._limitVelocityGradientProcessing = {
          process: VL,
          previousItem: null,
          nextItem: null
        }, KL(this._limitVelocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._limitVelocityGradients, bb, Lb, Qb), this
      }
      removeLimitVelocityGradient(bb) {
        return this._removeFactorGradient(this._limitVelocityGradients, bb), 0 === this._limitVelocityGradients?.length && (pL(this._limitVelocityCreation), pL(this._limitVelocityGradientProcessing)), this
      }
      addDragGradient(bb, Lb, Qb) {
        return this._dragGradients || (this._dragGradients = []), 0 === this._dragGradients.length && (this._dragCreation = {
          process: AL,
          previousItem: null,
          nextItem: null
        }, eL(this._dragCreation, this._colorDeadCreation), this._dragGradientProcessing = {
          process: FL,
          previousItem: null,
          nextItem: null
        }, eL(this._dragGradientProcessing, this._positionProcessing)), this._addFactorGradient(this._dragGradients, bb, Lb, Qb), this
      }
      removeDragGradient(bb) {
        return this._removeFactorGradient(this._dragGradients, bb), 0 === this._dragGradients?.length && (pL(this._dragCreation), pL(this._dragGradientProcessing)), this
      }
      addStartSizeGradient(bb, Lb, Qb) {
        return this._startSizeGradients || (this._startSizeGradients = []), this._addFactorGradient(this._startSizeGradients, bb, Lb, Qb), this._syncStartSizeCreation(), this
      }
      removeStartSizeGradient(bb) {
        return this._removeFactorGradient(this._startSizeGradients, bb), this._syncStartSizeCreation(), this
      }
      _createRampGradientTexture() {
        if (!this._rampGradients || !this._rampGradients.length || this._rampGradientsTexture || !this._scene) return;
        const bb = new Uint8Array(4 * this._rawTextureWidth),
          Lb = Ab.l.Color3[0];
        for (let Qb = 0; Qb < this._rawTextureWidth; Qb++) {
          const Vb = Qb / this._rawTextureWidth;
          Yb.j.GetCurrentGradient(Vb, this._rampGradients, ((Yb, Vb, Hb) => {
            Ab.c.LerpToRef(Yb.color, Vb.color, Hb, Lb), bb[4 * Qb] = 255 * Lb.r, bb[4 * Qb + 1] = 255 * Lb.g, bb[4 * Qb + 2] = 255 * Lb.b, bb[4 * Qb + 3] = 255
          }))
        }
        this._rampGradientsTexture = rb.b.CreateRGBATexture(bb, this._rawTextureWidth, 1, this._scene, !1, !1, 1)
      }
      getRampGradients() {
        return this._rampGradients
      }
      forceRefreshGradients() {
        this._syncRampGradientTexture()
      }
      _syncRampGradientTexture() {
        this._rampGradients && (this._rampGradients.sort(((bb, Lb) => bb.gradient < Lb.gradient ? -1 : bb.gradient > Lb.gradient ? 1 : 0)), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._createRampGradientTexture())
      }
      addRampGradient(bb, Lb) {
        this._rampGradients || (this._rampGradients = []);
        const Qb = new Yb.d(bb, Lb);
        return this._rampGradients.push(Qb), this._syncRampGradientTexture(), this
      }
      removeRampGradient(bb) {
        return this._removeGradientAndTexture(bb, this._rampGradients, this._rampGradientsTexture), this._rampGradientsTexture = null, this._rampGradients && this._rampGradients.length > 0 && this._createRampGradientTexture(), this
      }
      addColorGradient(bb, Lb, Qb) {
        this._colorGradients || (this._colorGradients = []), 0 === this._colorGradients.length && (this._colorCreation.process = Ub, this._colorProcessing.process = Zb);
        const Vb = new Yb.c(bb, Lb, Qb);
        return this._colorGradients.push(Vb), this._colorGradients.sort(((bb, Lb) => bb.gradient < Lb.gradient ? -1 : bb.gradient > Lb.gradient ? 1 : 0)), this
      }
      removeColorGradient(bb) {
        if (!this._colorGradients) return this;
        let Lb = 0;
        for (const Qb of this._colorGradients) {
          if (Qb.gradient === bb) {
            this._colorGradients.splice(Lb, 1);
            break
          }
          Lb++
        }
        return 0 === this._colorGradients.length && (this._colorCreation.process = Wb, this._colorProcessing.process = nb), this
      }
      resetDrawCache() {
        if (this._drawWrappers) {
          for (const bb of this._drawWrappers)
            if (bb)
              for (const Lb of bb) Lb?.dispose();
          this._drawWrappers = []
        }
      }
      _fetchR(bb, Lb, Qb, Yb, Vb) {
        return Vb[4 * (((bb = .5 * Math.abs(bb) + .5) * Qb % Qb | 0) + ((Lb = .5 * Math.abs(Lb) + .5) * Yb % Yb | 0) * Qb)] / 255
      }
      _reset() {
        this._resetEffect()
      }
      _resetEffect() {
        this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayObject = null), this._createVertexBuffers()
      }
      _createVertexBuffers() {
        this._vertexBufferSize = this._useInstancing ? 10 : 12, this._isAnimationSheetEnabled && (this._vertexBufferSize += 1), this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexBufferSize += 3), this._useRampGradients && (this._vertexBufferSize += 4);
        const bb = this._engine,
          Lb = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
        this._vertexData = new Float32Array(this._capacity * Lb), this._vertexBuffer = new Sb.b(bb, this._vertexData, !0, Lb);
        let Qb = 0;
        const Yb = this._vertexBuffer.createVertexBuffer(Sb.j.PositionKind, Qb, 3, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[Sb.j.PositionKind] = Yb, Qb += 3;
        const Vb = this._vertexBuffer.createVertexBuffer(Sb.j.ColorKind, Qb, 4, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[Sb.j.ColorKind] = Vb, Qb += 4;
        const Hb = this._vertexBuffer.createVertexBuffer("angle", Qb, 1, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.angle = Hb, Qb += 1;
        const rb = this._vertexBuffer.createVertexBuffer("size", Qb, 2, this._vertexBufferSize, this._useInstancing);
        if (this._vertexBuffers.size = rb, Qb += 2, this._isAnimationSheetEnabled) {
          const bb = this._vertexBuffer.createVertexBuffer("cellIndex", Qb, 1, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.cellIndex = bb, Qb += 1
        }
        if (!this._isBillboardBased || 8 === this.billboardMode || 9 === this.billboardMode) {
          const bb = this._vertexBuffer.createVertexBuffer("direction", Qb, 3, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.direction = bb, Qb += 3
        }
        if (this._useRampGradients) {
          const bb = this._vertexBuffer.createVertexBuffer("remapData", Qb, 4, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.remapData = bb, Qb += 4
        }
        let fb;
        if (this._useInstancing) {
          const Lb = new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]);
          this._spriteBuffer = new Sb.b(bb, Lb, !1, 2), fb = this._spriteBuffer.createVertexBuffer("offset", 0, 2)
        } else fb = this._vertexBuffer.createVertexBuffer("offset", Qb, 2, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.offset = fb, this.resetDrawCache()
      }
      _createIndexBuffer() {
        if (this._useInstancing) return void(this._linesIndexBufferUseInstancing = this._engine.createIndexBuffer(new Uint32Array([0, 1, 1, 3, 3, 2, 2, 0, 0, 3])));
        const bb = [],
          Lb = [];
        let Qb = 0;
        for (let Yb = 0; Yb < this._capacity; Yb++) bb.push(Qb), bb.push(Qb + 1), bb.push(Qb + 2), bb.push(Qb), bb.push(Qb + 2), bb.push(Qb + 3), Lb.push(Qb, Qb + 1, Qb + 1, Qb + 2, Qb + 2, Qb + 3, Qb + 3, Qb, Qb, Qb + 3), Qb += 4;
        this._indexBuffer = this._engine.createIndexBuffer(bb), this._linesIndexBuffer = this._engine.createIndexBuffer(Lb)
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
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
        if (!this.targetStopDuration && this._hasTargetStopDurationDependantGradient()) throw "Particle system started with a targetStopDuration dependant gradient (eg. startSizeGradients) but no targetStopDuration set";
        if (bb) return this.startDelay = bb, void setTimeout((() => {
          this.start(0)
        }), bb);
        if (this._started = !0, this._stopped = !1, this._actualFrame = 0, this._preStart(), this._emitRateGradients && (this._emitRateGradients.length > 0 && (this._currentEmitRateGradient = this._emitRateGradients[0], this._currentEmitRate1 = this._currentEmitRateGradient.getFactor(), this._currentEmitRate2 = this._currentEmitRate1), this._emitRateGradients.length > 1 && (this._currentEmitRate2 = this._emitRateGradients[1].getFactor())), this._startSizeGradients && (this._startSizeGradients.length > 0 && (this._currentStartSizeGradient = this._startSizeGradients[0], this._currentStartSize1 = this._currentStartSizeGradient.getFactor(), this._currentStartSize2 = this._currentStartSize1), this._startSizeGradients.length > 1 && (this._currentStartSize2 = this._startSizeGradients[1].getFactor())), this.preWarmCycles) {
          -1 !== this.emitter?.getClassName().indexOf("Mesh") && this.emitter.computeWorldMatrix(!0), this._scene?.updateTransformMatrix();
          const bb = this.noiseTexture;
          if (bb && bb.onGeneratedObservable) bb.onGeneratedObservable.addOnce((() => {
            setTimeout((() => {
              for (let Lb = 0; Lb < this.preWarmCycles; Lb++) this.animate(!0), bb.render()
            }))
          }));
          else
            for (let Lb = 0; Lb < this.preWarmCycles; Lb++) this.animate(!0)
        }
        this.beginAnimationOnStart && this.animations && this.animations.length > 0 && this._scene && this._scene.beginAnimation(this, this.beginAnimationFrom, this.beginAnimationTo, this.beginAnimationLoop), this.onStartedObservable.notifyObservers(this)
      }
      stop() {
        let bb = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._stopped || (this.onStoppedObservable.notifyObservers(this), this._stopped = !0, this._postStop(bb))
      }
      _postStop(bb) {}
      reset() {
        this._stockParticles.length = 0, this._particles.length = 0
      }
      _appendParticleVertex(bb, Lb, Qb, Yb) {
        let Vb = bb * this._vertexBufferSize;
        const Sb = Hb.h.jG[0].qD(this._scene?.floatingOriginOffset || Hb.l.ZeroReadOnly);
        if (this._vertexData[Vb++] = Lb.position.x + this.worldOffset.x - Sb.x, this._vertexData[Vb++] = Lb.position.y + this.worldOffset.y - Sb.y, this._vertexData[Vb++] = Lb.position.z + this.worldOffset.z - Sb.z, this._vertexData[Vb++] = Lb.color.r, this._vertexData[Vb++] = Lb.color.g, this._vertexData[Vb++] = Lb.color.b, this._vertexData[Vb++] = Lb.color.a, this._vertexData[Vb++] = Lb.angle, this._vertexData[Vb++] = Lb.scale.x * Lb.size, this._vertexData[Vb++] = Lb.scale.y * Lb.size, this._isAnimationSheetEnabled && (this._vertexData[Vb++] = Lb.cellIndex), this._isBillboardBased) 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexData[Vb++] = Lb.direction.x, this._vertexData[Vb++] = Lb.direction.y, this._vertexData[Vb++] = Lb.direction.z);
        else if (Lb._properties.initialDirection) {
          let bb = Lb._properties.initialDirection;
          this.isLocal && (Hb.l.TransformNormalToRef(bb, this._emitterWorldMatrix, Hb.h.jG[0]), bb = Hb.h.jG[0]), 0 === bb.x && 0 === bb.z && (bb.x = .001), this._vertexData[Vb++] = bb.x, this._vertexData[Vb++] = bb.y, this._vertexData[Vb++] = bb.z
        } else {
          let bb = Lb.direction;
          this.isLocal && (Hb.l.TransformNormalToRef(bb, this._emitterWorldMatrix, Hb.h.jG[0]), bb = Hb.h.jG[0]), 0 === bb.x && 0 === bb.z && (bb.x = .001), this._vertexData[Vb++] = bb.x, this._vertexData[Vb++] = bb.y, this._vertexData[Vb++] = bb.z
        }
        this._useRampGradients && Lb.remapData && (this._vertexData[Vb++] = Lb.remapData.x, this._vertexData[Vb++] = Lb.remapData.y, this._vertexData[Vb++] = Lb.remapData.z, this._vertexData[Vb++] = Lb.remapData.w), this._useInstancing || (this._isAnimationSheetEnabled && (0 === Qb ? Qb = this._epsilon : 1 === Qb && (Qb = 1 - this._epsilon), 0 === Yb ? Yb = this._epsilon : 1 === Yb && (Yb = 1 - this._epsilon)), this._vertexData[Vb++] = Qb, this._vertexData[Vb] = Yb)
      }
      _prepareParticle(bb) {}
      _createNewOnes(bb) {
        let Lb;
        for (let Qb = 0; Qb < bb && this._particles.length !== this._capacity; Qb++) {
          Lb = this._createParticle(), this._particles.push(Lb);
          let bb = this._createQueueStart;
          for (; bb;) bb.process(Lb, this), bb = bb.nextItem;
          Lb._inheritParticleInfoToSubEmitters()
        }
      }
      _update(bb) {
        if (this._alive = this._particles.length > 0, this.emitter.position) {
          const bb = this.emitter;
          this._emitterWorldMatrix = bb.getWorldMatrix()
        } else {
          const bb = this.emitter;
          this._emitterWorldMatrix = Hb.c.Translation(bb.x, bb.y, bb.z)
        }
        this._emitterWorldMatrix.invertToRef(this._emitterInverseWorldMatrix), this.updateFunction(this._particles), this._createNewOnes(bb)
      }
      static _GetAttributeNamesOrOptions() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Yb = [Sb.j.PositionKind, Sb.j.ColorKind, "angle", "offset", "size"];
        return bb && Yb.push("cellIndex"), Lb || Yb.push("direction"), Qb && Yb.push("remapData"), Yb
      }
      static _GetEffectCreationOptions() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Yb = ["invView", "view", "projection", "textureMask", "translationPivot", "eyePosition"];
        return (0, ub.b)(Yb), bb && Yb.push("particlesInfos"), Lb && Yb.push("logarithmicDepthConstant"), Qb && (Yb.push("vFogInfos"), Yb.push("vFogColor")), Yb
      }
      fillDefines(bb, Lb) {
        let Qb = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._scene && ((0, ub.h)(this, this._scene, bb), this.applyFog && this._scene.fogEnabled && 0 !== this._scene.fogMode && bb.push("#define FOG")), this._isAnimationSheetEnabled && bb.push("#define ANIMATESHEET"), this.useLogarithmicDepth && bb.push("#define LOGARITHMICDEPTH"), Lb === xb.BLENDMODE_MULTIPLY && bb.push("#define BLENDMULTIPLYMODE"), this.isLocal && bb.push("#define LOCAL"), this._useRampGradients && bb.push("#define RAMPGRADIENT"), this._isBillboardBased) switch (bb.push("#define BILLBOARD"), this.billboardMode) {
          case 2:
            bb.push("#define BILLBOARDY");
            break;
          case 8:
          case 9:
            bb.push("#define BILLBOARDSTRETCHED"), 9 === this.billboardMode && bb.push("#define BILLBOARDSTRETCHED_LOCAL");
            break;
          case 7:
            bb.push("#define BILLBOARDMODE_ALL")
        }
        Qb && this._imageProcessingConfiguration && (this._imageProcessingConfiguration.prepareDefines(this._imageProcessingConfigurationDefines), bb.push(this._imageProcessingConfigurationDefines.toString()))
      }
      fillUniformsAttributesAndSamplerNames(bb, Lb, Qb) {
        Lb.push(...oL._GetAttributeNamesOrOptions(this._isAnimationSheetEnabled, this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode, this._useRampGradients)), bb.push(...oL._GetEffectCreationOptions(this._isAnimationSheetEnabled, this.useLogarithmicDepth, this.applyFog)), Qb.push("diffuseSampler", "rampSampler"), this._imageProcessingConfiguration && ((0, yb.c)(bb, this._imageProcessingConfigurationDefines), (0, yb.b)(Qb, this._imageProcessingConfigurationDefines))
      }
      _getWrapper(bb) {
        var Lb;
        const Qb = this._getCustomDrawWrapper(bb);
        if (Qb?.effect) return Qb;
        const Yb = [];
        this.fillDefines(Yb, bb);
        const Hb = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          Sb = ML.e._PrepareStringDefines(Hb, Yb),
          rb = Sb ? ML.e.GetConfiguration(Hb) : void 0;
        let fb = this._drawWrappers[Hb];
        fb || (fb = this._drawWrappers[Hb] = [], 0 === Hb || this._renderPassObserver || (this._renderPassObserver = ((Lb = this._engine)._onReleaseRenderPassObservable ?? (Lb._onReleaseRenderPassObservable = new Vb.c)).add((bb => {
          const Lb = this._drawWrappers[bb];
          if (Lb) {
            for (const bb of Lb) bb?.dispose();
            delete this._drawWrappers[bb]
          }
        }))));
        let mb = fb[bb];
        mb || (mb = new qb.e(this._engine), mb.drawContext && (mb.drawContext.useInstancing = this._useInstancing), fb[bb] = mb);
        const Ab = Yb.join("\n");
        if (mb.defines !== Ab) {
          const bb = [],
            Lb = [],
            Qb = [];
          this.fillUniformsAttributesAndSamplerNames(Lb, bb, Qb), Sb && (Lb.push("cameraInfo", "objectId", "meshBlendTag", "geometryZeroAlphaDiscard"), this.isLocal && void 0 !== rb?.defines.PREPASS_LOCAL_POSITION_INDEX && Lb.push("inverseEmitterWM", "geometryWorldOffset")), mb.setEffect(this._engine.createEffect("particles", {
            attributes: bb,
            uniformsNames: Lb,
            samplers: Qb,
            defines: Ab,
            shaderLanguage: this._shaderLanguage,
            multiTarget: Sb,
            indexParameters: Sb ? {
              buffersCount: rb?._mrtCount ?? 0
            } : void 0
          }, this._engine), Ab)
        }
        return mb
      }
      _bindGeometryRendering(bb) {
        const Lb = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          Qb = ML.e.GetConfiguration(Lb);
        if (!Qb?._defines) return;
        bb.setFloat("objectId", 0), bb.setInt("meshBlendTag", 0);
        const Yb = this._scene?.activeCamera;
        if (bb.setFloat2("cameraInfo", Yb?.minZ ?? 0, Yb?.maxZ ?? 1), this.isLocal && void 0 !== Qb.defines.PREPASS_LOCAL_POSITION_INDEX) {
          bb.setMatrix("inverseEmitterWM", this._emitterInverseWorldMatrix);
          const Lb = this.worldOffset.subtractToRef(this._scene?.floatingOriginOffset || Hb.l.ZeroReadOnly, Hb.h.jG[0]);
          bb.setVector3("geometryWorldOffset", Lb)
        }
      }
      animate() {
        let bb, Lb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._started && !this.paused) {
          if (!Lb && this._scene) {
            if (!this.isReady()) return;
            if (this._currentRenderId === this._scene.getFrameId()) return;
            this._currentRenderId = this._scene.getFrameId()
          }
          if (this._scaledUpdateSpeed = this.updateSpeed * (Lb ? this.preWarmStepOffset : this._scene?.getAnimationRatio() || 1), this.manualEmitCount > -1) bb = this.manualEmitCount, this._newPartsExcess = 0, this.manualEmitCount = 0;
          else {
            const Lb = this._calculateEmitRate();
            bb = Lb * this._scaledUpdateSpeed | 0, this._newPartsExcess += Lb * this._scaledUpdateSpeed - bb
          }
          if (this._newPartsExcess > 1 && (bb += this._newPartsExcess | 0, this._newPartsExcess -= this._newPartsExcess | 0), this._alive = !1, this._stopped ? bb = 0 : (this._actualFrame += this._scaledUpdateSpeed, this.targetStopDuration && this._actualFrame >= this.targetStopDuration && this.stop()), this._update(bb), this._stopped && (this._alive || (this._started = !1, this.onAnimationEnd && this.onAnimationEnd(), this.disposeOnStop && this._scene && this._scene._toBeDisposed.push(this))), !Lb) {
            let bb = 0;
            for (let Lb = 0; Lb < this._particles.length; Lb++) {
              const Qb = this._particles[Lb];
              this._appendParticleVertices(bb, Qb), bb += this._useInstancing ? 1 : 4
            }
            if (this._vertexBuffer)
              if (this._useFixedCapacityForSnapshot) {
                const bb = this._vertexBufferSize * (this._useInstancing ? 1 : 4),
                  Lb = this._particles.length;
                Lb < this._fixedCapacityHighWaterMark && this._vertexData.fill(0, Lb * bb, this._fixedCapacityHighWaterMark * bb), this._fixedCapacityHighWaterMark = Lb, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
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
        const bb = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
        this._vertexData.fill(0, 0, this._fixedCapacityHighWaterMark * bb), this._fixedCapacityHighWaterMark = 0, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
      }
      _calculateEmitRate() {
        let bb = this.emitRate;
        if (this._emitRateGradients && this._emitRateGradients.length > 0 && this.targetStopDuration) {
          const Lb = this._actualFrame / this.targetStopDuration;
          Yb.j.GetCurrentGradient(Lb, this._emitRateGradients, ((Lb, Qb, Yb) => {
            Lb !== this._currentEmitRateGradient && (this._currentEmitRate1 = this._currentEmitRate2, this._currentEmitRate2 = Qb.getFactor(), this._currentEmitRateGradient = Lb), bb = (0, Xb.Lerp)(this._currentEmitRate1, this._currentEmitRate2, Yb)
          }))
        }
        return bb
      }
      _appendParticleVertices(bb, Lb) {
        this._appendParticleVertex(bb++, Lb, 0, 0), this._useInstancing || (this._appendParticleVertex(bb++, Lb, 1, 0), this._appendParticleVertex(bb++, Lb, 1, 1), this._appendParticleVertex(bb, Lb, 0, 1))
      }
      rebuild() {
        this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._createIndexBuffer(), this._spriteBuffer?._rebuild(), this._createVertexBuffers(), this.resetDrawCache()
      }
      async _initShaderSourceAsync() {
        this._engine.isWebGPU && !oL.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([Qb.e(706).then((() => Qb(68100))), Qb.e(700).then((() => Qb(68105)))])) : await Promise.all([Qb.e(689).then((() => Qb(68112))), Promise.all([Qb.e(682), Qb.e(716)]).then((() => Qb(68114)))]), this._shadersLoaded = !0
      }
      isReady() {
        if (!this._shadersLoaded) return !1;
        if (!this.emitter || this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady() || !this.particleTexture || !this.particleTexture.isReady()) return !1;
        if (this.blendMode !== xb.BLENDMODE_MULTIPLYADD) {
          if (!this._getWrapper(this.blendMode).effect.isReady()) return !1
        } else {
          if (!this._getWrapper(xb.BLENDMODE_MULTIPLY).effect.isReady()) return !1;
          if (!this._getWrapper(xb.BLENDMODE_ADD).effect.isReady()) return !1
        }
        return !0
      }
      _render(bb) {
        const Lb = this._getWrapper(bb),
          Qb = Lb.effect,
          Yb = this._engine;
        Yb.enableEffect(Lb);
        const Vb = this.defaultViewMatrix ?? this._scene.getViewMatrix();
        Qb.setTexture("diffuseSampler", this.particleTexture), Qb.setMatrix("view", Vb);
        const Sb = this.defaultProjectionMatrix ?? this._scene.getProjectionMatrix();
        if (Qb.setMatrix("projection", Sb), this._isAnimationSheetEnabled && this.particleTexture) {
          const bb = this.particleTexture.getBaseSize();
          Qb.setFloat3("particlesInfos", this.spriteCellWidth / bb.width, this.spriteCellHeight / bb.height, this.spriteCellWidth / bb.width)
        }
        if (Qb.setVector2("translationPivot", this.translationPivot), Qb.setFloat4("textureMask", this.textureMask.r, this.textureMask.g, this.textureMask.b, this.textureMask.a), this._isBillboardBased && this._scene) {
          const bb = this._scene.activeCamera;
          Qb.setVector3("eyePosition", bb.globalPosition)
        }
        this._rampGradientsTexture && (this._rampGradients && this._rampGradients.length || (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), Qb.setTexture("rampSampler", this._rampGradientsTexture));
        const rb = Qb.defines;
        this._scene && ((0, ub.e)(Qb, this, this._scene), this.applyFog && (0, cb.k)(this._scene, void 0, Qb)), rb.indexOf("#define BILLBOARDMODE_ALL") >= 0 && (Vb.invertToRef(Hb.h.Matrix[0]), Qb.setMatrix("invView", Hb.h.Matrix[0])), Qb._multiTarget && this._bindGeometryRendering(Qb), void 0 !== this._vertexArrayObject ? this._scene?.forceWireframe ? Yb.bindBuffers(this._vertexBuffers, this._linesIndexBufferUseInstancing, Qb) : (this._vertexArrayObject || (this._vertexArrayObject = this._engine.recordVertexArrayObject(this._vertexBuffers, this._indexBuffer, Qb)), this._engine.bindVertexArrayObject(this._vertexArrayObject, this._indexBuffer)) : this._indexBuffer ? Yb.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBuffer : this._indexBuffer, Qb) : Yb.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBufferUseInstancing : null, Qb), this.useLogarithmicDepth && this._scene && (0, cb.r)(rb, Qb, this._scene), this._imageProcessingConfiguration && !this._imageProcessingConfiguration.applyByPostProcess && this._imageProcessingConfiguration.bind(Qb), this._setEngineBasedOnBlendMode(bb), Qb._multiTarget && ML.e._BindZeroAlphaDiscard(Yb, Qb);
        let fb = !1;
        try {
          ML.e._BindAttachmentsForEffect(Yb, Qb) && (this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.notifyObservers(Qb), this._useInstancing ? this._scene?.forceWireframe ? Yb.drawElementsType(6, 0, 10, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : Yb.drawArraysType(7, 0, 4, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : this._scene?.forceWireframe ? Yb.drawElementsType(1, 0, 10 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)) : Yb.drawElementsType(0, 0, 6 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)), fb = !0)
        } finally {
          ML.e._RestoreAttachments(Yb)
        }
        return fb ? this._particles.length : 0
      }
      render() {
        if (!this.isReady() || !this._particles.length && !this._useFixedCapacityForSnapshot) return 0;
        const bb = this._engine;
        let Lb;
        return bb.setState && (bb.setState(!1), this.forceDepthWrite && bb.setDepthWrite(!0)), Lb = this.blendMode === xb.BLENDMODE_MULTIPLYADD ? this._render(xb.BLENDMODE_MULTIPLY) + this._render(xb.BLENDMODE_ADD) : this._render(this.blendMode), this._engine.unbindInstanceAttributes(), this._engine.setAlphaMode(0), Lb
      }
      _onDispose() {}
      dispose() {
        let bb = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this._engine._onReleaseRenderPassObservable?.remove(this._renderPassObserver), this._renderPassObserver = null, this.resetDrawCache(), this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._indexBuffer && (this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null), this._linesIndexBuffer && (this._engine._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null), this._linesIndexBufferUseInstancing && (this._engine._releaseBuffer(this._linesIndexBufferUseInstancing), this._linesIndexBufferUseInstancing = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayObject = null), bb && this.particleTexture && (this.particleTexture.dispose(), this.particleTexture = null), bb && this.noiseTexture && (this.noiseTexture.dispose(), this.noiseTexture = null), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._onDispose(Lb, Qb), this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.clear(), this._scene) {
          const bb = this._scene.YC.indexOf(this);
          bb > -1 && this._scene.YC.splice(bb, 1), this._scene._activeParticleSystems.dispose()
        }
        this.x_.notifyObservers(this), this.x_.clear(), this.onStoppedObservable.clear(), this.onStartedObservable.clear(), this.reset(), this._isDisposed = !0
      }
    }
    oL.ForceGLSL = !1;
    var jL, IL = Qb(40674);
    ! function(bb) {
      bb[bb.ATTACHED = 0] = "ATTACHED", bb[bb.END = 1] = "END"
    }(jL || (jL = {}));
    class EL {
      constructor(bb) {
        if (this.particleSystem = bb, this.type = 1, this.inheritDirection = !1, this.inheritedVelocityAmount = 0, !bb.emitter || !bb.emitter.dispose) {
          const Lb = (0, IL.c)("BABYLON.AbstractMesh");
          bb.emitter = new Lb("SubemitterSystemEmitter", bb.N_()), bb._disposeEmitterOnDispose = !0
        }
      }
      clone() {
        let bb = this.particleSystem.emitter;
        if (bb) {
          if (bb instanceof Hb.l) bb = bb.clone();
          else if (-1 !== bb.getClassName().indexOf("Mesh")) {
            bb = new((0, IL.c)("BABYLON.Mesh"))("", bb.N_()), bb.isVisible = !1
          }
        } else bb = new Hb.l;
        const Lb = new EL(this.particleSystem.clone(this.particleSystem.name, bb));
        return Lb.particleSystem.name += "Clone", Lb.type = this.type, Lb.inheritDirection = this.inheritDirection, Lb.inheritedVelocityAmount = this.inheritedVelocityAmount, Lb.particleSystem._disposeEmitterOnDispose = !0, Lb.particleSystem.disposeOnStop = !0, Lb
      }
      serialize() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Lb = {};
        return Lb.type = this.type, Lb.inheritDirection = this.inheritDirection, Lb.inheritedVelocityAmount = this.inheritedVelocityAmount, Lb.particleSystem = this.particleSystem.serialize(bb), Lb
      }
      static _ParseParticleSystem(bb, Lb, Qb) {
        throw (0, Ob.h)("ParseParticle")
      }
      static Parse(bb, Lb, Qb) {
        const Yb = bb.particleSystem,
          Vb = new EL(EL._ParseParticleSystem(Yb, Lb, Qb, !0));
        return Vb.type = bb.type, Vb.inheritDirection = bb.inheritDirection, Vb.inheritedVelocityAmount = bb.inheritedVelocityAmount, Vb.particleSystem._isSubEmitter = !0, Vb
      }
      dispose() {
        this.particleSystem.dispose()
      }
    }
    var OL = Qb(44085),
      BL = Qb(44202);
    const hL = () => {};
    class tL {
      constructor() {
        this.particlePositionGenerator = hL, this.particleDestinationGenerator = hL, this.particleDirectionGenerator = hL
      }
      startDirectionFunction(bb, Lb, Qb, Yb) {
        const Vb = Hb.h.jG[0];
        if (this.particleDirectionGenerator && this.particleDirectionGenerator !== hL) this.particleDirectionGenerator(-1, Qb, Vb);
        else if (this.particleDestinationGenerator && this.particleDestinationGenerator !== hL) {
          this.particleDestinationGenerator(-1, Qb, Vb);
          const bb = Hb.h.jG[1];
          Vb.subtractToRef(Qb.position, bb), bb.scaleToRef(1 / Qb.lifeTime, Vb)
        } else Vb.set(0, 0, 0);
        Yb ? Lb.qD(Vb) : Hb.l.TransformNormalToRef(Vb, bb, Lb)
      }
      startPositionFunction(bb, Lb, Qb, Yb) {
        const Vb = Hb.h.jG[0];
        this.particlePositionGenerator && this.particlePositionGenerator !== hL ? this.particlePositionGenerator(-1, Qb, Vb) : Vb.set(0, 0, 0), Yb ? Lb.qD(Vb) : Hb.l.TransformCoordinatesToRef(Vb, bb, Lb)
      }
      clone() {
        const bb = new tL;
        return wb.d.DeepCopy(this, bb), bb
      }
      applyToShader(bb) {}
      buildUniformLayout(bb) {}
      getEffectDefines() {
        return "#define CUSTOMEMITTER"
      }
      getClassName() {
        return "CustomParticleEmitter"
      }
      serialize() {
        const bb = {};
        return bb.type = this.getClassName(), bb.particlePositionGenerator = this.particlePositionGenerator, bb.particleDestinationGenerator = this.particleDestinationGenerator, bb
      }
      parse(bb) {
        bb.particlePositionGenerator && (this.particlePositionGenerator = bb.particlePositionGenerator), bb.particleDestinationGenerator && (this.particleDestinationGenerator = bb.particleDestinationGenerator)
      }
    }
    const CL = Hb.l.Zero(),
      qL = Hb.l.Zero(),
      uL = Hb.l.Zero();
    class cL {
      constructor() {
        this.strength = 0, this.position = Hb.l.Zero()
      }
      _processParticle(bb, Lb) {
        this.position.subtractToRef(bb.position, CL);
        const Qb = CL.lengthSquared() + 1;
        CL.normalize().scaleToRef(this.strength / Qb, qL), qL.scaleToRef(Lb._tempScaledUpdateSpeed, uL), bb.direction.addInPlace(uL)
      }
      serialize() {
        return {
          position: this.position.hrb(),
          strength: this.strength
        }
      }
    }
    const yL = ["level", "hasAlpha", "getAlphaFromRGB", "gammaSpace", "coordinatesIndex", "coordinatesMode", "wrapU", "wrapV", "wrapR", "anisotropicFilteringLevel", "uOffset", "vOffset", "uScale", "vScale", "uAng", "vAng", "wAng", "uRotationCenter", "vRotationCenter", "wRotationCenter"];
    class WL extends oL {
      constructor() {
        super(...arguments), this._disposeEmitterOnDispose = !1, this.doNotSerialize = !1, this.canStart = () => !0, this._flowMap = null, this._flowMapUpdate = null, this._source = null, this._blockReference = 0, this.flowMapStrength = 1, this._attractorUpdate = null, this.metadata = null, this._emitFromParticle = bb => {
          if (!this._subEmitters || 0 === this._subEmitters.length) return;
          const Lb = Math.floor(Math.random() * this._subEmitters.length);
          for (const Qb of this._subEmitters[Lb])
            if (1 === Qb.type) {
              const Lb = Qb.clone();
              bb._inheritParticleInfoToSubEmitter(Lb), Lb.particleSystem._rootParticleSystem = this, this.activeSubSystems.push(Lb.particleSystem), Lb.particleSystem.start()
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
      set flowMap(bb) {
        this._flowMap !== bb && (this._flowMap = bb, this._flowMapUpdate && (pL(this._flowMapUpdate), this._flowMapUpdate = null), bb && (this._flowMapUpdate = {
          process: bb => {
            const Lb = this.N_()?.getTransformMatrix();
            this._flowMap._processParticle(bb, this.flowMapStrength * this._tempScaledUpdateSpeed, Lb)
          },
          previousItem: null,
          nextItem: null
        }, KL(this._flowMapUpdate, this._directionProcessing)))
      }
      addAttractor(bb) {
        super.addAttractor(bb), 1 === this._attractors.length && (this._attractorUpdate = {
          process: bb => {
            for (const Lb of this._attractors) Lb._processParticle(bb, this)
          },
          previousItem: null,
          nextItem: null
        }, KL(this._attractorUpdate, this._directionProcessing))
      }
      removeAttractor(bb) {
        super.removeAttractor(bb), 0 === this._attractors.length && this._attractorUpdate && pL(this._attractorUpdate)
      }
      start() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
        this.canStart() && super.start(bb)
      }
      _prepareSubEmitterInternalArray() {
        if (this._subEmitters = new Array, this.subEmitters)
          for (const bb of this.subEmitters) bb instanceof WL ? this._subEmitters.push([new EL(bb)]) : bb instanceof EL ? this._subEmitters.push([bb]) : bb instanceof Array && this._subEmitters.push(bb)
      }
      _stopSubEmitters() {
        if (this.activeSubSystems) {
          for (const bb of this.activeSubSystems) bb.stop(!0);
          this.activeSubSystems = []
        }
      }
      _removeFromRoot() {
        if (!this._rootParticleSystem) return;
        const bb = this._rootParticleSystem.activeSubSystems.indexOf(this); - 1 !== bb && this._rootParticleSystem.activeSubSystems.splice(bb, 1), this._rootParticleSystem = null
      }
      _preStart() {
        this._prepareSubEmitterInternalArray(), this._subEmitters && 0 != this._subEmitters.length && (this.activeSubSystems = [])
      }
      _postStop(bb) {
        bb && this._stopSubEmitters()
      }
      _prepareParticle(bb) {
        if (this._subEmitters && this._subEmitters.length > 0) {
          const Lb = this._subEmitters[Math.floor(Math.random() * this._subEmitters.length)];
          bb._properties.attachedSubEmitters = [];
          for (const Qb of Lb)
            if (0 === Qb.type) {
              const Lb = Qb.clone();
              bb._properties.attachedSubEmitters.push(Lb), Lb.particleSystem.start()
            }
        }
      }
      _onDispose() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._removeFromRoot(), this.subEmitters && !this._subEmitters && this._prepareSubEmitterInternalArray(), bb && this.particles)
          for (const Qb of this.particles)
            if (Qb._properties.attachedSubEmitters)
              for (let bb = Qb._properties.attachedSubEmitters.length - 1; bb >= 0; bb -= 1) Qb._properties.attachedSubEmitters[bb].dispose();
        if (Lb && this.activeSubSystems)
          for (let Qb = this.activeSubSystems.length - 1; Qb >= 0; Qb -= 1) this.activeSubSystems[Qb].dispose();
        if (this._subEmitters && this._subEmitters.length) {
          for (let bb = 0; bb < this._subEmitters.length; bb++)
            for (const Lb of this._subEmitters[bb]) Lb.dispose();
          this._subEmitters = [], this.subEmitters = []
        }
        this._disposeEmitterOnDispose && this.emitter && this.emitter.dispose && this.emitter.dispose(!0)
      }
      static _Parse(bb, Lb, Qb, Yb) {
        let Vb;
        Vb = Qb instanceof OL.e ? null : Qb;
        const Sb = (0, IL.c)("BABYLON.Texture");
        if (Sb && Vb)
          if (bb.texture) Lb.particleTexture = Sb.Parse(bb.texture, Vb, Yb);
          else if (bb.textureName) {
          const Qb = bb.textureSettings;
          if (Lb.particleTexture = new Sb(Yb + bb.textureName, Vb, !1, void 0 === bb.invertY || bb.invertY, Qb ? Qb.samplingMode : void 0), Lb.particleTexture.name = bb.textureName, Qb) {
            const bb = Lb.particleTexture;
            for (const Lb of yL) void 0 !== Qb[Lb] && (bb[Lb] = Qb[Lb])
          }
        }
        if (bb.emitterId || 0 === bb.emitterId || void 0 !== bb.emitter ? (bb.emitterId || 0 === bb.emitterId) && Vb ? (Lb.emitter = Vb.getLastMeshById(bb.emitterId), Lb.emitter || (Lb.emitter = Hb.l.Zero())) : Lb.emitter = Hb.l.FromArray(bb.emitter) : Lb.emitter = Hb.l.Zero(), Lb.isLocal = !!bb.isLocal, void 0 !== bb.renderingGroupId && (Lb.renderingGroupId = bb.renderingGroupId), void 0 !== bb.isBillboardBased && (Lb.isBillboardBased = bb.isBillboardBased), void 0 !== bb.billboardMode && (Lb.billboardMode = bb.billboardMode), void 0 !== bb.useLogarithmicDepth && (Lb.useLogarithmicDepth = bb.useLogarithmicDepth), bb.animations) {
          for (let Qb = 0; Qb < bb.animations.length; Qb++) {
            const Yb = bb.animations[Qb],
              Vb = (0, IL.c)("BABYLON.Animation");
            Vb && Lb.animations.push(Vb.Parse(Yb))
          }
          Lb.beginAnimationOnStart = bb.beginAnimationOnStart, Lb.beginAnimationFrom = bb.beginAnimationFrom, Lb.beginAnimationTo = bb.beginAnimationTo, Lb.beginAnimationLoop = bb.beginAnimationLoop
        }
        if (bb.autoAnimate && Vb && Vb.beginAnimation(Lb, bb.autoAnimateFrom, bb.autoAnimateTo, bb.autoAnimateLoop, bb.autoAnimateSpeed || 1), Lb.startDelay = 0 | bb.startDelay, Lb.minAngularSpeed = bb.minAngularSpeed, Lb.maxAngularSpeed = bb.maxAngularSpeed, Lb.minSize = bb.minSize, Lb.maxSize = bb.maxSize, bb.minScaleX && (Lb.minScaleX = bb.minScaleX, Lb.maxScaleX = bb.maxScaleX, Lb.minScaleY = bb.minScaleY, Lb.maxScaleY = bb.maxScaleY), void 0 !== bb.preWarmCycles && (Lb.preWarmCycles = bb.preWarmCycles, Lb.preWarmStepOffset = bb.preWarmStepOffset), void 0 !== bb.minInitialRotation && (Lb.minInitialRotation = bb.minInitialRotation, Lb.maxInitialRotation = bb.maxInitialRotation), Lb.minLifeTime = bb.minLifeTime, Lb.maxLifeTime = bb.maxLifeTime, Lb.minEmitPower = bb.minEmitPower, Lb.maxEmitPower = bb.maxEmitPower, Lb.emitRate = bb.emitRate, Lb.gravity = Hb.l.FromArray(bb.gravity), bb.noiseStrength && (Lb.noiseStrength = Hb.l.FromArray(bb.noiseStrength)), Lb.color1 = Ab.e.FromArray(bb.color1), Lb.color2 = Ab.e.FromArray(bb.color2), Lb.colorDead = Ab.e.FromArray(bb.colorDead), Lb.updateSpeed = bb.updateSpeed, Lb.targetStopDuration = bb.targetStopDuration, Lb.blendMode = bb.blendMode, bb.colorGradients)
          for (const Hb of bb.colorGradients) Lb.addColorGradient(Hb.gradient, Ab.e.FromArray(Hb.color1), Hb.color2 ? Ab.e.FromArray(Hb.color2) : void 0);
        if (bb.rampGradients) {
          for (const Qb of bb.rampGradients) Lb.addRampGradient(Qb.gradient, Ab.c.FromArray(Qb.color));
          Lb.useRampGradients = bb.useRampGradients
        }
        if (bb.colorRemapGradients)
          for (const Hb of bb.colorRemapGradients) Lb.addColorRemapGradient(Hb.gradient, void 0 !== Hb.factor1 ? Hb.factor1 : Hb.factor, Hb.factor2);
        if (bb.alphaRemapGradients)
          for (const Hb of bb.alphaRemapGradients) Lb.addAlphaRemapGradient(Hb.gradient, void 0 !== Hb.factor1 ? Hb.factor1 : Hb.factor, Hb.factor2);
        if (bb.sizeGradients)
          for (const Hb of bb.sizeGradients) Lb.addSizeGradient(Hb.gradient, void 0 !== Hb.factor1 ? Hb.factor1 : Hb.factor, Hb.factor2);
        if (bb.angularSpeedGradients)
          for (const Hb of bb.angularSpeedGradients) Lb.addAngularSpeedGradient(Hb.gradient, void 0 !== Hb.factor1 ? Hb.factor1 : Hb.factor, Hb.factor2);
        if (bb.velocityGradients)
          for (const Hb of bb.velocityGradients) Lb.addVelocityGradient(Hb.gradient, void 0 !== Hb.factor1 ? Hb.factor1 : Hb.factor, Hb.factor2);
        if (bb.dragGradients)
          for (const Hb of bb.dragGradients) Lb.addDragGradient(Hb.gradient, void 0 !== Hb.factor1 ? Hb.factor1 : Hb.factor, Hb.factor2);
        if (bb.emitRateGradients)
          for (const Hb of bb.emitRateGradients) Lb.addEmitRateGradient(Hb.gradient, void 0 !== Hb.factor1 ? Hb.factor1 : Hb.factor, Hb.factor2);
        if (bb.startSizeGradients)
          for (const Hb of bb.startSizeGradients) Lb.addStartSizeGradient(Hb.gradient, void 0 !== Hb.factor1 ? Hb.factor1 : Hb.factor, Hb.factor2);
        if (bb.lifeTimeGradients)
          for (const Hb of bb.lifeTimeGradients) Lb.addLifeTimeGradient(Hb.gradient, void 0 !== Hb.factor1 ? Hb.factor1 : Hb.factor, Hb.factor2);
        if (bb.limitVelocityGradients) {
          for (const Qb of bb.limitVelocityGradients) Lb.addLimitVelocityGradient(Qb.gradient, void 0 !== Qb.factor1 ? Qb.factor1 : Qb.factor, Qb.factor2);
          Lb.limitVelocityDamping = bb.limitVelocityDamping
        }
        if (bb.noiseTexture && Vb) {
          const Qb = (0, IL.c)("BABYLON.ProceduralTexture");
          Lb.noiseTexture = Qb.Parse(bb.noiseTexture, Vb, Yb)
        }
        let rb;
        if (bb.particleEmitterType) {
          switch (bb.particleEmitterType.type) {
            case "SphereParticleEmitter":
              rb = new kb;
              break;
            case "SphereDirectedParticleEmitter":
              rb = new ib;
              break;
            case "ConeEmitter":
            case "ConeParticleEmitter":
              rb = new lb;
              break;
            case "ConeDirectedParticleEmitter":
              rb = new Nb;
              break;
            case "CylinderParticleEmitter":
              rb = new ab.h;
              break;
            case "CylinderDirectedParticleEmitter":
              rb = new ab.e;
              break;
            case "HemisphericParticleEmitter":
              rb = new Tb;
              break;
            case "PointParticleEmitter":
              rb = new Gb;
              break;
            case "MeshParticleEmitter":
              rb = new sb;
              break;
            case "CustomParticleEmitter":
              rb = new tL;
              break;
            default:
              rb = new Fb.d
          }
          rb.parse(bb.particleEmitterType, Vb)
        } else rb = new Fb.d, rb.parse(bb, Vb);
        Lb.particleEmitterType = rb, Lb.startSpriteCellID = bb.startSpriteCellID, Lb.endSpriteCellID = bb.endSpriteCellID, Lb.spriteCellLoop = bb.spriteCellLoop ?? !0, Lb.spriteCellWidth = bb.spriteCellWidth, Lb.spriteCellHeight = bb.spriteCellHeight, Lb.spriteCellChangeSpeed = bb.spriteCellChangeSpeed, Lb.spriteRandomStartCell = bb.spriteRandomStartCell, Lb.disposeOnStop = bb.disposeOnStop ?? !1, Lb.manualEmitCount = bb.manualEmitCount ?? -1
      }
      static Parse(bb, Lb, Qb) {
        let Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Vb = arguments.length > 4 ? arguments[4] : void 0;
        const Sb = bb.name;
        let rb, fb, mb = null,
          Fb = null;
        if (Lb instanceof OL.e ? rb = Lb : (fb = Lb, rb = fb.MG()), bb.customShader && (0, Ob.c)(rb.createEffectForParticles)) {
          Fb = bb.customShader;
          const Lb = Fb.shaderOptions.defines.length > 0 ? Fb.shaderOptions.defines.join("\n") : "";
          mb = rb.createEffectForParticles(Fb.shaderPath.fragmentElement, Fb.shaderOptions.uniforms, Fb.shaderOptions.samplers, Lb)
        }
        const wb = new WL(Sb, Vb || bb.capacity, Lb, mb, bb.isAnimationSheetEnabled);
        if (wb.customShader = Fb, wb._rootUrl = Qb, bb.id && (wb.id = bb.id), bb.subEmitters) {
          wb.subEmitters = [];
          for (const Yb of bb.subEmitters) {
            const bb = [];
            for (const Vb of Yb) bb.push(EL.Parse(Vb, Lb, Qb));
            wb.subEmitters.push(bb)
          }
        }
        if (bb.attractors)
          for (const Ab of bb.attractors) {
            const bb = new cL;
            bb.position = Hb.l.FromArray(Ab.position), bb.strength = Ab.strength, wb.addAttractor(bb)
          }
        return WL._Parse(bb, wb, Lb, Qb), bb.textureMask && (wb.textureMask = Ab.e.FromArray(bb.textureMask)), bb.worldOffset && (wb.worldOffset = Hb.l.FromArray(bb.worldOffset)), bb.preventAutoStart && (wb.preventAutoStart = bb.preventAutoStart), bb.metadata && (wb.metadata = bb.metadata), Yb || wb.preventAutoStart || wb.start(), wb
      }
      serialize() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Lb = {};
        if (WL._Serialize(Lb, this, bb), Lb.textureMask = this.textureMask.hrb(), Lb.customShader = this.customShader, Lb.preventAutoStart = this.preventAutoStart, Lb.worldOffset = this.worldOffset.hrb(), this.metadata && (Lb.metadata = this.metadata), this.subEmitters) {
          Lb.subEmitters = [], this._subEmitters || this._prepareSubEmitterInternalArray();
          for (const Qb of this._subEmitters) {
            const Yb = [];
            for (const Lb of Qb) Lb.particleSystem.doNotSerialize || Yb.push(Lb.serialize(bb));
            Lb.subEmitters.push(Yb)
          }
        }
        if (this._attractors && this._attractors.length) {
          Lb.attractors = [];
          for (const bb of this._attractors) Lb.attractors.push(bb.serialize())
        }
        return Lb
      }
      static _Serialize(bb, Lb, Qb) {
        if (bb.name = Lb.name, bb.id = Lb.id, bb.capacity = Lb.getCapacity(), bb.disposeOnStop = Lb.disposeOnStop, bb.manualEmitCount = Lb.manualEmitCount, Lb.emitter.position) {
          const Qb = Lb.emitter;
          bb.emitterId = Qb.id
        } else {
          const Qb = Lb.emitter;
          bb.emitter = Qb.hrb()
        }
        if (Lb.particleEmitterType && (bb.particleEmitterType = Lb.particleEmitterType.serialize()), Lb.particleTexture)
          if (Qb) bb.texture = Lb.particleTexture.serialize();
          else {
            const Qb = Lb.particleTexture;
            bb.textureName = Lb.particleTexture.name, bb.invertY = !!Qb._invertY;
            const Yb = {};
            for (const bb of yL) Yb[bb] = Qb[bb];
            Yb.samplingMode = Qb.samplingMode, bb.textureSettings = Yb
          } bb.isLocal = Lb.isLocal, BL.b.AppendSerializedAnimations(Lb, bb), bb.beginAnimationOnStart = Lb.beginAnimationOnStart, bb.beginAnimationFrom = Lb.beginAnimationFrom, bb.beginAnimationTo = Lb.beginAnimationTo, bb.beginAnimationLoop = Lb.beginAnimationLoop, bb.startDelay = Lb.startDelay, bb.renderingGroupId = Lb.renderingGroupId, bb.isBillboardBased = Lb.isBillboardBased, bb.billboardMode = Lb.billboardMode, bb.minAngularSpeed = Lb.minAngularSpeed, bb.maxAngularSpeed = Lb.maxAngularSpeed, bb.minSize = Lb.minSize, bb.maxSize = Lb.maxSize, bb.minScaleX = Lb.minScaleX, bb.maxScaleX = Lb.maxScaleX, bb.minScaleY = Lb.minScaleY, bb.maxScaleY = Lb.maxScaleY, bb.minEmitPower = Lb.minEmitPower, bb.maxEmitPower = Lb.maxEmitPower, bb.minLifeTime = Lb.minLifeTime, bb.maxLifeTime = Lb.maxLifeTime, bb.emitRate = Lb.emitRate, bb.gravity = Lb.gravity.hrb(), bb.noiseStrength = Lb.noiseStrength.hrb(), bb.color1 = Lb.color1.hrb(), bb.color2 = Lb.color2.hrb(), bb.colorDead = Lb.colorDead.hrb(), bb.updateSpeed = Lb.updateSpeed, bb.targetStopDuration = Lb.targetStopDuration, bb.blendMode = Lb.blendMode, bb.preWarmCycles = Lb.preWarmCycles, bb.preWarmStepOffset = Lb.preWarmStepOffset, bb.minInitialRotation = Lb.minInitialRotation, bb.maxInitialRotation = Lb.maxInitialRotation, bb.startSpriteCellID = Lb.startSpriteCellID, bb.spriteCellLoop = Lb.spriteCellLoop, bb.endSpriteCellID = Lb.endSpriteCellID, bb.spriteCellChangeSpeed = Lb.spriteCellChangeSpeed, bb.spriteCellWidth = Lb.spriteCellWidth, bb.spriteCellHeight = Lb.spriteCellHeight, bb.spriteRandomStartCell = Lb.spriteRandomStartCell, bb.isAnimationSheetEnabled = Lb.isAnimationSheetEnabled, bb.useLogarithmicDepth = Lb.useLogarithmicDepth;
        const Yb = Lb.getColorGradients();
        if (Yb) {
          bb.colorGradients = [];
          for (const Lb of Yb) {
            const Qb = {
              gradient: Lb.gradient,
              color1: Lb.color1.hrb()
            };
            Lb.color2 ? Qb.color2 = Lb.color2.hrb() : Qb.color2 = Lb.color1.hrb(), bb.colorGradients.push(Qb)
          }
        }
        const Vb = Lb.getRampGradients();
        if (Vb) {
          bb.rampGradients = [];
          for (const Lb of Vb) {
            const Qb = {
              gradient: Lb.gradient,
              color: Lb.color.hrb()
            };
            bb.rampGradients.push(Qb)
          }
          bb.useRampGradients = Lb.useRampGradients
        }
        const Hb = Lb.getColorRemapGradients();
        if (Hb) {
          bb.colorRemapGradients = [];
          for (const Lb of Hb) {
            const Qb = {
              gradient: Lb.gradient,
              factor1: Lb.factor1
            };
            void 0 !== Lb.factor2 ? Qb.factor2 = Lb.factor2 : Qb.factor2 = Lb.factor1, bb.colorRemapGradients.push(Qb)
          }
        }
        const Sb = Lb.getAlphaRemapGradients();
        if (Sb) {
          bb.alphaRemapGradients = [];
          for (const Lb of Sb) {
            const Qb = {
              gradient: Lb.gradient,
              factor1: Lb.factor1
            };
            void 0 !== Lb.factor2 ? Qb.factor2 = Lb.factor2 : Qb.factor2 = Lb.factor1, bb.alphaRemapGradients.push(Qb)
          }
        }
        const rb = Lb.getSizeGradients();
        if (rb) {
          bb.sizeGradients = [];
          for (const Lb of rb) {
            const Qb = {
              gradient: Lb.gradient,
              factor1: Lb.factor1
            };
            void 0 !== Lb.factor2 ? Qb.factor2 = Lb.factor2 : Qb.factor2 = Lb.factor1, bb.sizeGradients.push(Qb)
          }
        }
        const fb = Lb.getAngularSpeedGradients();
        if (fb) {
          bb.angularSpeedGradients = [];
          for (const Lb of fb) {
            const Qb = {
              gradient: Lb.gradient,
              factor1: Lb.factor1
            };
            void 0 !== Lb.factor2 ? Qb.factor2 = Lb.factor2 : Qb.factor2 = Lb.factor1, bb.angularSpeedGradients.push(Qb)
          }
        }
        const mb = Lb.getVelocityGradients();
        if (mb) {
          bb.velocityGradients = [];
          for (const Lb of mb) {
            const Qb = {
              gradient: Lb.gradient,
              factor1: Lb.factor1
            };
            void 0 !== Lb.factor2 ? Qb.factor2 = Lb.factor2 : Qb.factor2 = Lb.factor1, bb.velocityGradients.push(Qb)
          }
        }
        const Ab = Lb.getDragGradients();
        if (Ab) {
          bb.dragGradients = [];
          for (const Lb of Ab) {
            const Qb = {
              gradient: Lb.gradient,
              factor1: Lb.factor1
            };
            void 0 !== Lb.factor2 ? Qb.factor2 = Lb.factor2 : Qb.factor2 = Lb.factor1, bb.dragGradients.push(Qb)
          }
        }
        const Fb = Lb.getEmitRateGradients();
        if (Fb) {
          bb.emitRateGradients = [];
          for (const Lb of Fb) {
            const Qb = {
              gradient: Lb.gradient,
              factor1: Lb.factor1
            };
            void 0 !== Lb.factor2 ? Qb.factor2 = Lb.factor2 : Qb.factor2 = Lb.factor1, bb.emitRateGradients.push(Qb)
          }
        }
        const wb = Lb.getStartSizeGradients();
        if (wb) {
          bb.startSizeGradients = [];
          for (const Lb of wb) {
            const Qb = {
              gradient: Lb.gradient,
              factor1: Lb.factor1
            };
            void 0 !== Lb.factor2 ? Qb.factor2 = Lb.factor2 : Qb.factor2 = Lb.factor1, bb.startSizeGradients.push(Qb)
          }
        }
        const Xb = Lb.getLifeTimeGradients();
        if (Xb) {
          bb.lifeTimeGradients = [];
          for (const Lb of Xb) {
            const Qb = {
              gradient: Lb.gradient,
              factor1: Lb.factor1
            };
            void 0 !== Lb.factor2 ? Qb.factor2 = Lb.factor2 : Qb.factor2 = Lb.factor1, bb.lifeTimeGradients.push(Qb)
          }
        }
        const Gb = Lb.getLimitVelocityGradients();
        if (Gb) {
          bb.limitVelocityGradients = [];
          for (const Lb of Gb) {
            const Qb = {
              gradient: Lb.gradient,
              factor1: Lb.factor1
            };
            void 0 !== Lb.factor2 ? Qb.factor2 = Lb.factor2 : Qb.factor2 = Lb.factor1, bb.limitVelocityGradients.push(Qb)
          }
          bb.limitVelocityDamping = Lb.limitVelocityDamping
        }
        Lb.noiseTexture && (bb.noiseTexture = Lb.noiseTexture.serialize())
      }
      clone(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Yb = {
          ...this._customWrappers
        };
        let Vb = null;
        const Hb = this._engine;
        if ((0, Ob.c)(Hb.createEffectForParticles) && null != this.customShader) {
          Vb = this.customShader;
          const bb = Vb.shaderOptions.defines.length > 0 ? Vb.shaderOptions.defines.join("\n") : "",
            Lb = Hb.createEffectForParticles(Vb.shaderPath.fragmentElement, Vb.shaderOptions.uniforms, Vb.shaderOptions.samplers, bb);
          Yb[0] ? Yb[0].effect = Lb : this.setCustomEffect(Lb, 0)
        }
        const Sb = this.serialize(Qb),
          rb = !1 === Qb && this.particleTexture ? this.particleTexture.clone() : null;
        rb && (Sb.textureName = void 0);
        const fb = WL.Parse(Sb, this._scene || this._engine, this._rootUrl);
        return fb.name = bb, fb.customShader = Vb, fb._customWrappers = Yb, rb && (fb.particleTexture = rb), void 0 === Lb && (Lb = this.emitter), this.noiseTexture && (fb.noiseTexture = this.noiseTexture.clone()), fb.emitter = Lb, this.preventAutoStart || fb.start(), fb
      }
    }
    WL.BILLBOARDMODE_Y = 2, WL.BILLBOARDMODE_ALL = 7, WL.BILLBOARDMODE_STRETCHED = 8, WL.BILLBOARDMODE_STRETCHED_LOCAL = 9;
    let DL = !1;
    DL || (DL = !0, EL._ParseParticleSystem = WL.Parse)
  },
  57271: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      SkyMaterial: () => lb,
      _MaxColorValueForRenderTarget: () => ab
    });
    var Yb = Qb(44185),
      Vb = Qb(44189),
      Hb = Qb(44202),
      Sb = Qb(40620),
      rb = Qb(44473),
      fb = Qb(44542),
      mb = Qb(57216),
      Ab = Qb(45270),
      Fb = Qb(44275),
      wb = Qb(40674),
      Xb = Qb(44568),
      Gb = Qb(44547),
      Tb = Qb(44534),
      kb = Qb(44526);
    class ib extends rb.d {
      constructor() {
        super(), this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.VERTEXCOLOR = !1, this.VERTEXALPHA = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.SKIPFINALCOLORCLAMP = !1, this.DITHER = !1, this.LOGARITHMICDEPTH = !1, this.SKY_RAW_HDR_OUTPUT = !1, this.rebuild()
      }
    }

    function ab(bb) {
      switch (bb) {
        case mb.c.TEXTURETYPE_HALF_FLOAT:
          return 65504;
        case mb.c.TEXTURETYPE_FLOAT:
          return 3e38;
        default:
          return 1
      }
    }
    let lb = (() => {
      var bb;
      let Lb, rb, mb, wb, lb, Nb, sb, xb, zb, Pb, gb, Jb, eb, Kb, pb, Mb = fb.d,
        ob = [],
        jb = [],
        Ib = [],
        Eb = [],
        Ob = [],
        Bb = [],
        hb = [],
        tb = [],
        Cb = [],
        qb = [],
        ub = [],
        cb = [],
        yb = [],
        Wb = [],
        Db = [],
        Ub = [],
        Zb = [],
        nb = [],
        vb = [],
        Rb = [],
        db = [],
        bL = [],
        LL = [],
        QL = [],
        YL = [],
        VL = [],
        HL = [],
        SL = [],
        rL = [],
        fL = [];
      return bb = class extends Mb {
        constructor(bb, Lb) {
          super(bb, Lb, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.luminance = (0, Yb.l)(this, ob, 1), this.turbidity = ((0, Yb.l)(this, jb), (0, Yb.l)(this, Ib, 10)), this.rayleigh = ((0, Yb.l)(this, Eb), (0, Yb.l)(this, Ob, 2)), this.mieCoefficient = ((0, Yb.l)(this, Bb), (0, Yb.l)(this, hb, .005)), this.mieDirectionalG = ((0, Yb.l)(this, tb), (0, Yb.l)(this, Cb, .8)), this.distance = ((0, Yb.l)(this, qb), (0, Yb.l)(this, ub, 500)), this.inclination = ((0, Yb.l)(this, cb), (0, Yb.l)(this, yb, .49)), this.azimuth = ((0, Yb.l)(this, Wb), (0, Yb.l)(this, Db, .25)), this.sunPosition = ((0, Yb.l)(this, Ub), (0, Yb.l)(this, Zb, new Sb.jG(0, 100, 0))), this.useSunPosition = ((0, Yb.l)(this, nb), (0, Yb.l)(this, vb, !1)), this.cameraOffset = ((0, Yb.l)(this, Rb), (0, Yb.l)(this, db, Sb.jG.Zero())), this.up = ((0, Yb.l)(this, bL), (0, Yb.l)(this, LL, Sb.jG.Up())), this.dithering = ((0, Yb.l)(this, QL), (0, Yb.l)(this, YL, !1)), this.rawHdrOutput = ((0, Yb.l)(this, VL), (0, Yb.l)(this, HL, !1)), this.cloudiness = ((0, Yb.l)(this, SL), (0, Yb.l)(this, rL, 0)), this._cameraPosition = ((0, Yb.l)(this, fL), Sb.jG.Zero()), this._skyOrientation = new Sb.Quaternion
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
        isReadyForSubMesh(Lb, Qb) {
          const Yb = Qb._drawWrapper;
          if (this.isFrozen && Yb.effect && Yb._wasPreviouslyReady) return !0;
          Qb.materialDefines || (Qb.materialDefines = new ib);
          const Vb = Qb.materialDefines,
            Hb = this.N_();
          if (this._isReadyForSubMesh(Qb)) return !0;
          if ((0, kb.fb)(Lb, Hb, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, !1, Vb, void 0, void 0, void 0, this._isVertexOutputInvariant), (0, kb.W)(Lb, Vb, !0, !1), Vb.IMAGEPROCESSINGPOSTPROCESS !== Hb.imageProcessingConfiguration.applyByPostProcess && Vb.markAsMiscDirty(), Vb.DITHER !== this.dithering && Vb.markAsMiscDirty(), Vb.SKY_RAW_HDR_OUTPUT !== this.rawHdrOutput && Vb.markAsMiscDirty(), Vb.isDirty) {
            Vb.markAsProcessed(), Hb.resetCachedMaterial();
            const Lb = new Gb.b;
            Vb.FOG && Lb.addFallback(1, "FOG"), Vb.IMAGEPROCESSINGPOSTPROCESS = Hb.imageProcessingConfiguration.applyByPostProcess, Vb.DITHER = this.dithering, Vb.SKY_RAW_HDR_OUTPUT = this.rawHdrOutput;
            const Yb = [Ab.h.PositionKind];
            Vb.VERTEXCOLOR && Yb.push(Ab.h.ColorKind);
            const Sb = "sky",
              rb = ["world", "viewProjection", "view", "vFogInfos", "vFogColor", "logarithmicDepthConstant", "pointSize", "luminance", "turbidity", "rayleigh", "mieCoefficient", "mieDirectionalG", "sunPosition", "cameraPosition", "cameraOffset", "up", "cloudiness", "maxColorValue"];
            (0, Tb.b)(rb);
            const fb = Vb.toString();
            Qb.setEffect(Hb.MG().createEffect(Sb, {
              attributes: Yb,
              uniformsNames: rb,
              uniformBuffersNames: [],
              samplers: [],
              defines: fb,
              fallbacks: Lb,
              onCompiled: this.onCompiled,
              onError: this.onError,
              shaderLanguage: this._shaderLanguage,
              extraInitializationsAsync: bb._ShaderLoader.getLoadCallback(this._shaderLanguage)
            }, Hb.MG()), Vb, this._materialContext)
          }
          return !(!Qb.effect || !Qb.effect.isReady()) && (Vb._renderId = Hb.getRenderId(), Yb._wasPreviouslyReady = !0, !0)
        }
        bindForSubMesh(bb, Lb, Qb) {
          const Yb = this.N_(),
            Vb = Qb.materialDefines;
          if (!Vb) return;
          const Hb = Qb.effect;
          if (!Hb) return;
          this._activeEffect = Hb, this.bindOnlyWorldMatrix(bb), this._activeEffect.setMatrix("viewProjection", Yb.getTransformMatrix()), this._mustRebind(Yb, Hb, Qb) && ((0, Tb.e)(Hb, this, Yb), this.pointsCloud && this._activeEffect.setFloat("pointSize", this.pointSize), this._useLogarithmicDepth && (0, kb.r)(Vb, Hb, Yb)), Yb.fogEnabled && Lb.applyFog && Yb.fogMode !== Fb.c.FOGMODE_NONE && this._activeEffect.setMatrix("view", Yb.getViewMatrix()), (0, kb.k)(Yb, Lb, this._activeEffect, this.rawHdrOutput);
          const rb = Yb.activeCamera;
          if (rb) {
            const bb = rb.getWorldMatrix();
            this._cameraPosition.x = bb.m[12], this._cameraPosition.y = bb.m[13], this._cameraPosition.z = bb.m[14], this._activeEffect.setVector3("cameraPosition", Sb.TmpVectors.jG[0].qD(this._cameraPosition).EAb(Yb.floatingOriginOffset))
          }
          if (this._activeEffect.setVector3("cameraOffset", this.cameraOffset), this._activeEffect.setVector3("up", this.up), (this.rawHdrOutput || this.luminance > 0) && this._activeEffect.setFloat("luminance", this.luminance), this._activeEffect.setFloat("turbidity", this.turbidity), this._activeEffect.setFloat("rayleigh", this.rayleigh), this._activeEffect.setFloat("mieCoefficient", this.mieCoefficient), this._activeEffect.setFloat("mieDirectionalG", this.mieDirectionalG), this._activeEffect.setFloat("cloudiness", this.cloudiness), this.rawHdrOutput) {
            const bb = Yb.MG()._currentRenderTarget;
            this._activeEffect.setFloat("maxColorValue", ab(bb?.texture?.type))
          }
          if (!this.useSunPosition) {
            const bb = Math.PI * (this.inclination - .5),
              Lb = 2 * Math.PI * (this.azimuth - .5);
            this.sunPosition.x = this.distance * Math.cos(Lb) * Math.cos(bb), this.sunPosition.y = this.distance * Math.sin(-bb), this.sunPosition.z = this.distance * Math.sin(Lb) * Math.cos(bb), Sb.Quaternion.FromUnitVectorsToRef(Sb.jG.UpReadOnly, this.up, this._skyOrientation), this.sunPosition.rotateByQuaternionToRef(this._skyOrientation, this.sunPosition)
          }
          this._activeEffect.setVector3("sunPosition", this.sunPosition), this._afterBind(Lb, this._activeEffect, Qb)
        }
        getAnimatables() {
          return []
        }
        dispose(bb) {
          super.dispose(bb)
        }
        clone(Lb) {
          return Hb.b.Clone((() => new bb(Lb, this.N_())), this)
        }
        serialize() {
          const bb = super.serialize();
          return bb.customType = "BABYLON.SkyMaterial", bb
        }
        getClassName() {
          return "SkyMaterial"
        }
        static Parse(Lb, Qb, Yb) {
          return Hb.b.Parse((() => new bb(Lb.name, Qb)), Lb, Qb, Yb)
        }
      }, (() => {
        const Qb = "function" === typeof Symbol && Symbol.metadata ? Object.create(Mb[Symbol.metadata] ?? null) : void 0;
        Lb = [(0, Vb.E)()], rb = [(0, Vb.E)()], mb = [(0, Vb.E)()], wb = [(0, Vb.E)()], lb = [(0, Vb.E)()], Nb = [(0, Vb.E)()], sb = [(0, Vb.E)()], xb = [(0, Vb.E)()], zb = [(0, Vb.A)()], Pb = [(0, Vb.E)()], gb = [(0, Vb.A)()], Jb = [(0, Vb.A)()], eb = [(0, Vb.E)()], Kb = [(0, Vb.E)()], pb = [(0, Vb.E)()], (0, Yb.i)(null, null, Lb, {
          kind: "field",
          name: "luminance",
          static: !1,
          private: !1,
          access: {
            has: bb => "luminance" in bb,
            get: bb => bb.luminance,
            set: (bb, Lb) => {
              bb.luminance = Lb
            }
          },
          metadata: Qb
        }, ob, jb), (0, Yb.i)(null, null, rb, {
          kind: "field",
          name: "turbidity",
          static: !1,
          private: !1,
          access: {
            has: bb => "turbidity" in bb,
            get: bb => bb.turbidity,
            set: (bb, Lb) => {
              bb.turbidity = Lb
            }
          },
          metadata: Qb
        }, Ib, Eb), (0, Yb.i)(null, null, mb, {
          kind: "field",
          name: "rayleigh",
          static: !1,
          private: !1,
          access: {
            has: bb => "rayleigh" in bb,
            get: bb => bb.rayleigh,
            set: (bb, Lb) => {
              bb.rayleigh = Lb
            }
          },
          metadata: Qb
        }, Ob, Bb), (0, Yb.i)(null, null, wb, {
          kind: "field",
          name: "mieCoefficient",
          static: !1,
          private: !1,
          access: {
            has: bb => "mieCoefficient" in bb,
            get: bb => bb.mieCoefficient,
            set: (bb, Lb) => {
              bb.mieCoefficient = Lb
            }
          },
          metadata: Qb
        }, hb, tb), (0, Yb.i)(null, null, lb, {
          kind: "field",
          name: "mieDirectionalG",
          static: !1,
          private: !1,
          access: {
            has: bb => "mieDirectionalG" in bb,
            get: bb => bb.mieDirectionalG,
            set: (bb, Lb) => {
              bb.mieDirectionalG = Lb
            }
          },
          metadata: Qb
        }, Cb, qb), (0, Yb.i)(null, null, Nb, {
          kind: "field",
          name: "distance",
          static: !1,
          private: !1,
          access: {
            has: bb => "distance" in bb,
            get: bb => bb.distance,
            set: (bb, Lb) => {
              bb.distance = Lb
            }
          },
          metadata: Qb
        }, ub, cb), (0, Yb.i)(null, null, sb, {
          kind: "field",
          name: "inclination",
          static: !1,
          private: !1,
          access: {
            has: bb => "inclination" in bb,
            get: bb => bb.inclination,
            set: (bb, Lb) => {
              bb.inclination = Lb
            }
          },
          metadata: Qb
        }, yb, Wb), (0, Yb.i)(null, null, xb, {
          kind: "field",
          name: "azimuth",
          static: !1,
          private: !1,
          access: {
            has: bb => "azimuth" in bb,
            get: bb => bb.azimuth,
            set: (bb, Lb) => {
              bb.azimuth = Lb
            }
          },
          metadata: Qb
        }, Db, Ub), (0, Yb.i)(null, null, zb, {
          kind: "field",
          name: "sunPosition",
          static: !1,
          private: !1,
          access: {
            has: bb => "sunPosition" in bb,
            get: bb => bb.sunPosition,
            set: (bb, Lb) => {
              bb.sunPosition = Lb
            }
          },
          metadata: Qb
        }, Zb, nb), (0, Yb.i)(null, null, Pb, {
          kind: "field",
          name: "useSunPosition",
          static: !1,
          private: !1,
          access: {
            has: bb => "useSunPosition" in bb,
            get: bb => bb.useSunPosition,
            set: (bb, Lb) => {
              bb.useSunPosition = Lb
            }
          },
          metadata: Qb
        }, vb, Rb), (0, Yb.i)(null, null, gb, {
          kind: "field",
          name: "cameraOffset",
          static: !1,
          private: !1,
          access: {
            has: bb => "cameraOffset" in bb,
            get: bb => bb.cameraOffset,
            set: (bb, Lb) => {
              bb.cameraOffset = Lb
            }
          },
          metadata: Qb
        }, db, bL), (0, Yb.i)(null, null, Jb, {
          kind: "field",
          name: "up",
          static: !1,
          private: !1,
          access: {
            has: bb => "up" in bb,
            get: bb => bb.up,
            set: (bb, Lb) => {
              bb.up = Lb
            }
          },
          metadata: Qb
        }, LL, QL), (0, Yb.i)(null, null, eb, {
          kind: "field",
          name: "dithering",
          static: !1,
          private: !1,
          access: {
            has: bb => "dithering" in bb,
            get: bb => bb.dithering,
            set: (bb, Lb) => {
              bb.dithering = Lb
            }
          },
          metadata: Qb
        }, YL, VL), (0, Yb.i)(null, null, Kb, {
          kind: "field",
          name: "rawHdrOutput",
          static: !1,
          private: !1,
          access: {
            has: bb => "rawHdrOutput" in bb,
            get: bb => bb.rawHdrOutput,
            set: (bb, Lb) => {
              bb.rawHdrOutput = Lb
            }
          },
          metadata: Qb
        }, HL, SL), (0, Yb.i)(null, null, pb, {
          kind: "field",
          name: "cloudiness",
          static: !1,
          private: !1,
          access: {
            has: bb => "cloudiness" in bb,
            get: bb => bb.cloudiness,
            set: (bb, Lb) => {
              bb.cloudiness = Lb
            }
          },
          metadata: Qb
        }, rL, fL), Qb && Object.defineProperty(bb, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Qb
        })
      })(), bb._ShaderLoader = new Xb.d((() => [Qb.e(690).then((() => Qb(68117))), Qb.e(683).then((() => Qb(68121)))]), (() => [Qb.e(707).then((() => Qb(68128))), Qb.e(701).then((() => Qb(68136)))])), bb
    })();
    (0, wb.e)("BABYLON.SkyMaterial", lb)
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);