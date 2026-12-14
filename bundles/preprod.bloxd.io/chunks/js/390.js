export const id = 390;
export const ids = [390];
export const modules = {
  65243: (pp, op, gp) => {
    gp.d(op, {
      d: () => zp
    });
    var Zp = gp(42451),
      Tp = gp(65251);
    class zp {
      constructor(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.maxDepth = gp, this.ugp = [], this._maxBlockCapacity = op || 64, this._selectionContent = new Zp.d(1024), this._creationFunc = pp
      }
      update(pp, op, gp) {
        Tp.d._CreateBlocks(pp, op, gp, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
      }
      Vgp(pp) {
        for (let op = 0; op < this.blocks.length; op++) {
          this.blocks[op].addEntry(pp)
        }
      }
      fgp(pp) {
        for (let op = 0; op < this.blocks.length; op++) {
          this.blocks[op].removeEntry(pp)
        }
      }
      select(pp, op) {
        this._selectionContent.reset();
        for (let gp = 0; gp < this.blocks.length; gp++) {
          this.blocks[gp].select(pp, this._selectionContent, op)
        }
        return op ? this._selectionContent.concat(this.ugp) : this._selectionContent.concatWithNoDuplicate(this.ugp), this._selectionContent
      }
      intersects(pp, op, gp) {
        this._selectionContent.reset();
        for (let Zp = 0; Zp < this.blocks.length; Zp++) {
          this.blocks[Zp].intersects(pp, op, this._selectionContent, gp)
        }
        return gp ? this._selectionContent.concat(this.ugp) : this._selectionContent.concatWithNoDuplicate(this.ugp), this._selectionContent
      }
      intersectsRay(pp) {
        this._selectionContent.reset();
        for (let op = 0; op < this.blocks.length; op++) {
          this.blocks[op].intersectsRay(pp, this._selectionContent)
        }
        return this._selectionContent.concatWithNoDuplicate(this.ugp), this._selectionContent
      }
    }
    zp.CreationFuncForMeshes = (pp, op) => {
      const gp = pp.sK();
      !pp.isBlocked && gp.boundingBox.intersectsMinMax(op.Bgp, op.agp) && op.entries.push(pp)
    }, zp.CreationFuncForSubMeshes = (pp, op) => {
      pp.sK().boundingBox.intersectsMinMax(op.Bgp, op.agp) && op.entries.push(pp)
    }
  },
  65251: (pp, op, gp) => {
    gp.d(op, {
      d: () => zp
    });
    var Zp = gp(42311),
      Tp = gp(42678);
    class zp {
      constructor(pp, op, gp, Zp, Tp, zp) {
        this.entries = [], this.Ygp = new Array, this._capacity = gp, this._depth = Zp, this._maxDepth = Tp, this._creationFunc = zp, this._minPoint = pp, this._maxPoint = op, this.Ygp.push(pp.clone()), this.Ygp.push(op.clone()), this.Ygp.push(pp.clone()), this.Ygp[2].x = op.x, this.Ygp.push(pp.clone()), this.Ygp[3].y = op.y, this.Ygp.push(pp.clone()), this.Ygp[4].z = op.z, this.Ygp.push(op.clone()), this.Ygp[5].z = pp.z, this.Ygp.push(op.clone()), this.Ygp[6].x = pp.x, this.Ygp.push(op.clone()), this.Ygp[7].y = pp.y
      }
      get capacity() {
        return this._capacity
      }
      get Bgp() {
        return this._minPoint
      }
      get agp() {
        return this._maxPoint
      }
      addEntry(pp) {
        if (this.blocks)
          for (let op = 0; op < this.blocks.length; op++) {
            this.blocks[op].addEntry(pp)
          } else this._creationFunc(pp, this), this.entries.length > this.capacity && this._depth < this._maxDepth && this.createInnerBlocks()
      }
      removeEntry(pp) {
        if (this.blocks) {
          for (let op = 0; op < this.blocks.length; op++) {
            this.blocks[op].removeEntry(pp)
          }
          return
        }
        const op = this.entries.indexOf(pp);
        op > -1 && this.entries.splice(op, 1)
      }
      addEntries(pp) {
        for (let op = 0; op < pp.length; op++) {
          const gp = pp[op];
          this.addEntry(gp)
        }
      }
      select(pp, op, gp) {
        if (Tp.c.IsInFrustum(this.Ygp, pp)) {
          if (this.blocks) {
            for (let Zp = 0; Zp < this.blocks.length; Zp++) {
              this.blocks[Zp].select(pp, op, gp)
            }
            return
          }
          gp ? op.concat(this.entries) : op.concatWithNoDuplicate(this.entries)
        }
      }
      intersects(pp, op, gp, Zp) {
        if (Tp.c.IntersectsSphere(this._minPoint, this._maxPoint, pp, op)) {
          if (this.blocks) {
            for (let Tp = 0; Tp < this.blocks.length; Tp++) {
              this.blocks[Tp].intersects(pp, op, gp, Zp)
            }
            return
          }
          Zp ? gp.concat(this.entries) : gp.concatWithNoDuplicate(this.entries)
        }
      }
      intersectsRay(pp, op) {
        if (pp.intersectsBoxMinMax(this._minPoint, this._maxPoint)) {
          if (this.blocks) {
            for (let gp = 0; gp < this.blocks.length; gp++) {
              this.blocks[gp].intersectsRay(pp, op)
            }
            return
          }
          op.concatWithNoDuplicate(this.entries)
        }
      }
      createInnerBlocks() {
        zp._CreateBlocks(this._minPoint, this._maxPoint, this.entries, this._capacity, this._depth, this._maxDepth, this, this._creationFunc), this.entries.splice(0)
      }
      static _CreateBlocks(pp, op, gp, Tp, Op, Dp, ap, Bp) {
        ap.blocks = new Array;
        const Ip = new Zp.r((op.x - pp.x) / 2, (op.y - pp.y) / 2, (op.z - pp.z) / 2);
        for (let Zp = 0; Zp < 2; Zp++)
          for (let op = 0; op < 2; op++)
            for (let lp = 0; lp < 2; lp++) {
              const bp = pp.add(Ip.multiplyByFloats(Zp, op, lp)),
                jp = pp.add(Ip.multiplyByFloats(Zp + 1, op + 1, lp + 1)),
                qp = new zp(bp, jp, Tp, Op + 1, Dp, Bp);
              qp.addEntries(gp), ap.blocks.push(qp)
            }
      }
    }
  },
  65253: (pp, op, gp) => {
    gp.d(op, {
      d: () => Ip
    });
    var Zp = gp(42432),
      Tp = gp(42311),
      zp = gp(42789),
      Op = gp(65200),
      Dp = gp(42514),
      ap = gp(42145),
      Bp = gp(65243);
    class Ip {
      constructor(pp) {
        this.name = Dp.b.NAME_OCTREE, this.checksIsEnabled = !0, this._tempRay = new Op.x(Tp.r.Zero(), new Tp.r(1, 1, 1)), (pp = pp || ap.c.LastCreatedScene) && (this.ip = pp, this.ip.getActiveMeshCandidates = () => this.getActiveMeshCandidates(), this.ip.getActiveSubMeshCandidates = pp => this.getActiveSubMeshCandidates(pp), this.ip.getCollidingSubMeshCandidates = (pp, op) => this.getCollidingSubMeshCandidates(pp, op), this.ip.getIntersectingSubMeshCandidates = (pp, op) => this.getIntersectingSubMeshCandidates(pp, op))
      }
      register() {
        this.ip.onMeshRemovedObservable.add((pp => {
          const op = this.ip.selectionOctree;
          if (void 0 !== op && null !== op) {
            const gp = op.ugp.indexOf(pp); - 1 !== gp && op.ugp.splice(gp, 1)
          }
        })), this.ip.onMeshImportedObservable.add((pp => {
          const op = this.ip.selectionOctree;
          void 0 !== op && null !== op && op.Vgp(pp)
        }))
      }
      getActiveMeshCandidates() {
        return this.ip.gZp?.select(this.ip.frustumPlanes) || this.ip._getDefaultMeshCandidates()
      }
      getActiveSubMeshCandidates(pp) {
        if (pp._submeshesOctree && pp.useOctreeForRenderingSelection) {
          return pp._submeshesOctree.select(this.ip.frustumPlanes)
        }
        return this.ip._getDefaultSubMeshCandidates(pp)
      }
      getIntersectingSubMeshCandidates(pp, op) {
        if (pp._submeshesOctree && pp.useOctreeForPicking) {
          Op.x.TransformToRef(op, pp.getWorldMatrix(), this._tempRay);
          return pp._submeshesOctree.intersectsRay(this._tempRay)
        }
        return this.ip._getDefaultSubMeshCandidates(pp)
      }
      getCollidingSubMeshCandidates(pp, op) {
        if (pp._submeshesOctree && pp.useOctreeForCollisions) {
          const gp = op._velocityWorldLength + Math.max(op._radius.x, op._radius.y, op._radius.z);
          return pp._submeshesOctree.intersects(op._basePointWorld, gp)
        }
        return this.ip._getDefaultSubMeshCandidates(pp)
      }
      rebuild() {}
      dispose() {}
    }
    let lp = !1;
    lp || (lp = !0, Zp.f.prototype.createOrUpdateSelectionOctree = function() {
      let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2,
        gp = this._getComponent(Dp.b.NAME_OCTREE);
      gp || (gp = new Ip(this), this.RP(gp)), this.gZp || (this.gZp = new Bp.d(Bp.d.CreationFuncForMeshes, pp, op));
      const Zp = this.getWorldExtends();
      return this.gZp.update(Zp.min, Zp.max, this.meshes), this.gZp
    }, Object.defineProperty(Zp.f.prototype, "selectionOctree", {
      get: function() {
        return this.gZp
      },
      enumerable: !0,
      configurable: !0
    }), zp.d.prototype.createOrUpdateSubmeshesOctree = function() {
      let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
      const gp = this.rK();
      let Zp = gp._getComponent(Dp.b.NAME_OCTREE);
      Zp || (Zp = new Ip(gp), gp.RP(Zp)), this._submeshesOctree || (this._submeshesOctree = new Bp.d(Bp.d.CreationFuncForSubMeshes, pp, op)), this.computeWorldMatrix(!0);
      const Tp = this.sK().boundingBox;
      return this._submeshesOctree.update(Tp.minimumWorld, Tp.maximumWorld, this.Ey), this._submeshesOctree
    })
  },
  65200: (pp, op, gp) => {
    gp.d(op, {
      c: () => Lp,
      e: () => Cp,
      g: () => qp,
      h: () => jp,
      l: () => sp,
      n: () => yp,
      p: () => Rp,
      r: () => Ap,
      u: () => Fp,
      x: () => lp
    });
    var Zp = gp(42319),
      Tp = gp(42311),
      zp = gp(42328),
      Op = gp(42663),
      Dp = gp(42479),
      ap = gp(42145),
      Bp = gp(42533);
    const Ip = {
      internalPickerForMesh: void 0
    };
    class lp {
      constructor(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Number.MAX_VALUE,
          Tp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Zp.d;
        this.origin = pp, this.direction = op, this.length = gp, this.epsilon = Tp
      }
      clone() {
        return new lp(this.origin.clone(), this.direction.clone(), this.length)
      }
      intersectsBoxMinMax(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const Zp = lp._TmpVector3[0].lgp(pp.x - gp, pp.y - gp, pp.z - gp),
          Tp = lp._TmpVector3[1].lgp(op.x + gp, op.y + gp, op.z + gp);
        let zp, Op, Dp, ap, Bp = 0,
          Ip = Number.MAX_VALUE;
        if (Math.abs(this.direction.x) < 1e-7) {
          if (this.origin.x < Zp.x || this.origin.x > Tp.x) return !1
        } else if (zp = 1 / this.direction.x, Op = (Zp.x - this.origin.x) * zp, Dp = (Tp.x - this.origin.x) * zp, Dp === -1 / 0 && (Dp = 1 / 0), Op > Dp && (ap = Op, Op = Dp, Dp = ap), Bp = Math.max(Op, Bp), Ip = Math.min(Dp, Ip), Bp > Ip) return !1;
        if (Math.abs(this.direction.y) < 1e-7) {
          if (this.origin.y < Zp.y || this.origin.y > Tp.y) return !1
        } else if (zp = 1 / this.direction.y, Op = (Zp.y - this.origin.y) * zp, Dp = (Tp.y - this.origin.y) * zp, Dp === -1 / 0 && (Dp = 1 / 0), Op > Dp && (ap = Op, Op = Dp, Dp = ap), Bp = Math.max(Op, Bp), Ip = Math.min(Dp, Ip), Bp > Ip) return !1;
        if (Math.abs(this.direction.z) < 1e-7) {
          if (this.origin.z < Zp.z || this.origin.z > Tp.z) return !1
        } else if (zp = 1 / this.direction.z, Op = (Zp.z - this.origin.z) * zp, Dp = (Tp.z - this.origin.z) * zp, Dp === -1 / 0 && (Dp = 1 / 0), Op > Dp && (ap = Op, Op = Dp, Dp = ap), Bp = Math.max(Op, Bp), Ip = Math.min(Dp, Ip), Bp > Ip) return !1;
        return !0
      }
      intersectsBox(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.intersectsBoxMinMax(pp.minimum, pp.maximum, op)
      }
      intersectsSphere(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const gp = pp.center.x - this.origin.x,
          Zp = pp.center.y - this.origin.y,
          Tp = pp.center.z - this.origin.z,
          zp = gp * gp + Zp * Zp + Tp * Tp,
          Op = pp.radius + op,
          Dp = Op * Op;
        if (zp <= Dp) return !0;
        const ap = gp * this.direction.x + Zp * this.direction.y + Tp * this.direction.z;
        if (ap < 0) return !1;
        return zp - ap * ap <= Dp
      }
      intersectsTriangle(pp, op, gp) {
        const Zp = lp._TmpVector3[0],
          zp = lp._TmpVector3[1],
          Dp = lp._TmpVector3[2],
          ap = lp._TmpVector3[3],
          Bp = lp._TmpVector3[4];
        op.subtractToRef(pp, Zp), gp.subtractToRef(pp, zp), Tp.r.CrossToRef(this.direction, zp, Dp);
        const Ip = Tp.r.Dot(Zp, Dp);
        if (0 === Ip) return null;
        const bp = 1 / Ip;
        this.origin.subtractToRef(pp, ap);
        const jp = Tp.r.Dot(ap, Dp) * bp;
        if (jp < -this.epsilon || jp > 1 + this.epsilon) return null;
        Tp.r.CrossToRef(ap, Zp, Bp);
        const qp = Tp.r.Dot(this.direction, Bp) * bp;
        if (qp < -this.epsilon || jp + qp > 1 + this.epsilon) return null;
        const Cp = Tp.r.Dot(zp, Bp) * bp;
        return Cp > this.length || Cp < 0 ? null : new Op.d(1 - jp - qp, jp, Cp)
      }
      intersectsPlane(pp) {
        let op;
        const gp = Tp.r.Dot(pp.normal, this.direction);
        if (Math.abs(gp) < 9.99999997475243e-7) return null;
        {
          const Zp = Tp.r.Dot(pp.normal, this.origin);
          return op = (-pp.d - Zp) / gp, op < 0 ? op < -9.99999997475243e-7 ? null : 0 : op
        }
      }
      intersectsAxis(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        switch (pp) {
          case "y": {
            const pp = (this.origin.y - op) / this.direction.y;
            return pp > 0 ? null : new Tp.r(this.origin.x + this.direction.x * -pp, op, this.origin.z + this.direction.z * -pp)
          }
          case "x": {
            const pp = (this.origin.x - op) / this.direction.x;
            return pp > 0 ? null : new Tp.r(op, this.origin.y + this.direction.y * -pp, this.origin.z + this.direction.z * -pp)
          }
          case "z": {
            const pp = (this.origin.z - op) / this.direction.z;
            return pp > 0 ? null : new Tp.r(this.origin.x + this.direction.x * -pp, this.origin.y + this.direction.y * -pp, op)
          }
          default:
            return null
        }
      }
      vZp(pp, op, gp) {
        let Zp = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          zp = arguments.length > 4 ? arguments[4] : void 0,
          Op = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const Dp = Tp.l.Matrix[0];
        return pp.getWorldMatrix().invertToRef(Dp), this._tmpRay ? lp.TransformToRef(this, Dp, this._tmpRay) : this._tmpRay = lp.Transform(this, Dp), pp.intersects(this._tmpRay, op, gp, Zp, zp, Op)
      }
      intersectsMeshes(pp, op, gp) {
        gp ? gp.length = 0 : gp = [];
        for (let Zp = 0; Zp < pp.length; Zp++) {
          const Tp = this.vZp(pp[Zp], op);
          Tp.hit && gp.push(Tp)
        }
        return gp.sort(this._comparePickingInfo), gp
      }
      _comparePickingInfo(pp, op) {
        return pp.distance < op.distance ? -1 : pp.distance > op.distance ? 1 : 0
      }
      intersectionSegment(pp, op, gp) {
        const Zp = this.origin,
          zp = Tp.l.Gy[0],
          Op = Tp.l.Gy[1],
          Dp = Tp.l.Gy[2],
          ap = Tp.l.Gy[3];
        op.subtractToRef(pp, zp), this.direction.scaleToRef(lp._Rayl, Dp), Zp.addToRef(Dp, Op), pp.subtractToRef(Zp, ap);
        const Bp = Tp.r.Dot(zp, zp),
          Ip = Tp.r.Dot(zp, Dp),
          bp = Tp.r.Dot(Dp, Dp),
          jp = Tp.r.Dot(zp, ap),
          qp = Tp.r.Dot(Dp, ap),
          Cp = Bp * bp - Ip * Ip;
        let ip, Up, rp = Cp,
          dp = Cp;
        Cp < lp._Smallnum ? (ip = 0, rp = 1, Up = qp, dp = bp) : (ip = Ip * qp - bp * jp, Up = Bp * qp - Ip * jp, ip < 0 ? (ip = 0, Up = qp, dp = bp) : ip > rp && (ip = rp, Up = qp + Ip, dp = bp)), Up < 0 ? (Up = 0, -jp < 0 ? ip = 0 : -jp > Bp ? ip = rp : (ip = -jp, rp = Bp)) : Up > dp && (Up = dp, -jp + Ip < 0 ? ip = 0 : -jp + Ip > Bp ? ip = rp : (ip = -jp + Ip, rp = Bp));
        const Vp = Math.abs(ip) < lp._Smallnum ? 0 : ip / rp,
          vp = Math.abs(Up) < lp._Smallnum ? 0 : Up / dp,
          Sp = Tp.l.Gy[4];
        Dp.scaleToRef(vp, Sp);
        const Rp = Tp.l.Gy[5];
        zp.scaleToRef(Vp, Rp), Rp.addInPlace(ap);
        const Fp = Tp.l.Gy[6];
        Rp.subtractToRef(Sp, Fp);
        return vp > 0 && vp <= this.length && Fp.lengthSquared() < gp * gp ? Rp.length() : -1
      }
      update(pp, op, gp, Zp, zp, Op, Dp) {
        if (arguments.length > 7 && void 0 !== arguments[7] && arguments[7]) {
          lp._RayDistant || (lp._RayDistant = lp.Zero()), lp._RayDistant.unprojectRayToRef(pp, op, gp, Zp, Tp.c.IdentityReadOnly, Op, Dp);
          const ap = Tp.l.Matrix[0];
          zp.invertToRef(ap), lp.TransformToRef(lp._RayDistant, ap, this)
        } else this.unprojectRayToRef(pp, op, gp, Zp, zp, Op, Dp);
        return this
      }
      static Zero() {
        return new lp(Tp.r.Zero(), Tp.r.Zero())
      }
      static CreateNew(pp, op, gp, Zp, Tp, zp, Op) {
        return lp.Zero().update(pp, op, gp, Zp, Tp, zp, Op)
      }
      static CreateNewFromTo(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Tp.c.IdentityReadOnly;
        const Zp = new lp(new Tp.r(0, 0, 0), new Tp.r(0, 0, 0));
        return lp.CreateFromToToRef(pp, op, Zp, gp)
      }
      static CreateFromToToRef(pp, op, gp) {
        let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Tp.c.IdentityReadOnly;
        gp.origin.Ix(pp);
        const zp = op.subtractToRef(pp, gp.direction),
          Op = Math.sqrt(zp.x * zp.x + zp.y * zp.y + zp.z * zp.z);
        return gp.length = Op, gp.direction.normalize(), lp.TransformToRef(gp, Zp, gp)
      }
      static Transform(pp, op) {
        const gp = new lp(new Tp.r(0, 0, 0), new Tp.r(0, 0, 0));
        return lp.TransformToRef(pp, op, gp), gp
      }
      static TransformToRef(pp, op, gp) {
        Tp.r.TransformCoordinatesToRef(pp.origin, op, gp.origin), Tp.r.TransformNormalToRef(pp.direction, op, gp.direction), gp.length = pp.length, gp.epsilon = pp.epsilon;
        const Zp = gp.direction,
          zp = Zp.length();
        if (0 !== zp && 1 !== zp) {
          const pp = 1 / zp;
          Zp.x *= pp, Zp.y *= pp, Zp.z *= pp, gp.length *= zp
        }
        return gp
      }
      unprojectRayToRef(pp, op, gp, Zp, zp, Op, Dp) {
        const Bp = Tp.l.Matrix[0];
        zp.multiplyToRef(Op, Bp), Bp.multiplyToRef(Dp, Bp), Bp.invert();
        const Ip = ap.c.LastCreatedEngine,
          lp = Tp.l.Gy[0];
        lp.x = pp / gp * 2 - 1, lp.y = -(op / Zp * 2 - 1), lp.z = Ip?.Bx ? 1 : Ip?.isNDCHalfZRange ? 0 : -1;
        const bp = Tp.l.Gy[1].lgp(lp.x, lp.y, 1 - 1e-8),
          jp = Tp.l.Gy[2],
          qp = Tp.l.Gy[3];
        Tp.r.TransformCoordinatesToRef(lp, Bp, jp), Tp.r.TransformCoordinatesToRef(bp, Bp, qp), this.origin.Ix(jp), qp.subtractToRef(jp, this.direction), this.direction.normalize()
      }
    }

    function bp(pp, op, gp, Zp, Tp) {
      let zp = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const Op = lp.Zero();
      return jp(pp, op, gp, Zp, Op, Tp, zp), Op
    }

    function jp(pp, op, gp, Zp, zp, Op) {
      let Dp = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        ap = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      const Bp = pp.kU();
      if (!Op && !(Op = pp.activeCamera) && !(Op = pp.cameraToUseForPointers)) return pp;
      const Ip = Op.viewport,
        lp = Bp.getRenderHeight(),
        {
          x: bp,
          y: jp,
          width: qp,
          height: Cp
        } = Ip.toGlobal(Bp.getRenderWidth(), lp),
        ip = 1 / Bp.getHardwareScalingLevel();
      return op = op * ip - bp, gp = gp * ip - (lp - jp - Cp), zp.update(op, gp, qp, Cp, Zp || Tp.c.IdentityReadOnly, Dp ? Tp.c.IdentityReadOnly : Op.getViewMatrix(), Op.getProjectionMatrix(), ap), pp
    }

    function qp(pp, op, gp, Zp) {
      const Tp = lp.Zero();
      return Cp(pp, op, gp, Tp, Zp), Tp
    }

    function Cp(pp, op, gp, Zp, zp) {
      if (!Dp.d) return pp;
      const Op = pp.kU();
      if (!zp && !(zp = pp.activeCamera) && !(zp = pp.cameraToUseForPointers)) throw new Error("Active camera not set");
      const ap = zp.viewport,
        Bp = Op.getRenderHeight(),
        {
          x: Ip,
          y: lp,
          width: bp,
          height: jp
        } = ap.toGlobal(Op.getRenderWidth(), Bp),
        qp = Tp.c.Identity(),
        Cp = 1 / Op.getHardwareScalingLevel();
      return op = op * Cp - Ip, gp = gp * Cp - (Bp - lp - jp), Zp.update(op, gp, bp, jp, qp, qp, zp.getProjectionMatrix()), pp
    }

    function ip(pp, op, gp, Zp, Tp, zp, Op, Dp) {
      return Up(pp, gp, Zp, op(Zp, gp.enableDistantPicking), Tp, zp, Op, Dp)
    }

    function Up(pp, op, gp, Zp, Tp, zp, Op, Dp) {
      const ap = op.intersects(Zp, Tp, Op, zp, gp, Dp);
      return ap && ap.hit ? !Tp && null != pp && ap.distance >= pp.distance ? null : ap : null
    }

    function rp(pp, op) {
      return "InstancedLinesMesh" === pp || "LinesMesh" === pp ? op.intersectionThreshold : 0
    }

    function dp(pp) {
      const op = pp.getClassName();
      if ("GreasedLineMesh" === op) return {
        rawBoundingInfo: null,
        intersectionThreshold: 0
      };
      const gp = pp.rawBoundingInfo;
      return {
        rawBoundingInfo: gp,
        intersectionThreshold: gp ? rp(op, pp) : 0
      }
    }

    function Vp(pp, op, gp, Zp, Tp) {
      const zp = pp(gp, op.enableDistantPicking);
      return zp.intersectsSphere(Zp.zZp, Tp) && zp.intersectsBox(Zp.boundingBox, Tp) ? zp : null
    }

    function vp(pp, op, gp, Zp, zp, Op) {
      let ap = null;
      const Bp = !!(pp.activeCameras && pp.activeCameras.length > 1 && pp.cameraToUseForPointers !== pp.activeCamera),
        lp = pp.cameraToUseForPointers || pp.activeCamera,
        bp = Ip.internalPickerForMesh || ip,
        jp = bp === ip;
      for (let Dp = 0; Dp < pp.meshes.length; Dp++) {
        const Ip = pp.meshes[Dp];
        if (gp) {
          if (!gp(Ip, -1)) continue
        } else if (!Ip.isEnabled() || !Ip.isVisible || !Ip.rG) continue;
        const qp = Bp && Ip.isWorldMatrixCameraDependent(),
          Cp = Ip.computeWorldMatrix(qp, lp);
        if (Ip.hasThinInstances && Ip.hZp) {
          const pp = bp(ap, op, Ip, Cp, !0, !0, Op);
          if (pp) {
            if (zp) return pp;
            const {
              rawBoundingInfo: Dp,
              intersectionThreshold: Bp
            } = dp(Ip), lp = Ip._thinInstanceDataStorage.matrixData;
            if (lp) {
              const pp = Tp.l.Matrix[0],
                qp = Tp.l.Matrix[1],
                ip = Math.min(Ip.eZp, lp.length >> 4);
              for (let rp = 0; rp < ip; rp++) {
                if (gp && !gp(Ip, rp)) continue;
                Tp.c.FromArrayToRef(lp, rp << 4, pp), pp.multiplyToRef(Cp, qp);
                const ip = jp && Dp ? Vp(op, Ip, qp, Dp, Bp) : null;
                if (jp && Dp && !ip) continue;
                const dp = jp && ip ? Up(ap, Ip, qp, ip, Zp, zp, Op, !0) : bp(ap, op, Ip, qp, Zp, zp, Op, !0);
                if (dp && (ap = dp, ap.thinInstanceIndex = rp, Zp)) return ap
              }
            }
          }
        } else {
          const pp = bp(ap, op, Ip, Cp, Zp, zp, Op);
          if (pp && (ap = pp, Zp)) return ap
        }
      }
      return ap || new Dp.d
    }

    function Sp(pp, op, gp, Zp) {
      if (!Dp.d) return null;
      const zp = [],
        Op = !!(pp.activeCameras && pp.activeCameras.length > 1 && pp.cameraToUseForPointers !== pp.activeCamera),
        ap = pp.cameraToUseForPointers || pp.activeCamera,
        Bp = Ip.internalPickerForMesh || ip,
        lp = Bp === ip;
      for (let Dp = 0; Dp < pp.meshes.length; Dp++) {
        const Ip = pp.meshes[Dp];
        if (gp) {
          if (!gp(Ip, -1)) continue
        } else if (!Ip.isEnabled() || !Ip.isVisible || !Ip.rG) continue;
        const bp = Op && Ip.isWorldMatrixCameraDependent(),
          jp = Ip.computeWorldMatrix(bp, ap);
        if (Ip.hasThinInstances && Ip.hZp) {
          if (Bp(null, op, Ip, jp, !0, !0, Zp)) {
            const {
              rawBoundingInfo: pp,
              intersectionThreshold: Op
            } = dp(Ip), Dp = Ip._thinInstanceDataStorage.matrixData;
            if (Dp) {
              const ap = Tp.l.Matrix[0],
                bp = Tp.l.Matrix[1],
                qp = Math.min(Ip.eZp, Dp.length >> 4);
              for (let Cp = 0; Cp < qp; Cp++) {
                if (gp && !gp(Ip, Cp)) continue;
                Tp.c.FromArrayToRef(Dp, Cp << 4, ap), ap.multiplyToRef(jp, bp);
                const qp = lp && pp ? Vp(op, Ip, bp, pp, Op) : null;
                if (lp && pp && !qp) continue;
                const ip = lp && qp ? Up(null, Ip, bp, qp, !1, !1, Zp, !0) : Bp(null, op, Ip, bp, !1, !1, Zp, !0);
                ip && (ip.thinInstanceIndex = Cp, zp.push(ip))
              }
            }
          }
        } else {
          const pp = Bp(null, op, Ip, jp, !1, !1, Zp);
          pp && zp.push(pp)
        }
      }
      return zp
    }

    function Rp(pp, op, gp, Zp, zp, Op) {
      if (!Dp.d) return null;
      const ap = vp(pp, (Zp => (pp._tempPickingRay || (pp._tempPickingRay = lp.Zero()), jp(pp, op, gp, Zp, pp._tempPickingRay, Op || null), pp._tempPickingRay)), Zp, zp, !0);
      return ap && (ap.ray = bp(pp, op, gp, Tp.c.Identity(), Op || null)), ap
    }

    function Fp(pp, op, gp, Zp, zp, Op, Dp) {
      const ap = vp(pp, ((Zp, Tp) => (pp._tempPickingRay || (pp._tempPickingRay = lp.Zero()), jp(pp, op, gp, Zp, pp._tempPickingRay, Op || null, !1, Tp), pp._tempPickingRay)), Zp, zp, !1, Dp);
      return ap && (ap.ray = bp(pp, op, gp, Tp.c.Identity(), Op || null)), ap
    }

    function Ap(pp, op, gp, Zp, zp) {
      const Op = vp(pp, (gp => (pp._pickWithRayInverseMatrix || (pp._pickWithRayInverseMatrix = Tp.c.Identity()), gp.invertToRef(pp._pickWithRayInverseMatrix), pp._cachedRayForTransform || (pp._cachedRayForTransform = lp.Zero()), lp.TransformToRef(op, pp._pickWithRayInverseMatrix, pp._cachedRayForTransform), pp._cachedRayForTransform)), gp, Zp, !1, zp);
      return Op && (Op.ray = op), Op
    }

    function yp(pp, op, gp, Zp, Tp, zp) {
      return Sp(pp, (Zp => bp(pp, op, gp, Zp, Tp || null)), Zp, zp)
    }

    function sp(pp, op, gp, Zp) {
      return Sp(pp, (gp => (pp._pickWithRayInverseMatrix || (pp._pickWithRayInverseMatrix = Tp.c.Identity()), gp.invertToRef(pp._pickWithRayInverseMatrix), pp._cachedRayForTransform || (pp._cachedRayForTransform = lp.Zero()), lp.TransformToRef(op, pp._pickWithRayInverseMatrix, pp._cachedRayForTransform), pp._cachedRayForTransform)), gp, Zp)
    }

    function Jp(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        Zp = arguments.length > 3 ? arguments[3] : void 0,
        zp = arguments.length > 4 ? arguments[4] : void 0;
      Zp || (Zp = pp.getWorldMatrix()), op.length = gp, zp ? op.origin.Ix(zp) : op.origin.Ix(pp.position);
      const Op = Tp.l.Gy[2];
      Op.set(0, 0, pp._scene.useRightHandedSystem ? -1 : 1);
      const Dp = Tp.l.Gy[3];
      return Tp.r.TransformNormalToRef(Op, Zp, Dp), Tp.r.NormalizeToRef(Dp, op.direction), op
    }

    function Lp(pp, op) {
      op && (op.prototype.getForwardRay = function() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 100,
          op = arguments.length > 1 ? arguments[1] : void 0,
          gp = arguments.length > 2 ? arguments[2] : void 0;
        return Jp(this, new lp(Tp.r.Zero(), Tp.r.Zero(), pp), pp, op, gp)
      }, op.prototype.getForwardRayToRef = function(pp) {
        return Jp(this, pp, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100, arguments.length > 2 ? arguments[2] : void 0, arguments.length > 3 ? arguments[3] : void 0)
      }), pp && (Bp.b._IsPickingAvailable = !0, pp.prototype.createPickingRay = function(pp, op, gp, Zp) {
        return bp(this, pp, op, gp, Zp, arguments.length > 4 && void 0 !== arguments[4] && arguments[4])
      })
    }
    lp._TmpVector3 = (0, zp.c)(6, Tp.r.Zero), lp._RayDistant = lp.Zero(), lp._Smallnum = 1e-8, lp._Rayl = 1e9
  },
  65195: (pp, op, gp) => {
    gp.d(op, {
      b: () => zp.x
    });
    var Zp = gp(42432),
      Tp = gp(42576),
      zp = gp(65200);
    let Op = !1;
    Op || (Op = !0, (0, zp.c)(Zp.f, Tp.c), Zp.f.prototype.createPickingRayToRef = function(pp, op, gp, Zp, Tp) {
      let Op = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Dp = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, zp.h)(this, pp, op, gp, Zp, Tp, Op, Dp)
    }, Zp.f.prototype.createPickingRayInCameraSpace = function(pp, op, gp) {
      return (0, zp.g)(this, pp, op, gp)
    }, Zp.f.prototype.createPickingRayInCameraSpaceToRef = function(pp, op, gp, Zp) {
      return (0, zp.e)(this, pp, op, gp, Zp)
    }, Zp.f.prototype.pickWithBoundingInfo = function(pp, op, gp, Zp, Tp) {
      return (0, zp.p)(this, pp, op, gp, Zp, Tp)
    }, Zp.f.prototype.hb = function(pp, op, gp, Zp, Tp, Op) {
      let Dp = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, zp.u)(this, pp, op, gp, Zp, Tp, Op, Dp)
    }, Zp.f.prototype.pickWithRay = function(pp, op, gp, Zp) {
      return (0, zp.r)(this, pp, op, gp, Zp)
    }, Zp.f.prototype.multiPick = function(pp, op, gp, Zp, Tp) {
      return (0, zp.n)(this, pp, op, gp, Zp, Tp)
    }, Zp.f.prototype.multiPickWithRay = function(pp, op, gp) {
      return (0, zp.l)(this, pp, op, gp)
    })
  },
  65239: (pp, op, gp) => {
    gp.d(op, {
      d: () => Zp
    });
    class Zp {}
    Zp.AUTOSAMPLERSUFFIX = "Sampler", Zp.DISABLEUA = "#define DISABLE_UNIFORMITY_ANALYSIS", Zp.ALPHA_DISABLE = 0, Zp.ALPHA_ADD = 1, Zp.ALPHA_COMBINE = 2, Zp.ALPHA_SUBTRACT = 3, Zp.ALPHA_MULTIPLY = 4, Zp.ALPHA_MAXIMIZED = 5, Zp.ALPHA_ONEONE = 6, Zp.ALPHA_PREMULTIPLIED = 7, Zp.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, Zp.ALPHA_INTERPOLATE = 9, Zp.ALPHA_SCREENMODE = 10, Zp.ALPHA_ONEONE_ONEONE = 11, Zp.ALPHA_ALPHATOCOLOR = 12, Zp.ALPHA_REVERSEONEMINUS = 13, Zp.ALPHA_SRC_DSTONEMINUSSRCALPHA = 14, Zp.ALPHA_ONEONE_ONEZERO = 15, Zp.ALPHA_EXCLUSION = 16, Zp.ALPHA_LAYER_ACCUMULATE = 17, Zp.ALPHA_MIN = 18, Zp.ALPHA_MAX = 19, Zp.ALPHA_DUAL_SRC0_ADD_SRC1xDST = 20, Zp.ALPHA_REPLACE_COLOR = 21, Zp.ALPHA_EQUATION_ADD = 0, Zp.ALPHA_EQUATION_SUBSTRACT = 1, Zp.ALPHA_EQUATION_REVERSE_SUBTRACT = 2, Zp.ALPHA_EQUATION_MAX = 3, Zp.ALPHA_EQUATION_MIN = 4, Zp.ALPHA_EQUATION_DARKEN = 5, Zp.DELAYLOADSTATE_NONE = 0, Zp.DELAYLOADSTATE_LOADED = 1, Zp.DELAYLOADSTATE_LOADING = 2, Zp.DELAYLOADSTATE_NOTLOADED = 4, Zp.NEVER = 512, Zp.ALWAYS = 519, Zp.LESS = 513, Zp.EQUAL = 514, Zp.LEQUAL = 515, Zp.GREATER = 516, Zp.GEQUAL = 518, Zp.NOTEQUAL = 517, Zp.KEEP = 7680, Zp.ZERO = 0, Zp.REPLACE = 7681, Zp.INCR = 7682, Zp.DECR = 7683, Zp.INVERT = 5386, Zp.INCR_WRAP = 34055, Zp.DECR_WRAP = 34056, Zp.TEXTURE_CLAMP_ADDRESSMODE = 0, Zp.TEXTURE_WRAP_ADDRESSMODE = 1, Zp.TEXTURE_MIRROR_ADDRESSMODE = 2, Zp.TEXTURE_REPETITION_NONE = 0, Zp.TEXTURE_REPETITION_NOISE_BLEND = 1, Zp.TEXTURE_REPETITION_HEX_TILING = 2, Zp.TEXTURE_REPETITION_TILE_RANDOMIZATION = 3, Zp.TEXTURE_REPETITION_VORONOI_BOMBING = 4, Zp.TEXTURE_CREATIONFLAG_STORAGE = 1, Zp.TEXTUREFORMAT_ALPHA = 0, Zp.TEXTUREFORMAT_LUMINANCE = 1, Zp.TEXTUREFORMAT_LUMINANCE_ALPHA = 2, Zp.TEXTUREFORMAT_RGB = 4, Zp.TEXTUREFORMAT_RGBA = 5, Zp.TEXTUREFORMAT_RED = 6, Zp.TEXTUREFORMAT_R = 6, Zp.TEXTUREFORMAT_R16_UNORM = 33322, Zp.TEXTUREFORMAT_RG16_UNORM = 33324, Zp.TEXTUREFORMAT_RGB16_UNORM = 32852, Zp.TEXTUREFORMAT_RGBA16_UNORM = 32859, Zp.TEXTUREFORMAT_R16_SNORM = 36760, Zp.TEXTUREFORMAT_RG16_SNORM = 36761, Zp.TEXTUREFORMAT_RGB16_SNORM = 36762, Zp.TEXTUREFORMAT_RGBA16_SNORM = 36763, Zp.TEXTUREFORMAT_RG = 7, Zp.TEXTUREFORMAT_RED_INTEGER = 8, Zp.TEXTUREFORMAT_R_INTEGER = 8, Zp.TEXTUREFORMAT_RG_INTEGER = 9, Zp.TEXTUREFORMAT_RGB_INTEGER = 10, Zp.TEXTUREFORMAT_RGBA_INTEGER = 11, Zp.TEXTUREFORMAT_BGRA = 12, Zp.TEXTUREFORMAT_DEPTH24_STENCIL8 = 13, Zp.TEXTUREFORMAT_DEPTH32_FLOAT = 14, Zp.TEXTUREFORMAT_DEPTH16 = 15, Zp.TEXTUREFORMAT_DEPTH24 = 16, Zp.TEXTUREFORMAT_DEPTH24UNORM_STENCIL8 = 17, Zp.TEXTUREFORMAT_DEPTH32FLOAT_STENCIL8 = 18, Zp.TEXTUREFORMAT_STENCIL8 = 19, Zp.TEXTUREFORMAT_UNDEFINED = 4294967295, Zp.TEXTUREFORMAT_COMPRESSED_RGBA_BPTC_UNORM = 36492, Zp.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_BPTC_UNORM = 36493, Zp.TEXTUREFORMAT_COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT = 36495, Zp.TEXTUREFORMAT_COMPRESSED_RGB_BPTC_SIGNED_FLOAT = 36494, Zp.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT5 = 33779, Zp.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT = 35919, Zp.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT3 = 33778, Zp.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT = 35918, Zp.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT1 = 33777, Zp.TEXTUREFORMAT_COMPRESSED_RGB_S3TC_DXT1 = 33776, Zp.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT = 35917, Zp.TEXTUREFORMAT_COMPRESSED_SRGB_S3TC_DXT1_EXT = 35916, Zp.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_4x4 = 37808, Zp.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_5x4 = 37809, Zp.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_5x5 = 37810, Zp.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_6x5 = 37811, Zp.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_6x6 = 37812, Zp.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x5 = 37813, Zp.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x6 = 37814, Zp.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x8 = 37815, Zp.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x5 = 37816, Zp.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x6 = 37817, Zp.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x8 = 37818, Zp.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x10 = 37819, Zp.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_12x10 = 37820, Zp.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_12x12 = 37821, Zp.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR = 37840, Zp.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR = 37841, Zp.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR = 37842, Zp.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR = 37843, Zp.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR = 37844, Zp.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR = 37845, Zp.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR = 37846, Zp.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR = 37847, Zp.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR = 37848, Zp.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR = 37849, Zp.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR = 37850, Zp.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR = 37851, Zp.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR = 37852, Zp.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR = 37853, Zp.TEXTUREFORMAT_COMPRESSED_RGB_ETC1_WEBGL = 36196, Zp.TEXTUREFORMAT_COMPRESSED_RGB8_ETC2 = 37492, Zp.TEXTUREFORMAT_COMPRESSED_SRGB8_ETC2 = 37493, Zp.TEXTUREFORMAT_COMPRESSED_RGB8_PUNCHTHROUGH_ALPHA1_ETC2 = 37494, Zp.TEXTUREFORMAT_COMPRESSED_SRGB8_PUNCHTHROUGH_ALPHA1_ETC2 = 37495, Zp.TEXTUREFORMAT_COMPRESSED_RGBA8_ETC2_EAC = 37496, Zp.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ETC2_EAC = 37497, Zp.TEXTURETYPE_UNSIGNED_BYTE = 0, Zp.TEXTURETYPE_UNSIGNED_INT = 0, Zp.TEXTURETYPE_FLOAT = 1, Zp.TEXTURETYPE_HALF_FLOAT = 2, Zp.TEXTURETYPE_BYTE = 3, Zp.TEXTURETYPE_SHORT = 4, Zp.TEXTURETYPE_UNSIGNED_SHORT = 5, Zp.TEXTURETYPE_INT = 6, Zp.TEXTURETYPE_UNSIGNED_INTEGER = 7, Zp.TEXTURETYPE_UNSIGNED_SHORT_4_4_4_4 = 8, Zp.TEXTURETYPE_UNSIGNED_SHORT_5_5_5_1 = 9, Zp.TEXTURETYPE_UNSIGNED_SHORT_5_6_5 = 10, Zp.TEXTURETYPE_UNSIGNED_INT_2_10_10_10_REV = 11, Zp.TEXTURETYPE_UNSIGNED_INT_24_8 = 12, Zp.TEXTURETYPE_UNSIGNED_INT_10F_11F_11F_REV = 13, Zp.TEXTURETYPE_UNSIGNED_INT_5_9_9_9_REV = 14, Zp.TEXTURETYPE_FLOAT_32_UNSIGNED_INT_24_8_REV = 15, Zp.TEXTURETYPE_UNDEFINED = 16, Zp.TEXTURE_2D = 3553, Zp.TEXTURE_2D_ARRAY = 35866, Zp.TEXTURE_CUBE_MAP = 34067, Zp.TEXTURE_CUBE_MAP_ARRAY = 3735928559, Zp.TEXTURE_3D = 32879, Zp.TEXTURE_NEAREST_SAMPLINGMODE = 1, Zp.TEXTURE_NEAREST_NEAREST = 1, Zp.TEXTURE_BILINEAR_SAMPLINGMODE = 2, Zp.TEXTURE_LINEAR_LINEAR = 2, Zp.TEXTURE_TRILINEAR_SAMPLINGMODE = 3, Zp.TEXTURE_LINEAR_LINEAR_MIPLINEAR = 3, Zp.TEXTURE_NEAREST_NEAREST_MIPNEAREST = 4, Zp.TEXTURE_NEAREST_LINEAR_MIPNEAREST = 5, Zp.TEXTURE_NEAREST_LINEAR_MIPLINEAR = 6, Zp.TEXTURE_NEAREST_LINEAR = 7, Zp.TEXTURE_NEAREST_NEAREST_MIPLINEAR = 8, Zp.TEXTURE_LINEAR_NEAREST_MIPNEAREST = 9, Zp.TEXTURE_LINEAR_NEAREST_MIPLINEAR = 10, Zp.TEXTURE_LINEAR_LINEAR_MIPNEAREST = 11, Zp.TEXTURE_LINEAR_NEAREST = 12, Zp.TEXTURE_EXPLICIT_MODE = 0, Zp.TEXTURE_SPHERICAL_MODE = 1, Zp.TEXTURE_PLANAR_MODE = 2, Zp.TEXTURE_CUBIC_MODE = 3, Zp.TEXTURE_PROJECTION_MODE = 4, Zp.TEXTURE_SKYBOX_MODE = 5, Zp.TEXTURE_INVCUBIC_MODE = 6, Zp.TEXTURE_EQUIRECTANGULAR_MODE = 7, Zp.TEXTURE_FIXED_EQUIRECTANGULAR_MODE = 8, Zp.TEXTURE_FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, Zp.TEXTURE_FILTERING_QUALITY_OFFLINE = 4096, Zp.TEXTURE_FILTERING_QUALITY_HIGH = 64, Zp.TEXTURE_FILTERING_QUALITY_MEDIUM = 16, Zp.TEXTURE_FILTERING_QUALITY_LOW = 8, Zp.SCALEMODE_FLOOR = 1, Zp.SCALEMODE_NEAREST = 2, Zp.SCALEMODE_CEILING = 3, Zp.MATERIAL_TextureDirtyFlag = 1, Zp.MATERIAL_LightDirtyFlag = 2, Zp.MATERIAL_FresnelDirtyFlag = 4, Zp.MATERIAL_AttributesDirtyFlag = 8, Zp.MATERIAL_MiscDirtyFlag = 16, Zp.MATERIAL_PrePassDirtyFlag = 32, Zp.MATERIAL_ImageProcessingDirtyFlag = 64, Zp.MATERIAL_AllDirtyFlag = 127, Zp.MATERIAL_TriangleFillMode = 0, Zp.MATERIAL_WireFrameFillMode = 1, Zp.MATERIAL_PointFillMode = 2, Zp.MATERIAL_PointListDrawMode = 3, Zp.MATERIAL_LineListDrawMode = 4, Zp.MATERIAL_LineLoopDrawMode = 5, Zp.MATERIAL_LineStripDrawMode = 6, Zp.MATERIAL_TriangleStripDrawMode = 7, Zp.MATERIAL_TriangleFanDrawMode = 8, Zp.MATERIAL_ClockWiseSideOrientation = 0, Zp.MATERIAL_CounterClockWiseSideOrientation = 1, Zp.MATERIAL_DIFFUSE_MODEL_E_OREN_NAYAR = 0, Zp.MATERIAL_DIFFUSE_MODEL_BURLEY = 1, Zp.MATERIAL_DIFFUSE_MODEL_LAMBERT = 2, Zp.MATERIAL_DIFFUSE_MODEL_LEGACY = 3, Zp.MATERIAL_DIELECTRIC_SPECULAR_MODEL_GLTF = 0, Zp.MATERIAL_DIELECTRIC_SPECULAR_MODEL_OPENPBR = 1, Zp.MATERIAL_CONDUCTOR_SPECULAR_MODEL_GLTF = 0, Zp.MATERIAL_CONDUCTOR_SPECULAR_MODEL_OPENPBR = 1, Zp.ACTION_NothingTrigger = 0, Zp.ACTION_OnPickTrigger = 1, Zp.ACTION_OnLeftPickTrigger = 2, Zp.ACTION_OnRightPickTrigger = 3, Zp.ACTION_OnCenterPickTrigger = 4, Zp.ACTION_OnPickDownTrigger = 5, Zp.ACTION_OnDoublePickTrigger = 6, Zp.ACTION_OnPickUpTrigger = 7, Zp.ACTION_OnPickOutTrigger = 16, Zp.ACTION_OnLongPressTrigger = 8, Zp.ACTION_OnPointerOverTrigger = 9, Zp.ACTION_OnPointerOutTrigger = 10, Zp.ACTION_OnEveryFrameTrigger = 11, Zp.ACTION_OnIntersectionEnterTrigger = 12, Zp.ACTION_OnIntersectionExitTrigger = 13, Zp.ACTION_OnKeyDownTrigger = 14, Zp.ACTION_OnKeyUpTrigger = 15, Zp.PARTICLES_BILLBOARDMODE_Y = 2, Zp.PARTICLES_BILLBOARDMODE_ALL = 7, Zp.PARTICLES_BILLBOARDMODE_STRETCHED = 8, Zp.PARTICLES_BILLBOARDMODE_STRETCHED_LOCAL = 9, Zp.MESHES_CULLINGSTRATEGY_STANDARD = 0, Zp.MESHES_CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY = 1, Zp.MESHES_CULLINGSTRATEGY_OPTIMISTIC_INCLUSION = 2, Zp.MESHES_CULLINGSTRATEGY_OPTIMISTIC_INCLUSION_THEN_BSPHERE_ONLY = 3, Zp.SCENELOADER_NO_LOGGING = 0, Zp.SCENELOADER_MINIMAL_LOGGING = 1, Zp.SCENELOADER_SUMMARY_LOGGING = 2, Zp.SCENELOADER_DETAILED_LOGGING = 3, Zp.PREPASS_IRRADIANCE_LEGACY_TEXTURE_TYPE = 0, Zp.PREPASS_POSITION_TEXTURE_TYPE = 1, Zp.PREPASS_VELOCITY_TEXTURE_TYPE = 2, Zp.PREPASS_REFLECTIVITY_TEXTURE_TYPE = 3, Zp.PREPASS_COLOR_TEXTURE_TYPE = 4, Zp.PREPASS_DEPTH_TEXTURE_TYPE = 5, Zp.PREPASS_NORMAL_TEXTURE_TYPE = 6, Zp.PREPASS_ALBEDO_SQRT_TEXTURE_TYPE = 7, Zp.PREPASS_WORLD_NORMAL_TEXTURE_TYPE = 8, Zp.PREPASS_LOCAL_POSITION_TEXTURE_TYPE = 9, Zp.PREPASS_SCREENSPACE_DEPTH_TEXTURE_TYPE = 10, Zp.PREPASS_VELOCITY_LINEAR_TEXTURE_TYPE = 11, Zp.PREPASS_ALBEDO_TEXTURE_TYPE = 12, Zp.PREPASS_NORMALIZED_VIEW_DEPTH_TEXTURE_TYPE = 13, Zp.PREPASS_IRRADIANCE_TEXTURE_TYPE = 14, Zp.PREPASS_OBJECT_ID_TEXTURE_TYPE = 15, Zp.PREPASS_MESH_BLEND_TAG_TEXTURE_TYPE = 16, Zp.BUFFER_CREATIONFLAG_READ = 1, Zp.BUFFER_CREATIONFLAG_WRITE = 2, Zp.BUFFER_CREATIONFLAG_READWRITE = 3, Zp.BUFFER_CREATIONFLAG_UNIFORM = 4, Zp.BUFFER_CREATIONFLAG_VERTEX = 8, Zp.BUFFER_CREATIONFLAG_INDEX = 16, Zp.BUFFER_CREATIONFLAG_STORAGE = 32, Zp.BUFFER_CREATIONFLAG_INDIRECT = 64, Zp.RENDERPASS_MAIN = 0, Zp.INPUT_ALT_KEY = 18, Zp.INPUT_CTRL_KEY = 17, Zp.INPUT_META_KEY1 = 91, Zp.INPUT_META_KEY2 = 92, Zp.INPUT_META_KEY3 = 93, Zp.INPUT_SHIFT_KEY = 16, Zp.SNAPSHOTRENDERING_STANDARD = 0, Zp.SNAPSHOTRENDERING_FAST = 1, Zp.PERSPECTIVE_CAMERA = 0, Zp.ORTHOGRAPHIC_CAMERA = 1, Zp.FOVMODE_VERTICAL_FIXED = 0, Zp.FOVMODE_HORIZONTAL_FIXED = 1, Zp.RIG_MODE_NONE = 0, Zp.RIG_MODE_STEREOSCOPIC_ANAGLYPH = 10, Zp.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL = 11, Zp.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED = 12, Zp.RIG_MODE_STEREOSCOPIC_OVERUNDER = 13, Zp.RIG_MODE_STEREOSCOPIC_INTERLACED = 14, Zp.RIG_MODE_VR = 20, Zp.RIG_MODE_CUSTOM = 22, Zp.MAX_SUPPORTED_UV_SETS = 6, Zp.GL_ALPHA_EQUATION_ADD = 32774, Zp.GL_ALPHA_EQUATION_MIN = 32775, Zp.GL_ALPHA_EQUATION_MAX = 32776, Zp.GL_ALPHA_EQUATION_SUBTRACT = 32778, Zp.GL_ALPHA_EQUATION_REVERSE_SUBTRACT = 32779, Zp.GL_ALPHA_FUNCTION_SRC = 768, Zp.GL_ALPHA_FUNCTION_ONE_MINUS_SRC_COLOR = 769, Zp.GL_ALPHA_FUNCTION_SRC_ALPHA = 770, Zp.GL_ALPHA_FUNCTION_ONE_MINUS_SRC_ALPHA = 771, Zp.GL_ALPHA_FUNCTION_DST_ALPHA = 772, Zp.GL_ALPHA_FUNCTION_ONE_MINUS_DST_ALPHA = 773, Zp.GL_ALPHA_FUNCTION_DST_COLOR = 774, Zp.GL_ALPHA_FUNCTION_ONE_MINUS_DST_COLOR = 775, Zp.GL_ALPHA_FUNCTION_SRC_ALPHA_SATURATED = 776, Zp.GL_ALPHA_FUNCTION_CONSTANT_COLOR = 32769, Zp.GL_ALPHA_FUNCTION_ONE_MINUS_CONSTANT_COLOR = 32770, Zp.GL_ALPHA_FUNCTION_CONSTANT_ALPHA = 32771, Zp.GL_ALPHA_FUNCTION_ONE_MINUS_CONSTANT_ALPHA = 32772, Zp.GL_ALPHA_FUNCTION_SRC1_COLOR = 35065, Zp.GL_ALPHA_FUNCTION_ONE_MINUS_SRC1_COLOR = 35066, Zp.GL_ALPHA_FUNCTION_SRC1_ALPHA = 34185, Zp.GL_ALPHA_FUNCTION_ONE_MINUS_SRC1_ALPHA = 35067, Zp.SnippetUrl = "https://snippet.babylonjs.com", Zp.FOGMODE_NONE = 0, Zp.FOGMODE_EXP = 1, Zp.FOGMODE_EXP2 = 2, Zp.FOGMODE_LINEAR = 3, Zp.BYTE = 5120, Zp.UNSIGNED_BYTE = 5121, Zp.SHORT = 5122, Zp.UNSIGNED_SHORT = 5123, Zp.INT = 5124, Zp.UNSIGNED_INT = 5125, Zp.FLOAT = 5126, Zp.HALF_FLOAT = 5131, Zp.PositionKind = "position", Zp.NormalKind = "normal", Zp.TangentKind = "tangent", Zp.UVKind = "uv", Zp.UV2Kind = "uv2", Zp.UV3Kind = "uv3", Zp.UV4Kind = "uv4", Zp.UV5Kind = "uv5", Zp.UV6Kind = "uv6", Zp.ColorKind = "color", Zp.ColorInstanceKind = "instanceColor", Zp.MatricesIndicesKind = "matricesIndices", Zp.MatricesWeightsKind = "matricesWeights", Zp.MatricesIndicesExtraKind = "matricesIndicesExtra", Zp.MatricesWeightsExtraKind = "matricesWeightsExtra", Zp.ANIMATIONTYPE_FLOAT = 0, Zp.ANIMATIONTYPE_VECTOR3 = 1, Zp.ANIMATIONTYPE_QUATERNION = 2, Zp.ANIMATIONTYPE_MATRIX = 3, Zp.ANIMATIONTYPE_COLOR3 = 4, Zp.ANIMATIONTYPE_COLOR4 = 7, Zp.ANIMATIONTYPE_VECTOR2 = 5, Zp.ANIMATIONTYPE_SIZE = 6, Zp.ShadowMinZ = 0, Zp.ShadowMaxZ = 1e4, Zp.OUTLINELAYER_SAMPLING_TRIDIRECTIONAL = 0, Zp.OUTLINELAYER_SAMPLING_OCTADIRECTIONAL = 1
  },
  65204: (pp, op, gp) => {
    gp.d(op, {
      d: () => lp
    });
    var Zp = gp(42356),
      Tp = gp(42358),
      zp = gp(42311),
      Op = gp(42633),
      Dp = gp(42593);
    let ap = (() => {
      var pp;
      let op, gp, ap, Bp, Ip = Op.c,
        lp = [];
      return pp = class extends Ip {
        constructor() {
          super(...arguments), this._position = (0, Zp.n)(this, lp), this._needProjectionMatrixCompute = !0, this._viewMatrix = zp.c.Identity(), this._projectionMatrix = zp.c.Identity()
        }
        _setPosition(pp) {
          this._position = pp
        }
        get position() {
          return this._position
        }
        set position(pp) {
          this._setPosition(pp)
        }
        _setDirection(pp) {
          this._direction = pp
        }
        get direction() {
          return this._direction
        }
        set direction(pp) {
          this._setDirection(pp)
        }
        get shadowMinZ() {
          return this._shadowMinZ
        }
        set shadowMinZ(pp) {
          this._shadowMinZ = pp, this.forceProjectionMatrixCompute()
        }
        get shadowMaxZ() {
          return this._shadowMaxZ
        }
        set shadowMaxZ(pp) {
          this._shadowMaxZ = pp, this.forceProjectionMatrixCompute()
        }
        computeTransformedInformation() {
          return !(!this.parent || !this.parent.getWorldMatrix) && (this.transformedPosition || (this.transformedPosition = zp.r.Zero()), zp.r.TransformCoordinatesToRef(this.position, this.parent.getWorldMatrix(), this.transformedPosition), this.direction && (this.transformedDirection || (this.transformedDirection = zp.r.Zero()), zp.r.TransformNormalToRef(this.direction, this.parent.getWorldMatrix(), this.transformedDirection)), !0)
        }
        getDepthScale() {
          return 50
        }
        getShadowDirection(pp) {
          return this.transformedDirection ? this.transformedDirection : this.direction
        }
        getAbsolutePosition() {
          return this.transformedPosition ? this.transformedPosition : this.position
        }
        setDirectionToTarget(pp) {
          return this.direction = zp.r.Normalize(pp.subtract(this.position)), this.direction
        }
        getRotation() {
          this.direction.normalize();
          const pp = zp.r.Cross(this.direction, Dp.c.Y),
            op = zp.r.Cross(pp, this.direction);
          return zp.r.RotationFromAxis(pp, op, this.direction)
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
          super._initCache(), this._cache.position = zp.r.Zero()
        }
        _isSynchronized() {
          return !!this._cache.position.equals(this.position)
        }
        computeWorldMatrix(pp) {
          return !pp && this.isSynchronized() ? (this._currentRenderId = this.rK().getRenderId(), this._worldMatrix) : (this._updateCache(), this._cache.position.Ix(this.position), this._worldMatrix || (this._worldMatrix = zp.c.Identity()), zp.c.TranslationToRef(this.position.x, this.position.y, this.position.z, this._worldMatrix), this.parent && this.parent.getWorldMatrix && (this._worldMatrix.multiplyToRef(this.parent.getWorldMatrix(), this._worldMatrix), this._markSyncedWithParent()), this._worldMatrixDeterminantIsDirty = !0, this._worldMatrix)
        }
        getDepthMinZ(pp) {
          return void 0 !== this.shadowMinZ ? this.shadowMinZ : pp?.minZ || 0
        }
        getDepthMaxZ(pp) {
          return void 0 !== this.shadowMaxZ ? this.shadowMaxZ : pp?.maxZ || 1e4
        }
        setShadowProjectionMatrix(pp, op, gp) {
          return this.customProjectionMatrixBuilder ? this.customProjectionMatrixBuilder(op, gp, pp) : this._setDefaultShadowProjectionMatrix(pp, op, gp), this
        }
        _syncParentEnabledState() {
          super._syncParentEnabledState(), this.parent && this.parent.getWorldMatrix || (this.transformedPosition = null, this.transformedDirection = null)
        }
        getViewMatrix(pp) {
          const op = zp.l.Gy[0];
          let gp = this.position;
          this.computeTransformedInformation() && (gp = this.transformedPosition), zp.r.NormalizeToRef(this.getShadowDirection(pp), op), 1 === Math.abs(zp.r.Dot(op, zp.r.Up())) && (op.z = 1e-13);
          const Zp = zp.l.Gy[1];
          return gp.addToRef(op, Zp), zp.c.LookAtLHToRef(gp, Zp, zp.r.Up(), this._viewMatrix), this._viewMatrix
        }
        getProjectionMatrix(pp, op) {
          return this.setShadowProjectionMatrix(this._projectionMatrix, pp ?? this._viewMatrix, op ?? []), this._projectionMatrix
        }
      }, (() => {
        const zp = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ip[Symbol.metadata] ?? null) : void 0;
        op = [(0, Tp.I)()], gp = [(0, Tp.I)()], ap = [(0, Tp.J)()], Bp = [(0, Tp.J)()], (0, Zp.j)(pp, null, op, {
          kind: "getter",
          name: "position",
          static: !1,
          private: !1,
          access: {
            has: pp => "position" in pp,
            get: pp => pp.position
          },
          metadata: zp
        }, null, lp), (0, Zp.j)(pp, null, gp, {
          kind: "getter",
          name: "direction",
          static: !1,
          private: !1,
          access: {
            has: pp => "direction" in pp,
            get: pp => pp.direction
          },
          metadata: zp
        }, null, lp), (0, Zp.j)(pp, null, ap, {
          kind: "getter",
          name: "shadowMinZ",
          static: !1,
          private: !1,
          access: {
            has: pp => "shadowMinZ" in pp,
            get: pp => pp.shadowMinZ
          },
          metadata: zp
        }, null, lp), (0, Zp.j)(pp, null, Bp, {
          kind: "getter",
          name: "shadowMaxZ",
          static: !1,
          private: !1,
          access: {
            has: pp => "shadowMaxZ" in pp,
            get: pp => pp.shadowMaxZ
          },
          metadata: zp
        }, null, lp), zp && Object.defineProperty(pp, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: zp
        })
      })(), pp
    })();
    var Bp = gp(42581),
      Ip = gp(42347);
    let lp = (() => {
        var pp;
        let op, gp, Dp, Bp, Ip, lp, bp, jp, qp = ap,
          Cp = [],
          ip = [],
          Up = [],
          rp = [],
          dp = [],
          Vp = [],
          vp = [],
          Sp = [],
          Rp = [],
          Fp = [],
          Ap = [],
          yp = [],
          sp = [];
        return pp = class extends qp {
          get shadowFrustumSize() {
            return this._shadowFrustumSize
          }
          set shadowFrustumSize(pp) {
            this._shadowFrustumSize = pp, this.forceProjectionMatrixCompute()
          }
          get shadowOrthoScale() {
            return this._shadowOrthoScale
          }
          set shadowOrthoScale(pp) {
            this._shadowOrthoScale = pp, this.forceProjectionMatrixCompute()
          }
          get orthoLeft() {
            return this._orthoLeft
          }
          set orthoLeft(pp) {
            this._orthoLeft = pp
          }
          get orthoRight() {
            return this._orthoRight
          }
          set orthoRight(pp) {
            this._orthoRight = pp
          }
          get orthoTop() {
            return this._orthoTop
          }
          set orthoTop(pp) {
            this._orthoTop = pp
          }
          get orthoBottom() {
            return this._orthoBottom
          }
          set orthoBottom(pp) {
            this._orthoBottom = pp
          }
          constructor(pp, op, gp, Tp) {
            super(pp, gp, Tp), this._shadowFrustumSize = ((0, Zp.n)(this, Cp), 0), this._shadowOrthoScale = .1, this.autoUpdateExtends = (0, Zp.n)(this, ip, !0), this.autoCalcShadowZBounds = ((0, Zp.n)(this, Up), (0, Zp.n)(this, rp, !1)), this._orthoLeft = ((0, Zp.n)(this, dp), (0, Zp.n)(this, Vp, Number.MAX_VALUE)), this._orthoRight = ((0, Zp.n)(this, vp), (0, Zp.n)(this, Sp, Number.MIN_VALUE)), this._orthoTop = ((0, Zp.n)(this, Rp), (0, Zp.n)(this, Fp, Number.MIN_VALUE)), this._orthoBottom = ((0, Zp.n)(this, Ap), (0, Zp.n)(this, yp, Number.MAX_VALUE)), (0, Zp.n)(this, sp), this.position = op.scale(-1), this.direction = op
          }
          getClassName() {
            return "DirectionalLight"
          }
          getTypeID() {
            return Op.c.LIGHTTYPEID_DIRECTIONALLIGHT
          }
          _setDefaultShadowProjectionMatrix(pp, op, gp) {
            this.shadowFrustumSize > 0 ? this._setDefaultFixedFrustumShadowProjectionMatrix(pp) : this._setDefaultAutoExtendShadowProjectionMatrix(pp, op, gp)
          }
          _setDefaultFixedFrustumShadowProjectionMatrix(pp) {
            const op = this.rK().activeCamera;
            zp.c.OrthoLHToRef(this.shadowFrustumSize, this.shadowFrustumSize, void 0 !== this.shadowMinZ ? this.shadowMinZ : op ? op.minZ : 0, void 0 !== this.shadowMaxZ ? this.shadowMaxZ : op ? op.maxZ : 1e4, pp, this.rK().kU().isNDCHalfZRange)
          }
          _setDefaultAutoExtendShadowProjectionMatrix(pp, op, gp) {
            const Zp = this.rK().activeCamera;
            if (this.autoUpdateExtends || this._orthoLeft === Number.MAX_VALUE) {
              const pp = zp.r.Zero();
              this._orthoLeft = Number.MAX_VALUE, this._orthoRight = -Number.MAX_VALUE, this._orthoTop = -Number.MAX_VALUE, this._orthoBottom = Number.MAX_VALUE;
              let Zp = Number.MAX_VALUE,
                Tp = -Number.MAX_VALUE;
              for (let Op = 0; Op < gp.length; Op++) {
                const Dp = gp[Op];
                if (!Dp) continue;
                const ap = Dp.sK().boundingBox;
                for (let gp = 0; gp < ap.vectorsWorld.length; gp++) zp.r.TransformCoordinatesToRef(ap.vectorsWorld[gp], op, pp), pp.x < this._orthoLeft && (this._orthoLeft = pp.x), pp.y < this._orthoBottom && (this._orthoBottom = pp.y), pp.x > this._orthoRight && (this._orthoRight = pp.x), pp.y > this._orthoTop && (this._orthoTop = pp.y), this.autoCalcShadowZBounds && (pp.z < Zp && (Zp = pp.z), pp.z > Tp && (Tp = pp.z))
              }
              this.autoCalcShadowZBounds && (this._shadowMinZ = Zp, this._shadowMaxZ = Tp)
            }
            const Tp = this._orthoRight - this._orthoLeft,
              Op = this._orthoTop - this._orthoBottom,
              Dp = void 0 !== this.shadowMinZ ? this.shadowMinZ : Zp?.minZ || 0,
              ap = void 0 !== this.shadowMaxZ ? this.shadowMaxZ : Zp?.maxZ || 1e4,
              Bp = this.rK().kU().Bx;
            zp.c.OrthoOffCenterLHToRef(this._orthoLeft - Tp * this.shadowOrthoScale, this._orthoRight + Tp * this.shadowOrthoScale, this._orthoBottom - Op * this.shadowOrthoScale, this._orthoTop + Op * this.shadowOrthoScale, Bp ? ap : Dp, Bp ? Dp : ap, pp, this.rK().kU().isNDCHalfZRange)
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          transferToEffect(pp, op) {
            return this.computeTransformedInformation() ? (this._uniformBuffer.updateFloat4("vLightData", this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z, 1, op), this) : (this._uniformBuffer.updateFloat4("vLightData", this.direction.x, this.direction.y, this.direction.z, 1, op), this)
          }
          transferToNodeMaterialEffect(pp, op) {
            return this.computeTransformedInformation() ? (pp.setFloat3(op, this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z), this) : (pp.setFloat3(op, this.direction.x, this.direction.y, this.direction.z), this)
          }
          getDepthMinZ(pp) {
            const op = this._scene.kU();
            return !op.Bx && op.isNDCHalfZRange ? 0 : 1
          }
          getDepthMaxZ(pp) {
            const op = this._scene.kU();
            return op.Bx && op.isNDCHalfZRange ? 0 : 1
          }
          prepareLightSpecificDefines(pp, op) {
            pp["DIRLIGHT" + op] = !0
          }
        }, (() => {
          const zp = "function" === typeof Symbol && Symbol.metadata ? Object.create(qp[Symbol.metadata] ?? null) : void 0;
          op = [(0, Tp.J)()], gp = [(0, Tp.J)()], Dp = [(0, Tp.J)()], Bp = [(0, Tp.J)()], Ip = [(0, Tp.J)("orthoLeft")], lp = [(0, Tp.J)("orthoRight")], bp = [(0, Tp.J)("orthoTop")], jp = [(0, Tp.J)("orthoBottom")], (0, Zp.j)(pp, null, op, {
            kind: "getter",
            name: "shadowFrustumSize",
            static: !1,
            private: !1,
            access: {
              has: pp => "shadowFrustumSize" in pp,
              get: pp => pp.shadowFrustumSize
            },
            metadata: zp
          }, null, Cp), (0, Zp.j)(pp, null, gp, {
            kind: "getter",
            name: "shadowOrthoScale",
            static: !1,
            private: !1,
            access: {
              has: pp => "shadowOrthoScale" in pp,
              get: pp => pp.shadowOrthoScale
            },
            metadata: zp
          }, null, Cp), (0, Zp.j)(null, null, Dp, {
            kind: "field",
            name: "autoUpdateExtends",
            static: !1,
            private: !1,
            access: {
              has: pp => "autoUpdateExtends" in pp,
              get: pp => pp.autoUpdateExtends,
              set: (pp, op) => {
                pp.autoUpdateExtends = op
              }
            },
            metadata: zp
          }, ip, Up), (0, Zp.j)(null, null, Bp, {
            kind: "field",
            name: "autoCalcShadowZBounds",
            static: !1,
            private: !1,
            access: {
              has: pp => "autoCalcShadowZBounds" in pp,
              get: pp => pp.autoCalcShadowZBounds,
              set: (pp, op) => {
                pp.autoCalcShadowZBounds = op
              }
            },
            metadata: zp
          }, rp, dp), (0, Zp.j)(null, null, Ip, {
            kind: "field",
            name: "_orthoLeft",
            static: !1,
            private: !1,
            access: {
              has: pp => "_orthoLeft" in pp,
              get: pp => pp._orthoLeft,
              set: (pp, op) => {
                pp._orthoLeft = op
              }
            },
            metadata: zp
          }, Vp, vp), (0, Zp.j)(null, null, lp, {
            kind: "field",
            name: "_orthoRight",
            static: !1,
            private: !1,
            access: {
              has: pp => "_orthoRight" in pp,
              get: pp => pp._orthoRight,
              set: (pp, op) => {
                pp._orthoRight = op
              }
            },
            metadata: zp
          }, Sp, Rp), (0, Zp.j)(null, null, bp, {
            kind: "field",
            name: "_orthoTop",
            static: !1,
            private: !1,
            access: {
              has: pp => "_orthoTop" in pp,
              get: pp => pp._orthoTop,
              set: (pp, op) => {
                pp._orthoTop = op
              }
            },
            metadata: zp
          }, Fp, Ap), (0, Zp.j)(null, null, jp, {
            kind: "field",
            name: "_orthoBottom",
            static: !1,
            private: !1,
            access: {
              has: pp => "_orthoBottom" in pp,
              get: pp => pp._orthoBottom,
              set: (pp, op) => {
                pp._orthoBottom = op
              }
            },
            metadata: zp
          }, yp, sp), zp && Object.defineProperty(pp, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: zp
          })
        })(), pp
      })(),
      bp = !1;
    bp || (bp = !0, Bp.e.AddNodeConstructor("Light_Type_1", ((pp, op) => () => new lp(pp, zp.r.Zero(), op))), (0, Ip.g)("BABYLON.DirectionalLight", lp))
  },
  65231: (pp, op, gp) => {
    gp.d(op, {
      c: () => Tp
    });
    var Zp = gp(44493);
    class Tp extends Zp.d {
      constructor(pp, op, gp, Tp, zp) {
        let Op = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Dp = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          ap = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3,
          Bp = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          Ip = arguments.length > 9 ? arguments[9] : void 0,
          lp = arguments.length > 10 ? arguments[10] : void 0,
          bp = arguments.length > 11 ? arguments[11] : void 0,
          jp = arguments.length > 12 ? arguments[12] : void 0;
        super(null, zp, !Op, Dp, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, Ip), this.format = Tp, this._engine && (this._engine._caps.textureFloatLinearFiltering || 1 !== Bp || (ap = 1), this._engine._caps.textureHalfFloatLinearFiltering || 2 !== Bp || (ap = 1), this._texture = this._engine.createRawTexture(pp, op, gp, Tp, Op, Dp, ap, null, Bp, Ip ?? 0, lp ?? !1, jp), this.wrapU = Zp.d.CLAMP_ADDRESSMODE, this.wrapV = Zp.d.CLAMP_ADDRESSMODE, this._waitingForData = !!bp && !pp)
      }
      update(pp) {
        this.updateMipLevel(pp, 0)
      }
      updateMipLevel(pp, op) {
        this._getEngine().updateRawTexture(this._texture, pp, this._texture.format, this._texture.invertY, null, this._texture.type, this._texture._useSRGBBuffer, op), this._waitingForData = !1
      }
      clone() {
        if (!this._texture) return super.clone();
        const pp = new Tp(null, this.getSize().width, this.getSize().height, this.format, this.rK(), this._texture.generateMipMaps, this._invertY, this.samplingMode, this._texture.type, this._texture._creationFlags, this._useSRGBBuffer);
        return pp._texture = this._texture, this._texture.incrementReferences(), pp
      }
      isReady() {
        return super.isReady() && !this._waitingForData
      }
      static CreateLuminanceTexture(pp, op, gp, Zp) {
        return new Tp(pp, op, gp, 1, Zp, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateLuminanceAlphaTexture(pp, op, gp, Zp) {
        return new Tp(pp, op, gp, 2, Zp, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateAlphaTexture(pp, op, gp, Zp) {
        return new Tp(pp, op, gp, 0, Zp, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateRGBTexture(pp, op, gp, Zp) {
        return new Tp(pp, op, gp, 4, Zp, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0, arguments.length > 9 && void 0 !== arguments[9] && arguments[9])
      }
      static CreateRGBATexture(pp, op, gp, Zp) {
        return new Tp(pp, op, gp, 5, Zp, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0, arguments.length > 9 && void 0 !== arguments[9] && arguments[9], arguments.length > 10 && void 0 !== arguments[10] && arguments[10])
      }
      static CreateRGBAStorageTexture(pp, op, gp, Zp) {
        return new Tp(pp, op, gp, 5, Zp, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, 1, arguments.length > 8 && void 0 !== arguments[8] && arguments[8])
      }
      static CreateRTexture(pp, op, gp, zp) {
        let Op = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Dp = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          ap = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : Zp.d.TRILINEAR_SAMPLINGMODE;
        return new Tp(pp, op, gp, 6, zp, Op, Dp, ap, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1)
      }
      static CreateRStorageTexture(pp, op, gp, zp) {
        let Op = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Dp = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          ap = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : Zp.d.TRILINEAR_SAMPLINGMODE;
        return new Tp(pp, op, gp, 6, zp, Op, Dp, ap, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1, 1)
      }
    }
  },
  65257: (pp, op, gp) => {
    gp.d(op, {
      d: () => Zp.d
    });
    var Zp = gp(42789);
    (0, Zp.g)()
  },
  65213: (pp, op, gp) => {
    gp.d(op, {
      d: () => Zp.e
    });
    var Zp = gp(42798);
    (0, Zp.h)()
  },
  65225: (pp, op, gp) => {
    gp.d(op, {
      b: () => Tp,
      d: () => zp,
      e: () => Op,
      g: () => Dp
    });
    var Zp = gp(42390);
    class Tp {
      constructor(pp, op, gp) {
        this.gradient = pp, this.color1 = op, this.color2 = gp
      }
      getColorToRef(pp) {
        this.color2 ? Zp.c.LerpToRef(this.color1, this.color2, Math.random(), pp) : pp.Ix(this.color1)
      }
    }
    class zp {
      constructor(pp, op) {
        this.gradient = pp, this.color = op
      }
    }
    class Op {
      constructor(pp, op, gp) {
        this.gradient = pp, this.factor1 = op, this.factor2 = gp
      }
      getFactor() {
        return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
      }
    }
    class Dp {
      static GetCurrentGradient(pp, op, gp) {
        if (op[0].gradient > pp) return void gp(op[0], op[0], 1);
        for (let Tp = 0; Tp < op.length - 1; Tp++) {
          const Zp = op[Tp],
            zp = op[Tp + 1];
          if (pp >= Zp.gradient && pp <= zp.gradient) {
            return void gp(Zp, zp, (pp - Zp.gradient) / (zp.gradient - Zp.gradient))
          }
        }
        const Zp = op.length - 1;
        gp(op[Zp], op[Zp], 1)
      }
    }
  },
  65235: (pp, op, gp) => {
    gp.d(op, {
      b: () => Op
    });
    var Zp = gp(42311),
      Tp = gp(42337),
      zp = gp(42438);
    class Op {
      constructor() {
        this.direction1 = new Zp.r(0, 1, 0), this.direction2 = new Zp.r(0, 1, 0), this.minEmitBox = new Zp.r(-.5, -.5, -.5), this.maxEmitBox = new Zp.r(.5, .5, .5)
      }
      startDirectionFunction(pp, op, gp, zp) {
        const Op = (0, Tp.p)(this.direction1.x, this.direction2.x),
          Dp = (0, Tp.p)(this.direction1.y, this.direction2.y),
          ap = (0, Tp.p)(this.direction1.z, this.direction2.z);
        if (zp) return op.x = Op, op.y = Dp, void(op.z = ap);
        Zp.r.TransformNormalFromFloatsToRef(Op, Dp, ap, pp, op)
      }
      startPositionFunction(pp, op, gp, zp) {
        const Op = (0, Tp.p)(this.minEmitBox.x, this.maxEmitBox.x),
          Dp = (0, Tp.p)(this.minEmitBox.y, this.maxEmitBox.y),
          ap = (0, Tp.p)(this.minEmitBox.z, this.maxEmitBox.z);
        if (zp) return op.x = Op, op.y = Dp, void(op.z = ap);
        Zp.r.TransformCoordinatesFromFloatsToRef(Op, Dp, ap, pp, op)
      }
      clone() {
        const pp = new Op;
        return zp.b.DeepCopy(this, pp), pp
      }
      applyToShader(pp) {
        pp.setVector3("direction1", this.direction1), pp.setVector3("direction2", this.direction2), pp.setVector3("minEmitBox", this.minEmitBox), pp.setVector3("maxEmitBox", this.maxEmitBox)
      }
      buildUniformLayout(pp) {
        pp.addUniform("direction1", 3), pp.addUniform("direction2", 3), pp.addUniform("minEmitBox", 3), pp.addUniform("maxEmitBox", 3)
      }
      getEffectDefines() {
        return "#define BOXEMITTER"
      }
      getClassName() {
        return "BoxParticleEmitter"
      }
      serialize() {
        const pp = {};
        return pp.type = this.getClassName(), pp.direction1 = this.direction1.Dgp(), pp.direction2 = this.direction2.Dgp(), pp.minEmitBox = this.minEmitBox.Dgp(), pp.maxEmitBox = this.maxEmitBox.Dgp(), pp
      }
      parse(pp) {
        Zp.r.FromArrayToRef(pp.direction1, 0, this.direction1), Zp.r.FromArrayToRef(pp.direction2, 0, this.direction2), Zp.r.FromArrayToRef(pp.minEmitBox, 0, this.minEmitBox), Zp.r.FromArrayToRef(pp.maxEmitBox, 0, this.maxEmitBox)
      }
    }
  },
  65219: (pp, op, gp) => {
    gp.d(op, {
      e: () => eo
    });
    var Zp = gp(65225),
      Tp = gp(42143),
      zp = gp(42311),
      Op = gp(42482),
      Dp = gp(65231),
      ap = gp(42145),
      Bp = gp(42640),
      Ip = gp(42390),
      lp = gp(65235),
      bp = gp(42438),
      jp = gp(42337);
    class qp {
      constructor() {
        this.direction1 = new zp.r(0, 1, 0), this.direction2 = new zp.r(0, 1, 0)
      }
      startDirectionFunction(pp, op, gp, Zp) {
        const Tp = (0, jp.p)(this.direction1.x, this.direction2.x),
          Op = (0, jp.p)(this.direction1.y, this.direction2.y),
          Dp = (0, jp.p)(this.direction1.z, this.direction2.z);
        Zp ? op.lgp(Tp, Op, Dp) : zp.r.TransformNormalFromFloatsToRef(Tp, Op, Dp, pp, op)
      }
      startPositionFunction(pp, op, gp, Zp) {
        Zp ? op.lgp(0, 0, 0) : zp.r.TransformCoordinatesFromFloatsToRef(0, 0, 0, pp, op)
      }
      clone() {
        const pp = new qp;
        return bp.b.DeepCopy(this, pp), pp
      }
      applyToShader(pp) {
        pp.setVector3("direction1", this.direction1), pp.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(pp) {
        pp.addUniform("direction1", 3), pp.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define POINTEMITTER"
      }
      getClassName() {
        return "PointParticleEmitter"
      }
      serialize() {
        const pp = {};
        return pp.type = this.getClassName(), pp.direction1 = this.direction1.Dgp(), pp.direction2 = this.direction2.Dgp(), pp
      }
      parse(pp) {
        zp.r.FromArrayToRef(pp.direction1, 0, this.direction1), zp.r.FromArrayToRef(pp.direction2, 0, this.direction2)
      }
    }
    class Cp {
      constructor() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = pp, this.radiusRange = op, this.directionRandomizer = gp
      }
      startDirectionFunction(pp, op, gp, Zp) {
        const Tp = gp.position.subtract(pp.getTranslation()).normalize(),
          Op = (0, jp.p)(0, this.directionRandomizer),
          Dp = (0, jp.p)(0, this.directionRandomizer),
          ap = (0, jp.p)(0, this.directionRandomizer);
        Tp.x += Op, Tp.y += Dp, Tp.z += ap, Tp.normalize(), Zp ? op.Ix(Tp) : zp.r.TransformNormalFromFloatsToRef(Tp.x, Tp.y, Tp.z, pp, op)
      }
      startPositionFunction(pp, op, gp, Zp) {
        const Tp = this.radius - (0, jp.p)(0, this.radius * this.radiusRange),
          Op = (0, jp.p)(0, 1),
          Dp = (0, jp.p)(0, 2 * Math.PI),
          ap = Math.acos(2 * Op - 1),
          Bp = Tp * Math.cos(Dp) * Math.sin(ap),
          Ip = Tp * Math.cos(ap),
          lp = Tp * Math.sin(Dp) * Math.sin(ap);
        Zp ? op.lgp(Bp, Math.abs(Ip), lp) : zp.r.TransformCoordinatesFromFloatsToRef(Bp, Math.abs(Ip), lp, pp, op)
      }
      clone() {
        const pp = new Cp(this.radius, this.directionRandomizer);
        return bp.b.DeepCopy(this, pp), pp
      }
      applyToShader(pp) {
        pp.setFloat("radius", this.radius), pp.setFloat("radiusRange", this.radiusRange), pp.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(pp) {
        pp.addUniform("radius", 1), pp.addUniform("radiusRange", 1), pp.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define HEMISPHERICEMITTER"
      }
      getClassName() {
        return "HemisphericParticleEmitter"
      }
      serialize() {
        const pp = {};
        return pp.type = this.getClassName(), pp.radius = this.radius, pp.radiusRange = this.radiusRange, pp.directionRandomizer = this.directionRandomizer, pp
      }
      parse(pp) {
        this.radius = pp.radius, this.radiusRange = pp.radiusRange, this.directionRandomizer = pp.directionRandomizer
      }
    }
    class ip {
      constructor() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = pp, this.radiusRange = op, this.directionRandomizer = gp
      }
      startDirectionFunction(pp, op, gp, Zp) {
        const Tp = gp.position.subtract(pp.getTranslation()).normalize(),
          Op = (0, jp.p)(0, this.directionRandomizer),
          Dp = (0, jp.p)(0, this.directionRandomizer),
          ap = (0, jp.p)(0, this.directionRandomizer);
        Tp.x += Op, Tp.y += Dp, Tp.z += ap, Tp.normalize(), Zp ? op.Ix(Tp) : zp.r.TransformNormalFromFloatsToRef(Tp.x, Tp.y, Tp.z, pp, op)
      }
      startPositionFunction(pp, op, gp, Zp) {
        const Tp = this.radius - (0, jp.p)(0, this.radius * this.radiusRange),
          Op = (0, jp.p)(0, 1),
          Dp = (0, jp.p)(0, 2 * Math.PI),
          ap = Math.acos(2 * Op - 1),
          Bp = Tp * Math.cos(Dp) * Math.sin(ap),
          Ip = Tp * Math.cos(ap),
          lp = Tp * Math.sin(Dp) * Math.sin(ap);
        Zp ? op.lgp(Bp, Ip, lp) : zp.r.TransformCoordinatesFromFloatsToRef(Bp, Ip, lp, pp, op)
      }
      clone() {
        const pp = new ip(this.radius, this.directionRandomizer);
        return bp.b.DeepCopy(this, pp), pp
      }
      applyToShader(pp) {
        pp.setFloat("radius", this.radius), pp.setFloat("radiusRange", this.radiusRange), pp.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(pp) {
        pp.addUniform("radius", 1), pp.addUniform("radiusRange", 1), pp.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define SPHEREEMITTER"
      }
      getClassName() {
        return "SphereParticleEmitter"
      }
      serialize() {
        const pp = {};
        return pp.type = this.getClassName(), pp.radius = this.radius, pp.radiusRange = this.radiusRange, pp.directionRandomizer = this.directionRandomizer, pp
      }
      parse(pp) {
        this.radius = pp.radius, this.radiusRange = pp.radiusRange, this.directionRandomizer = pp.directionRandomizer
      }
    }
    class Up extends ip {
      constructor() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new zp.r(0, 1, 0),
          gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new zp.r(0, 1, 0);
        super(pp), this.direction1 = op, this.direction2 = gp
      }
      startDirectionFunction(pp, op, gp, Zp) {
        const Tp = (0, jp.p)(this.direction1.x, this.direction2.x),
          Op = (0, jp.p)(this.direction1.y, this.direction2.y),
          Dp = (0, jp.p)(this.direction1.z, this.direction2.z);
        Zp ? op.lgp(Tp, Op, Dp) : zp.r.TransformNormalFromFloatsToRef(Tp, Op, Dp, pp, op)
      }
      clone() {
        const pp = new Up(this.radius, this.direction1, this.direction2);
        return bp.b.DeepCopy(this, pp), pp
      }
      applyToShader(pp) {
        pp.setFloat("radius", this.radius), pp.setFloat("radiusRange", this.radiusRange), pp.setVector3("direction1", this.direction1), pp.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(pp) {
        pp.addUniform("radius", 1), pp.addUniform("radiusRange", 1), pp.addUniform("direction1", 3), pp.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define SPHEREEMITTER\n#define DIRECTEDSPHEREEMITTER"
      }
      getClassName() {
        return "SphereDirectedParticleEmitter"
      }
      serialize() {
        const pp = super.serialize();
        return pp.direction1 = this.direction1.Dgp(), pp.direction2 = this.direction2.Dgp(), pp
      }
      parse(pp) {
        super.parse(pp), zp.r.FromArrayToRef(pp.direction1, 0, this.direction1), zp.r.FromArrayToRef(pp.direction2, 0, this.direction2)
      }
    }
    class rp {
      constructor() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.radius = pp, this.height = op, this.radiusRange = gp, this.directionRandomizer = Zp, this._tempVector = zp.r.Zero()
      }
      startDirectionFunction(pp, op, gp, Zp, Tp) {
        gp.position.subtractToRef(pp.getTranslation(), this._tempVector), this._tempVector.normalize(), zp.r.TransformNormalToRef(this._tempVector, Tp, this._tempVector);
        const Op = (0, jp.p)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
        let Dp = Math.atan2(this._tempVector.x, this._tempVector.z);
        Dp += (0, jp.p)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = Op, this._tempVector.x = Math.sin(Dp), this._tempVector.z = Math.cos(Dp), this._tempVector.normalize(), Zp ? op.Ix(this._tempVector) : zp.r.TransformNormalFromFloatsToRef(this._tempVector.x, this._tempVector.y, this._tempVector.z, pp, op)
      }
      startPositionFunction(pp, op, gp, Zp) {
        const Tp = (0, jp.p)(-this.height / 2, this.height / 2),
          Op = (0, jp.p)(0, 2 * Math.PI),
          Dp = (0, jp.p)((1 - this.radiusRange) * (1 - this.radiusRange), 1),
          ap = Math.sqrt(Dp) * this.radius,
          Bp = ap * Math.cos(Op),
          Ip = ap * Math.sin(Op);
        Zp ? op.lgp(Bp, Tp, Ip) : zp.r.TransformCoordinatesFromFloatsToRef(Bp, Tp, Ip, pp, op)
      }
      clone() {
        const pp = new rp(this.radius, this.directionRandomizer);
        return bp.b.DeepCopy(this, pp), pp
      }
      applyToShader(pp) {
        pp.setFloat("radius", this.radius), pp.setFloat("height", this.height), pp.setFloat("radiusRange", this.radiusRange), pp.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(pp) {
        pp.addUniform("radius", 1), pp.addUniform("height", 1), pp.addUniform("radiusRange", 1), pp.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderParticleEmitter"
      }
      serialize() {
        const pp = {};
        return pp.type = this.getClassName(), pp.radius = this.radius, pp.height = this.height, pp.radiusRange = this.radiusRange, pp.directionRandomizer = this.directionRandomizer, pp
      }
      parse(pp) {
        this.radius = pp.radius, this.height = pp.height, this.radiusRange = pp.radiusRange, this.directionRandomizer = pp.directionRandomizer
      }
    }
    class dp extends rp {
      constructor() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new zp.r(0, 1, 0),
          Tp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new zp.r(0, 1, 0);
        super(pp, op, gp), this.direction1 = Zp, this.direction2 = Tp
      }
      startDirectionFunction(pp, op, gp, Zp) {
        const Tp = (0, jp.p)(this.direction1.x, this.direction2.x),
          Op = (0, jp.p)(this.direction1.y, this.direction2.y),
          Dp = (0, jp.p)(this.direction1.z, this.direction2.z);
        Zp ? op.lgp(Tp, Op, Dp) : zp.r.TransformNormalFromFloatsToRef(Tp, Op, Dp, pp, op)
      }
      clone() {
        const pp = new dp(this.radius, this.height, this.radiusRange, this.direction1, this.direction2);
        return bp.b.DeepCopy(this, pp), pp
      }
      applyToShader(pp) {
        pp.setFloat("radius", this.radius), pp.setFloat("height", this.height), pp.setFloat("radiusRange", this.radiusRange), pp.setVector3("direction1", this.direction1), pp.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(pp) {
        pp.addUniform("radius", 1), pp.addUniform("height", 1), pp.addUniform("radiusRange", 1), pp.addUniform("direction1", 3), pp.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER\n#define DIRECTEDCYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderDirectedParticleEmitter"
      }
      serialize() {
        const pp = super.serialize();
        return pp.direction1 = this.direction1.Dgp(), pp.direction2 = this.direction2.Dgp(), pp
      }
      parse(pp) {
        super.parse(pp), zp.r.FromArrayToRef(pp.direction1, 0, this.direction1), zp.r.FromArrayToRef(pp.direction2, 0, this.direction2)
      }
    }
    class Vp {
      get radius() {
        return this._radius
      }
      set radius(pp) {
        this._radius = pp, this._buildHeight()
      }
      get angle() {
        return this._angle
      }
      set angle(pp) {
        this._angle = pp, this._buildHeight()
      }
      _buildHeight() {
        0 !== this._angle ? this._height = this._radius / Math.tan(this._angle / 2) : this._height = 1
      }
      constructor() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.directionRandomizer = gp, this.radiusRange = 1, this.heightRange = 1, this.emitFromSpawnPointOnly = !1, this.angle = op, this.radius = pp
      }
      startDirectionFunction(pp, op, gp, Zp) {
        const Tp = gp.position.subtract(pp.getTranslation()).normalize(),
          Op = (0, jp.p)(0, this.directionRandomizer),
          Dp = (0, jp.p)(0, this.directionRandomizer),
          ap = (0, jp.p)(0, this.directionRandomizer);
        Tp.x += Op, Tp.y += Dp, Tp.z += ap, Tp.normalize(), Zp ? op.Ix(Tp) : zp.r.TransformNormalFromFloatsToRef(Tp.x, Tp.y, Tp.z, pp, op)
      }
      startPositionFunction(pp, op, gp, Zp) {
        const Tp = (0, jp.p)(0, 2 * Math.PI);
        let Op;
        this.emitFromSpawnPointOnly ? Op = 1e-4 : (Op = (0, jp.p)(0, this.heightRange), Op = 1 - Op * Op);
        let Dp = this._radius - (0, jp.p)(0, this._radius * this.radiusRange);
        Dp *= Op;
        const ap = Dp * Math.sin(Tp),
          Bp = Dp * Math.cos(Tp),
          Ip = Op * this._height;
        if (Zp) return op.x = ap, op.y = Ip, void(op.z = Bp);
        zp.r.TransformCoordinatesFromFloatsToRef(ap, Ip, Bp, pp, op)
      }
      clone() {
        const pp = new Vp(this._radius, this._angle, this.directionRandomizer);
        return bp.b.DeepCopy(this, pp), pp
      }
      applyToShader(pp) {
        pp.setFloat2("radius", this._radius, this.radiusRange), pp.setFloat("coneAngle", this._angle), pp.setFloat2("height", this._height, this.heightRange), pp.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(pp) {
        pp.addUniform("radius", 2), pp.addUniform("coneAngle", 1), pp.addUniform("height", 2), pp.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        let pp = "#define CONEEMITTER";
        return this.emitFromSpawnPointOnly && (pp += "\n#define CONEEMITTERSPAWNPOINT"), pp
      }
      getClassName() {
        return "ConeParticleEmitter"
      }
      serialize() {
        const pp = {};
        return pp.type = this.getClassName(), pp.radius = this._radius, pp.angle = this._angle, pp.directionRandomizer = this.directionRandomizer, pp.radiusRange = this.radiusRange, pp.heightRange = this.heightRange, pp.emitFromSpawnPointOnly = this.emitFromSpawnPointOnly, pp
      }
      parse(pp) {
        this.radius = pp.radius, this.angle = pp.angle, this.directionRandomizer = pp.directionRandomizer, this.radiusRange = void 0 !== pp.radiusRange ? pp.radiusRange : 1, this.heightRange = void 0 !== pp.heightRange ? pp.heightRange : 1, this.emitFromSpawnPointOnly = void 0 !== pp.emitFromSpawnPointOnly && pp.emitFromSpawnPointOnly
      }
    }
    class vp extends Vp {
      constructor() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new zp.r(0, 1, 0),
          Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new zp.r(0, 1, 0);
        super(pp, op), this.direction1 = gp, this.direction2 = Zp
      }
      startDirectionFunction(pp, op, gp, Zp) {
        const Tp = (0, jp.p)(this.direction1.x, this.direction2.x),
          Op = (0, jp.p)(this.direction1.y, this.direction2.y),
          Dp = (0, jp.p)(this.direction1.z, this.direction2.z);
        Zp ? op.lgp(Tp, Op, Dp) : zp.r.TransformNormalFromFloatsToRef(Tp, Op, Dp, pp, op)
      }
      clone() {
        const pp = new vp(this.radius, this.angle, this.direction1, this.direction2);
        return bp.b.DeepCopy(this, pp), pp
      }
      applyToShader(pp) {
        super.applyToShader(pp), pp.setVector3("direction1", this.direction1), pp.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(pp) {
        super.buildUniformLayout(pp), pp.addUniform("direction1", 3), pp.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CONEEMITTER\n#define DIRECTEDCONEEMITTER"
      }
      getClassName() {
        return "ConeDirectedParticleEmitter"
      }
      serialize() {
        const pp = super.serialize();
        return pp.direction1 = this.direction1.Dgp(), pp.direction2 = this.direction2.Dgp(), pp
      }
      parse(pp) {
        super.parse(pp), zp.r.FromArrayToRef(pp.direction1, 0, this.direction1), zp.r.FromArrayToRef(pp.direction2, 0, this.direction2)
      }
    }
    class Sp {
      get mesh() {
        return this._mesh
      }
      set mesh(pp) {
        this._mesh !== pp && (this._mesh = pp, pp ? (this._indices = pp.mZp(), this._positions = pp.getVerticesData(Op.i.PositionKind), this._normals = pp.getVerticesData(Op.i.NormalKind)) : (this._indices = null, this._positions = null, this._normals = null))
      }
      constructor() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this._indices = null, this._positions = null, this._normals = null, this._storedNormal = zp.r.Zero(), this._mesh = null, this.direction1 = new zp.r(0, 1, 0), this.direction2 = new zp.r(0, 1, 0), this.useMeshNormalsForDirection = !0, this.mesh = pp
      }
      startDirectionFunction(pp, op, gp, Zp) {
        if (this.useMeshNormalsForDirection && this._normals) return void zp.r.TransformNormalToRef(this._storedNormal, pp, op);
        const Tp = (0, jp.p)(this.direction1.x, this.direction2.x),
          Op = (0, jp.p)(this.direction1.y, this.direction2.y),
          Dp = (0, jp.p)(this.direction1.z, this.direction2.z);
        Zp ? op.lgp(Tp, Op, Dp) : zp.r.TransformNormalFromFloatsToRef(Tp, Op, Dp, pp, op)
      }
      startPositionFunction(pp, op, gp, Zp) {
        if (!this._indices || !this._positions) return;
        const Tp = 3 * (Math.random() * (this._indices.length / 3) | 0),
          Op = Math.random(),
          Dp = Math.random() * (1 - Op),
          ap = 1 - Op - Dp,
          Bp = this._indices[Tp],
          Ip = this._indices[Tp + 1],
          lp = this._indices[Tp + 2],
          bp = zp.l.Gy[0],
          jp = zp.l.Gy[1],
          qp = zp.l.Gy[2],
          Cp = zp.l.Gy[3];
        zp.r.FromArrayToRef(this._positions, 3 * Bp, bp), zp.r.FromArrayToRef(this._positions, 3 * Ip, jp), zp.r.FromArrayToRef(this._positions, 3 * lp, qp), Cp.x = Op * bp.x + Dp * jp.x + ap * qp.x, Cp.y = Op * bp.y + Dp * jp.y + ap * qp.y, Cp.z = Op * bp.z + Dp * jp.z + ap * qp.z, Zp ? op.lgp(Cp.x, Cp.y, Cp.z) : zp.r.TransformCoordinatesFromFloatsToRef(Cp.x, Cp.y, Cp.z, pp, op), this.useMeshNormalsForDirection && this._normals && (zp.r.FromArrayToRef(this._normals, 3 * Bp, bp), zp.r.FromArrayToRef(this._normals, 3 * Ip, jp), zp.r.FromArrayToRef(this._normals, 3 * lp, qp), this._storedNormal.x = Op * bp.x + Dp * jp.x + ap * qp.x, this._storedNormal.y = Op * bp.y + Dp * jp.y + ap * qp.y, this._storedNormal.z = Op * bp.z + Dp * jp.z + ap * qp.z)
      }
      clone() {
        const pp = new Sp(this.mesh);
        return bp.b.DeepCopy(this, pp), pp
      }
      applyToShader(pp) {
        pp.setVector3("direction1", this.direction1), pp.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(pp) {
        pp.addUniform("direction1", 3), pp.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return ""
      }
      getClassName() {
        return "MeshParticleEmitter"
      }
      serialize() {
        const pp = {};
        return pp.type = this.getClassName(), pp.direction1 = this.direction1.Dgp(), pp.direction2 = this.direction2.Dgp(), pp.meshId = this.mesh?.id, pp.useMeshNormalsForDirection = this.useMeshNormalsForDirection, pp
      }
      parse(pp, op) {
        zp.r.FromArrayToRef(pp.direction1, 0, this.direction1), zp.r.FromArrayToRef(pp.direction2, 0, this.direction2), pp.meshId && op && (this.mesh = op.getLastMeshById(pp.meshId)), this.useMeshNormalsForDirection = pp.useMeshNormalsForDirection
      }
    }
    class Rp {
      get targetStopDuration() {
        return this._targetStopDuration
      }
      set targetStopDuration(pp) {
        this._targetStopDuration !== pp && (this._targetStopDuration = pp)
      }
      get isNodeGenerated() {
        return !1
      }
      get noiseTexture() {
        return this._noiseTexture
      }
      set noiseTexture(pp) {
        this._noiseTexture !== pp && (this._noiseTexture = pp, this._reset())
      }
      get attractors() {
        return this._attractors.slice(0)
      }
      addAttractor(pp) {
        this._attractors.push(pp)
      }
      removeAttractor(pp) {
        const op = this._attractors.indexOf(pp); - 1 !== op && this._attractors.splice(op, 1)
      }
      get _isAnimationSheetEnabled() {
        return this._animationSheetEnabled
      }
      set _isAnimationSheetEnabled(pp) {
        this._animationSheetEnabled !== pp && (this._animationSheetEnabled = pp)
      }
      get isAnimationSheetEnabled() {
        return this._isAnimationSheetEnabled
      }
      set isAnimationSheetEnabled(pp) {
        this._isAnimationSheetEnabled != pp && (this._isAnimationSheetEnabled = pp, this._reset())
      }
      get useLogarithmicDepth() {
        return this._useLogarithmicDepth
      }
      set useLogarithmicDepth(pp) {
        this._useLogarithmicDepth = pp && this.rK().kU().getCaps().fragmentDepthSupported
      }
      rK() {
        return this._scene
      }
      _hasTargetStopDurationDependantGradient() {
        return this._startSizeGradients && this._startSizeGradients.length > 0 || this._emitRateGradients && this._emitRateGradients.length > 0 || this._lifeTimeGradients && this._lifeTimeGradients.length > 0
      }
      _setEngineBasedOnBlendMode(pp) {
        switch (pp) {
          case Rp.BLENDMODE_MULTIPLYADD:
            return;
          case Rp.BLENDMODE_ADD:
            pp = 1;
            break;
          case Rp.BLENDMODE_ONEONE:
            pp = 6;
            break;
          case Rp.BLENDMODE_STANDARD:
            pp = 2;
            break;
          case Rp.BLENDMODE_MULTIPLY:
            pp = 4;
            break;
          case Rp.BLENDMODE_SUBTRACT:
            pp = 3
        }
        this._engine.setAlphaMode(pp)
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
      addEmitRateGradient(pp, op, gp) {
        return this._emitRateGradients || (this._emitRateGradients = []), this._addFactorGradient(this._emitRateGradients, pp, op, gp), this
      }
      removeEmitRateGradient(pp) {
        return this._removeFactorGradient(this._emitRateGradients, pp), this
      }
      get direction1() {
        return this.particleEmitterType.direction1 ? this.particleEmitterType.direction1 : zp.r.Zero()
      }
      set direction1(pp) {
        this.particleEmitterType.direction1 && (this.particleEmitterType.direction1 = pp)
      }
      get direction2() {
        return this.particleEmitterType.direction2 ? this.particleEmitterType.direction2 : zp.r.Zero()
      }
      set direction2(pp) {
        this.particleEmitterType.direction2 && (this.particleEmitterType.direction2 = pp)
      }
      get minEmitBox() {
        return this.particleEmitterType.minEmitBox ? this.particleEmitterType.minEmitBox : zp.r.Zero()
      }
      set minEmitBox(pp) {
        this.particleEmitterType.minEmitBox && (this.particleEmitterType.minEmitBox = pp)
      }
      get maxEmitBox() {
        return this.particleEmitterType.maxEmitBox ? this.particleEmitterType.maxEmitBox : zp.r.Zero()
      }
      set maxEmitBox(pp) {
        this.particleEmitterType.maxEmitBox && (this.particleEmitterType.maxEmitBox = pp)
      }
      get billboardMode() {
        return this._billboardMode
      }
      set billboardMode(pp) {
        this._billboardMode !== pp && (this._billboardMode = pp, this._reset())
      }
      get isBillboardBased() {
        return this._isBillboardBased
      }
      set isBillboardBased(pp) {
        this._isBillboardBased !== pp && (this._isBillboardBased = pp, this._reset())
      }
      get imageProcessingConfiguration() {
        return this._imageProcessingConfiguration
      }
      set imageProcessingConfiguration(pp) {
        this._attachImageProcessingConfiguration(pp)
      }
      _attachImageProcessingConfiguration(pp) {
        pp !== this._imageProcessingConfiguration && (!pp && this._scene ? this._imageProcessingConfiguration = this._scene.imageProcessingConfiguration : this._imageProcessingConfiguration = pp)
      }
      _reset() {}
      _addFactorGradient(pp, op, gp, Tp) {
        const zp = new Zp.e(op, gp, Tp);
        pp.push(zp), pp.sort(((pp, op) => pp.gradient < op.gradient ? -1 : pp.gradient > op.gradient ? 1 : 0))
      }
      _removeFactorGradient(pp, op) {
        if (!pp) return;
        let gp = 0;
        for (const Zp of pp) {
          if (Zp.gradient === op) {
            pp.splice(gp, 1);
            break
          }
          gp++
        }
      }
      _removeGradientAndTexture(pp, op, gp) {
        if (!op) return this;
        let Zp = 0;
        for (const Tp of op) {
          if (Tp.gradient === pp) {
            op.splice(Zp, 1);
            break
          }
          Zp++
        }
        return gp && gp.dispose(), this
      }
      constructor(pp) {
        this.animations = [], this.renderingGroupId = 0, this.emitter = zp.r.Zero(), this.emitRate = 10, this.manualEmitCount = -1, this.updateSpeed = .01, this._targetStopDuration = 0, this.disposeOnStop = !1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minSize = 1, this.maxSize = 1, this.minScaleX = 1, this.maxScaleX = 1, this.minScaleY = 1, this.maxScaleY = 1, this.minInitialRotation = 0, this.maxInitialRotation = 0, this.minAngularSpeed = 0, this.maxAngularSpeed = 0, this.layerMask = 268435455, this.customShader = null, this.preventAutoStart = !1, this.applyFog = !1, this._wasDispatched = !1, this._rootUrl = "", this.noiseStrength = new zp.r(10, 10, 10), this._attractors = [], this.onAnimationEnd = null, this.blendMode = Rp.BLENDMODE_ONEONE, this.forceDepthWrite = !1, this.preWarmCycles = 0, this.preWarmStepOffset = 1, this.spriteCellChangeSpeed = 1, this.startSpriteCellID = 0, this.endSpriteCellID = 0, this.spriteCellWidth = 0, this.spriteCellHeight = 0, this.spriteCellLoop = !0, this.spriteRandomStartCell = !1, this.translationPivot = new zp.n(0, 0), this._animationSheetEnabled = !1, this.beginAnimationOnStart = !1, this.beginAnimationFrom = 0, this.beginAnimationTo = 60, this.beginAnimationLoop = !1, this.worldOffset = new zp.r(0, 0, 0), this._useLogarithmicDepth = !1, this.gravity = zp.r.Zero(), this._colorGradients = null, this._sizeGradients = null, this._lifeTimeGradients = null, this._angularSpeedGradients = null, this._velocityGradients = null, this._limitVelocityGradients = null, this._dragGradients = null, this._emitRateGradients = null, this._startSizeGradients = null, this._rampGradients = null, this._colorRemapGradients = null, this._alphaRemapGradients = null, this.startDelay = 0, this.limitVelocityDamping = .4, this.color1 = new Ip.c(1, 1, 1, 1), this.color2 = new Ip.c(1, 1, 1, 1), this.colorDead = new Ip.c(0, 0, 0, 1), this.textureMask = new Ip.c(1, 1, 1, 1), this._isSubEmitter = !1, this._billboardMode = 7, this._isBillboardBased = !0, this._imageProcessingConfigurationDefines = new Bp.d, this.id = pp, this.name = pp
      }
      createPointEmitter(pp, op) {
        const gp = function(pp, op) {
          const gp = new qp;
          return gp.direction1 = pp, gp.direction2 = op, gp
        }(pp, op);
        return this.particleEmitterType = gp, gp
      }
      createHemisphericEmitter() {
        const pp = function() {
          return new Cp(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = pp, pp
      }
      createSphereEmitter() {
        const pp = function() {
          return new ip(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = pp, pp
      }
      createDirectedSphereEmitter() {
        const pp = function() {
          let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new zp.r(0, 1, 0),
            gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new zp.r(0, 1, 0);
          return new Up(pp, op, gp)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new zp.r(0, 1, 0), arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new zp.r(0, 1, 0));
        return this.particleEmitterType = pp, pp
      }
      createCylinderEmitter() {
        const pp = function() {
          return new rp(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
        return this.particleEmitterType = pp, pp
      }
      createDirectedCylinderEmitter() {
        const pp = function() {
          let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
            gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new zp.r(0, 1, 0),
            Tp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new zp.r(0, 1, 0);
          return new dp(pp, op, gp, Zp, Tp)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new zp.r(0, 1, 0), arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new zp.r(0, 1, 0));
        return this.particleEmitterType = pp, pp
      }
      createConeEmitter() {
        const pp = function() {
          let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4;
          return new Vp(pp, op)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4);
        return this.particleEmitterType = pp, pp
      }
      createDirectedConeEmitter() {
        const pp = function() {
          let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4,
            gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new zp.r(0, 1, 0),
            Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new zp.r(0, 1, 0);
          return new vp(pp, op, gp, Zp)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new zp.r(0, 1, 0), arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new zp.r(0, 1, 0));
        return this.particleEmitterType = pp, pp
      }
      createBoxEmitter(pp, op, gp, Zp) {
        const Tp = new lp.b;
        return this.particleEmitterType = Tp, this.direction1 = pp, this.direction2 = op, this.minEmitBox = gp, this.maxEmitBox = Zp, Tp
      }
      createMeshEmitter() {
        const pp = function() {
          return new Sp(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null);
        return this.particleEmitterType = pp, pp
      }
    }
    Rp.BLENDMODE_ONEONE = 0, Rp.BLENDMODE_STANDARD = 1, Rp.BLENDMODE_ADD = 2, Rp.BLENDMODE_MULTIPLY = 3, Rp.BLENDMODE_MULTIPLYADD = 4, Rp.BLENDMODE_SUBTRACT = -1;
    class Fp {
      constructor() {
        this.attachedSubEmitters = null, this.currentColor1 = new Ip.c(0, 0, 0, 0), this.currentColor2 = new Ip.c(0, 0, 0, 0), this.currentSize1 = 0, this.currentSize2 = 0, this.currentAngularSpeed1 = 0, this.currentAngularSpeed2 = 0, this.currentVelocity1 = 0, this.currentVelocity2 = 0, this.scaledDirection = zp.r.Zero(), this.currentLimitVelocity1 = 0, this.currentLimitVelocity2 = 0, this.currentDrag1 = 0, this.currentDrag2 = 0
      }
      reset() {
        this.currentColorGradient = null, this.currentSizeGradient = null, this.currentAngularSpeedGradient = null, this.currentVelocityGradient = null, this.currentLimitVelocityGradient = null, this.currentDragGradient = null, this.randomCellOffset = void 0, this.randomNoiseCoordinates1 = null, this.randomNoiseCoordinates2 = null
      }
    }
    class Ap {
      constructor(pp) {
        this.particleSystem = pp, this.position = zp.r.Zero(), this.direction = zp.r.Zero(), this.color = new Ip.c(0, 0, 0, 0), this.colorStep = new Ip.c(0, 0, 0, 0), this.initialColor = new Ip.c(0, 0, 0, 0), this.colorDead = new Ip.c(0, 0, 0, 0), this.lifeTime = 1, this.age = 0, this.size = 0, this.scale = new zp.n(1, 1), this.angle = 0, this.angularSpeed = 0, this.cellIndex = 0, this.metadata = null, this._properties = new Fp, this.id = Ap._Count++, this.particleSystem.isAnimationSheetEnabled && this._updateCellInfoFromSystem()
      }
      _updateCellInfoFromSystem() {
        this.cellIndex = this.particleSystem.startSpriteCellID
      }
      updateCellIndex() {
        let pp = this.age,
          op = this.particleSystem.spriteCellChangeSpeed;
        this.particleSystem.spriteRandomStartCell && (void 0 === this._properties.randomCellOffset && (this._properties.randomCellOffset = Math.random() * this.lifeTime), 0 === op ? (op = 1, pp = this._properties.randomCellOffset) : pp += this._properties.randomCellOffset);
        const gp = this._properties.initialEndSpriteCellId - this._properties.initialStartSpriteCellId + 1;
        let Zp;
        Zp = this._properties.initialSpriteCellLoop ? (0, jp.d)(pp * op % this.lifeTime / this.lifeTime) : (0, jp.d)(pp * op / this.lifeTime), this.cellIndex = this._properties.initialStartSpriteCellId + Zp * gp | 0
      }
      _inheritParticleInfoToSubEmitter(pp) {
        if (pp.particleSystem.emitter.position) {
          const op = pp.particleSystem.emitter;
          if (op.position.Ix(this.position), pp.inheritDirection) {
            const pp = zp.l.Gy[0];
            this.direction.normalizeToRef(pp), op.setDirection(pp, 0, Math.PI / 2)
          }
        } else {
          pp.particleSystem.emitter.Ix(this.position)
        }
        this.direction.scaleToRef(pp.inheritedVelocityAmount / 2, zp.l.Gy[0]), pp.particleSystem._inheritedVelocityOffset.Ix(zp.l.Gy[0])
      }
      _inheritParticleInfoToSubEmitters() {
        if (this._properties.attachedSubEmitters && this._properties.attachedSubEmitters.length > 0)
          for (const pp of this._properties.attachedSubEmitters) this._inheritParticleInfoToSubEmitter(pp)
      }
      _reset() {
        this._properties.onReset && this._properties.onReset(), this.age = 0, this.id = Ap._Count++, this._properties.reset(), this.metadata = null, this.cellIndex = this.particleSystem.startSpriteCellID
      }
      copyTo(pp) {
        pp.position.Ix(this.position), this._properties.initialDirection ? pp._properties.initialDirection ? pp._properties.initialDirection.Ix(this._properties.initialDirection) : pp._properties.initialDirection = this._properties.initialDirection.clone() : pp._properties.initialDirection = null, pp.direction.Ix(this.direction), this._properties.localPosition && (pp._properties.localPosition ? pp._properties.localPosition.Ix(this._properties.localPosition) : pp._properties.localPosition = this._properties.localPosition.clone()), pp.color.Ix(this.color), pp.colorStep.Ix(this.colorStep), pp.initialColor.Ix(this.initialColor), pp.colorDead.Ix(this.colorDead), pp.lifeTime = this.lifeTime, pp.age = this.age, pp._properties.randomCellOffset = this._properties.randomCellOffset, pp.size = this.size, pp.scale.Ix(this.scale), pp.angle = this.angle, pp.angularSpeed = this.angularSpeed, pp.particleSystem = this.particleSystem, pp.cellIndex = this.cellIndex, pp.id = this.id, pp._properties.attachedSubEmitters = this._properties.attachedSubEmitters, this._properties.currentColorGradient && (pp._properties.currentColorGradient = this._properties.currentColorGradient, pp._properties.currentColor1.Ix(this._properties.currentColor1), pp._properties.currentColor2.Ix(this._properties.currentColor2)), this._properties.currentSizeGradient && (pp._properties.currentSizeGradient = this._properties.currentSizeGradient, pp._properties.currentSize1 = this._properties.currentSize1, pp._properties.currentSize2 = this._properties.currentSize2), this._properties.currentAngularSpeedGradient && (pp._properties.currentAngularSpeedGradient = this._properties.currentAngularSpeedGradient, pp._properties.currentAngularSpeed1 = this._properties.currentAngularSpeed1, pp._properties.currentAngularSpeed2 = this._properties.currentAngularSpeed2), this._properties.currentVelocityGradient && (pp._properties.currentVelocityGradient = this._properties.currentVelocityGradient, pp._properties.currentVelocity1 = this._properties.currentVelocity1, pp._properties.currentVelocity2 = this._properties.currentVelocity2), this._properties.currentLimitVelocityGradient && (pp._properties.currentLimitVelocityGradient = this._properties.currentLimitVelocityGradient, pp._properties.currentLimitVelocity1 = this._properties.currentLimitVelocity1, pp._properties.currentLimitVelocity2 = this._properties.currentLimitVelocity2), this._properties.currentDragGradient && (pp._properties.currentDragGradient = this._properties.currentDragGradient, pp._properties.currentDrag1 = this._properties.currentDrag1, pp._properties.currentDrag2 = this._properties.currentDrag2), this.particleSystem.isAnimationSheetEnabled && (pp._properties.initialStartSpriteCellId = this._properties.initialStartSpriteCellId, pp._properties.initialEndSpriteCellId = this._properties.initialEndSpriteCellId, pp._properties.initialSpriteCellLoop = this._properties.initialSpriteCellLoop), this.particleSystem.useRampGradients && (pp.remapData && this.remapData ? pp.remapData.Ix(this.remapData) : pp.remapData = new zp.s(0, 0, 0, 0)), this._properties.randomNoiseCoordinates1 && this._properties.randomNoiseCoordinates2 && (pp._properties.randomNoiseCoordinates1 && pp._properties.randomNoiseCoordinates2 ? (pp._properties.randomNoiseCoordinates1.Ix(this._properties.randomNoiseCoordinates1), pp._properties.randomNoiseCoordinates2.Ix(this._properties.randomNoiseCoordinates2)) : (pp._properties.randomNoiseCoordinates1 = this._properties.randomNoiseCoordinates1.clone(), pp._properties.randomNoiseCoordinates2 = this._properties.randomNoiseCoordinates2.clone())), pp.metadata = this.metadata
      }
    }
    Ap._Count = 0;
    var yp = gp(43557);
    class sp {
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
      constructor(pp, op, gp, Zp) {
        if (this._events = new Array, this._currentFrame = 0, this._originalValue = new Array, this._originalBlendValue = null, this._offsetsCache = {}, this._highLimitsCache = {}, this._stopped = !1, this._blendingFactor = 0, this._currentValue = null, this._currentActiveTarget = null, this._directTarget = null, this._targetPath = "", this._weight = 1, this._absoluteFrameOffset = 0, this._previousElapsedTime = 0, this._yoyoDirection = 1, this._previousAbsoluteFrame = 0, this._playbackFrom = 0, this._playbackTo = 0, this._playbackFrames = 0, this._playbackProgress = 0, this._playbackSyncRoot = null, this._playbackJumped = !1, this._playbackSyncMasterPlayed = 0, this._playbackSyncMasterFrame = 0, this._targetIsArray = !1, this._coreRuntimeAnimation = null, this._animation = op, this.kl = pp, this._scene = gp, this._host = Zp, this._activeTargets = [], op._runtimeAnimations.push(this), this._animationState = {
            key: 0,
            repeatCount: 0,
            fz: this._getCorrectLoopMode()
          }, this._animation.dataType === yp.c.ANIMATIONTYPE_MATRIX && (this._animationState.workValue = zp.c.Zero()), this._keys = this._animation.getKeys(), this._minFrame = this._keys[0].frame, this._maxFrame = this._keys[this._keys.length - 1].frame, 0 !== this._minFrame) {
          const pp = {
            frame: 0,
            value: this._keys[0].value
          };
          this._keys.splice(0, 0, pp)
        }
        if (this.kl instanceof Array) {
          let pp = 0;
          for (const op of this.kl) this._preparePath(op, pp), this._getOriginalValues(pp), pp++;
          this._targetIsArray = !0
        } else this._preparePath(this.kl), this._getOriginalValues(), this._targetIsArray = !1, this._directTarget = this._activeTargets[0];
        const Tp = op.getEvents();
        if (Tp && Tp.length > 0)
          for (const zp of Tp) this._events.push(zp._clone());
        this._enableBlending = pp && pp.animationPropertiesOverride ? pp.animationPropertiesOverride.enableBlending : this._animation.enableBlending
      }
      _preparePath(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const gp = this._animation.targetPropertyPath;
        if (gp.length > 1) {
          let Zp = pp;
          for (let pp = 0; pp < gp.length - 1; pp++) {
            const op = gp[pp];
            if (Zp = Zp[op], void 0 === Zp) throw new Error(`Invalid property (${op}) in property path (${gp.join(".")})`)
          }
          this._targetPath = gp[gp.length - 1], this._activeTargets[op] = Zp
        } else this._targetPath = gp[0], this._activeTargets[op] = pp;
        if (void 0 === this._activeTargets[op][this._targetPath]) throw new Error(`Invalid property (${this._targetPath}) in property path (${gp.join(".")})`)
      }
      get animation() {
        return this._animation
      }
      reset() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
          if (this.kl instanceof Array) {
            let pp = 0;
            for (const op of this.kl) void 0 !== this._originalValue[pp] && this._setValue(op, this._activeTargets[pp], this._originalValue[pp], -1, pp), pp++
          } else void 0 !== this._originalValue[0] && this._setValue(this.kl, this._directTarget, this._originalValue[0], -1, 0);
        this._offsetsCache = {}, this._highLimitsCache = {}, this._currentFrame = 0, this._blendingFactor = 0;
        for (let pp = 0; pp < this._events.length; pp++) this._events[pp].isDone = !1
      }
      isStopped() {
        return this._stopped
      }
      dispose() {
        const pp = this._animation.runtimeAnimations.indexOf(this);
        pp > -1 && this._animation.runtimeAnimations.splice(pp, 1)
      }
      setValue(pp, op) {
        if (this._targetIsArray)
          for (let gp = 0; gp < this.kl.length; gp++) {
            const Zp = this.kl[gp];
            this._setValue(Zp, this._activeTargets[gp], pp, op, gp)
          } else this._setValue(this.kl, this._directTarget, pp, op, 0)
      }
      _getOriginalValues() {
        let pp, op = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        const gp = this._activeTargets[op];
        if (yp.c.InheritOriginalValueFromActiveAnimations) {
          const pp = this._scene._activeAnimatables;
          for (let Zp = 0; Zp < pp.length; Zp++) {
            const Tp = pp[Zp]._runtimeAnimations;
            for (let pp = 0; pp < Tp.length; pp++) {
              const Zp = Tp[pp];
              if (Zp !== this && Zp._targetPath === this._targetPath)
                for (let pp = 0; pp < Zp._activeTargets.length; pp++)
                  if (Zp._activeTargets[pp] === gp && void 0 !== Zp._originalValue[pp]) return void(Zp._originalValue[pp] && Zp._originalValue[pp].clone ? this._originalValue[op] = Zp._originalValue[pp].clone() : this._originalValue[op] = Zp._originalValue[pp])
            }
          }
        }
        pp = gp.getLocalMatrix && "_matrix" === this._targetPath ? gp.getLocalMatrix() : gp[this._targetPath], pp && pp.clone ? this._originalValue[op] = pp.clone() : this._originalValue[op] = pp
      }
      _registerTargetForLateAnimationBinding(pp, op) {
        const gp = pp.target;
        this._scene._registeredForLateAnimationBindings.pushNoDuplicate(gp), gp._lateAnimationHolders || (gp._lateAnimationHolders = {}), gp._lateAnimationHolders[pp.targetPath] || (gp._lateAnimationHolders[pp.targetPath] = {
          totalWeight: 0,
          totalAdditiveWeight: 0,
          animations: [],
          additiveAnimations: [],
          originalValue: op
        }), pp.isAdditive ? (gp._lateAnimationHolders[pp.targetPath].additiveAnimations.push(pp), gp._lateAnimationHolders[pp.targetPath].totalAdditiveWeight += pp.weight) : (gp._lateAnimationHolders[pp.targetPath].animations.push(pp), gp._lateAnimationHolders[pp.targetPath].totalWeight += pp.weight)
      }
      _setValue(pp, op, gp, Zp, Tp) {
        const Op = this._scene._animationWrites,
          Dp = this._scene._animationWriteCount++;
        let ap = Op[Dp];
        if (ap || (ap = Op[Dp] = {
            runtimeAnimation: this,
            target: pp,
            weight: Zp,
            additive: !1,
            blendingFactor: 1,
            wb: !1
          }), ap.runtimeAnimation = this, ap.target = pp, ap.weight = Zp, ap.additive = this.isAdditive, ap.wb = !1, this._currentActiveTarget = op, this._weight = Zp, this._enableBlending && this._blendingFactor <= 1) {
          if (!this._originalBlendValue) {
            const pp = op[this._targetPath];
            pp.clone ? this._originalBlendValue = pp.clone() : this._originalBlendValue = pp
          }
          this._originalBlendValue.m ? yp.c.AllowMatrixDecomposeForInterpolation ? this._currentValue ? zp.c.DecomposeLerpToRef(this._originalBlendValue, gp, this._blendingFactor, this._currentValue) : this._currentValue = zp.c.DecomposeLerp(this._originalBlendValue, gp, this._blendingFactor) : this._currentValue ? zp.c.LerpToRef(this._originalBlendValue, gp, this._blendingFactor, this._currentValue) : this._currentValue = zp.c.Lerp(this._originalBlendValue, gp, this._blendingFactor) : this._currentValue = yp.c._UniversalLerp(this._originalBlendValue, gp, this._blendingFactor);
          const Zp = pp && pp.animationPropertiesOverride ? pp.animationPropertiesOverride.blendingSpeed : this._animation.blendingSpeed;
          ap.blendingFactor = this._blendingFactor, this._blendingFactor += Zp
        } else ap.blendingFactor = 1, this._currentValue ? this._currentValue.Ix ? this._currentValue.Ix(gp) : this._currentValue = gp : this._currentValue = gp?.clone ? gp.clone() : gp; - 1 !== Zp ? this._registerTargetForLateAnimationBinding(this, this._originalValue[Tp]) : this._animationState.fz === yp.c.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT ? this._currentValue.addToRef ? this._currentValue.addToRef(this._originalValue[Tp], op[this._targetPath]) : op[this._targetPath] = this._originalValue[Tp] + this._currentValue : op[this._targetPath] = this._currentValue, pp.LZp && pp.LZp(this._animation.targetProperty)
      }
      _getCorrectLoopMode() {
        if (this.kl && this.kl.animationPropertiesOverride) {
          return "MorphTarget" === this.kl.getClassName?.() && null == this.kl._animationPropertiesOverride ? this._animation.fz : this.kl.animationPropertiesOverride.fz
        }
        return this._animation.fz
      }
      goToFrame(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        const gp = this._animation.getKeys();
        pp < gp[0].frame ? pp = gp[0].frame : pp > gp[gp.length - 1].frame && (pp = gp[gp.length - 1].frame);
        const Zp = this._events;
        if (Zp.length)
          for (let zp = 0; zp < Zp.length; zp++) Zp[zp].onlyOnce || (Zp[zp].isDone = Zp[zp].frame < pp);
        this._currentFrame = pp;
        const Tp = this._animation._interpolate(pp, this._animationState);
        this.setValue(Tp, op)
      }
      _prepareForSpeedRatioChange(pp) {
        const op = this._previousElapsedTime * (this._animation.framePerSecond * pp) / 1e3;
        this._absoluteFrameOffset = this._previousAbsoluteFrame - op
      }
      animate(pp, op, gp, Zp, Tp) {
        let zp = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : -1;
        const Op = this._animation,
          Dp = Op.targetPropertyPath;
        if (!Dp || Dp.length < 1) return this._stopped = !0, !1;
        let ap, Bp = !0;
        const Ip = this._events;
        let lp;
        if (this._coreRuntimeAnimation) lp = gp - op, ap = this._coreRuntimeAnimation.currentFrame, this._currentFrame = ap, this._animationState.repeatCount = this._coreRuntimeAnimation._animationState.repeatCount, this._animationState.highLimitValue = this._coreRuntimeAnimation._animationState.highLimitValue, this._animationState.offsetValue = this._coreRuntimeAnimation._animationState.offsetValue, this._playbackFrom = this._coreRuntimeAnimation._playbackFrom, this._playbackTo = this._coreRuntimeAnimation._playbackTo, this._playbackFrames = this._coreRuntimeAnimation._playbackFrames, this._playbackProgress = this._coreRuntimeAnimation._playbackProgress, this._playbackJumped = this._coreRuntimeAnimation._playbackJumped, this._playbackSyncRoot = this._coreRuntimeAnimation._playbackSyncRoot;
        else {
          let zp;
          (op < this._minFrame || op > this._maxFrame) && (op = this._minFrame), (gp < this._minFrame || gp > this._maxFrame) && (gp = this._maxFrame), lp = gp - op;
          let Dp = pp * (Op.framePerSecond * Tp) / 1e3 + this._absoluteFrameOffset,
            bp = 0,
            jp = !1;
          const qp = Zp && this._animationState.fz === yp.c.ANIMATIONLOOPMODE_YOYO;
          if (qp) {
            const pp = (Dp - op) / lp,
              gp = Math.sin(pp * Math.PI);
            Dp = Math.abs(gp) * lp + op;
            const Zp = gp >= 0 ? 1 : -1;
            this._yoyoDirection !== Zp && (jp = !0), this._yoyoDirection = Zp
          }
          if (this._previousElapsedTime = pp, this._previousAbsoluteFrame = Dp, !Zp && gp >= op && (Dp >= lp && Tp > 0 || Dp <= 0 && Tp < 0)) Bp = !1, bp = Op.evaluate(gp);
          else if (!Zp && op >= gp && (Dp <= lp && Tp < 0 || Dp >= 0 && Tp > 0)) Bp = !1, bp = Op.evaluate(op);
          else if (this._animationState.fz !== yp.c.ANIMATIONLOOPMODE_CYCLE) {
            const pp = gp.toString() + op.toString();
            if (!this._offsetsCache[pp]) {
              this._animationState.repeatCount = 0, this._animationState.fz = yp.c.ANIMATIONLOOPMODE_CYCLE;
              const Zp = Op._interpolate(op, this._animationState),
                Tp = Op._interpolate(gp, this._animationState);
              switch (this._animationState.fz = this._getCorrectLoopMode(), Op.dataType) {
                case yp.c.ANIMATIONTYPE_FLOAT:
                  this._offsetsCache[pp] = Tp - Zp;
                  break;
                case yp.c.ANIMATIONTYPE_QUATERNION:
                case yp.c.ANIMATIONTYPE_VECTOR3:
                case yp.c.ANIMATIONTYPE_VECTOR2:
                case yp.c.ANIMATIONTYPE_SIZE:
                case yp.c.ANIMATIONTYPE_COLOR3:
                case yp.c.ANIMATIONTYPE_COLOR4:
                  this._offsetsCache[pp] = Tp.subtract(Zp)
              }
              this._highLimitsCache[pp] = Tp
            }
            bp = this._highLimitsCache[pp], zp = this._offsetsCache[pp]
          }
          if (void 0 === zp) switch (Op.dataType) {
            case yp.c.ANIMATIONTYPE_FLOAT:
              zp = 0;
              break;
            case yp.c.ANIMATIONTYPE_QUATERNION:
              zp = yp.n;
              break;
            case yp.c.ANIMATIONTYPE_VECTOR3:
              zp = yp.v;
              break;
            case yp.c.ANIMATIONTYPE_VECTOR2:
              zp = yp.s;
              break;
            case yp.c.ANIMATIONTYPE_SIZE:
              zp = yp.o;
              break;
            case yp.c.ANIMATIONTYPE_COLOR3:
              zp = yp.g;
              break;
            case yp.c.ANIMATIONTYPE_COLOR4:
              zp = yp.j
          }
          const Cp = this._host ? this._host.syncRoot : null;
          let ip, Up = this._playbackFrames,
            rp = !1;
          if (Cp) {
            const pp = Cp.toFrame - Cp.fromFrame,
              gp = Cp.masterFrame,
              Zp = (gp - Cp.fromFrame) / pp;
            ap = op + lp * Zp;
            const Tp = Cp.getAnimations()[0];
            if (Tp && 0 !== pp) {
              const pp = lp * Zp,
                op = Tp._playbackTo - Tp._playbackFrom;
              if (0 !== op && Tp._playbackFrom <= Cp.fromFrame && Tp._playbackTo >= Cp.toFrame) {
                Up = lp * Math.round((Tp._playbackFrames - (Tp._currentFrame - Tp._playbackFrom)) / op) + pp
              } else rp = (gp - this._playbackSyncMasterFrame) * (Tp._playbackFrames - this._playbackSyncMasterPlayed) < 0, Up = pp;
              rp = rp || Tp._playbackJumped, this._playbackSyncMasterPlayed = Tp._playbackFrames, this._playbackSyncMasterFrame = gp
            }
          } else ap = Dp > 0 && op > gp || Dp < 0 && op < gp ? Bp && 0 !== lp ? gp + Dp % lp : op : Bp && 0 !== lp ? op + Dp % lp : gp;
          if (!qp && (Tp > 0 && this.currentFrame > ap || Tp < 0 && this.currentFrame < ap) || qp && jp) {
            this._onLoop();
            for (let pp = 0; pp < Ip.length; pp++) Ip[pp].onlyOnce || (Ip[pp].isDone = !1);
            this._animationState.key = Tp > 0 ? 0 : Op.getKeys().length - 1
          }
          if (this._currentFrame = ap, this._animationState.repeatCount = 0 === lp ? 0 : Dp / lp | 0, this._animationState.highLimitValue = bp, this._animationState.offsetValue = zp, this._playbackFrom = op, this._playbackTo = gp, this._playbackJumped = rp, this._playbackSyncRoot = Cp, Cp) ip = Up;
          else if (Bp) ip = qp ? ap === op && Dp === gp ? lp : ap - op : Dp;
          else {
            const pp = 0 !== lp ? Math.floor(this._playbackFrames / lp) : 0;
            ip = (ap === gp ? pp + 1 : pp) * lp
          }
          this._playbackFrames = ip, this._playbackProgress = this._animationState.fz === yp.c.ANIMATIONLOOPMODE_CONSTANT && this._animationState.repeatCount > 0 ? lp : ip
        }
        const bp = Op._interpolate(ap, this._animationState);
        if (this.setValue(bp, zp), Ip.length)
          for (let jp = 0; jp < Ip.length; jp++)
            if (lp >= 0 && ap >= Ip[jp].frame && Ip[jp].frame >= op || lp < 0 && ap <= Ip[jp].frame && Ip[jp].frame <= op) {
              const pp = Ip[jp];
              pp.isDone || (pp.onlyOnce && (Ip.splice(jp, 1), jp--), pp.isDone = !0, pp.action(ap))
            } return Bp || (this._stopped = !0), Bp
      }
    }
    var Jp = gp(42213);
    class Lp {
      get syncRoot() {
        return this._syncRoot
      }
      get masterFrame() {
        return 0 === this._runtimeAnimations.length ? 0 : this._runtimeAnimations[0].currentFrame
      }
      get weight() {
        return this._weight
      }
      set weight(pp) {
        this._weight = -1 !== pp ? Math.min(Math.max(pp, 0), 1) : -1
      }
      get speedRatio() {
        return this._speedRatio
      }
      set speedRatio(pp) {
        for (let op = 0; op < this._runtimeAnimations.length; op++) {
          this._runtimeAnimations[op]._prepareForSpeedRatioChange(pp)
        }
        this._speedRatio = pp, null !== this._goToFrame && this.goToFrame(this._goToFrame)
      }
      get elapsedTime() {
        return null === this._localDelayOffset ? 0 : this._scene._animationTime - this._localDelayOffset
      }
      constructor(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 100,
          zp = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Op = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          Dp = arguments.length > 6 ? arguments[6] : void 0,
          ap = arguments.length > 7 ? arguments[7] : void 0,
          Bp = arguments.length > 8 ? arguments[8] : void 0,
          Ip = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          lp = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0;
        this.target = op, this.fromFrame = gp, this.toFrame = Zp, this.loopAnimation = zp, this.onAnimationEnd = Dp, this.onAnimationLoop = Bp, this.isAdditive = Ip, this.playOrder = lp, this._localDelayOffset = null, this._pausedDelay = null, this._manualJumpDelay = null, this._runtimeAnimations = new Array, this.Jl = !1, this._speedRatio = 1, this._weight = -1, this._previousWeight = -1, this._syncRoot = null, this._frameToSyncFromJump = null, this._goToFrame = null, this.disposeOnEnd = !0, this.animationStarted = !1, this.onAnimationEndObservable = new Tp.d, this.onAnimationLoopObservable = new Tp.d, this._scene = pp, ap && this.appendAnimations(op, ap), this._speedRatio = Op, pp._activeAnimatables.push(this)
      }
      syncWith(pp) {
        if (this._syncRoot = pp, pp) {
          const pp = this._scene._activeAnimatables.indexOf(this);
          pp > -1 && (this._scene._activeAnimatables.splice(pp, 1), this._scene._activeAnimatables.push(this))
        }
        return this
      }
      getAnimations() {
        return this._runtimeAnimations
      }
      appendAnimations(pp, op) {
        for (let gp = 0; gp < op.length; gp++) {
          const Zp = op[gp],
            Tp = new sp(pp, Zp, this._scene, this);
          Tp._onLoop = () => {
            this.onAnimationLoopObservable.notifyObservers(this), this.onAnimationLoop && this.onAnimationLoop()
          }, this._runtimeAnimations.push(Tp)
        }
      }
      getAnimationByTargetProperty(pp) {
        const op = this._runtimeAnimations;
        for (let gp = 0; gp < op.length; gp++)
          if (op[gp].animation.targetProperty === pp) return op[gp].animation;
        return null
      }
      getRuntimeAnimationByTargetProperty(pp) {
        const op = this._runtimeAnimations;
        for (let gp = 0; gp < op.length; gp++)
          if (op[gp].animation.targetProperty === pp) return op[gp];
        return null
      }
      reset() {
        const pp = this._runtimeAnimations;
        for (let op = 0; op < pp.length; op++) pp[op].reset(!0);
        this._localDelayOffset = null, this._pausedDelay = null
      }
      enableBlending(pp) {
        const op = this._runtimeAnimations;
        for (let gp = 0; gp < op.length; gp++) op[gp].animation.enableBlending = !0, op[gp].animation.blendingSpeed = pp
      }
      disableBlending() {
        const pp = this._runtimeAnimations;
        for (let op = 0; op < pp.length; op++) pp[op].animation.enableBlending = !1
      }
      goToFrame(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const gp = this._runtimeAnimations;
        if (gp[0]) {
          const op = gp[0].animation.framePerSecond;
          this._frameToSyncFromJump = this._frameToSyncFromJump ?? gp[0].currentFrame;
          const Zp = 0 === this.speedRatio ? 0 : (pp - this._frameToSyncFromJump) / op * 1e3 / this.speedRatio;
          this._manualJumpDelay = -Zp
        }
        for (let Zp = 0; Zp < gp.length; Zp++) gp[Zp].goToFrame(pp, op ? this._weight : -1);
        this._goToFrame = pp
      }
      get paused() {
        return this.Jl
      }
      pause() {
        this.Jl || (this.Jl = !0)
      }
      restart() {
        this.Jl = !1
      }
      _raiseOnAnimationEnd() {
        this.onAnimationEnd && this.onAnimationEnd(), this.onAnimationEndObservable.notifyObservers(this)
      }
      stop(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Zp = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (pp || op) {
          const Tp = this._scene._activeAnimatables.indexOf(this);
          if (Tp > -1) {
            const zp = this._runtimeAnimations;
            for (let gp = zp.length - 1; gp >= 0; gp--) {
              const Zp = zp[gp];
              pp && Zp.animation.name != pp || (op && !op(Zp.target) || (Zp.dispose(), zp.splice(gp, 1)))
            }
            0 == zp.length && (gp || this._scene._activeAnimatables.splice(Tp, 1), Zp || this._raiseOnAnimationEnd())
          }
        } else {
          const pp = this._scene._activeAnimatables.indexOf(this);
          if (pp > -1) {
            gp || this._scene._activeAnimatables.splice(pp, 1);
            const op = this._runtimeAnimations;
            for (let pp = 0; pp < op.length; pp++) op[pp].dispose();
            this._runtimeAnimations.length = 0, Zp || this._raiseOnAnimationEnd()
          }
        }
      }
      async waitAsync() {
        return await new Promise((pp => {
          this.onAnimationEndObservable.add((() => {
            pp(this)
          }), void 0, void 0, this, !0)
        }))
      }
      _animate(pp) {
        if (this.Jl) return this.animationStarted = !1, null === this._pausedDelay && (this._pausedDelay = pp), !0;
        if (null === this._localDelayOffset ? (this._localDelayOffset = pp, this._pausedDelay = null) : null !== this._pausedDelay && (this._localDelayOffset += pp - this._pausedDelay, this._pausedDelay = null), null !== this._manualJumpDelay && (this._localDelayOffset += this.speedRatio < 0 ? -this._manualJumpDelay : this._manualJumpDelay, this._manualJumpDelay = null, this._frameToSyncFromJump = null), this._goToFrame = null, !Lp.ProcessPausedAnimatables && 0 === this._weight && 0 === this._previousWeight) return !0;
        this._previousWeight = this._weight;
        let op = !1;
        const gp = this._runtimeAnimations;
        let Zp;
        for (Zp = 0; Zp < gp.length; Zp++) {
          const Tp = gp[Zp].animate(pp - this._localDelayOffset, this.fromFrame, this.toFrame, this.loopAnimation, this._speedRatio, this._weight);
          op = op || Tp
        }
        if (this.animationStarted = op, !op) {
          if (this.disposeOnEnd)
            for (Zp = this._scene._activeAnimatables.indexOf(this), this._scene._activeAnimatables.splice(Zp, 1), Zp = 0; Zp < gp.length; Zp++) gp[Zp].dispose();
          this._raiseOnAnimationEnd(), this.disposeOnEnd && (this.onAnimationEnd = null, this.onAnimationLoop = null, this.onAnimationLoopObservable.clear(), this.onAnimationEndObservable.clear())
        }
        return op
      }
    }

    function kp(pp) {
      if (0 === pp.totalWeight && 0 === pp.totalAdditiveWeight) return pp.originalValue;
      let op = 1;
      const gp = zp.l.Gy[0],
        Zp = zp.l.Gy[1],
        Tp = zp.l.Quaternion[0];
      let Op = 0;
      const Dp = pp.animations[0],
        ap = pp.originalValue;
      let Bp, Ip = !1;
      if (pp.totalWeight < 1) Bp = 1 - pp.totalWeight, ap.decompose(Zp, Tp, gp);
      else {
        if (Op = 1, op = pp.totalWeight, Bp = Dp.weight / op, 1 == Bp) {
          if (!pp.totalAdditiveWeight) return Dp.currentValue;
          Ip = !0
        }
        Dp.currentValue.decompose(Zp, Tp, gp)
      }
      if (!Ip) {
        Zp.scaleInPlace(Bp), gp.scaleInPlace(Bp), Tp.scaleInPlace(Bp);
        for (let Dp = Op; Dp < pp.animations.length; Dp++) {
          const Op = pp.animations[Dp];
          if (0 === Op.weight) continue;
          Bp = Op.weight / op;
          const ap = zp.l.Gy[2],
            Ip = zp.l.Gy[3],
            lp = zp.l.Quaternion[1];
          Op.currentValue.decompose(Ip, lp, ap), Ip.scaleAndAddToRef(Bp, Zp), lp.scaleAndAddToRef(zp.d.Dot(Tp, lp) > 0 ? Bp : -Bp, Tp), ap.scaleAndAddToRef(Bp, gp)
        }
        Tp.normalize()
      }
      for (let bp = 0; bp < pp.additiveAnimations.length; bp++) {
        const op = pp.additiveAnimations[bp];
        if (0 === op.weight) continue;
        const Op = zp.l.Gy[2],
          Dp = zp.l.Gy[3],
          ap = zp.l.Quaternion[1];
        op.currentValue.decompose(Dp, ap, Op), Dp.multiplyToRef(Zp, Dp), zp.r.LerpToRef(Zp, Dp, op.weight, Zp), Tp.multiplyToRef(ap, ap), zp.d.SlerpToRef(Tp, ap, op.weight, Tp), Op.scaleAndAddToRef(op.weight, gp)
      }
      const lp = Dp ? Dp._animationState.workValue : zp.l.Matrix[0].clone();
      return zp.c.ComposeToRef(Zp, Tp, gp, lp), lp
    }

    function Mp(pp, op) {
      if (0 === pp.totalWeight && 0 === pp.totalAdditiveWeight) return op;
      const gp = pp.animations[0],
        Zp = pp.originalValue;
      let Tp = op;
      if (0 === pp.totalWeight && pp.totalAdditiveWeight > 0) Tp.Ix(Zp);
      else if (1 === pp.animations.length) {
        if (zp.d.SlerpToRef(Zp, gp.currentValue, Math.min(1, pp.totalWeight), Tp), 0 === pp.totalAdditiveWeight) return Tp
      } else if (pp.animations.length > 1) {
        let gp, Op, Dp = 1;
        if (pp.totalWeight < 1) {
          const op = 1 - pp.totalWeight;
          gp = [], Op = [], gp.push(Zp), Op.push(op)
        } else {
          if (2 === pp.animations.length && (zp.d.SlerpToRef(pp.animations[0].currentValue, pp.animations[1].currentValue, pp.animations[1].weight / pp.totalWeight, op), 0 === pp.totalAdditiveWeight)) return op;
          gp = [], Op = [], Dp = pp.totalWeight
        }
        for (let op = 0; op < pp.animations.length; op++) {
          const Zp = pp.animations[op];
          gp.push(Zp.currentValue), Op.push(Zp.weight / Dp)
        }
        let ap = 0;
        for (let pp = 0; pp < gp.length;) pp ? (ap += Op[pp], zp.d.SlerpToRef(Tp, gp[pp], Op[pp] / ap, Tp), pp++) : (zp.d.SlerpToRef(gp[pp], gp[pp + 1], Op[pp + 1] / (Op[pp] + Op[pp + 1]), op), Tp = op, ap = Op[pp] + Op[pp + 1], pp += 2)
      }
      for (let Op = 0; Op < pp.additiveAnimations.length; Op++) {
        const op = pp.additiveAnimations[Op];
        0 !== op.weight && (Tp.multiplyToRef(op.currentValue, zp.l.Quaternion[0]), zp.d.SlerpToRef(Tp, zp.l.Quaternion[0], op.weight, Tp))
      }
      return Tp
    }

    function np(pp, op) {
      op && (op.prototype.copyAnimationRange = function(pp, op, gp) {
        let Zp = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Tp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        0 === this.animations.length && (this.animations.push(new yp.c(this.name, "_matrix", pp.animations[0].framePerSecond, yp.c.ANIMATIONTYPE_MATRIX, 0)), this.animations[0].setKeys([]));
        const zp = pp.animations[0].getRange(op);
        if (!zp) return !1;
        const Op = zp.from,
          Dp = zp.to,
          ap = pp.animations[0].getKeys(),
          Bp = pp.length,
          Ip = pp.getParent(),
          lp = this.getParent(),
          bp = Zp && Ip && Bp && this.length && Bp !== this.length,
          jp = bp && lp && Ip ? lp.length / Ip.length : 1,
          qp = Zp && !lp && Tp && (1 !== Tp.x || 1 !== Tp.y || 1 !== Tp.z),
          Cp = this.animations[0].getKeys();
        let ip, Up, rp;
        for (let dp = 0, Vp = ap.length; dp < Vp; dp++) ip = ap[dp], ip.frame >= Op && ip.frame <= Dp && (Zp ? (rp = ip.value.clone(), bp ? (Up = rp.getTranslation(), rp.setTranslation(Up.scaleInPlace(jp))) : qp && Tp ? (Up = rp.getTranslation(), rp.setTranslation(Up.multiplyInPlace(Tp))) : rp = ip.value) : rp = ip.value, Cp.push({
          frame: ip.frame + gp,
          value: rp
        }));
        return this.animations[0].createRange(op, Op + gp, Dp + gp), !0
      }), pp && (pp.prototype._animate = function(pp) {
        const op = this._animationWrites,
          gp = this._animationWriteCount;
        let Zp = 0;
        for (let zp = this._animationStepWriteCount; zp < gp; zp++) {
          const pp = op[zp];
          pp.wb && -1 === pp.weight || (pp.wb = !0, op[zp] = op[Zp], op[Zp] = pp, Zp++)
        }
        for (let zp = Zp; zp < gp; zp++) {
          const pp = op[zp];
          pp.runtimeAnimation = null, pp.target = null
        }
        if (this._animationWriteCount = Zp, this._animationStepWriteCount = 0, this._animationStepEvaluated = !1, !this.animationsEnabled) return;
        const Tp = Jp.c.Now;
        if (!this._animationTimeLast) {
          if (this._pendingData.length > 0) return;
          this._animationTimeLast = Tp
        }
        this.deltaTime = void 0 !== pp ? pp : this.useConstantAnimationDeltaTime ? 16 : (Tp - this._animationTimeLast) * this.animationTimeScale, this._animationTimeLast = Tp;
        const Op = this._activeAnimatables;
        if (0 === Op.length) return;
        this._animationTime += this.deltaTime;
        const Dp = this._animationTime;
        this._animationStepEvaluated = !0;
        for (let zp = 0; zp < Op.length; zp++) {
          const pp = Op[zp];
          !pp._animate(Dp) && pp.disposeOnEnd && zp--
        }! function(pp) {
          if (pp._registeredForLateAnimationBindings.length) {
            for (let op = 0; op < pp._registeredForLateAnimationBindings.length; op++) {
              const gp = pp._registeredForLateAnimationBindings.data[op];
              for (const pp in gp._lateAnimationHolders) {
                const op = gp._lateAnimationHolders[pp],
                  Zp = op.animations[0],
                  Tp = op.originalValue;
                if (void 0 === Tp || null === Tp) continue;
                const Op = yp.c.AllowMatrixDecomposeForInterpolation && Tp.m;
                let Dp = gp[pp];
                if (Op) Dp = kp(op);
                else if (void 0 !== Tp.w) Dp = Mp(op, Dp || zp.d.Identity());
                else {
                  let pp = 0,
                    gp = 1;
                  const zp = Zp && Zp._animationState.fz === yp.c.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT;
                  if (op.totalWeight < 1) Dp = zp ? Tp.clone ? Tp.clone() : Tp : Zp && Tp.scale ? Tp.scale(1 - op.totalWeight) : Zp ? Tp * (1 - op.totalWeight) : Tp.clone ? Tp.clone() : Tp;
                  else if (Zp) {
                    gp = op.totalWeight;
                    const Op = Zp.weight / gp;
                    Dp = 1 !== Op ? Zp.currentValue.scale ? Zp.currentValue.scale(Op) : Zp.currentValue * Op : (op.animations.length > 1 || op.additiveAnimations.length > 0) && Zp.currentValue.clone ? Zp.currentValue.clone() : Zp.currentValue, zp && (Dp.addToRef ? Dp.addToRef(Tp, Dp) : Dp += Tp), pp = 1
                  }
                  for (let Zp = pp; Zp < op.animations.length; Zp++) {
                    const pp = op.animations[Zp],
                      Tp = pp.weight / gp;
                    Tp && (pp.currentValue.scaleAndAddToRef ? pp.currentValue.scaleAndAddToRef(Tp, Dp) : Dp += pp.currentValue * Tp)
                  }
                  for (let Zp = 0; Zp < op.additiveAnimations.length; Zp++) {
                    const pp = op.additiveAnimations[Zp],
                      gp = pp.weight;
                    gp && (pp.currentValue.scaleAndAddToRef ? pp.currentValue.scaleAndAddToRef(gp, Dp) : Dp += pp.currentValue * gp)
                  }
                }
                gp[pp] = Dp
              }
              gp._lateAnimationHolders = {}
            }
            pp._registeredForLateAnimationBindings.reset()
          }
        }(this), this._animationStepWriteCount = this._animationWriteCount
      }, pp.prototype.sortActiveAnimatables = function() {
        this._activeAnimatables.sort(((pp, op) => pp.playOrder - op.playOrder))
      }, pp.prototype.beginWeightedAnimation = function(pp, op, gp) {
        let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          Tp = arguments.length > 4 ? arguments[4] : void 0,
          zp = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          Op = arguments.length > 6 ? arguments[6] : void 0,
          Dp = arguments.length > 7 ? arguments[7] : void 0,
          ap = arguments.length > 8 ? arguments[8] : void 0,
          Bp = arguments.length > 9 ? arguments[9] : void 0,
          Ip = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const lp = this.beginAnimation(pp, op, gp, Tp, zp, Op, Dp, !1, ap, Bp, Ip);
        return lp.weight = Zp, lp
      }, pp.prototype.beginAnimation = function(pp, op, gp, Zp) {
        let Tp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
          zp = arguments.length > 5 ? arguments[5] : void 0,
          Op = arguments.length > 6 ? arguments[6] : void 0,
          Dp = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          ap = arguments.length > 8 ? arguments[8] : void 0,
          Bp = arguments.length > 9 ? arguments[9] : void 0,
          Ip = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        if (Tp < 0) {
          const pp = op;
          op = gp, gp = pp, Tp = -Tp
        }
        op > gp && (Tp = -Tp), Dp && this.stopAnimation(pp, void 0, ap), Op || (Op = new Lp(this, pp, op, gp, Zp, Tp, zp, void 0, Bp, Ip));
        const lp = !ap || ap(pp);
        if (pp.animations && lp && Op.appendAnimations(pp, pp.animations), pp.getAnimatables) {
          const Ip = pp.getAnimatables();
          for (let pp = 0; pp < Ip.length; pp++) this.beginAnimation(Ip[pp], op, gp, Zp, Tp, zp, Op, Dp, ap, Bp)
        }
        return Op.reset(), Op
      }, pp.prototype.beginHierarchyAnimation = function(pp, op, gp, Zp, Tp) {
        let zp = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          Op = arguments.length > 6 ? arguments[6] : void 0,
          Dp = arguments.length > 7 ? arguments[7] : void 0,
          ap = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          Bp = arguments.length > 9 ? arguments[9] : void 0,
          Ip = arguments.length > 11 && void 0 !== arguments[11] && arguments[11];
        const lp = pp.getDescendants(op),
          bp = [];
        bp.push(this.beginAnimation(pp, gp, Zp, Tp, zp, Op, Dp, ap, Bp, void 0, Ip));
        for (const jp of lp) bp.push(this.beginAnimation(jp, gp, Zp, Tp, zp, Op, Dp, ap, Bp, void 0, Ip));
        return bp
      }, pp.prototype.beginDirectAnimation = function(pp, op, gp, Zp, Tp) {
        let zp = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1;
        if (zp < 0) {
          const pp = gp;
          gp = Zp, Zp = pp, zp = -zp
        }
        gp > Zp && (zp = -zp);
        return new Lp(this, pp, gp, Zp, Tp, zp, arguments.length > 6 ? arguments[6] : void 0, op, arguments.length > 7 ? arguments[7] : void 0, arguments.length > 8 && void 0 !== arguments[8] && arguments[8])
      }, pp.prototype.beginDirectHierarchyAnimation = function(pp, op, gp, Zp, Tp, zp, Op, Dp, ap) {
        let Bp = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
        const Ip = pp.getDescendants(op),
          lp = [];
        lp.push(this.beginDirectAnimation(pp, gp, Zp, Tp, zp, Op, Dp, ap, Bp));
        for (const bp of Ip) lp.push(this.beginDirectAnimation(bp, gp, Zp, Tp, zp, Op, Dp, ap, Bp));
        return lp
      }, pp.prototype.getAnimatableByTarget = function(pp) {
        for (let op = 0; op < this._activeAnimatables.length; op++)
          if (this._activeAnimatables[op].target === pp) return this._activeAnimatables[op];
        return null
      }, pp.prototype.getAllAnimatablesByTarget = function(pp) {
        const op = [];
        for (let gp = 0; gp < this._activeAnimatables.length; gp++) this._activeAnimatables[gp].target === pp && op.push(this._activeAnimatables[gp]);
        return op
      }, pp.prototype.stopAnimation = function(pp, op, gp) {
        const Zp = this.getAllAnimatablesByTarget(pp);
        for (const Tp of Zp) Tp.stop(op, gp)
      }, pp.prototype.stopAllAnimations = function() {
        if (this._activeAnimatables) {
          for (let pp = 0; pp < this._activeAnimatables.length; pp++) this._activeAnimatables[pp].stop(void 0, void 0, !0);
          this._activeAnimatables.length = 0
        }
        for (const pp of this.animationGroups) pp.stop()
      })
    }
    Lp.ProcessPausedAnimatables = !1;
    var Xp, mp = gp(42328),
      Wp = gp(42581),
      cp = gp(42190);
    class Gp extends Wp.e {
      get _matrix() {
        return this._compose(), this._localMatrix
      }
      set _matrix(pp) {
        (pp.updateFlag !== this._localMatrix.updateFlag || this._needToCompose) && (this._needToCompose = !1, this._localMatrix.Ix(pp), this._markAsDirtyAndDecompose())
      }
      constructor(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Tp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          Op = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          Dp = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        super(pp, op.rK(), !1), this.name = pp, this.children = [], this.animations = [], this._index = null, this._scalingDeterminant = 1, this._needToDecompose = !0, this._needToCompose = !1, this._linkedTransformNode = null, this._waitingTransformNodeId = null, this._waitingTransformNodeUniqueId = null, this._skeleton = op, this._localMatrix = Zp?.clone() ?? zp.c.Identity(), this._restMatrix = Tp ?? this._localMatrix.clone(), this._bindMatrix = Op ?? this._localMatrix.clone(), this._index = Dp, this._absoluteMatrix = new zp.c, this._absoluteBindMatrix = new zp.c, this._absoluteInverseBindMatrix = new zp.c, this._finalMatrix = new zp.c, op.bones.push(this), this.setParent(gp, !1), this._updateAbsoluteBindMatrices()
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
      set parent(pp) {
        this.setParent(pp)
      }
      setParent(pp) {
        let op = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (this.parent !== pp) {
          if (this.parent) {
            const pp = this.parent.children.indexOf(this); - 1 !== pp && this.parent.children.splice(pp, 1)
          }
          this._parentNode = pp, this.parent && this.parent.children.push(this), op && this._updateAbsoluteBindMatrices(), this.LZp()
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
      setRestMatrix(pp) {
        this._restMatrix.Ix(pp)
      }
      setRestPose(pp) {
        this.setRestMatrix(pp)
      }
      getBindPose() {
        return this.getBindMatrix()
      }
      setBindMatrix(pp) {
        this.cZp(pp)
      }
      setBindPose(pp) {
        this.setBindMatrix(pp)
      }
      getFinalMatrix() {
        return this._finalMatrix
      }
      getWorldMatrix() {
        return this.getFinalMatrix()
      }
      returnToRest() {
        if (this._linkedTransformNode) {
          const pp = zp.l.Gy[0],
            op = zp.l.Quaternion[0],
            gp = zp.l.Gy[1];
          this.getRestMatrix().decompose(pp, op, gp), this._linkedTransformNode.position.Ix(gp), this._linkedTransformNode.rotationQuaternion = this._linkedTransformNode.rotationQuaternion ?? zp.d.Identity(), this._linkedTransformNode.rotationQuaternion.Ix(op), this._linkedTransformNode.Al.Ix(pp)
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
      linkTransformNode(pp) {
        this._linkedTransformNode && this._skeleton._numBonesWithLinkedTransformNode--, this._linkedTransformNode = pp, this._linkedTransformNode && this._skeleton._numBonesWithLinkedTransformNode++
      }
      getTransformNode() {
        return this._linkedTransformNode
      }
      get position() {
        return this._decompose(), this.BTp
      }
      set position(pp) {
        this._decompose(), this.BTp.Ix(pp), this._markAsDirtyAndCompose()
      }
      get rotation() {
        return this.getRotation()
      }
      set rotation(pp) {
        this.setRotation(pp)
      }
      get rotationQuaternion() {
        return this._decompose(), this._localRotation
      }
      set rotationQuaternion(pp) {
        this.setRotationQuaternion(pp)
      }
      get Al() {
        return this.getScale()
      }
      set Al(pp) {
        this.setScale(pp)
      }
      get animationPropertiesOverride() {
        return this._skeleton.animationPropertiesOverride
      }
      _decompose() {
        this._needToDecompose && (this._needToDecompose = !1, this._localScaling || (this._localScaling = zp.r.Zero(), this._localRotation = zp.d.Zero(), this.BTp = zp.r.Zero()), this._localMatrix.decompose(this._localScaling, this._localRotation, this.BTp))
      }
      _compose() {
        this._needToCompose && (this._localScaling ? (this._needToCompose = !1, zp.c.ComposeToRef(this._localScaling, this._localRotation, this.BTp, this._localMatrix)) : this._needToCompose = !1)
      }
      cZp(pp) {
        let op = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          gp = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._bindMatrix.Ix(pp), op && this._updateAbsoluteBindMatrices(), gp ? this._matrix = pp : this.LZp()
      }
      _updateAbsoluteBindMatrices(pp) {
        let op = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (pp || (pp = this._bindMatrix), this.parent ? pp.multiplyToRef(this.parent._absoluteBindMatrix, this._absoluteBindMatrix) : this._absoluteBindMatrix.Ix(pp), this._absoluteBindMatrix.invertToRef(this._absoluteInverseBindMatrix), op)
          for (let gp = 0; gp < this.children.length; gp++) this.children[gp]._updateAbsoluteBindMatrices();
        this._scalingDeterminant = this._absoluteBindMatrix.determinant() < 0 ? -1 : 1
      }
      LZp() {
        return this._currentRenderId++, this._childUpdateId++, this._skeleton._markAsDirty(), this
      }
      _markAsDirtyAndCompose() {
        this.LZp(), this._needToCompose = !0
      }
      _markAsDirtyAndDecompose() {
        this.LZp(), this._needToDecompose = !0
      }
      _updatePosition(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          gp = arguments.length > 2 ? arguments[2] : void 0,
          Zp = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const Tp = this.getLocalMatrix();
        if (0 == op) Zp ? (Tp.addAtIndex(12, pp.x), Tp.addAtIndex(13, pp.y), Tp.addAtIndex(14, pp.z)) : Tp.setTranslationFromFloats(pp.x, pp.y, pp.z);
        else {
          const op = Gp._TmpMats[0],
            Op = Gp._TmpVecs[0];
          this.parent ? (op.Ix(this.parent.getAbsoluteMatrix()), gp && op.multiplyToRef(gp.getWorldMatrix(), op)) : zp.c.IdentityToRef(op), Zp && op.setTranslationFromFloats(0, 0, 0), op.invert(), zp.r.TransformCoordinatesToRef(pp, op, Op), Zp ? (Tp.addAtIndex(12, Op.x), Tp.addAtIndex(13, Op.y), Tp.addAtIndex(14, Op.z)) : Tp.setTranslationFromFloats(Op.x, Op.y, Op.z)
        }
        this._markAsDirtyAndDecompose()
      }
      translate(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          gp = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(pp, op, gp, !0)
      }
      setPosition(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          gp = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(pp, op, gp, !1)
      }
      setAbsolutePosition(pp, op) {
        this.setPosition(pp, 1, op)
      }
      scale(pp, op, gp) {
        let Zp = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const Tp = this.getLocalMatrix(),
          Op = Gp._TmpMats[0];
        zp.c.ScalingToRef(pp, op, gp, Op), Op.multiplyToRef(Tp, Tp), Op.invert();
        for (const zp of this.children) {
          const Zp = zp.getLocalMatrix();
          Zp.multiplyToRef(Op, Zp), Zp.multiplyAtIndex(12, pp), Zp.multiplyAtIndex(13, op), Zp.multiplyAtIndex(14, gp), zp._markAsDirtyAndDecompose()
        }
        if (this._markAsDirtyAndDecompose(), Zp)
          for (const zp of this.children) zp.scale(pp, op, gp, Zp)
      }
      setScale(pp) {
        this._decompose(), this._localScaling.Ix(pp), this._markAsDirtyAndCompose()
      }
      getScale() {
        return this._decompose(), this._localScaling
      }
      getScaleToRef(pp) {
        this._decompose(), pp.Ix(this._localScaling)
      }
      setYawPitchRoll(pp, op, gp) {
        let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Tp = arguments.length > 4 ? arguments[4] : void 0;
        if (0 === Zp) {
          const Op = Gp._TmpQuat;
          return zp.d.RotationYawPitchRollToRef(pp, op, gp, Op), void this.setRotationQuaternion(Op, Zp, Tp)
        }
        const Op = Gp._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(Op, Tp)) return;
        const Dp = Gp._TmpMats[1];
        zp.c.RotationYawPitchRollToRef(pp, op, gp, Dp), Op.multiplyToRef(Dp, Dp), this._rotateWithMatrix(Dp, Zp, Tp)
      }
      rotate(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Zp = arguments.length > 3 ? arguments[3] : void 0;
        const Tp = Gp._TmpMats[0];
        Tp.setTranslationFromFloats(0, 0, 0), zp.c.RotationAxisToRef(pp, op, Tp), this._rotateWithMatrix(Tp, gp, Zp)
      }
      setAxisAngle(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Zp = arguments.length > 3 ? arguments[3] : void 0;
        if (0 === gp) {
          const Tp = Gp._TmpQuat;
          return zp.d.RotationAxisToRef(pp, op, Tp), void this.setRotationQuaternion(Tp, gp, Zp)
        }
        const Tp = Gp._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(Tp, Zp)) return;
        const Op = Gp._TmpMats[1];
        zp.c.RotationAxisToRef(pp, op, Op), Tp.multiplyToRef(Op, Op), this._rotateWithMatrix(Op, gp, Zp)
      }
      setRotation(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          gp = arguments.length > 2 ? arguments[2] : void 0;
        this.setYawPitchRoll(pp.y, pp.x, pp.z, op, gp)
      }
      setRotationQuaternion(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          gp = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === op) return this._decompose(), this._localRotation.Ix(pp), void this._markAsDirtyAndCompose();
        const Zp = Gp._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(Zp, gp)) return;
        const Tp = Gp._TmpMats[1];
        zp.c.FromQuaternionToRef(pp, Tp), Zp.multiplyToRef(Tp, Tp), this._rotateWithMatrix(Tp, op, gp)
      }
      setRotationMatrix(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          gp = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === op) {
          const Zp = Gp._TmpQuat;
          return zp.d.FromRotationMatrixToRef(pp, Zp), void this.setRotationQuaternion(Zp, op, gp)
        }
        const Zp = Gp._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(Zp, gp)) return;
        const Tp = Gp._TmpMats[1];
        Tp.Ix(pp), Zp.multiplyToRef(pp, Tp), this._rotateWithMatrix(Tp, op, gp)
      }
      _rotateWithMatrix(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          gp = arguments.length > 2 ? arguments[2] : void 0;
        const Zp = this.getLocalMatrix(),
          Tp = Zp.m[12],
          zp = Zp.m[13],
          Op = Zp.m[14],
          Dp = this.getParent(),
          ap = Gp._TmpMats[3],
          Bp = Gp._TmpMats[4];
        Dp && 1 == op ? (gp ? (ap.Ix(gp.getWorldMatrix()), Dp.getAbsoluteMatrix().multiplyToRef(ap, ap)) : ap.Ix(Dp.getAbsoluteMatrix()), Bp.Ix(ap), Bp.invert(), Zp.multiplyToRef(ap, Zp), Zp.multiplyToRef(pp, Zp), Zp.multiplyToRef(Bp, Zp)) : 1 == op && gp ? (ap.Ix(gp.getWorldMatrix()), Bp.Ix(ap), Bp.invert(), Zp.multiplyToRef(ap, Zp), Zp.multiplyToRef(pp, Zp), Zp.multiplyToRef(Bp, Zp)) : Zp.multiplyToRef(pp, Zp), Zp.setTranslationFromFloats(Tp, zp, Op), this._markAsDirtyAndDecompose()
      }
      _getAbsoluteInverseMatrixUnscaledToRef(pp, op) {
        const gp = Gp._TmpMats[2];
        return pp.Ix(this.getAbsoluteMatrix()), op ? (pp.multiplyToRef(op.getWorldMatrix(), pp), zp.c.ScalingToRef(op.Al.x, op.Al.y, op.Al.z, gp)) : zp.c.IdentityToRef(gp), pp.invert(), !isNaN(pp.m[0]) && (gp.multiplyAtIndex(0, this._scalingDeterminant), pp.multiplyToRef(gp, pp), !0)
      }
      kS() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const gp = zp.r.Zero();
        return this.getPositionToRef(pp, op, gp), gp
      }
      getPositionToRef() {
        let pp = arguments.length > 1 ? arguments[1] : void 0,
          op = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) {
          const pp = this.getLocalMatrix();
          op.x = pp.m[12], op.y = pp.m[13], op.z = pp.m[14]
        } else {
          const gp = Gp._TmpMats[0].Ix(this.getAbsoluteMatrix());
          pp && gp.multiplyToRef(pp.getWorldMatrix(), gp), op.x = gp.m[12], op.y = gp.m[13], op.z = gp.m[14]
        }
      }
      getAbsolutePosition() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        const op = zp.r.Zero();
        return this.getPositionToRef(1, pp, op), op
      }
      getAbsolutePositionToRef(pp, op) {
        this.getPositionToRef(1, pp, op)
      }
      computeAbsoluteMatrices() {
        if (this._compose(), this.parent) this._localMatrix.multiplyToRef(this.parent._absoluteMatrix, this._absoluteMatrix);
        else {
          this._absoluteMatrix.Ix(this._localMatrix);
          const pp = this._skeleton.getPoseMatrix();
          pp && this._absoluteMatrix.multiplyToRef(pp, this._absoluteMatrix)
        }
        const pp = this.children,
          op = pp.length;
        for (let gp = 0; gp < op; gp++) pp[gp].computeAbsoluteMatrices()
      }
      computeAbsoluteTransforms() {
        this.computeAbsoluteMatrices()
      }
      nZp(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const gp = zp.r.Zero();
        return this.getDirectionToRef(pp, op, gp), gp
      }
      getDirectionToRef(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          gp = arguments.length > 2 ? arguments[2] : void 0;
        const Zp = Gp._TmpMats[0].Ix(this.getAbsoluteMatrix());
        op && Zp.multiplyToRef(op.getWorldMatrix(), Zp), zp.r.TransformNormalToRef(pp, Zp, gp), gp.normalize()
      }
      getRotation() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const gp = zp.r.Zero();
        return this.getRotationToRef(pp, op, gp), gp
      }
      getRotationToRef() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          gp = arguments.length > 2 ? arguments[2] : void 0;
        const Zp = Gp._TmpQuat;
        this.getRotationQuaternionToRef(pp, op, Zp), Zp.toEulerAnglesToRef(gp)
      }
      getRotationQuaternion() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const gp = zp.d.Identity();
        return this.getRotationQuaternionToRef(pp, op, gp), gp
      }
      getRotationQuaternionToRef() {
        let pp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          op = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this._decompose(), op.Ix(this._localRotation);
        else {
          const gp = Gp._TmpMats[0],
            Zp = this.getAbsoluteMatrix();
          pp ? Zp.multiplyToRef(pp.getWorldMatrix(), gp) : gp.Ix(Zp), gp.multiplyAtIndex(0, this._scalingDeterminant), gp.multiplyAtIndex(1, this._scalingDeterminant), gp.multiplyAtIndex(2, this._scalingDeterminant), gp.decompose(void 0, op, void 0)
        }
      }
      getRotationMatrix() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          op = arguments.length > 1 ? arguments[1] : void 0;
        const gp = zp.c.Identity();
        return this.getRotationMatrixToRef(pp, op, gp), gp
      }
      getRotationMatrixToRef() {
        let pp = arguments.length > 1 ? arguments[1] : void 0,
          op = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this.getLocalMatrix().getRotationMatrixToRef(op);
        else {
          const gp = Gp._TmpMats[0],
            Zp = this.getAbsoluteMatrix();
          pp ? Zp.multiplyToRef(pp.getWorldMatrix(), gp) : gp.Ix(Zp), gp.multiplyAtIndex(0, this._scalingDeterminant), gp.multiplyAtIndex(1, this._scalingDeterminant), gp.multiplyAtIndex(2, this._scalingDeterminant), gp.getRotationMatrixToRef(op)
        }
      }
      getAbsolutePositionFromLocal(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const gp = zp.r.Zero();
        return this.getAbsolutePositionFromLocalToRef(pp, op, gp), gp
      }
      getAbsolutePositionFromLocalToRef(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          gp = arguments.length > 2 ? arguments[2] : void 0;
        const Zp = Gp._TmpMats[0].Ix(this.getAbsoluteMatrix());
        op && Zp.multiplyToRef(op.getWorldMatrix(), Zp), zp.r.TransformCoordinatesToRef(pp, Zp, gp)
      }
      getLocalPositionFromAbsolute(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const gp = zp.r.Zero();
        return this.getLocalPositionFromAbsoluteToRef(pp, op, gp), gp
      }
      getLocalPositionFromAbsoluteToRef(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          gp = arguments.length > 2 ? arguments[2] : void 0;
        const Zp = Gp._TmpMats[0].Ix(this.getAbsoluteMatrix());
        op && Zp.multiplyToRef(op.getWorldMatrix(), Zp), Zp.invert(), zp.r.TransformCoordinatesToRef(pp, Zp, gp)
      }
      setCurrentPoseAsRest() {
        this.setRestMatrix(this.getLocalMatrix())
      }
      dispose() {
        this._linkedTransformNode = null;
        const pp = this._skeleton.bones.indexOf(this);
        if (-1 !== pp && this._skeleton.bones.splice(pp, 1), this._parentNode && this._parentNode.children) {
          const pp = this._parentNode.children,
            op = pp.indexOf(this); - 1 !== op && pp.splice(op, 1)
        }
        super.dispose()
      }
    }
    Gp._TmpVecs = (0, mp.c)(2, zp.r.Zero), Gp._TmpQuat = zp.d.Identity(), Gp._TmpMats = (0, mp.c)(5, zp.c.Identity), (Xp = Gp.prototype).copyAnimationRange ?? (Xp.copyAnimationRange = (0, cp.f)("Bone", "copyAnimationRange"));
    var wp = gp(42432);
    let Pp = !1;
    var Hp = gp(42281),
      Yp = gp(42693),
      xp = gp(42701),
      Qp = gp(42697),
      Ep = gp(42464);

    function hp(pp, op) {
      const gp = (0, jp.p)(0, 1);
      Ip.c.LerpToRef(op.color1, op.color2, gp, pp.color)
    }

    function tp(pp, op) {
      op.colorDead.subtractToRef(pp.color, op._colorDiff), op._colorDiff.scaleToRef(1 / pp.lifeTime, pp.colorStep)
    }

    function ep(pp, op) {
      pp._properties.currentColorGradient = op._colorGradients[0], pp._properties.currentColorGradient.getColorToRef(pp.color), pp._properties.currentColor1.Ix(pp.color), op._colorGradients.length > 1 ? op._colorGradients[1].getColorToRef(pp._properties.currentColor2) : pp._properties.currentColor2.Ix(pp.color)
    }

    function fp(pp, op) {
      const gp = op._colorGradients;
      Zp.g.GetCurrentGradient(op._ratio, gp, ((op, gp, Zp) => {
        op !== pp._properties.currentColorGradient && (pp._properties.currentColor1.Ix(pp._properties.currentColor2), gp.getColorToRef(pp._properties.currentColor2), pp._properties.currentColorGradient = op), Ip.c.LerpToRef(pp._properties.currentColor1, pp._properties.currentColor2, Zp, pp.color), pp.color.a < 0 && (pp.color.a = 0)
      }))
    }

    function Kp(pp, op) {
      pp.colorStep.scaleToRef(op._scaledUpdateSpeed, op._scaledColorStep), pp.color.addInPlace(op._scaledColorStep), pp.color.a < 0 && (pp.color.a = 0)
    }

    function Np(pp, op) {
      Zp.g.GetCurrentGradient(op._ratio, op._angularSpeedGradients, ((op, gp, Zp) => {
        op !== pp._properties.currentAngularSpeedGradient && (pp._properties.currentAngularSpeed1 = pp._properties.currentAngularSpeed2, pp._properties.currentAngularSpeed2 = gp.getFactor(), pp._properties.currentAngularSpeedGradient = op), pp.angularSpeed = (0, jp.k)(pp._properties.currentAngularSpeed1, pp._properties.currentAngularSpeed2, Zp)
      }))
    }

    function po(pp, op) {
      pp.angle += pp.angularSpeed * op._scaledUpdateSpeed
    }

    function oo(pp, op) {
      op.particleEmitterType.startDirectionFunction(op._emitterWorldMatrix, pp.direction, pp, op.isLocal, op._emitterInverseWorldMatrix)
    }

    function go(pp, op) {
      op.startDirectionFunction(op._emitterWorldMatrix, pp.direction, pp, op.isLocal)
    }

    function Zo(pp, op) {
      pp._properties.currentVelocityGradient = op._velocityGradients[0], pp._properties.currentVelocity1 = pp._properties.currentVelocityGradient.getFactor(), op._velocityGradients.length > 1 ? pp._properties.currentVelocity2 = op._velocityGradients[1].getFactor() : pp._properties.currentVelocity2 = pp._properties.currentVelocity1
    }

    function To(pp, op) {
      pp._properties.currentLimitVelocityGradient = op._limitVelocityGradients[0], pp._properties.currentLimitVelocity1 = pp._properties.currentLimitVelocityGradient.getFactor(), op._limitVelocityGradients.length > 1 ? pp._properties.currentLimitVelocity2 = op._limitVelocityGradients[1].getFactor() : pp._properties.currentLimitVelocity2 = pp._properties.currentLimitVelocity1
    }

    function zo(pp, op) {
      Zp.g.GetCurrentGradient(op._ratio, op._velocityGradients, ((op, gp, Zp) => {
        op !== pp._properties.currentVelocityGradient && (pp._properties.currentVelocity1 = pp._properties.currentVelocity2, pp._properties.currentVelocity2 = gp.getFactor(), pp._properties.currentVelocityGradient = op), pp._properties.directionScale *= (0, jp.k)(pp._properties.currentVelocity1, pp._properties.currentVelocity2, Zp)
      }))
    }

    function Oo(pp, op) {
      Zp.g.GetCurrentGradient(op._ratio, op._limitVelocityGradients, ((gp, Zp, Tp) => {
        gp !== pp._properties.currentLimitVelocityGradient && (pp._properties.currentLimitVelocity1 = pp._properties.currentLimitVelocity2, pp._properties.currentLimitVelocity2 = Zp.getFactor(), pp._properties.currentLimitVelocityGradient = gp);
        const zp = (0, jp.k)(pp._properties.currentLimitVelocity1, pp._properties.currentLimitVelocity2, Tp);
        pp.direction.length() > zp && pp.direction.scaleInPlace(op.limitVelocityDamping)
      }))
    }

    function Do(pp) {
      pp.direction.scaleToRef(pp._properties.directionScale, pp._properties.scaledDirection)
    }

    function ao(pp, op) {
      op.particleEmitterType.startPositionFunction(op._emitterWorldMatrix, pp.position, pp, op.isLocal)
    }

    function Bo(pp, op) {
      op.startPositionFunction(op._emitterWorldMatrix, pp.position, pp, op.isLocal)
    }

    function Io(pp, op) {
      pp._properties.localPosition ? pp._properties.localPosition.Ix(pp.position) : pp._properties.localPosition = pp.position.clone(), zp.r.TransformCoordinatesToRef(pp._properties.localPosition, op._emitterWorldMatrix, pp.position)
    }

    function bo(pp, op) {
      op.isLocal && pp._properties.localPosition ? (pp._properties.localPosition.addInPlace(pp._properties.scaledDirection), zp.r.TransformCoordinatesToRef(pp._properties.localPosition, op._emitterWorldMatrix, pp.position)) : pp.position.addInPlace(pp._properties.scaledDirection)
    }

    function jo(pp, op) {
      pp._properties.currentDragGradient = op._dragGradients[0], pp._properties.currentDrag1 = pp._properties.currentDragGradient.getFactor(), op._dragGradients.length > 1 ? pp._properties.currentDrag2 = op._dragGradients[1].getFactor() : pp._properties.currentDrag2 = pp._properties.currentDrag1
    }

    function qo(pp, op) {
      Zp.g.GetCurrentGradient(op._ratio, op._dragGradients, ((op, gp, Zp) => {
        op !== pp._properties.currentDragGradient && (pp._properties.currentDrag1 = pp._properties.currentDrag2, pp._properties.currentDrag2 = gp.getFactor(), pp._properties.currentDragGradient = op);
        const Tp = (0, jp.k)(pp._properties.currentDrag1, pp._properties.currentDrag2, Zp);
        pp._properties.scaledDirection.scaleInPlace(1 - Tp)
      }))
    }

    function Co(pp, op) {
      pp._properties.randomNoiseCoordinates1 && pp._properties.randomNoiseCoordinates2 ? (pp._properties.randomNoiseCoordinates1.lgp(Math.random(), Math.random(), Math.random()), pp._properties.randomNoiseCoordinates2.lgp(Math.random(), Math.random(), Math.random())) : (pp._properties.randomNoiseCoordinates1 = new zp.r(Math.random(), Math.random(), Math.random()), pp._properties.randomNoiseCoordinates2 = new zp.r(Math.random(), Math.random(), Math.random()))
    }

    function io(pp, op) {
      const gp = op._noiseTextureData,
        Zp = op._noiseTextureSize;
      if (gp && Zp && pp._properties.randomNoiseCoordinates1 && pp._properties.randomNoiseCoordinates2) {
        const Tp = op._fetchR(pp._properties.randomNoiseCoordinates1.x, pp._properties.randomNoiseCoordinates1.y, Zp.width, Zp.height, gp),
          Op = op._fetchR(pp._properties.randomNoiseCoordinates1.z, pp._properties.randomNoiseCoordinates2.x, Zp.width, Zp.height, gp),
          Dp = op._fetchR(pp._properties.randomNoiseCoordinates2.y, pp._properties.randomNoiseCoordinates2.z, Zp.width, Zp.height, gp),
          ap = zp.l.Gy[0],
          Bp = zp.l.Gy[1];
        ap.lgp((2 * Tp - 1) * op.noiseStrength.x, (2 * Op - 1) * op.noiseStrength.y, (2 * Dp - 1) * op.noiseStrength.z), ap.scaleToRef(op._tempScaledUpdateSpeed, Bp), pp.direction.addInPlace(Bp)
      }
    }

    function Uo(pp, op) {
      op.gravity.scaleToRef(op._tempScaledUpdateSpeed, op._scaledGravity), pp.direction.addInPlace(op._scaledGravity)
    }

    function ro(pp, op) {
      pp.size = (0, jp.p)(op.minSize, op.maxSize), pp.scale.lgp((0, jp.p)(op.minScaleX, op.maxScaleX), (0, jp.p)(op.minScaleY, op.maxScaleY))
    }

    function Vo(pp, op) {
      pp._properties.currentSizeGradient = op._sizeGradients[0], pp._properties.currentSize1 = pp._properties.currentSizeGradient.getFactor(), pp.size = pp._properties.currentSize1, op._sizeGradients.length > 1 ? pp._properties.currentSize2 = op._sizeGradients[1].getFactor() : pp._properties.currentSize2 = pp._properties.currentSize1, pp.scale.lgp((0, jp.p)(op.minScaleX, op.maxScaleX), (0, jp.p)(op.minScaleY, op.maxScaleY))
    }

    function vo(pp, op) {
      const gp = op._actualFrame / op.targetStopDuration;
      Zp.g.GetCurrentGradient(gp, op._startSizeGradients, ((gp, Zp, Tp) => {
        gp !== op._currentStartSizeGradient && (op._currentStartSize1 = op._currentStartSize2, op._currentStartSize2 = Zp.getFactor(), op._currentStartSizeGradient = gp);
        const zp = (0, jp.k)(op._currentStartSize1, op._currentStartSize2, Tp);
        pp.scale.scaleInPlace(zp)
      }))
    }

    function So(pp, op) {
      Zp.g.GetCurrentGradient(op._ratio, op._sizeGradients, ((op, gp, Zp) => {
        op !== pp._properties.currentSizeGradient && (pp._properties.currentSize1 = pp._properties.currentSize2, pp._properties.currentSize2 = gp.getFactor(), pp._properties.currentSizeGradient = op), pp.size = (0, jp.k)(pp._properties.currentSize1, pp._properties.currentSize2, Zp)
      }))
    }

    function Ro(pp, op) {
      pp.remapData = new zp.s(0, 1, 0, 1)
    }

    function Fo(pp, op) {
      op._colorRemapGradients && op._colorRemapGradients.length > 0 && Zp.g.GetCurrentGradient(op._ratio, op._colorRemapGradients, ((op, gp, Zp) => {
        const Tp = (0, jp.k)(op.factor1, gp.factor1, Zp),
          zp = (0, jp.k)(op.factor2, gp.factor2, Zp);
        pp.remapData.x = Tp, pp.remapData.y = zp - Tp
      })), op._alphaRemapGradients && op._alphaRemapGradients.length > 0 && Zp.g.GetCurrentGradient(op._ratio, op._alphaRemapGradients, ((op, gp, Zp) => {
        const Tp = (0, jp.k)(op.factor1, gp.factor1, Zp),
          zp = (0, jp.k)(op.factor2, gp.factor2, Zp);
        pp.remapData.z = Tp, pp.remapData.w = zp - Tp
      }))
    }

    function Ao(pp, op) {
      const gp = (0, jp.d)(op._actualFrame / op.targetStopDuration);
      Zp.g.GetCurrentGradient(gp, op._lifeTimeGradients, ((op, Zp) => {
        const Tp = op,
          zp = Zp,
          Op = Tp.getFactor(),
          Dp = zp.getFactor(),
          ap = (gp - Tp.gradient) / (zp.gradient - Tp.gradient);
        pp.lifeTime = (0, jp.k)(Op, Dp, ap)
      })), op._emitPower = (0, jp.p)(op.minEmitPower, op.maxEmitPower)
    }

    function yo(pp, op) {
      pp.lifeTime = (0, jp.p)(op.minLifeTime, op.maxLifeTime), op._emitPower = (0, jp.p)(op.minEmitPower, op.maxEmitPower)
    }

    function so(pp, op) {
      0 === op._emitPower ? (pp._properties.initialDirection ? pp._properties.initialDirection.Ix(pp.direction) : pp._properties.initialDirection = pp.direction.clone(), pp.direction.set(0, 0, 0)) : (pp._properties.initialDirection = null, pp.direction.scaleInPlace(op._emitPower)), pp.direction.addInPlace(op._inheritedVelocityOffset)
    }

    function Jo(pp, op) {
      pp.angularSpeed = (0, jp.p)(op.minAngularSpeed, op.maxAngularSpeed), pp.angle = (0, jp.p)(op.minInitialRotation, op.maxInitialRotation)
    }

    function Lo(pp, op) {
      pp._properties.currentAngularSpeedGradient = op._angularSpeedGradients[0], pp.angularSpeed = pp._properties.currentAngularSpeedGradient.getFactor(), pp._properties.currentAngularSpeed1 = pp.angularSpeed, op._angularSpeedGradients.length > 1 ? pp._properties.currentAngularSpeed2 = op._angularSpeedGradients[1].getFactor() : pp._properties.currentAngularSpeed2 = pp._properties.currentAngularSpeed1, pp.angle = (0, jp.p)(op.minInitialRotation, op.maxInitialRotation)
    }

    function ko(pp, op) {
      pp._properties.initialStartSpriteCellId = op.startSpriteCellID, pp._properties.initialEndSpriteCellId = op.endSpriteCellID, pp._properties.initialSpriteCellLoop = op.spriteCellLoop
    }

    function Mo(pp, op) {
      pp.previousItem = op.previousItem, pp.nextItem = op, op.previousItem && (op.previousItem.nextItem = pp), op.previousItem = pp
    }

    function no(pp, op) {
      pp.previousItem = op, pp.nextItem = op.nextItem, op.nextItem && (op.nextItem.previousItem = pp), op.nextItem = pp
    }

    function Xo(pp) {
      pp.previousItem && (pp.previousItem.nextItem = pp.nextItem), pp.nextItem && (pp.nextItem.previousItem = pp.previousItem)
    }
    var mo = gp(42734);
    class Wo extends Rp {
      get startDirectionFunction() {
        return this._startDirectionFunction
      }
      set startDirectionFunction(pp) {
        this._startDirectionFunction !== pp && (this._startDirectionFunction = pp, this._directionCreation.process = pp ? go : oo)
      }
      get startPositionFunction() {
        return this._startPositionFunction
      }
      set startPositionFunction(pp) {
        this._startPositionFunction !== pp && (this._startPositionFunction = pp, this._positionCreation.process = pp ? Bo : ao)
      }
      set onDispose(pp) {
        this._onDisposeObserver && this.NK.remove(this._onDisposeObserver), this._onDisposeObserver = this.NK.add(pp)
      }
      get Kx() {
        return this._isDisposed
      }
      get useRampGradients() {
        return this._useRampGradients
      }
      set useRampGradients(pp) {
        this._useRampGradients !== pp && (this._useRampGradients = pp, this._resetEffect(), pp ? (this._rampCreation = {
          process: Ro,
          previousItem: null,
          nextItem: null
        }, no(this._rampCreation, this._colorDeadCreation), this._gravityProcessing && (this._remapGradientProcessing = {
          process: Fo,
          previousItem: null,
          nextItem: null
        }, no(this._remapGradientProcessing, this._gravityProcessing))) : (Xo(this._rampCreation), Xo(this._remapGradientProcessing)))
      }
      get isLocal() {
        return this._isLocal
      }
      set isLocal(pp) {
        this._isLocal !== pp && (this._isLocal = pp, pp ? (this._isLocalCreation = {
          process: Io,
          previousItem: null,
          nextItem: null
        }, no(this._isLocalCreation, this._positionCreation)) : Xo(this._isLocalCreation))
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
      set _isAnimationSheetEnabled(pp) {
        this._animationSheetEnabled !== pp && (this._animationSheetEnabled = pp, pp ? (this._sheetCreation = {
          process: ko,
          previousItem: null,
          nextItem: null
        }, no(this._sheetCreation, this._colorDeadCreation)) : Xo(this._sheetCreation), this._reset())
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
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._customWrappers[pp]?.effect ?? this._customWrappers[0].effect
      }
      _getCustomDrawWrapper() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._customWrappers[pp] ?? this._customWrappers[0]
      }
      setCustomEffect(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this._customWrappers[op] = new Yp.b(this._engine), this._customWrappers[op].effect = pp, this._customWrappers[op].drawContext && (this._customWrappers[op].drawContext.useInstancing = this._useInstancing)
      }
      get onBeforeDrawParticlesObservable() {
        return this._onBeforeDrawParticlesObservable || (this._onBeforeDrawParticlesObservable = new Tp.d), this._onBeforeDrawParticlesObservable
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
      set noiseTexture(pp) {
        if (this.noiseTexture !== pp) {
          if (this._noiseTexture = pp, !pp) return Xo(this._noiseCreation), void Xo(this._noiseProcessing);
          this._noiseCreation = {
            process: Co,
            previousItem: null,
            nextItem: null
          }, no(this._noiseCreation, this._colorDeadCreation), this._noiseProcessing = {
            process: io,
            previousItem: null,
            nextItem: null
          }, no(this._noiseProcessing, this._positionProcessing)
        }
      }
      constructor(pp, op, gp) {
        let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Op = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Dp = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .01,
          Bp = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        Pp || (Pp = !0, np(wp.f, Gp)), (0, Hp.c)(), super(pp), this._emitterInverseWorldMatrix = zp.c.Identity(), this._startDirectionFunction = null, this._startPositionFunction = null, this._inheritedVelocityOffset = new zp.r, this.NK = new Tp.d, this.onStoppedObservable = new Tp.d, this.onStartedObservable = new Tp.d, this._noiseTextureSize = null, this._noiseTextureData = null, this._particles = new Array, this._stockParticles = new Array, this._newPartsExcess = 0, this._vertexBuffers = {}, this._renderPassObserver = null, this._scaledColorStep = new Ip.c(0, 0, 0, 0), this._colorDiff = new Ip.c(0, 0, 0, 0), this._scaledGravity = zp.r.Zero(), this._currentRenderId = -1, this._useInstancing = !1, this._useFixedCapacityForSnapshot = !1, this._fixedCapacityHighWaterMark = 0, this._isDisposed = !1, this._started = !1, this._stopped = !1, this._actualFrame = 0, this._currentEmitRate1 = 0, this._currentEmitRate2 = 0, this._currentStartSize1 = 0, this._currentStartSize2 = 0, this.updateInAnimate = !0, this._rawTextureWidth = 256, this._useRampGradients = !1, this._updateQueueStart = null, this._startSizeCreation = null, this._createQueueStart = null, this._isLocal = !1, this.isGPU = !1, this._shaderLanguage = 0, this._onBeforeDrawParticlesObservable = null, this._emitFromParticle = pp => {}, this.recycleParticle = pp => {
          const op = this._particles.pop();
          op !== pp && op.copyTo(pp), op.metadata = null, this._stockParticles.push(op)
        }, this._createParticle = () => {
          let pp;
          return 0 !== this._stockParticles.length ? (pp = this._stockParticles.pop(), pp._reset()) : pp = new Ap(this), this._prepareParticle(pp), pp
        }, this.paused = !1, this._shadersLoaded = !1, this._capacity = op, this._epsilon = Dp, gp && "Scene" !== gp.getClassName() ? (this._engine = gp, this.defaultProjectionMatrix = zp.c.PerspectiveFovLH(.8, 1, .1, 100, this._engine.isNDCHalfZRange)) : (this._scene = gp || ap.c.LastCreatedScene, this._engine = this._scene.kU(), this.uniqueId = this._scene.getUniqueId(), this.layerMask = this._scene.defaultRenderableLayerMask, this._scene.gJ.push(this)), this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._initShaderSourceAsync(), this._lifeTimeCreation = {
          process: yo,
          previousItem: null,
          nextItem: null
        }, this._positionCreation = {
          process: ao,
          previousItem: null,
          nextItem: null
        }, no(this._positionCreation, this._lifeTimeCreation), this._directionCreation = {
          process: oo,
          previousItem: null,
          nextItem: null
        }, no(this._directionCreation, this._positionCreation), this._emitPowerCreation = {
          process: so,
          previousItem: null,
          nextItem: null
        }, no(this._emitPowerCreation, this._directionCreation), this._sizeCreation = {
          process: ro,
          previousItem: null,
          nextItem: null
        }, no(this._sizeCreation, this._emitPowerCreation), this._angleCreation = {
          process: Jo,
          previousItem: null,
          nextItem: null
        }, no(this._angleCreation, this._sizeCreation), this._colorCreation = {
          process: hp,
          previousItem: null,
          nextItem: null
        }, no(this._colorCreation, this._angleCreation), this._colorDeadCreation = {
          process: tp,
          previousItem: null,
          nextItem: null
        }, no(this._colorDeadCreation, this._colorCreation), this._createQueueStart = this._lifeTimeCreation, Bp || (this._colorProcessing = {
          process: Kp,
          previousItem: null,
          nextItem: null
        }, this._angularSpeedProcessing = {
          process: po,
          previousItem: null,
          nextItem: null
        }, no(this._angularSpeedProcessing, this._colorProcessing), this._directionProcessing = {
          process: Do,
          previousItem: null,
          nextItem: null
        }, no(this._directionProcessing, this._angularSpeedProcessing), this._positionProcessing = {
          process: bo,
          previousItem: null,
          nextItem: null
        }, no(this._positionProcessing, this._directionProcessing), this._gravityProcessing = {
          process: Uo,
          previousItem: null,
          nextItem: null
        }, no(this._gravityProcessing, this._positionProcessing), this._updateQueueStart = this._colorProcessing), this._isAnimationSheetEnabled = Op, this._attachImageProcessingConfiguration(null), this._customWrappers = {
          0: new Yp.b(this._engine)
        }, this._customWrappers[0].effect = Zp, this._drawWrappers = [], this._useInstancing = this._engine.getCaps().instancedArrays, this._createIndexBuffer(), this._createVertexBuffers(), this.particleEmitterType = new lp.b, this.updateFunction = pp => {
          this.noiseTexture && (this._noiseTextureSize = this.noiseTexture.getSize(), this.noiseTexture.getContent()?.then((pp => {
            this._noiseTextureData = pp
          })));
          const op = pp === this._particles;
          for (let gp = 0; gp < pp.length; gp++) {
            const Zp = pp[gp];
            this._tempScaledUpdateSpeed = this._scaledUpdateSpeed;
            const Tp = Zp.age;
            if (Zp.age += this._tempScaledUpdateSpeed, Zp.age > Zp.lifeTime) {
              const pp = Zp.age - Tp,
                op = Zp.lifeTime - Tp;
              this._tempScaledUpdateSpeed = op * this._tempScaledUpdateSpeed / pp, Zp.age = Zp.lifeTime
            }
            this._ratio = Zp.age / Zp.lifeTime, Zp._properties.directionScale = this._tempScaledUpdateSpeed;
            let zp = this._updateQueueStart;
            for (; zp;) zp.process(Zp, this), zp = zp.nextItem;
            if (this._isAnimationSheetEnabled && !Bp && Zp.updateCellIndex(), Zp._inheritParticleInfoToSubEmitters(), Zp.age >= Zp.lifeTime) {
              if (this._emitFromParticle(Zp), Zp._properties.attachedSubEmitters) {
                for (const pp of Zp._properties.attachedSubEmitters) pp.particleSystem.disposeOnStop = !0, pp.particleSystem.stop();
                Zp._properties.attachedSubEmitters = null
              }
              this.recycleParticle(Zp), op && gp--
            } else;
          }
        }
      }
      serialize(pp) {
        throw new Error("Method not implemented.")
      }
      clone(pp, op) {
        throw new Error("Method not implemented.")
      }
      _syncLifeTimeCreation() {
        this.targetStopDuration && this._lifeTimeGradients && this._lifeTimeGradients.length > 0 ? this._lifeTimeCreation.process = Ao : this._lifeTimeCreation.process = yo
      }
      _syncStartSizeCreation() {
        this._startSizeGradients && this._startSizeGradients[0] && this.targetStopDuration ? this._startSizeCreation || (this._startSizeCreation = {
          process: vo,
          previousItem: null,
          nextItem: null
        }, no(this._startSizeCreation, this._sizeCreation)) : this._startSizeCreation && (Xo(this._startSizeCreation), this._startSizeCreation = null)
      }
      get targetStopDuration() {
        return this._targetStopDuration
      }
      set targetStopDuration(pp) {
        this.targetStopDuration !== pp && (this._targetStopDuration = pp, this._syncLifeTimeCreation(), this._syncStartSizeCreation())
      }
      addLifeTimeGradient(pp, op, gp) {
        return this._lifeTimeGradients || (this._lifeTimeGradients = []), this._addFactorGradient(this._lifeTimeGradients, pp, op, gp), this._syncLifeTimeCreation(), this
      }
      removeLifeTimeGradient(pp) {
        return this._removeFactorGradient(this._lifeTimeGradients, pp), this._syncLifeTimeCreation(), this
      }
      addSizeGradient(pp, op, gp) {
        return this._sizeGradients || (this._sizeGradients = []), 0 === this._sizeGradients.length && (this._sizeCreation.process = Vo, this._sizeGradientProcessing = {
          process: So,
          previousItem: null,
          nextItem: null
        }, Mo(this._sizeGradientProcessing, this._gravityProcessing)), this._addFactorGradient(this._sizeGradients, pp, op, gp), this
      }
      removeSizeGradient(pp) {
        return this._removeFactorGradient(this._sizeGradients, pp), 0 === this._sizeGradients?.length && (Xo(this._sizeGradientProcessing), this._sizeCreation.process = ro), this
      }
      addColorRemapGradient(pp, op, gp) {
        return this._colorRemapGradients || (this._colorRemapGradients = []), this._addFactorGradient(this._colorRemapGradients, pp, op, gp), this
      }
      removeColorRemapGradient(pp) {
        return this._removeFactorGradient(this._colorRemapGradients, pp), this
      }
      addAlphaRemapGradient(pp, op, gp) {
        return this._alphaRemapGradients || (this._alphaRemapGradients = []), this._addFactorGradient(this._alphaRemapGradients, pp, op, gp), this
      }
      removeAlphaRemapGradient(pp) {
        return this._removeFactorGradient(this._alphaRemapGradients, pp), this
      }
      addAngularSpeedGradient(pp, op, gp) {
        return this._angularSpeedGradients || (this._angularSpeedGradients = []), 0 === this._angularSpeedGradients.length && (this._angleCreation.process = Lo, this._angularSpeedGradientProcessing = {
          process: Np,
          previousItem: null,
          nextItem: null
        }, Mo(this._angularSpeedGradientProcessing, this._angularSpeedProcessing)), this._addFactorGradient(this._angularSpeedGradients, pp, op, gp), this
      }
      removeAngularSpeedGradient(pp) {
        return this._removeFactorGradient(this._angularSpeedGradients, pp), 0 === this._angularSpeedGradients?.length && (this._angleCreation.process = Jo, Xo(this._angularSpeedGradientProcessing)), this
      }
      addVelocityGradient(pp, op, gp) {
        return this._velocityGradients || (this._velocityGradients = []), 0 === this._velocityGradients.length && (this._velocityCreation = {
          process: Zo,
          previousItem: null,
          nextItem: null
        }, no(this._velocityCreation, this._angleCreation), this._velocityGradientProcessing = {
          process: zo,
          previousItem: null,
          nextItem: null
        }, Mo(this._velocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._velocityGradients, pp, op, gp), this
      }
      removeVelocityGradient(pp) {
        return this._removeFactorGradient(this._velocityGradients, pp), 0 === this._velocityGradients?.length && (Xo(this._velocityCreation), Xo(this._velocityGradientProcessing)), this
      }
      addLimitVelocityGradient(pp, op, gp) {
        return this._limitVelocityGradients || (this._limitVelocityGradients = []), 0 === this._limitVelocityGradients.length && (this._limitVelocityCreation = {
          process: To,
          previousItem: null,
          nextItem: null
        }, no(this._limitVelocityCreation, this._angleCreation), this._limitVelocityGradientProcessing = {
          process: Oo,
          previousItem: null,
          nextItem: null
        }, no(this._limitVelocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._limitVelocityGradients, pp, op, gp), this
      }
      removeLimitVelocityGradient(pp) {
        return this._removeFactorGradient(this._limitVelocityGradients, pp), 0 === this._limitVelocityGradients?.length && (Xo(this._limitVelocityCreation), Xo(this._limitVelocityGradientProcessing)), this
      }
      addDragGradient(pp, op, gp) {
        return this._dragGradients || (this._dragGradients = []), 0 === this._dragGradients.length && (this._dragCreation = {
          process: jo,
          previousItem: null,
          nextItem: null
        }, Mo(this._dragCreation, this._colorDeadCreation), this._dragGradientProcessing = {
          process: qo,
          previousItem: null,
          nextItem: null
        }, Mo(this._dragGradientProcessing, this._positionProcessing)), this._addFactorGradient(this._dragGradients, pp, op, gp), this
      }
      removeDragGradient(pp) {
        return this._removeFactorGradient(this._dragGradients, pp), 0 === this._dragGradients?.length && (Xo(this._dragCreation), Xo(this._dragGradientProcessing)), this
      }
      addStartSizeGradient(pp, op, gp) {
        return this._startSizeGradients || (this._startSizeGradients = []), this._addFactorGradient(this._startSizeGradients, pp, op, gp), this._syncStartSizeCreation(), this
      }
      removeStartSizeGradient(pp) {
        return this._removeFactorGradient(this._startSizeGradients, pp), this._syncStartSizeCreation(), this
      }
      _createRampGradientTexture() {
        if (!this._rampGradients || !this._rampGradients.length || this._rampGradientsTexture || !this._scene) return;
        const pp = new Uint8Array(4 * this._rawTextureWidth),
          op = Ip.h.Color3[0];
        for (let gp = 0; gp < this._rawTextureWidth; gp++) {
          const Tp = gp / this._rawTextureWidth;
          Zp.g.GetCurrentGradient(Tp, this._rampGradients, ((Zp, Tp, zp) => {
            Ip.b.LerpToRef(Zp.color, Tp.color, zp, op), pp[4 * gp] = 255 * op.r, pp[4 * gp + 1] = 255 * op.g, pp[4 * gp + 2] = 255 * op.b, pp[4 * gp + 3] = 255
          }))
        }
        this._rampGradientsTexture = Dp.c.CreateRGBATexture(pp, this._rawTextureWidth, 1, this._scene, !1, !1, 1)
      }
      getRampGradients() {
        return this._rampGradients
      }
      forceRefreshGradients() {
        this._syncRampGradientTexture()
      }
      _syncRampGradientTexture() {
        this._rampGradients && (this._rampGradients.sort(((pp, op) => pp.gradient < op.gradient ? -1 : pp.gradient > op.gradient ? 1 : 0)), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._createRampGradientTexture())
      }
      addRampGradient(pp, op) {
        this._rampGradients || (this._rampGradients = []);
        const gp = new Zp.d(pp, op);
        return this._rampGradients.push(gp), this._syncRampGradientTexture(), this
      }
      removeRampGradient(pp) {
        return this._removeGradientAndTexture(pp, this._rampGradients, this._rampGradientsTexture), this._rampGradientsTexture = null, this._rampGradients && this._rampGradients.length > 0 && this._createRampGradientTexture(), this
      }
      addColorGradient(pp, op, gp) {
        this._colorGradients || (this._colorGradients = []), 0 === this._colorGradients.length && (this._colorCreation.process = ep, this._colorProcessing.process = fp);
        const Tp = new Zp.b(pp, op, gp);
        return this._colorGradients.push(Tp), this._colorGradients.sort(((pp, op) => pp.gradient < op.gradient ? -1 : pp.gradient > op.gradient ? 1 : 0)), this
      }
      removeColorGradient(pp) {
        if (!this._colorGradients) return this;
        let op = 0;
        for (const gp of this._colorGradients) {
          if (gp.gradient === pp) {
            this._colorGradients.splice(op, 1);
            break
          }
          op++
        }
        return 0 === this._colorGradients.length && (this._colorCreation.process = hp, this._colorProcessing.process = Kp), this
      }
      resetDrawCache() {
        if (this._drawWrappers) {
          for (const pp of this._drawWrappers)
            if (pp)
              for (const op of pp) op?.dispose();
          this._drawWrappers = []
        }
      }
      _fetchR(pp, op, gp, Zp, Tp) {
        return Tp[4 * (((pp = .5 * Math.abs(pp) + .5) * gp % gp | 0) + ((op = .5 * Math.abs(op) + .5) * Zp % Zp | 0) * gp)] / 255
      }
      _reset() {
        this._resetEffect()
      }
      _resetEffect() {
        this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayObject = null), this._createVertexBuffers()
      }
      _createVertexBuffers() {
        this._vertexBufferSize = this._useInstancing ? 10 : 12, this._isAnimationSheetEnabled && (this._vertexBufferSize += 1), this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexBufferSize += 3), this._useRampGradients && (this._vertexBufferSize += 4);
        const pp = this._engine,
          op = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
        this._vertexData = new Float32Array(this._capacity * op), this._vertexBuffer = new Op.d(pp, this._vertexData, !0, op);
        let gp = 0;
        const Zp = this._vertexBuffer.createVertexBuffer(Op.i.PositionKind, gp, 3, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[Op.i.PositionKind] = Zp, gp += 3;
        const Tp = this._vertexBuffer.createVertexBuffer(Op.i.ColorKind, gp, 4, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[Op.i.ColorKind] = Tp, gp += 4;
        const zp = this._vertexBuffer.createVertexBuffer("angle", gp, 1, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.angle = zp, gp += 1;
        const Dp = this._vertexBuffer.createVertexBuffer("size", gp, 2, this._vertexBufferSize, this._useInstancing);
        if (this._vertexBuffers.size = Dp, gp += 2, this._isAnimationSheetEnabled) {
          const pp = this._vertexBuffer.createVertexBuffer("cellIndex", gp, 1, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.cellIndex = pp, gp += 1
        }
        if (!this._isBillboardBased || 8 === this.billboardMode || 9 === this.billboardMode) {
          const pp = this._vertexBuffer.createVertexBuffer("direction", gp, 3, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.direction = pp, gp += 3
        }
        if (this._useRampGradients) {
          const pp = this._vertexBuffer.createVertexBuffer("remapData", gp, 4, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.remapData = pp, gp += 4
        }
        let ap;
        if (this._useInstancing) {
          const op = new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]);
          this._spriteBuffer = new Op.d(pp, op, !1, 2), ap = this._spriteBuffer.createVertexBuffer("offset", 0, 2)
        } else ap = this._vertexBuffer.createVertexBuffer("offset", gp, 2, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.offset = ap, this.resetDrawCache()
      }
      _createIndexBuffer() {
        if (this._useInstancing) return void(this._linesIndexBufferUseInstancing = this._engine.createIndexBuffer(new Uint32Array([0, 1, 1, 3, 3, 2, 2, 0, 0, 3])));
        const pp = [],
          op = [];
        let gp = 0;
        for (let Zp = 0; Zp < this._capacity; Zp++) pp.push(gp), pp.push(gp + 1), pp.push(gp + 2), pp.push(gp), pp.push(gp + 2), pp.push(gp + 3), op.push(gp, gp + 1, gp + 1, gp + 2, gp + 2, gp + 3, gp + 3, gp, gp, gp + 3), gp += 4;
        this._indexBuffer = this._engine.createIndexBuffer(pp), this._linesIndexBuffer = this._engine.createIndexBuffer(op)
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
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
        if (!this.targetStopDuration && this._hasTargetStopDurationDependantGradient()) throw "Particle system started with a targetStopDuration dependant gradient (eg. startSizeGradients) but no targetStopDuration set";
        if (pp) return this.startDelay = pp, void setTimeout((() => {
          this.start(0)
        }), pp);
        if (this._started = !0, this._stopped = !1, this._actualFrame = 0, this._preStart(), this._emitRateGradients && (this._emitRateGradients.length > 0 && (this._currentEmitRateGradient = this._emitRateGradients[0], this._currentEmitRate1 = this._currentEmitRateGradient.getFactor(), this._currentEmitRate2 = this._currentEmitRate1), this._emitRateGradients.length > 1 && (this._currentEmitRate2 = this._emitRateGradients[1].getFactor())), this._startSizeGradients && (this._startSizeGradients.length > 0 && (this._currentStartSizeGradient = this._startSizeGradients[0], this._currentStartSize1 = this._currentStartSizeGradient.getFactor(), this._currentStartSize2 = this._currentStartSize1), this._startSizeGradients.length > 1 && (this._currentStartSize2 = this._startSizeGradients[1].getFactor())), this.preWarmCycles) {
          -1 !== this.emitter?.getClassName().indexOf("Mesh") && this.emitter.computeWorldMatrix(!0), this._scene?.updateTransformMatrix();
          const pp = this.noiseTexture;
          if (pp && pp.onGeneratedObservable) pp.onGeneratedObservable.addOnce((() => {
            setTimeout((() => {
              for (let op = 0; op < this.preWarmCycles; op++) this.animate(!0), pp.render()
            }))
          }));
          else
            for (let op = 0; op < this.preWarmCycles; op++) this.animate(!0)
        }
        this.beginAnimationOnStart && this.animations && this.animations.length > 0 && this._scene && this._scene.beginAnimation(this, this.beginAnimationFrom, this.beginAnimationTo, this.beginAnimationLoop), this.onStartedObservable.notifyObservers(this)
      }
      stop() {
        let pp = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._stopped || (this.onStoppedObservable.notifyObservers(this), this._stopped = !0, this._postStop(pp))
      }
      _postStop(pp) {}
      reset() {
        this._stockParticles.length = 0, this._particles.length = 0
      }
      _appendParticleVertex(pp, op, gp, Zp) {
        let Tp = pp * this._vertexBufferSize;
        const Op = zp.l.Gy[0].Ix(this._scene?.floatingOriginOffset || zp.r.ZeroReadOnly);
        if (this._vertexData[Tp++] = op.position.x + this.worldOffset.x - Op.x, this._vertexData[Tp++] = op.position.y + this.worldOffset.y - Op.y, this._vertexData[Tp++] = op.position.z + this.worldOffset.z - Op.z, this._vertexData[Tp++] = op.color.r, this._vertexData[Tp++] = op.color.g, this._vertexData[Tp++] = op.color.b, this._vertexData[Tp++] = op.color.a, this._vertexData[Tp++] = op.angle, this._vertexData[Tp++] = op.scale.x * op.size, this._vertexData[Tp++] = op.scale.y * op.size, this._isAnimationSheetEnabled && (this._vertexData[Tp++] = op.cellIndex), this._isBillboardBased) 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexData[Tp++] = op.direction.x, this._vertexData[Tp++] = op.direction.y, this._vertexData[Tp++] = op.direction.z);
        else if (op._properties.initialDirection) {
          let pp = op._properties.initialDirection;
          this.isLocal && (zp.r.TransformNormalToRef(pp, this._emitterWorldMatrix, zp.l.Gy[0]), pp = zp.l.Gy[0]), 0 === pp.x && 0 === pp.z && (pp.x = .001), this._vertexData[Tp++] = pp.x, this._vertexData[Tp++] = pp.y, this._vertexData[Tp++] = pp.z
        } else {
          let pp = op.direction;
          this.isLocal && (zp.r.TransformNormalToRef(pp, this._emitterWorldMatrix, zp.l.Gy[0]), pp = zp.l.Gy[0]), 0 === pp.x && 0 === pp.z && (pp.x = .001), this._vertexData[Tp++] = pp.x, this._vertexData[Tp++] = pp.y, this._vertexData[Tp++] = pp.z
        }
        this._useRampGradients && op.remapData && (this._vertexData[Tp++] = op.remapData.x, this._vertexData[Tp++] = op.remapData.y, this._vertexData[Tp++] = op.remapData.z, this._vertexData[Tp++] = op.remapData.w), this._useInstancing || (this._isAnimationSheetEnabled && (0 === gp ? gp = this._epsilon : 1 === gp && (gp = 1 - this._epsilon), 0 === Zp ? Zp = this._epsilon : 1 === Zp && (Zp = 1 - this._epsilon)), this._vertexData[Tp++] = gp, this._vertexData[Tp] = Zp)
      }
      _prepareParticle(pp) {}
      _createNewOnes(pp) {
        let op;
        for (let gp = 0; gp < pp && this._particles.length !== this._capacity; gp++) {
          op = this._createParticle(), this._particles.push(op);
          let pp = this._createQueueStart;
          for (; pp;) pp.process(op, this), pp = pp.nextItem;
          op._inheritParticleInfoToSubEmitters()
        }
      }
      _update(pp) {
        if (this._alive = this._particles.length > 0, this.emitter.position) {
          const pp = this.emitter;
          this._emitterWorldMatrix = pp.getWorldMatrix()
        } else {
          const pp = this.emitter;
          this._emitterWorldMatrix = zp.c.Translation(pp.x, pp.y, pp.z)
        }
        this._emitterWorldMatrix.invertToRef(this._emitterInverseWorldMatrix), this.updateFunction(this._particles), this._createNewOnes(pp)
      }
      static _GetAttributeNamesOrOptions() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          gp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Zp = [Op.i.PositionKind, Op.i.ColorKind, "angle", "offset", "size"];
        return pp && Zp.push("cellIndex"), op || Zp.push("direction"), gp && Zp.push("remapData"), Zp
      }
      static _GetEffectCreationOptions() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          gp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Zp = ["invView", "view", "projection", "textureMask", "translationPivot", "eyePosition"];
        return (0, xp.c)(Zp), pp && Zp.push("particlesInfos"), op && Zp.push("logarithmicDepthConstant"), gp && (Zp.push("vFogInfos"), Zp.push("vFogColor")), Zp
      }
      fillDefines(pp, op) {
        let gp = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._scene && ((0, xp.l)(this, this._scene, pp), this.applyFog && this._scene.fogEnabled && 0 !== this._scene.fogMode && pp.push("#define FOG")), this._isAnimationSheetEnabled && pp.push("#define ANIMATESHEET"), this.useLogarithmicDepth && pp.push("#define LOGARITHMICDEPTH"), op === Rp.BLENDMODE_MULTIPLY && pp.push("#define BLENDMULTIPLYMODE"), this.isLocal && pp.push("#define LOCAL"), this._useRampGradients && pp.push("#define RAMPGRADIENT"), this._isBillboardBased) switch (pp.push("#define BILLBOARD"), this.billboardMode) {
          case 2:
            pp.push("#define BILLBOARDY");
            break;
          case 8:
          case 9:
            pp.push("#define BILLBOARDSTRETCHED"), 9 === this.billboardMode && pp.push("#define BILLBOARDSTRETCHED_LOCAL");
            break;
          case 7:
            pp.push("#define BILLBOARDMODE_ALL")
        }
        gp && this._imageProcessingConfiguration && (this._imageProcessingConfiguration.prepareDefines(this._imageProcessingConfigurationDefines), pp.push(this._imageProcessingConfigurationDefines.toString()))
      }
      fillUniformsAttributesAndSamplerNames(pp, op, gp) {
        op.push(...Wo._GetAttributeNamesOrOptions(this._isAnimationSheetEnabled, this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode, this._useRampGradients)), pp.push(...Wo._GetEffectCreationOptions(this._isAnimationSheetEnabled, this.useLogarithmicDepth, this.applyFog)), gp.push("diffuseSampler", "rampSampler"), this._imageProcessingConfiguration && ((0, Ep.f)(pp, this._imageProcessingConfigurationDefines), (0, Ep.e)(gp, this._imageProcessingConfigurationDefines))
      }
      _getWrapper(pp) {
        var op;
        const gp = this._getCustomDrawWrapper(pp);
        if (gp?.effect) return gp;
        const Zp = [];
        this.fillDefines(Zp, pp);
        const zp = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          Op = mo.d._PrepareStringDefines(zp, Zp),
          Dp = Op ? mo.d.GetConfiguration(zp) : void 0;
        let ap = this._drawWrappers[zp];
        ap || (ap = this._drawWrappers[zp] = [], 0 === zp || this._renderPassObserver || (this._renderPassObserver = ((op = this._engine)._onReleaseRenderPassObservable ?? (op._onReleaseRenderPassObservable = new Tp.d)).add((pp => {
          const op = this._drawWrappers[pp];
          if (op) {
            for (const pp of op) pp?.dispose();
            delete this._drawWrappers[pp]
          }
        }))));
        let Bp = ap[pp];
        Bp || (Bp = new Yp.b(this._engine), Bp.drawContext && (Bp.drawContext.useInstancing = this._useInstancing), ap[pp] = Bp);
        const Ip = Zp.join("\n");
        if (Bp.defines !== Ip) {
          const pp = [],
            op = [],
            gp = [];
          this.fillUniformsAttributesAndSamplerNames(op, pp, gp), Op && (op.push("cameraInfo", "objectId", "meshBlendTag", "geometryZeroAlphaDiscard"), this.isLocal && void 0 !== Dp?.defines.PREPASS_LOCAL_POSITION_INDEX && op.push("inverseEmitterWM", "geometryWorldOffset")), Bp.setEffect(this._engine.createEffect("particles", {
            attributes: pp,
            uniformsNames: op,
            samplers: gp,
            defines: Ip,
            shaderLanguage: this._shaderLanguage,
            multiTarget: Op,
            indexParameters: Op ? {
              buffersCount: Dp?._mrtCount ?? 0
            } : void 0
          }, this._engine), Ip)
        }
        return Bp
      }
      _bindGeometryRendering(pp) {
        const op = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          gp = mo.d.GetConfiguration(op);
        if (!gp?._defines) return;
        pp.setFloat("objectId", 0), pp.setInt("meshBlendTag", 0);
        const Zp = this._scene?.activeCamera;
        if (pp.setFloat2("cameraInfo", Zp?.minZ ?? 0, Zp?.maxZ ?? 1), this.isLocal && void 0 !== gp.defines.PREPASS_LOCAL_POSITION_INDEX) {
          pp.setMatrix("inverseEmitterWM", this._emitterInverseWorldMatrix);
          const op = this.worldOffset.subtractToRef(this._scene?.floatingOriginOffset || zp.r.ZeroReadOnly, zp.l.Gy[0]);
          pp.setVector3("geometryWorldOffset", op)
        }
      }
      animate() {
        let pp, op = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._started && !this.paused) {
          if (!op && this._scene) {
            if (!this.isReady()) return;
            if (this._currentRenderId === this._scene.getFrameId()) return;
            this._currentRenderId = this._scene.getFrameId()
          }
          if (this._scaledUpdateSpeed = this.updateSpeed * (op ? this.preWarmStepOffset : this._scene?.getAnimationRatio() || 1), this.manualEmitCount > -1) pp = this.manualEmitCount, this._newPartsExcess = 0, this.manualEmitCount = 0;
          else {
            const op = this._calculateEmitRate();
            pp = op * this._scaledUpdateSpeed | 0, this._newPartsExcess += op * this._scaledUpdateSpeed - pp
          }
          if (this._newPartsExcess > 1 && (pp += this._newPartsExcess | 0, this._newPartsExcess -= this._newPartsExcess | 0), this._alive = !1, this._stopped ? pp = 0 : (this._actualFrame += this._scaledUpdateSpeed, this.targetStopDuration && this._actualFrame >= this.targetStopDuration && this.stop()), this._update(pp), this._stopped && (this._alive || (this._started = !1, this.onAnimationEnd && this.onAnimationEnd(), this.disposeOnStop && this._scene && this._scene._toBeDisposed.push(this))), !op) {
            let pp = 0;
            for (let op = 0; op < this._particles.length; op++) {
              const gp = this._particles[op];
              this._appendParticleVertices(pp, gp), pp += this._useInstancing ? 1 : 4
            }
            if (this._vertexBuffer)
              if (this._useFixedCapacityForSnapshot) {
                const pp = this._vertexBufferSize * (this._useInstancing ? 1 : 4),
                  op = this._particles.length;
                op < this._fixedCapacityHighWaterMark && this._vertexData.fill(0, op * pp, this._fixedCapacityHighWaterMark * pp), this._fixedCapacityHighWaterMark = op, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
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
        const pp = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
        this._vertexData.fill(0, 0, this._fixedCapacityHighWaterMark * pp), this._fixedCapacityHighWaterMark = 0, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
      }
      _calculateEmitRate() {
        let pp = this.emitRate;
        if (this._emitRateGradients && this._emitRateGradients.length > 0 && this.targetStopDuration) {
          const op = this._actualFrame / this.targetStopDuration;
          Zp.g.GetCurrentGradient(op, this._emitRateGradients, ((op, gp, Zp) => {
            op !== this._currentEmitRateGradient && (this._currentEmitRate1 = this._currentEmitRate2, this._currentEmitRate2 = gp.getFactor(), this._currentEmitRateGradient = op), pp = (0, jp.k)(this._currentEmitRate1, this._currentEmitRate2, Zp)
          }))
        }
        return pp
      }
      _appendParticleVertices(pp, op) {
        this._appendParticleVertex(pp++, op, 0, 0), this._useInstancing || (this._appendParticleVertex(pp++, op, 1, 0), this._appendParticleVertex(pp++, op, 1, 1), this._appendParticleVertex(pp, op, 0, 1))
      }
      rebuild() {
        this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._createIndexBuffer(), this._spriteBuffer?._rebuild(), this._createVertexBuffers(), this.resetDrawCache()
      }
      async _initShaderSourceAsync() {
        this._engine.isWebGPU && !Wo.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([gp.e(386).then((() => gp(67788))), gp.e(381).then((() => gp(67790)))])) : await Promise.all([gp.e(376).then((() => gp(67796))), Promise.all([gp.e(371), gp.e(708)]).then((() => gp(67800)))]), this._shadersLoaded = !0
      }
      isReady() {
        if (!this._shadersLoaded) return !1;
        if (!this.emitter || this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady() || !this.particleTexture || !this.particleTexture.isReady()) return !1;
        if (this.blendMode !== Rp.BLENDMODE_MULTIPLYADD) {
          if (!this._getWrapper(this.blendMode).effect.isReady()) return !1
        } else {
          if (!this._getWrapper(Rp.BLENDMODE_MULTIPLY).effect.isReady()) return !1;
          if (!this._getWrapper(Rp.BLENDMODE_ADD).effect.isReady()) return !1
        }
        return !0
      }
      _render(pp) {
        const op = this._getWrapper(pp),
          gp = op.effect,
          Zp = this._engine;
        Zp.enableEffect(op);
        const Tp = this.defaultViewMatrix ?? this._scene.getViewMatrix();
        gp.setTexture("diffuseSampler", this.particleTexture), gp.setMatrix("view", Tp);
        const Op = this.defaultProjectionMatrix ?? this._scene.getProjectionMatrix();
        if (gp.setMatrix("projection", Op), this._isAnimationSheetEnabled && this.particleTexture) {
          const pp = this.particleTexture.getBaseSize();
          gp.setFloat3("particlesInfos", this.spriteCellWidth / pp.width, this.spriteCellHeight / pp.height, this.spriteCellWidth / pp.width)
        }
        if (gp.setVector2("translationPivot", this.translationPivot), gp.setFloat4("textureMask", this.textureMask.r, this.textureMask.g, this.textureMask.b, this.textureMask.a), this._isBillboardBased && this._scene) {
          const pp = this._scene.activeCamera;
          gp.setVector3("eyePosition", pp.globalPosition)
        }
        this._rampGradientsTexture && (this._rampGradients && this._rampGradients.length || (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), gp.setTexture("rampSampler", this._rampGradientsTexture));
        const Dp = gp.defines;
        this._scene && ((0, xp.f)(gp, this, this._scene), this.applyFog && (0, Qp.l)(this._scene, void 0, gp)), Dp.indexOf("#define BILLBOARDMODE_ALL") >= 0 && (Tp.invertToRef(zp.l.Matrix[0]), gp.setMatrix("invView", zp.l.Matrix[0])), gp._multiTarget && this._bindGeometryRendering(gp), void 0 !== this._vertexArrayObject ? this._scene?.forceWireframe ? Zp.bindBuffers(this._vertexBuffers, this._linesIndexBufferUseInstancing, gp) : (this._vertexArrayObject || (this._vertexArrayObject = this._engine.recordVertexArrayObject(this._vertexBuffers, this._indexBuffer, gp)), this._engine.bindVertexArrayObject(this._vertexArrayObject, this._indexBuffer)) : this._indexBuffer ? Zp.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBuffer : this._indexBuffer, gp) : Zp.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBufferUseInstancing : null, gp), this.useLogarithmicDepth && this._scene && (0, Qp.p)(Dp, gp, this._scene), this._imageProcessingConfiguration && !this._imageProcessingConfiguration.applyByPostProcess && this._imageProcessingConfiguration.bind(gp), this._setEngineBasedOnBlendMode(pp), gp._multiTarget && mo.d._BindZeroAlphaDiscard(Zp, gp);
        let ap = !1;
        try {
          mo.d._BindAttachmentsForEffect(Zp, gp) && (this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.notifyObservers(gp), this._useInstancing ? this._scene?.forceWireframe ? Zp.drawElementsType(6, 0, 10, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : Zp.drawArraysType(7, 0, 4, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : this._scene?.forceWireframe ? Zp.drawElementsType(1, 0, 10 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)) : Zp.drawElementsType(0, 0, 6 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)), ap = !0)
        } finally {
          mo.d._RestoreAttachments(Zp)
        }
        return ap ? this._particles.length : 0
      }
      render() {
        if (!this.isReady() || !this._particles.length && !this._useFixedCapacityForSnapshot) return 0;
        const pp = this._engine;
        let op;
        return pp.setState && (pp.setState(!1), this.forceDepthWrite && pp.setDepthWrite(!0)), op = this.blendMode === Rp.BLENDMODE_MULTIPLYADD ? this._render(Rp.BLENDMODE_MULTIPLY) + this._render(Rp.BLENDMODE_ADD) : this._render(this.blendMode), this._engine.unbindInstanceAttributes(), this._engine.setAlphaMode(0), op
      }
      _onDispose() {}
      dispose() {
        let pp = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          gp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this._engine._onReleaseRenderPassObservable?.remove(this._renderPassObserver), this._renderPassObserver = null, this.resetDrawCache(), this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._indexBuffer && (this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null), this._linesIndexBuffer && (this._engine._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null), this._linesIndexBufferUseInstancing && (this._engine._releaseBuffer(this._linesIndexBufferUseInstancing), this._linesIndexBufferUseInstancing = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayObject = null), pp && this.particleTexture && (this.particleTexture.dispose(), this.particleTexture = null), pp && this.noiseTexture && (this.noiseTexture.dispose(), this.noiseTexture = null), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._onDispose(op, gp), this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.clear(), this._scene) {
          const pp = this._scene.gJ.indexOf(this);
          pp > -1 && this._scene.gJ.splice(pp, 1), this._scene._activeParticleSystems.dispose()
        }
        this.NK.notifyObservers(this), this.NK.clear(), this.onStoppedObservable.clear(), this.onStartedObservable.clear(), this.reset(), this._isDisposed = !0
      }
    }
    Wo.ForceGLSL = !1;
    var co, Go = gp(42347);
    ! function(pp) {
      pp[pp.ATTACHED = 0] = "ATTACHED", pp[pp.END = 1] = "END"
    }(co || (co = {}));
    class wo {
      constructor(pp) {
        if (this.particleSystem = pp, this.type = 1, this.inheritDirection = !1, this.inheritedVelocityAmount = 0, !pp.emitter || !pp.emitter.dispose) {
          const op = (0, Go.e)("BABYLON.AbstractMesh");
          pp.emitter = new op("SubemitterSystemEmitter", pp.rK()), pp._disposeEmitterOnDispose = !0
        }
      }
      clone() {
        let pp = this.particleSystem.emitter;
        if (pp) {
          if (pp instanceof zp.r) pp = pp.clone();
          else if (-1 !== pp.getClassName().indexOf("Mesh")) {
            pp = new((0, Go.e)("BABYLON.Mesh"))("", pp.rK()), pp.isVisible = !1
          }
        } else pp = new zp.r;
        const op = new wo(this.particleSystem.clone(this.particleSystem.name, pp));
        return op.particleSystem.name += "Clone", op.type = this.type, op.inheritDirection = this.inheritDirection, op.inheritedVelocityAmount = this.inheritedVelocityAmount, op.particleSystem._disposeEmitterOnDispose = !0, op.particleSystem.disposeOnStop = !0, op
      }
      serialize() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const op = {};
        return op.type = this.type, op.inheritDirection = this.inheritDirection, op.inheritedVelocityAmount = this.inheritedVelocityAmount, op.particleSystem = this.particleSystem.serialize(pp), op
      }
      static _ParseParticleSystem(pp, op, gp) {
        throw (0, cp.h)("ParseParticle")
      }
      static Parse(pp, op, gp) {
        const Zp = pp.particleSystem,
          Tp = new wo(wo._ParseParticleSystem(Zp, op, gp, !0));
        return Tp.type = pp.type, Tp.inheritDirection = pp.inheritDirection, Tp.inheritedVelocityAmount = pp.inheritedVelocityAmount, Tp.particleSystem._isSubEmitter = !0, Tp
      }
      dispose() {
        this.particleSystem.dispose()
      }
    }
    var Po = gp(42199),
      Ho = gp(42378);
    const uo = () => {};
    class Yo {
      constructor() {
        this.particlePositionGenerator = uo, this.particleDestinationGenerator = uo, this.particleDirectionGenerator = uo
      }
      startDirectionFunction(pp, op, gp, Zp) {
        const Tp = zp.l.Gy[0];
        if (this.particleDirectionGenerator && this.particleDirectionGenerator !== uo) this.particleDirectionGenerator(-1, gp, Tp);
        else if (this.particleDestinationGenerator && this.particleDestinationGenerator !== uo) {
          this.particleDestinationGenerator(-1, gp, Tp);
          const pp = zp.l.Gy[1];
          Tp.subtractToRef(gp.position, pp), pp.scaleToRef(1 / gp.lifeTime, Tp)
        } else Tp.set(0, 0, 0);
        Zp ? op.Ix(Tp) : zp.r.TransformNormalToRef(Tp, pp, op)
      }
      startPositionFunction(pp, op, gp, Zp) {
        const Tp = zp.l.Gy[0];
        this.particlePositionGenerator && this.particlePositionGenerator !== uo ? this.particlePositionGenerator(-1, gp, Tp) : Tp.set(0, 0, 0), Zp ? op.Ix(Tp) : zp.r.TransformCoordinatesToRef(Tp, pp, op)
      }
      clone() {
        const pp = new Yo;
        return bp.b.DeepCopy(this, pp), pp
      }
      applyToShader(pp) {}
      buildUniformLayout(pp) {}
      getEffectDefines() {
        return "#define CUSTOMEMITTER"
      }
      getClassName() {
        return "CustomParticleEmitter"
      }
      serialize() {
        const pp = {};
        return pp.type = this.getClassName(), pp.particlePositionGenerator = this.particlePositionGenerator, pp.particleDestinationGenerator = this.particleDestinationGenerator, pp
      }
      parse(pp) {
        pp.particlePositionGenerator && (this.particlePositionGenerator = pp.particlePositionGenerator), pp.particleDestinationGenerator && (this.particleDestinationGenerator = pp.particleDestinationGenerator)
      }
    }
    const xo = zp.r.Zero(),
      Qo = zp.r.Zero(),
      Eo = zp.r.Zero();
    class ho {
      constructor() {
        this.strength = 0, this.position = zp.r.Zero()
      }
      _processParticle(pp, op) {
        this.position.subtractToRef(pp.position, xo);
        const gp = xo.lengthSquared() + 1;
        xo.normalize().scaleToRef(this.strength / gp, Qo), Qo.scaleToRef(op._tempScaledUpdateSpeed, Eo), pp.direction.addInPlace(Eo)
      }
      serialize() {
        return {
          position: this.position.Dgp(),
          strength: this.strength
        }
      }
    }
    const to = ["level", "hasAlpha", "getAlphaFromRGB", "gammaSpace", "coordinatesIndex", "coordinatesMode", "wrapU", "wrapV", "wrapR", "anisotropicFilteringLevel", "uOffset", "vOffset", "uScale", "vScale", "uAng", "vAng", "wAng", "uRotationCenter", "vRotationCenter", "wRotationCenter"];
    class eo extends Wo {
      constructor() {
        super(...arguments), this._disposeEmitterOnDispose = !1, this.doNotSerialize = !1, this.canStart = () => !0, this._flowMap = null, this._flowMapUpdate = null, this._source = null, this._blockReference = 0, this.flowMapStrength = 1, this._attractorUpdate = null, this.metadata = null, this._emitFromParticle = pp => {
          if (!this._subEmitters || 0 === this._subEmitters.length) return;
          const op = Math.floor(Math.random() * this._subEmitters.length);
          for (const gp of this._subEmitters[op])
            if (1 === gp.type) {
              const op = gp.clone();
              pp._inheritParticleInfoToSubEmitter(op), op.particleSystem._rootParticleSystem = this, this.activeSubSystems.push(op.particleSystem), op.particleSystem.start()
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
      set flowMap(pp) {
        this._flowMap !== pp && (this._flowMap = pp, this._flowMapUpdate && (Xo(this._flowMapUpdate), this._flowMapUpdate = null), pp && (this._flowMapUpdate = {
          process: pp => {
            const op = this.rK()?.getTransformMatrix();
            this._flowMap._processParticle(pp, this.flowMapStrength * this._tempScaledUpdateSpeed, op)
          },
          previousItem: null,
          nextItem: null
        }, no(this._flowMapUpdate, this._directionProcessing)))
      }
      addAttractor(pp) {
        super.addAttractor(pp), 1 === this._attractors.length && (this._attractorUpdate = {
          process: pp => {
            for (const op of this._attractors) op._processParticle(pp, this)
          },
          previousItem: null,
          nextItem: null
        }, no(this._attractorUpdate, this._directionProcessing))
      }
      removeAttractor(pp) {
        super.removeAttractor(pp), 0 === this._attractors.length && this._attractorUpdate && Xo(this._attractorUpdate)
      }
      start() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
        this.canStart() && super.start(pp)
      }
      _prepareSubEmitterInternalArray() {
        if (this._subEmitters = new Array, this.subEmitters)
          for (const pp of this.subEmitters) pp instanceof eo ? this._subEmitters.push([new wo(pp)]) : pp instanceof wo ? this._subEmitters.push([pp]) : pp instanceof Array && this._subEmitters.push(pp)
      }
      _stopSubEmitters() {
        if (this.activeSubSystems) {
          for (const pp of this.activeSubSystems) pp.stop(!0);
          this.activeSubSystems = []
        }
      }
      _removeFromRoot() {
        if (!this._rootParticleSystem) return;
        const pp = this._rootParticleSystem.activeSubSystems.indexOf(this); - 1 !== pp && this._rootParticleSystem.activeSubSystems.splice(pp, 1), this._rootParticleSystem = null
      }
      _preStart() {
        this._prepareSubEmitterInternalArray(), this._subEmitters && 0 != this._subEmitters.length && (this.activeSubSystems = [])
      }
      _postStop(pp) {
        pp && this._stopSubEmitters()
      }
      _prepareParticle(pp) {
        if (this._subEmitters && this._subEmitters.length > 0) {
          const op = this._subEmitters[Math.floor(Math.random() * this._subEmitters.length)];
          pp._properties.attachedSubEmitters = [];
          for (const gp of op)
            if (0 === gp.type) {
              const op = gp.clone();
              pp._properties.attachedSubEmitters.push(op), op.particleSystem.start()
            }
        }
      }
      _onDispose() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._removeFromRoot(), this.subEmitters && !this._subEmitters && this._prepareSubEmitterInternalArray(), pp && this.particles)
          for (const gp of this.particles)
            if (gp._properties.attachedSubEmitters)
              for (let pp = gp._properties.attachedSubEmitters.length - 1; pp >= 0; pp -= 1) gp._properties.attachedSubEmitters[pp].dispose();
        if (op && this.activeSubSystems)
          for (let gp = this.activeSubSystems.length - 1; gp >= 0; gp -= 1) this.activeSubSystems[gp].dispose();
        if (this._subEmitters && this._subEmitters.length) {
          for (let pp = 0; pp < this._subEmitters.length; pp++)
            for (const op of this._subEmitters[pp]) op.dispose();
          this._subEmitters = [], this.subEmitters = []
        }
        this._disposeEmitterOnDispose && this.emitter && this.emitter.dispose && this.emitter.dispose(!0)
      }
      static _Parse(pp, op, gp, Zp) {
        let Tp;
        Tp = gp instanceof Po.d ? null : gp;
        const Op = (0, Go.e)("BABYLON.Texture");
        if (Op && Tp)
          if (pp.texture) op.particleTexture = Op.Parse(pp.texture, Tp, Zp);
          else if (pp.textureName) {
          const gp = pp.textureSettings;
          if (op.particleTexture = new Op(Zp + pp.textureName, Tp, !1, void 0 === pp.invertY || pp.invertY, gp ? gp.samplingMode : void 0), op.particleTexture.name = pp.textureName, gp) {
            const pp = op.particleTexture;
            for (const op of to) void 0 !== gp[op] && (pp[op] = gp[op])
          }
        }
        if (pp.emitterId || 0 === pp.emitterId || void 0 !== pp.emitter ? (pp.emitterId || 0 === pp.emitterId) && Tp ? (op.emitter = Tp.getLastMeshById(pp.emitterId), op.emitter || (op.emitter = zp.r.Zero())) : op.emitter = zp.r.FromArray(pp.emitter) : op.emitter = zp.r.Zero(), op.isLocal = !!pp.isLocal, void 0 !== pp.renderingGroupId && (op.renderingGroupId = pp.renderingGroupId), void 0 !== pp.isBillboardBased && (op.isBillboardBased = pp.isBillboardBased), void 0 !== pp.billboardMode && (op.billboardMode = pp.billboardMode), void 0 !== pp.useLogarithmicDepth && (op.useLogarithmicDepth = pp.useLogarithmicDepth), pp.animations) {
          for (let gp = 0; gp < pp.animations.length; gp++) {
            const Zp = pp.animations[gp],
              Tp = (0, Go.e)("BABYLON.Animation");
            Tp && op.animations.push(Tp.Parse(Zp))
          }
          op.beginAnimationOnStart = pp.beginAnimationOnStart, op.beginAnimationFrom = pp.beginAnimationFrom, op.beginAnimationTo = pp.beginAnimationTo, op.beginAnimationLoop = pp.beginAnimationLoop
        }
        if (pp.autoAnimate && Tp && Tp.beginAnimation(op, pp.autoAnimateFrom, pp.autoAnimateTo, pp.autoAnimateLoop, pp.autoAnimateSpeed || 1), op.startDelay = 0 | pp.startDelay, op.minAngularSpeed = pp.minAngularSpeed, op.maxAngularSpeed = pp.maxAngularSpeed, op.minSize = pp.minSize, op.maxSize = pp.maxSize, pp.minScaleX && (op.minScaleX = pp.minScaleX, op.maxScaleX = pp.maxScaleX, op.minScaleY = pp.minScaleY, op.maxScaleY = pp.maxScaleY), void 0 !== pp.preWarmCycles && (op.preWarmCycles = pp.preWarmCycles, op.preWarmStepOffset = pp.preWarmStepOffset), void 0 !== pp.minInitialRotation && (op.minInitialRotation = pp.minInitialRotation, op.maxInitialRotation = pp.maxInitialRotation), op.minLifeTime = pp.minLifeTime, op.maxLifeTime = pp.maxLifeTime, op.minEmitPower = pp.minEmitPower, op.maxEmitPower = pp.maxEmitPower, op.emitRate = pp.emitRate, op.gravity = zp.r.FromArray(pp.gravity), pp.noiseStrength && (op.noiseStrength = zp.r.FromArray(pp.noiseStrength)), op.color1 = Ip.c.FromArray(pp.color1), op.color2 = Ip.c.FromArray(pp.color2), op.colorDead = Ip.c.FromArray(pp.colorDead), op.updateSpeed = pp.updateSpeed, op.targetStopDuration = pp.targetStopDuration, op.blendMode = pp.blendMode, pp.colorGradients)
          for (const zp of pp.colorGradients) op.addColorGradient(zp.gradient, Ip.c.FromArray(zp.color1), zp.color2 ? Ip.c.FromArray(zp.color2) : void 0);
        if (pp.rampGradients) {
          for (const gp of pp.rampGradients) op.addRampGradient(gp.gradient, Ip.b.FromArray(gp.color));
          op.useRampGradients = pp.useRampGradients
        }
        if (pp.colorRemapGradients)
          for (const zp of pp.colorRemapGradients) op.addColorRemapGradient(zp.gradient, void 0 !== zp.factor1 ? zp.factor1 : zp.factor, zp.factor2);
        if (pp.alphaRemapGradients)
          for (const zp of pp.alphaRemapGradients) op.addAlphaRemapGradient(zp.gradient, void 0 !== zp.factor1 ? zp.factor1 : zp.factor, zp.factor2);
        if (pp.sizeGradients)
          for (const zp of pp.sizeGradients) op.addSizeGradient(zp.gradient, void 0 !== zp.factor1 ? zp.factor1 : zp.factor, zp.factor2);
        if (pp.angularSpeedGradients)
          for (const zp of pp.angularSpeedGradients) op.addAngularSpeedGradient(zp.gradient, void 0 !== zp.factor1 ? zp.factor1 : zp.factor, zp.factor2);
        if (pp.velocityGradients)
          for (const zp of pp.velocityGradients) op.addVelocityGradient(zp.gradient, void 0 !== zp.factor1 ? zp.factor1 : zp.factor, zp.factor2);
        if (pp.dragGradients)
          for (const zp of pp.dragGradients) op.addDragGradient(zp.gradient, void 0 !== zp.factor1 ? zp.factor1 : zp.factor, zp.factor2);
        if (pp.emitRateGradients)
          for (const zp of pp.emitRateGradients) op.addEmitRateGradient(zp.gradient, void 0 !== zp.factor1 ? zp.factor1 : zp.factor, zp.factor2);
        if (pp.startSizeGradients)
          for (const zp of pp.startSizeGradients) op.addStartSizeGradient(zp.gradient, void 0 !== zp.factor1 ? zp.factor1 : zp.factor, zp.factor2);
        if (pp.lifeTimeGradients)
          for (const zp of pp.lifeTimeGradients) op.addLifeTimeGradient(zp.gradient, void 0 !== zp.factor1 ? zp.factor1 : zp.factor, zp.factor2);
        if (pp.limitVelocityGradients) {
          for (const gp of pp.limitVelocityGradients) op.addLimitVelocityGradient(gp.gradient, void 0 !== gp.factor1 ? gp.factor1 : gp.factor, gp.factor2);
          op.limitVelocityDamping = pp.limitVelocityDamping
        }
        if (pp.noiseTexture && Tp) {
          const gp = (0, Go.e)("BABYLON.ProceduralTexture");
          op.noiseTexture = gp.Parse(pp.noiseTexture, Tp, Zp)
        }
        let Dp;
        if (pp.particleEmitterType) {
          switch (pp.particleEmitterType.type) {
            case "SphereParticleEmitter":
              Dp = new ip;
              break;
            case "SphereDirectedParticleEmitter":
              Dp = new Up;
              break;
            case "ConeEmitter":
            case "ConeParticleEmitter":
              Dp = new Vp;
              break;
            case "ConeDirectedParticleEmitter":
              Dp = new vp;
              break;
            case "CylinderParticleEmitter":
              Dp = new rp;
              break;
            case "CylinderDirectedParticleEmitter":
              Dp = new dp;
              break;
            case "HemisphericParticleEmitter":
              Dp = new Cp;
              break;
            case "PointParticleEmitter":
              Dp = new qp;
              break;
            case "MeshParticleEmitter":
              Dp = new Sp;
              break;
            case "CustomParticleEmitter":
              Dp = new Yo;
              break;
            default:
              Dp = new lp.b
          }
          Dp.parse(pp.particleEmitterType, Tp)
        } else Dp = new lp.b, Dp.parse(pp, Tp);
        op.particleEmitterType = Dp, op.startSpriteCellID = pp.startSpriteCellID, op.endSpriteCellID = pp.endSpriteCellID, op.spriteCellLoop = pp.spriteCellLoop ?? !0, op.spriteCellWidth = pp.spriteCellWidth, op.spriteCellHeight = pp.spriteCellHeight, op.spriteCellChangeSpeed = pp.spriteCellChangeSpeed, op.spriteRandomStartCell = pp.spriteRandomStartCell, op.disposeOnStop = pp.disposeOnStop ?? !1, op.manualEmitCount = pp.manualEmitCount ?? -1
      }
      static Parse(pp, op, gp) {
        let Zp = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Tp = arguments.length > 4 ? arguments[4] : void 0;
        const Op = pp.name;
        let Dp, ap, Bp = null,
          lp = null;
        if (op instanceof Po.d ? Dp = op : (ap = op, Dp = ap.kU()), pp.customShader && (0, cp.c)(Dp.createEffectForParticles)) {
          lp = pp.customShader;
          const op = lp.shaderOptions.defines.length > 0 ? lp.shaderOptions.defines.join("\n") : "";
          Bp = Dp.createEffectForParticles(lp.shaderPath.fragmentElement, lp.shaderOptions.uniforms, lp.shaderOptions.samplers, op)
        }
        const bp = new eo(Op, Tp || pp.capacity, op, Bp, pp.isAnimationSheetEnabled);
        if (bp.customShader = lp, bp._rootUrl = gp, pp.id && (bp.id = pp.id), pp.subEmitters) {
          bp.subEmitters = [];
          for (const Zp of pp.subEmitters) {
            const pp = [];
            for (const Tp of Zp) pp.push(wo.Parse(Tp, op, gp));
            bp.subEmitters.push(pp)
          }
        }
        if (pp.attractors)
          for (const Ip of pp.attractors) {
            const pp = new ho;
            pp.position = zp.r.FromArray(Ip.position), pp.strength = Ip.strength, bp.addAttractor(pp)
          }
        return eo._Parse(pp, bp, op, gp), pp.textureMask && (bp.textureMask = Ip.c.FromArray(pp.textureMask)), pp.worldOffset && (bp.worldOffset = zp.r.FromArray(pp.worldOffset)), pp.preventAutoStart && (bp.preventAutoStart = pp.preventAutoStart), pp.metadata && (bp.metadata = pp.metadata), Zp || bp.preventAutoStart || bp.start(), bp
      }
      serialize() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const op = {};
        if (eo._Serialize(op, this, pp), op.textureMask = this.textureMask.Dgp(), op.customShader = this.customShader, op.preventAutoStart = this.preventAutoStart, op.worldOffset = this.worldOffset.Dgp(), this.metadata && (op.metadata = this.metadata), this.subEmitters) {
          op.subEmitters = [], this._subEmitters || this._prepareSubEmitterInternalArray();
          for (const gp of this._subEmitters) {
            const Zp = [];
            for (const op of gp) op.particleSystem.doNotSerialize || Zp.push(op.serialize(pp));
            op.subEmitters.push(Zp)
          }
        }
        if (this._attractors && this._attractors.length) {
          op.attractors = [];
          for (const pp of this._attractors) op.attractors.push(pp.serialize())
        }
        return op
      }
      static _Serialize(pp, op, gp) {
        if (pp.name = op.name, pp.id = op.id, pp.capacity = op.getCapacity(), pp.disposeOnStop = op.disposeOnStop, pp.manualEmitCount = op.manualEmitCount, op.emitter.position) {
          const gp = op.emitter;
          pp.emitterId = gp.id
        } else {
          const gp = op.emitter;
          pp.emitter = gp.Dgp()
        }
        if (op.particleEmitterType && (pp.particleEmitterType = op.particleEmitterType.serialize()), op.particleTexture)
          if (gp) pp.texture = op.particleTexture.serialize();
          else {
            const gp = op.particleTexture;
            pp.textureName = op.particleTexture.name, pp.invertY = !!gp._invertY;
            const Zp = {};
            for (const pp of to) Zp[pp] = gp[pp];
            Zp.samplingMode = gp.samplingMode, pp.textureSettings = Zp
          } pp.isLocal = op.isLocal, Ho.d.AppendSerializedAnimations(op, pp), pp.beginAnimationOnStart = op.beginAnimationOnStart, pp.beginAnimationFrom = op.beginAnimationFrom, pp.beginAnimationTo = op.beginAnimationTo, pp.beginAnimationLoop = op.beginAnimationLoop, pp.startDelay = op.startDelay, pp.renderingGroupId = op.renderingGroupId, pp.isBillboardBased = op.isBillboardBased, pp.billboardMode = op.billboardMode, pp.minAngularSpeed = op.minAngularSpeed, pp.maxAngularSpeed = op.maxAngularSpeed, pp.minSize = op.minSize, pp.maxSize = op.maxSize, pp.minScaleX = op.minScaleX, pp.maxScaleX = op.maxScaleX, pp.minScaleY = op.minScaleY, pp.maxScaleY = op.maxScaleY, pp.minEmitPower = op.minEmitPower, pp.maxEmitPower = op.maxEmitPower, pp.minLifeTime = op.minLifeTime, pp.maxLifeTime = op.maxLifeTime, pp.emitRate = op.emitRate, pp.gravity = op.gravity.Dgp(), pp.noiseStrength = op.noiseStrength.Dgp(), pp.color1 = op.color1.Dgp(), pp.color2 = op.color2.Dgp(), pp.colorDead = op.colorDead.Dgp(), pp.updateSpeed = op.updateSpeed, pp.targetStopDuration = op.targetStopDuration, pp.blendMode = op.blendMode, pp.preWarmCycles = op.preWarmCycles, pp.preWarmStepOffset = op.preWarmStepOffset, pp.minInitialRotation = op.minInitialRotation, pp.maxInitialRotation = op.maxInitialRotation, pp.startSpriteCellID = op.startSpriteCellID, pp.spriteCellLoop = op.spriteCellLoop, pp.endSpriteCellID = op.endSpriteCellID, pp.spriteCellChangeSpeed = op.spriteCellChangeSpeed, pp.spriteCellWidth = op.spriteCellWidth, pp.spriteCellHeight = op.spriteCellHeight, pp.spriteRandomStartCell = op.spriteRandomStartCell, pp.isAnimationSheetEnabled = op.isAnimationSheetEnabled, pp.useLogarithmicDepth = op.useLogarithmicDepth;
        const Zp = op.getColorGradients();
        if (Zp) {
          pp.colorGradients = [];
          for (const op of Zp) {
            const gp = {
              gradient: op.gradient,
              color1: op.color1.Dgp()
            };
            op.color2 ? gp.color2 = op.color2.Dgp() : gp.color2 = op.color1.Dgp(), pp.colorGradients.push(gp)
          }
        }
        const Tp = op.getRampGradients();
        if (Tp) {
          pp.rampGradients = [];
          for (const op of Tp) {
            const gp = {
              gradient: op.gradient,
              color: op.color.Dgp()
            };
            pp.rampGradients.push(gp)
          }
          pp.useRampGradients = op.useRampGradients
        }
        const zp = op.getColorRemapGradients();
        if (zp) {
          pp.colorRemapGradients = [];
          for (const op of zp) {
            const gp = {
              gradient: op.gradient,
              factor1: op.factor1
            };
            void 0 !== op.factor2 ? gp.factor2 = op.factor2 : gp.factor2 = op.factor1, pp.colorRemapGradients.push(gp)
          }
        }
        const Op = op.getAlphaRemapGradients();
        if (Op) {
          pp.alphaRemapGradients = [];
          for (const op of Op) {
            const gp = {
              gradient: op.gradient,
              factor1: op.factor1
            };
            void 0 !== op.factor2 ? gp.factor2 = op.factor2 : gp.factor2 = op.factor1, pp.alphaRemapGradients.push(gp)
          }
        }
        const Dp = op.getSizeGradients();
        if (Dp) {
          pp.sizeGradients = [];
          for (const op of Dp) {
            const gp = {
              gradient: op.gradient,
              factor1: op.factor1
            };
            void 0 !== op.factor2 ? gp.factor2 = op.factor2 : gp.factor2 = op.factor1, pp.sizeGradients.push(gp)
          }
        }
        const ap = op.getAngularSpeedGradients();
        if (ap) {
          pp.angularSpeedGradients = [];
          for (const op of ap) {
            const gp = {
              gradient: op.gradient,
              factor1: op.factor1
            };
            void 0 !== op.factor2 ? gp.factor2 = op.factor2 : gp.factor2 = op.factor1, pp.angularSpeedGradients.push(gp)
          }
        }
        const Bp = op.getVelocityGradients();
        if (Bp) {
          pp.velocityGradients = [];
          for (const op of Bp) {
            const gp = {
              gradient: op.gradient,
              factor1: op.factor1
            };
            void 0 !== op.factor2 ? gp.factor2 = op.factor2 : gp.factor2 = op.factor1, pp.velocityGradients.push(gp)
          }
        }
        const Ip = op.getDragGradients();
        if (Ip) {
          pp.dragGradients = [];
          for (const op of Ip) {
            const gp = {
              gradient: op.gradient,
              factor1: op.factor1
            };
            void 0 !== op.factor2 ? gp.factor2 = op.factor2 : gp.factor2 = op.factor1, pp.dragGradients.push(gp)
          }
        }
        const lp = op.getEmitRateGradients();
        if (lp) {
          pp.emitRateGradients = [];
          for (const op of lp) {
            const gp = {
              gradient: op.gradient,
              factor1: op.factor1
            };
            void 0 !== op.factor2 ? gp.factor2 = op.factor2 : gp.factor2 = op.factor1, pp.emitRateGradients.push(gp)
          }
        }
        const bp = op.getStartSizeGradients();
        if (bp) {
          pp.startSizeGradients = [];
          for (const op of bp) {
            const gp = {
              gradient: op.gradient,
              factor1: op.factor1
            };
            void 0 !== op.factor2 ? gp.factor2 = op.factor2 : gp.factor2 = op.factor1, pp.startSizeGradients.push(gp)
          }
        }
        const jp = op.getLifeTimeGradients();
        if (jp) {
          pp.lifeTimeGradients = [];
          for (const op of jp) {
            const gp = {
              gradient: op.gradient,
              factor1: op.factor1
            };
            void 0 !== op.factor2 ? gp.factor2 = op.factor2 : gp.factor2 = op.factor1, pp.lifeTimeGradients.push(gp)
          }
        }
        const qp = op.getLimitVelocityGradients();
        if (qp) {
          pp.limitVelocityGradients = [];
          for (const op of qp) {
            const gp = {
              gradient: op.gradient,
              factor1: op.factor1
            };
            void 0 !== op.factor2 ? gp.factor2 = op.factor2 : gp.factor2 = op.factor1, pp.limitVelocityGradients.push(gp)
          }
          pp.limitVelocityDamping = op.limitVelocityDamping
        }
        op.noiseTexture && (pp.noiseTexture = op.noiseTexture.serialize())
      }
      clone(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Zp = {
          ...this._customWrappers
        };
        let Tp = null;
        const zp = this._engine;
        if ((0, cp.c)(zp.createEffectForParticles) && null != this.customShader) {
          Tp = this.customShader;
          const pp = Tp.shaderOptions.defines.length > 0 ? Tp.shaderOptions.defines.join("\n") : "",
            op = zp.createEffectForParticles(Tp.shaderPath.fragmentElement, Tp.shaderOptions.uniforms, Tp.shaderOptions.samplers, pp);
          Zp[0] ? Zp[0].effect = op : this.setCustomEffect(op, 0)
        }
        const Op = this.serialize(gp),
          Dp = !1 === gp && this.particleTexture ? this.particleTexture.clone() : null;
        Dp && (Op.textureName = void 0);
        const ap = eo.Parse(Op, this._scene || this._engine, this._rootUrl);
        return ap.name = pp, ap.customShader = Tp, ap._customWrappers = Zp, Dp && (ap.particleTexture = Dp), void 0 === op && (op = this.emitter), this.noiseTexture && (ap.noiseTexture = this.noiseTexture.clone()), ap.emitter = op, this.preventAutoStart || ap.start(), ap
      }
    }
    eo.BILLBOARDMODE_Y = 2, eo.BILLBOARDMODE_ALL = 7, eo.BILLBOARDMODE_STRETCHED = 8, eo.BILLBOARDMODE_STRETCHED_LOCAL = 9;
    let fo = !1;
    fo || (fo = !0, wo._ParseParticleSystem = eo.Parse)
  },
  65267: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      SkyMaterial: () => dp,
      _MaxColorValueForRenderTarget: () => rp
    });
    var Zp = gp(42356),
      Tp = gp(42358),
      zp = gp(42378),
      Op = gp(42747),
      Dp = gp(42642),
      ap = gp(42711),
      Bp = gp(65239),
      Ip = gp(44516),
      lp = gp(42425),
      bp = gp(42347),
      jp = gp(42725),
      qp = gp(42714),
      Cp = gp(42701),
      ip = gp(42697);
    class Up extends Dp.b {
      constructor() {
        super(), this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.VERTEXCOLOR = !1, this.VERTEXALPHA = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.SKIPFINALCOLORCLAMP = !1, this.DITHER = !1, this.LOGARITHMICDEPTH = !1, this.SKY_RAW_HDR_OUTPUT = !1, this.rebuild()
      }
    }

    function rp(pp) {
      switch (pp) {
        case Bp.d.TEXTURETYPE_HALF_FLOAT:
          return 65504;
        case Bp.d.TEXTURETYPE_FLOAT:
          return 3e38;
        default:
          return 1
      }
    }
    let dp = (() => {
      var pp;
      let op, Dp, Bp, bp, dp, Vp, vp, Sp, Rp, Fp, Ap, yp, sp, Jp, Lp, kp = ap.d,
        Mp = [],
        np = [],
        Xp = [],
        mp = [],
        Wp = [],
        cp = [],
        Gp = [],
        wp = [],
        Pp = [],
        Hp = [],
        Yp = [],
        xp = [],
        Qp = [],
        Ep = [],
        hp = [],
        tp = [],
        ep = [],
        fp = [],
        Kp = [],
        Np = [],
        po = [],
        oo = [],
        go = [],
        Zo = [],
        To = [],
        zo = [],
        Oo = [],
        Do = [],
        ao = [],
        Bo = [];
      return pp = class extends kp {
        constructor(pp, op) {
          super(pp, op, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.luminance = (0, Zp.n)(this, Mp, 1), this.turbidity = ((0, Zp.n)(this, np), (0, Zp.n)(this, Xp, 10)), this.rayleigh = ((0, Zp.n)(this, mp), (0, Zp.n)(this, Wp, 2)), this.mieCoefficient = ((0, Zp.n)(this, cp), (0, Zp.n)(this, Gp, .005)), this.mieDirectionalG = ((0, Zp.n)(this, wp), (0, Zp.n)(this, Pp, .8)), this.distance = ((0, Zp.n)(this, Hp), (0, Zp.n)(this, Yp, 500)), this.inclination = ((0, Zp.n)(this, xp), (0, Zp.n)(this, Qp, .49)), this.azimuth = ((0, Zp.n)(this, Ep), (0, Zp.n)(this, hp, .25)), this.sunPosition = ((0, Zp.n)(this, tp), (0, Zp.n)(this, ep, new Op.j(0, 100, 0))), this.useSunPosition = ((0, Zp.n)(this, fp), (0, Zp.n)(this, Kp, !1)), this.cameraOffset = ((0, Zp.n)(this, Np), (0, Zp.n)(this, po, Op.j.Zero())), this.up = ((0, Zp.n)(this, oo), (0, Zp.n)(this, go, Op.j.Up())), this.dithering = ((0, Zp.n)(this, Zo), (0, Zp.n)(this, To, !1)), this.rawHdrOutput = ((0, Zp.n)(this, zo), (0, Zp.n)(this, Oo, !1)), this.cloudiness = ((0, Zp.n)(this, Do), (0, Zp.n)(this, ao, 0)), this._cameraPosition = ((0, Zp.n)(this, Bo), Op.j.Zero()), this._skyOrientation = new Op.d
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
        isReadyForSubMesh(op, gp) {
          const Zp = gp._drawWrapper;
          if (this.isFrozen && Zp.effect && Zp._wasPreviouslyReady) return !0;
          gp.materialDefines || (gp.materialDefines = new Up);
          const Tp = gp.materialDefines,
            zp = this.rK();
          if (this._isReadyForSubMesh(gp)) return !0;
          if ((0, ip.Z)(op, zp, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, !1, Tp, void 0, void 0, void 0, this._isVertexOutputInvariant), (0, ip.N)(op, Tp, !0, !1), Tp.IMAGEPROCESSINGPOSTPROCESS !== zp.imageProcessingConfiguration.applyByPostProcess && Tp.markAsMiscDirty(), Tp.DITHER !== this.dithering && Tp.markAsMiscDirty(), Tp.SKY_RAW_HDR_OUTPUT !== this.rawHdrOutput && Tp.markAsMiscDirty(), Tp.isDirty) {
            Tp.markAsProcessed(), zp.resetCachedMaterial();
            const op = new qp.b;
            Tp.FOG && op.addFallback(1, "FOG"), Tp.IMAGEPROCESSINGPOSTPROCESS = zp.imageProcessingConfiguration.applyByPostProcess, Tp.DITHER = this.dithering, Tp.SKY_RAW_HDR_OUTPUT = this.rawHdrOutput;
            const Zp = [Ip.f.PositionKind];
            Tp.VERTEXCOLOR && Zp.push(Ip.f.ColorKind);
            const Op = "sky",
              Dp = ["world", "viewProjection", "view", "vFogInfos", "vFogColor", "logarithmicDepthConstant", "pointSize", "luminance", "turbidity", "rayleigh", "mieCoefficient", "mieDirectionalG", "sunPosition", "cameraPosition", "cameraOffset", "up", "cloudiness", "maxColorValue"];
            (0, Cp.c)(Dp);
            const ap = Tp.toString();
            gp.setEffect(zp.kU().createEffect(Op, {
              attributes: Zp,
              uniformsNames: Dp,
              uniformBuffersNames: [],
              samplers: [],
              defines: ap,
              fallbacks: op,
              onCompiled: this.onCompiled,
              onError: this.onError,
              shaderLanguage: this._shaderLanguage,
              extraInitializationsAsync: pp._ShaderLoader.getLoadCallback(this._shaderLanguage)
            }, zp.kU()), Tp, this._materialContext)
          }
          return !(!gp.effect || !gp.effect.isReady()) && (Tp._renderId = zp.getRenderId(), Zp._wasPreviouslyReady = !0, !0)
        }
        bindForSubMesh(pp, op, gp) {
          const Zp = this.rK(),
            Tp = gp.materialDefines;
          if (!Tp) return;
          const zp = gp.effect;
          if (!zp) return;
          this._activeEffect = zp, this.bindOnlyWorldMatrix(pp), this._activeEffect.setMatrix("viewProjection", Zp.getTransformMatrix()), this._mustRebind(Zp, zp, gp) && ((0, Cp.f)(zp, this, Zp), this.pointsCloud && this._activeEffect.setFloat("pointSize", this.pointSize), this._useLogarithmicDepth && (0, ip.p)(Tp, zp, Zp)), Zp.fogEnabled && op.applyFog && Zp.fogMode !== lp.e.FOGMODE_NONE && this._activeEffect.setMatrix("view", Zp.getViewMatrix()), (0, ip.l)(Zp, op, this._activeEffect, this.rawHdrOutput);
          const Dp = Zp.activeCamera;
          if (Dp) {
            const pp = Dp.getWorldMatrix();
            this._cameraPosition.x = pp.m[12], this._cameraPosition.y = pp.m[13], this._cameraPosition.z = pp.m[14], this._activeEffect.setVector3("cameraPosition", Op.h.Gy[0].Ix(this._cameraPosition).Ngp(Zp.floatingOriginOffset))
          }
          if (this._activeEffect.setVector3("cameraOffset", this.cameraOffset), this._activeEffect.setVector3("up", this.up), (this.rawHdrOutput || this.luminance > 0) && this._activeEffect.setFloat("luminance", this.luminance), this._activeEffect.setFloat("turbidity", this.turbidity), this._activeEffect.setFloat("rayleigh", this.rayleigh), this._activeEffect.setFloat("mieCoefficient", this.mieCoefficient), this._activeEffect.setFloat("mieDirectionalG", this.mieDirectionalG), this._activeEffect.setFloat("cloudiness", this.cloudiness), this.rawHdrOutput) {
            const pp = Zp.kU()._currentRenderTarget;
            this._activeEffect.setFloat("maxColorValue", rp(pp?.texture?.type))
          }
          if (!this.useSunPosition) {
            const pp = Math.PI * (this.inclination - .5),
              op = 2 * Math.PI * (this.azimuth - .5);
            this.sunPosition.x = this.distance * Math.cos(op) * Math.cos(pp), this.sunPosition.y = this.distance * Math.sin(-pp), this.sunPosition.z = this.distance * Math.sin(op) * Math.cos(pp), Op.d.FromUnitVectorsToRef(Op.j.UpReadOnly, this.up, this._skyOrientation), this.sunPosition.rotateByQuaternionToRef(this._skyOrientation, this.sunPosition)
          }
          this._activeEffect.setVector3("sunPosition", this.sunPosition), this._afterBind(op, this._activeEffect, gp)
        }
        getAnimatables() {
          return []
        }
        dispose(pp) {
          super.dispose(pp)
        }
        clone(op) {
          return zp.d.Clone((() => new pp(op, this.rK())), this)
        }
        serialize() {
          const pp = super.serialize();
          return pp.customType = "BABYLON.SkyMaterial", pp
        }
        getClassName() {
          return "SkyMaterial"
        }
        static Parse(op, gp, Zp) {
          return zp.d.Parse((() => new pp(op.name, gp)), op, gp, Zp)
        }
      }, (() => {
        const gp = "function" === typeof Symbol && Symbol.metadata ? Object.create(kp[Symbol.metadata] ?? null) : void 0;
        op = [(0, Tp.J)()], Dp = [(0, Tp.J)()], Bp = [(0, Tp.J)()], bp = [(0, Tp.J)()], dp = [(0, Tp.J)()], Vp = [(0, Tp.J)()], vp = [(0, Tp.J)()], Sp = [(0, Tp.J)()], Rp = [(0, Tp.I)()], Fp = [(0, Tp.J)()], Ap = [(0, Tp.I)()], yp = [(0, Tp.I)()], sp = [(0, Tp.J)()], Jp = [(0, Tp.J)()], Lp = [(0, Tp.J)()], (0, Zp.j)(null, null, op, {
          kind: "field",
          name: "luminance",
          static: !1,
          private: !1,
          access: {
            has: pp => "luminance" in pp,
            get: pp => pp.luminance,
            set: (pp, op) => {
              pp.luminance = op
            }
          },
          metadata: gp
        }, Mp, np), (0, Zp.j)(null, null, Dp, {
          kind: "field",
          name: "turbidity",
          static: !1,
          private: !1,
          access: {
            has: pp => "turbidity" in pp,
            get: pp => pp.turbidity,
            set: (pp, op) => {
              pp.turbidity = op
            }
          },
          metadata: gp
        }, Xp, mp), (0, Zp.j)(null, null, Bp, {
          kind: "field",
          name: "rayleigh",
          static: !1,
          private: !1,
          access: {
            has: pp => "rayleigh" in pp,
            get: pp => pp.rayleigh,
            set: (pp, op) => {
              pp.rayleigh = op
            }
          },
          metadata: gp
        }, Wp, cp), (0, Zp.j)(null, null, bp, {
          kind: "field",
          name: "mieCoefficient",
          static: !1,
          private: !1,
          access: {
            has: pp => "mieCoefficient" in pp,
            get: pp => pp.mieCoefficient,
            set: (pp, op) => {
              pp.mieCoefficient = op
            }
          },
          metadata: gp
        }, Gp, wp), (0, Zp.j)(null, null, dp, {
          kind: "field",
          name: "mieDirectionalG",
          static: !1,
          private: !1,
          access: {
            has: pp => "mieDirectionalG" in pp,
            get: pp => pp.mieDirectionalG,
            set: (pp, op) => {
              pp.mieDirectionalG = op
            }
          },
          metadata: gp
        }, Pp, Hp), (0, Zp.j)(null, null, Vp, {
          kind: "field",
          name: "distance",
          static: !1,
          private: !1,
          access: {
            has: pp => "distance" in pp,
            get: pp => pp.distance,
            set: (pp, op) => {
              pp.distance = op
            }
          },
          metadata: gp
        }, Yp, xp), (0, Zp.j)(null, null, vp, {
          kind: "field",
          name: "inclination",
          static: !1,
          private: !1,
          access: {
            has: pp => "inclination" in pp,
            get: pp => pp.inclination,
            set: (pp, op) => {
              pp.inclination = op
            }
          },
          metadata: gp
        }, Qp, Ep), (0, Zp.j)(null, null, Sp, {
          kind: "field",
          name: "azimuth",
          static: !1,
          private: !1,
          access: {
            has: pp => "azimuth" in pp,
            get: pp => pp.azimuth,
            set: (pp, op) => {
              pp.azimuth = op
            }
          },
          metadata: gp
        }, hp, tp), (0, Zp.j)(null, null, Rp, {
          kind: "field",
          name: "sunPosition",
          static: !1,
          private: !1,
          access: {
            has: pp => "sunPosition" in pp,
            get: pp => pp.sunPosition,
            set: (pp, op) => {
              pp.sunPosition = op
            }
          },
          metadata: gp
        }, ep, fp), (0, Zp.j)(null, null, Fp, {
          kind: "field",
          name: "useSunPosition",
          static: !1,
          private: !1,
          access: {
            has: pp => "useSunPosition" in pp,
            get: pp => pp.useSunPosition,
            set: (pp, op) => {
              pp.useSunPosition = op
            }
          },
          metadata: gp
        }, Kp, Np), (0, Zp.j)(null, null, Ap, {
          kind: "field",
          name: "cameraOffset",
          static: !1,
          private: !1,
          access: {
            has: pp => "cameraOffset" in pp,
            get: pp => pp.cameraOffset,
            set: (pp, op) => {
              pp.cameraOffset = op
            }
          },
          metadata: gp
        }, po, oo), (0, Zp.j)(null, null, yp, {
          kind: "field",
          name: "up",
          static: !1,
          private: !1,
          access: {
            has: pp => "up" in pp,
            get: pp => pp.up,
            set: (pp, op) => {
              pp.up = op
            }
          },
          metadata: gp
        }, go, Zo), (0, Zp.j)(null, null, sp, {
          kind: "field",
          name: "dithering",
          static: !1,
          private: !1,
          access: {
            has: pp => "dithering" in pp,
            get: pp => pp.dithering,
            set: (pp, op) => {
              pp.dithering = op
            }
          },
          metadata: gp
        }, To, zo), (0, Zp.j)(null, null, Jp, {
          kind: "field",
          name: "rawHdrOutput",
          static: !1,
          private: !1,
          access: {
            has: pp => "rawHdrOutput" in pp,
            get: pp => pp.rawHdrOutput,
            set: (pp, op) => {
              pp.rawHdrOutput = op
            }
          },
          metadata: gp
        }, Oo, Do), (0, Zp.j)(null, null, Lp, {
          kind: "field",
          name: "cloudiness",
          static: !1,
          private: !1,
          access: {
            has: pp => "cloudiness" in pp,
            get: pp => pp.cloudiness,
            set: (pp, op) => {
              pp.cloudiness = op
            }
          },
          metadata: gp
        }, ao, Bo), gp && Object.defineProperty(pp, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: gp
        })
      })(), pp._ShaderLoader = new jp.c((() => [gp.e(377).then((() => gp(67808))), gp.e(372).then((() => gp(67812)))]), (() => [gp.e(387).then((() => gp(67817))), gp.e(382).then((() => gp(67821)))])), pp
    })();
    (0, bp.g)("BABYLON.SkyMaterial", dp)
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);