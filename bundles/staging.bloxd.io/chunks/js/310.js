export const id = 310;
export const ids = [310];
export const modules = {
  57045: (xx, px, gx) => {
    gx.d(px, {
      d: () => Ux
    });
    var Zx = gx(44223),
      Px = gx(57051);
    class Ux {
      constructor(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.maxDepth = gx, this.fzx = [], this._maxBlockCapacity = px || 64, this._selectionContent = new Zx.e(1024), this._creationFunc = xx
      }
      update(xx, px, gx) {
        Px.d._CreateBlocks(xx, px, gx, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
      }
      Ibx(xx) {
        for (let px = 0; px < this.blocks.length; px++) {
          this.blocks[px].addEntry(xx)
        }
      }
      nG(xx) {
        for (let px = 0; px < this.blocks.length; px++) {
          this.blocks[px].removeEntry(xx)
        }
      }
      select(xx, px) {
        this._selectionContent.reset();
        for (let gx = 0; gx < this.blocks.length; gx++) {
          this.blocks[gx].select(xx, this._selectionContent, px)
        }
        return px ? this._selectionContent.concat(this.fzx) : this._selectionContent.concatWithNoDuplicate(this.fzx), this._selectionContent
      }
      intersects(xx, px, gx) {
        this._selectionContent.reset();
        for (let Zx = 0; Zx < this.blocks.length; Zx++) {
          this.blocks[Zx].intersects(xx, px, this._selectionContent, gx)
        }
        return gx ? this._selectionContent.concat(this.fzx) : this._selectionContent.concatWithNoDuplicate(this.fzx), this._selectionContent
      }
      intersectsRay(xx) {
        this._selectionContent.reset();
        for (let px = 0; px < this.blocks.length; px++) {
          this.blocks[px].intersectsRay(xx, this._selectionContent)
        }
        return this._selectionContent.concatWithNoDuplicate(this.fzx), this._selectionContent
      }
    }
    Ux.CreationFuncForMeshes = (xx, px) => {
      const gx = xx.Wm();
      !xx.isBlocked && gx.boundingBox.intersectsMinMax(px.pzx, px.xzx) && px.entries.push(xx)
    }, Ux.CreationFuncForSubMeshes = (xx, px) => {
      xx.Wm().boundingBox.intersectsMinMax(px.pzx, px.xzx) && px.entries.push(xx)
    }
  },
  57051: (xx, px, gx) => {
    gx.d(px, {
      d: () => Ux
    });
    var Zx = gx(40666),
      Px = gx(44408);
    class Ux {
      constructor(xx, px, gx, Zx, Px, Ux) {
        this.entries = [], this.zzx = new Array, this._capacity = gx, this._depth = Zx, this._maxDepth = Px, this._creationFunc = Ux, this._minPoint = xx, this._maxPoint = px, this.zzx.push(xx.clone()), this.zzx.push(px.clone()), this.zzx.push(xx.clone()), this.zzx[2].x = px.x, this.zzx.push(xx.clone()), this.zzx[3].y = px.y, this.zzx.push(xx.clone()), this.zzx[4].z = px.z, this.zzx.push(px.clone()), this.zzx[5].z = xx.z, this.zzx.push(px.clone()), this.zzx[6].x = xx.x, this.zzx.push(px.clone()), this.zzx[7].y = xx.y
      }
      get capacity() {
        return this._capacity
      }
      get pzx() {
        return this._minPoint
      }
      get xzx() {
        return this._maxPoint
      }
      addEntry(xx) {
        if (this.blocks)
          for (let px = 0; px < this.blocks.length; px++) {
            this.blocks[px].addEntry(xx)
          } else this._creationFunc(xx, this), this.entries.length > this.capacity && this._depth < this._maxDepth && this.createInnerBlocks()
      }
      removeEntry(xx) {
        if (this.blocks) {
          for (let px = 0; px < this.blocks.length; px++) {
            this.blocks[px].removeEntry(xx)
          }
          return
        }
        const px = this.entries.indexOf(xx);
        px > -1 && this.entries.splice(px, 1)
      }
      addEntries(xx) {
        for (let px = 0; px < xx.length; px++) {
          const gx = xx[px];
          this.addEntry(gx)
        }
      }
      select(xx, px, gx) {
        if (Px.b.IsInFrustum(this.zzx, xx)) {
          if (this.blocks) {
            for (let Zx = 0; Zx < this.blocks.length; Zx++) {
              this.blocks[Zx].select(xx, px, gx)
            }
            return
          }
          gx ? px.concat(this.entries) : px.concatWithNoDuplicate(this.entries)
        }
      }
      intersects(xx, px, gx, Zx) {
        if (Px.b.IntersectsSphere(this._minPoint, this._maxPoint, xx, px)) {
          if (this.blocks) {
            for (let Px = 0; Px < this.blocks.length; Px++) {
              this.blocks[Px].intersects(xx, px, gx, Zx)
            }
            return
          }
          Zx ? gx.concat(this.entries) : gx.concatWithNoDuplicate(this.entries)
        }
      }
      intersectsRay(xx, px) {
        if (xx.intersectsBoxMinMax(this._minPoint, this._maxPoint)) {
          if (this.blocks) {
            for (let gx = 0; gx < this.blocks.length; gx++) {
              this.blocks[gx].intersectsRay(xx, px)
            }
            return
          }
          px.concatWithNoDuplicate(this.entries)
        }
      }
      createInnerBlocks() {
        Ux._CreateBlocks(this._minPoint, this._maxPoint, this.entries, this._capacity, this._depth, this._maxDepth, this, this._creationFunc), this.entries.splice(0)
      }
      static _CreateBlocks(xx, px, gx, Px, bx, Fx, fx, zx) {
        fx.blocks = new Array;
        const kx = new Zx.o((px.x - xx.x) / 2, (px.y - xx.y) / 2, (px.z - xx.z) / 2);
        for (let Zx = 0; Zx < 2; Zx++)
          for (let px = 0; px < 2; px++)
            for (let sx = 0; sx < 2; sx++) {
              const ax = xx.add(kx.multiplyByFloats(Zx, px, sx)),
                wx = xx.add(kx.multiplyByFloats(Zx + 1, px + 1, sx + 1)),
                Nx = new Ux(ax, wx, Px, bx + 1, Fx, zx);
              Nx.addEntries(gx), fx.blocks.push(Nx)
            }
      }
    }
  },
  57054: (xx, px, gx) => {
    gx.d(px, {
      c: () => kx
    });
    var Zx = gx(44208),
      Px = gx(40666),
      Ux = gx(44541),
      bx = gx(56988),
      Fx = gx(44281),
      fx = gx(40687),
      zx = gx(57045);
    class kx {
      constructor(xx) {
        this.name = Fx.e.NAME_OCTREE, this.checksIsEnabled = !0, this._tempRay = new bx.y(Px.o.Zero(), new Px.o(1, 1, 1)), (xx = xx || fx.b.LastCreatedScene) && (this.Rl = xx, this.Rl.getActiveMeshCandidates = () => this.getActiveMeshCandidates(), this.Rl.getActiveSubMeshCandidates = xx => this.getActiveSubMeshCandidates(xx), this.Rl.getCollidingSubMeshCandidates = (xx, px) => this.getCollidingSubMeshCandidates(xx, px), this.Rl.getIntersectingSubMeshCandidates = (xx, px) => this.getIntersectingSubMeshCandidates(xx, px))
      }
      register() {
        this.Rl.onMeshRemovedObservable.add((xx => {
          const px = this.Rl.selectionOctree;
          if (void 0 !== px && null !== px) {
            const gx = px.fzx.indexOf(xx); - 1 !== gx && px.fzx.splice(gx, 1)
          }
        })), this.Rl.onMeshImportedObservable.add((xx => {
          const px = this.Rl.selectionOctree;
          void 0 !== px && null !== px && px.Ibx(xx)
        }))
      }
      getActiveMeshCandidates() {
        return this.Rl.Izx?.select(this.Rl.frustumPlanes) || this.Rl._getDefaultMeshCandidates()
      }
      getActiveSubMeshCandidates(xx) {
        if (xx._submeshesOctree && xx.useOctreeForRenderingSelection) {
          return xx._submeshesOctree.select(this.Rl.frustumPlanes)
        }
        return this.Rl._getDefaultSubMeshCandidates(xx)
      }
      getIntersectingSubMeshCandidates(xx, px) {
        if (xx._submeshesOctree && xx.useOctreeForPicking) {
          bx.y.TransformToRef(px, xx.getWorldMatrix(), this._tempRay);
          return xx._submeshesOctree.intersectsRay(this._tempRay)
        }
        return this.Rl._getDefaultSubMeshCandidates(xx)
      }
      getCollidingSubMeshCandidates(xx, px) {
        if (xx._submeshesOctree && xx.useOctreeForCollisions) {
          const gx = px._velocityWorldLength + Math.max(px._radius.x, px._radius.y, px._radius.z);
          return xx._submeshesOctree.intersects(px._basePointWorld, gx)
        }
        return this.Rl._getDefaultSubMeshCandidates(xx)
      }
      rebuild() {}
      dispose() {}
    }
    let sx = !1;
    sx || (sx = !0, Zx.d.prototype.createOrUpdateSelectionOctree = function() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2,
        gx = this._getComponent(Fx.e.NAME_OCTREE);
      gx || (gx = new kx(this), this.iUx(gx)), this.Izx || (this.Izx = new zx.d(zx.d.CreationFuncForMeshes, xx, px));
      const Zx = this.getWorldExtends();
      return this.Izx.update(Zx.min, Zx.max, this.meshes), this.Izx
    }, Object.defineProperty(Zx.d.prototype, "selectionOctree", {
      get: function() {
        return this.Izx
      },
      enumerable: !0,
      configurable: !0
    }), Ux.e.prototype.createOrUpdateSubmeshesOctree = function() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
      const gx = this.pG();
      let Zx = gx._getComponent(Fx.e.NAME_OCTREE);
      Zx || (Zx = new kx(gx), gx.iUx(Zx)), this._submeshesOctree || (this._submeshesOctree = new zx.d(zx.d.CreationFuncForSubMeshes, xx, px)), this.computeWorldMatrix(!0);
      const Px = this.Wm().boundingBox;
      return this._submeshesOctree.update(Px.minimumWorld, Px.maximumWorld, this.iH), this._submeshesOctree
    })
  },
  56988: (xx, px, gx) => {
    gx.d(px, {
      c: () => Bx,
      f: () => lx,
      h: () => Nx,
      j: () => wx,
      n: () => Cx,
      q: () => Tx,
      r: () => nx,
      s: () => Lx,
      w: () => ox,
      y: () => sx
    });
    var Zx = gx(40670),
      Px = gx(40666),
      Ux = gx(40677),
      bx = gx(44401),
      Fx = gx(44254),
      fx = gx(40687),
      zx = gx(44306);
    const kx = {
      internalPickerForMesh: void 0
    };
    class sx {
      constructor(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Number.MAX_VALUE,
          Px = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Zx.e;
        this.origin = xx, this.direction = px, this.length = gx, this.epsilon = Px
      }
      clone() {
        return new sx(this.origin.clone(), this.direction.clone(), this.length)
      }
      intersectsBoxMinMax(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const Zx = sx._TmpVector3[0].Egx(xx.x - gx, xx.y - gx, xx.z - gx),
          Px = sx._TmpVector3[1].Egx(px.x + gx, px.y + gx, px.z + gx);
        let Ux, bx, Fx, fx, zx = 0,
          kx = Number.MAX_VALUE;
        if (Math.abs(this.direction.x) < 1e-7) {
          if (this.origin.x < Zx.x || this.origin.x > Px.x) return !1
        } else if (Ux = 1 / this.direction.x, bx = (Zx.x - this.origin.x) * Ux, Fx = (Px.x - this.origin.x) * Ux, Fx === -1 / 0 && (Fx = 1 / 0), bx > Fx && (fx = bx, bx = Fx, Fx = fx), zx = Math.max(bx, zx), kx = Math.min(Fx, kx), zx > kx) return !1;
        if (Math.abs(this.direction.y) < 1e-7) {
          if (this.origin.y < Zx.y || this.origin.y > Px.y) return !1
        } else if (Ux = 1 / this.direction.y, bx = (Zx.y - this.origin.y) * Ux, Fx = (Px.y - this.origin.y) * Ux, Fx === -1 / 0 && (Fx = 1 / 0), bx > Fx && (fx = bx, bx = Fx, Fx = fx), zx = Math.max(bx, zx), kx = Math.min(Fx, kx), zx > kx) return !1;
        if (Math.abs(this.direction.z) < 1e-7) {
          if (this.origin.z < Zx.z || this.origin.z > Px.z) return !1
        } else if (Ux = 1 / this.direction.z, bx = (Zx.z - this.origin.z) * Ux, Fx = (Px.z - this.origin.z) * Ux, Fx === -1 / 0 && (Fx = 1 / 0), bx > Fx && (fx = bx, bx = Fx, Fx = fx), zx = Math.max(bx, zx), kx = Math.min(Fx, kx), zx > kx) return !1;
        return !0
      }
      intersectsBox(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.intersectsBoxMinMax(xx.minimum, xx.maximum, px)
      }
      intersectsSphere(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const gx = xx.center.x - this.origin.x,
          Zx = xx.center.y - this.origin.y,
          Px = xx.center.z - this.origin.z,
          Ux = gx * gx + Zx * Zx + Px * Px,
          bx = xx.radius + px,
          Fx = bx * bx;
        if (Ux <= Fx) return !0;
        const fx = gx * this.direction.x + Zx * this.direction.y + Px * this.direction.z;
        if (fx < 0) return !1;
        return Ux - fx * fx <= Fx
      }
      intersectsTriangle(xx, px, gx) {
        const Zx = sx._TmpVector3[0],
          Ux = sx._TmpVector3[1],
          Fx = sx._TmpVector3[2],
          fx = sx._TmpVector3[3],
          zx = sx._TmpVector3[4];
        px.subtractToRef(xx, Zx), gx.subtractToRef(xx, Ux), Px.o.CrossToRef(this.direction, Ux, Fx);
        const kx = Px.o.Dot(Zx, Fx);
        if (0 === kx) return null;
        const ax = 1 / kx;
        this.origin.subtractToRef(xx, fx);
        const wx = Px.o.Dot(fx, Fx) * ax;
        if (wx < -this.epsilon || wx > 1 + this.epsilon) return null;
        Px.o.CrossToRef(fx, Zx, zx);
        const Nx = Px.o.Dot(this.direction, zx) * ax;
        if (Nx < -this.epsilon || wx + Nx > 1 + this.epsilon) return null;
        const lx = Px.o.Dot(Ux, zx) * ax;
        return lx > this.length || lx < 0 ? null : new bx.d(1 - wx - Nx, wx, lx)
      }
      intersectsPlane(xx) {
        let px;
        const gx = Px.o.Dot(xx.normal, this.direction);
        if (Math.abs(gx) < 9.99999997475243e-7) return null;
        {
          const Zx = Px.o.Dot(xx.normal, this.origin);
          return px = (-xx.d - Zx) / gx, px < 0 ? px < -9.99999997475243e-7 ? null : 0 : px
        }
      }
      intersectsAxis(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        switch (xx) {
          case "y": {
            const xx = (this.origin.y - px) / this.direction.y;
            return xx > 0 ? null : new Px.o(this.origin.x + this.direction.x * -xx, px, this.origin.z + this.direction.z * -xx)
          }
          case "x": {
            const xx = (this.origin.x - px) / this.direction.x;
            return xx > 0 ? null : new Px.o(px, this.origin.y + this.direction.y * -xx, this.origin.z + this.direction.z * -xx)
          }
          case "z": {
            const xx = (this.origin.z - px) / this.direction.z;
            return xx > 0 ? null : new Px.o(this.origin.x + this.direction.x * -xx, this.origin.y + this.direction.y * -xx, px)
          }
          default:
            return null
        }
      }
      Kzx(xx, px, gx) {
        let Zx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Ux = arguments.length > 4 ? arguments[4] : void 0,
          bx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const Fx = Px.i.Matrix[0];
        return xx.getWorldMatrix().invertToRef(Fx), this._tmpRay ? sx.TransformToRef(this, Fx, this._tmpRay) : this._tmpRay = sx.Transform(this, Fx), xx.intersects(this._tmpRay, px, gx, Zx, Ux, bx)
      }
      intersectsMeshes(xx, px, gx) {
        gx ? gx.length = 0 : gx = [];
        for (let Zx = 0; Zx < xx.length; Zx++) {
          const Px = this.Kzx(xx[Zx], px);
          Px.hit && gx.push(Px)
        }
        return gx.sort(this._comparePickingInfo), gx
      }
      _comparePickingInfo(xx, px) {
        return xx.distance < px.distance ? -1 : xx.distance > px.distance ? 1 : 0
      }
      intersectionSegment(xx, px, gx) {
        const Zx = this.origin,
          Ux = Px.i.rN[0],
          bx = Px.i.rN[1],
          Fx = Px.i.rN[2],
          fx = Px.i.rN[3];
        px.subtractToRef(xx, Ux), this.direction.scaleToRef(sx._Rayl, Fx), Zx.addToRef(Fx, bx), xx.subtractToRef(Zx, fx);
        const zx = Px.o.Dot(Ux, Ux),
          kx = Px.o.Dot(Ux, Fx),
          ax = Px.o.Dot(Fx, Fx),
          wx = Px.o.Dot(Ux, fx),
          Nx = Px.o.Dot(Fx, fx),
          lx = zx * ax - kx * kx;
        let Ix, cx, vx = lx,
          dx = lx;
        lx < sx._Smallnum ? (Ix = 0, vx = 1, cx = Nx, dx = ax) : (Ix = kx * Nx - ax * wx, cx = zx * Nx - kx * wx, Ix < 0 ? (Ix = 0, cx = Nx, dx = ax) : Ix > vx && (Ix = vx, cx = Nx + kx, dx = ax)), cx < 0 ? (cx = 0, -wx < 0 ? Ix = 0 : -wx > zx ? Ix = vx : (Ix = -wx, vx = zx)) : cx > dx && (cx = dx, -wx + kx < 0 ? Ix = 0 : -wx + kx > zx ? Ix = vx : (Ix = -wx + kx, vx = zx));
        const Yx = Math.abs(Ix) < sx._Smallnum ? 0 : Ix / vx,
          qx = Math.abs(cx) < sx._Smallnum ? 0 : cx / dx,
          hx = Px.i.rN[4];
        Fx.scaleToRef(qx, hx);
        const nx = Px.i.rN[5];
        Ux.scaleToRef(Yx, nx), nx.addInPlace(fx);
        const ox = Px.i.rN[6];
        nx.subtractToRef(hx, ox);
        return qx > 0 && qx <= this.length && ox.lengthSquared() < gx * gx ? nx.length() : -1
      }
      update(xx, px, gx, Zx, Ux, bx, Fx) {
        if (arguments.length > 7 && void 0 !== arguments[7] && arguments[7]) {
          sx._RayDistant || (sx._RayDistant = sx.Zero()), sx._RayDistant.unprojectRayToRef(xx, px, gx, Zx, Px.b.IdentityReadOnly, bx, Fx);
          const fx = Px.i.Matrix[0];
          Ux.invertToRef(fx), sx.TransformToRef(sx._RayDistant, fx, this)
        } else this.unprojectRayToRef(xx, px, gx, Zx, Ux, bx, Fx);
        return this
      }
      static Zero() {
        return new sx(Px.o.Zero(), Px.o.Zero())
      }
      static CreateNew(xx, px, gx, Zx, Px, Ux, bx) {
        return sx.Zero().update(xx, px, gx, Zx, Px, Ux, bx)
      }
      static CreateNewFromTo(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Px.b.IdentityReadOnly;
        const Zx = new sx(new Px.o(0, 0, 0), new Px.o(0, 0, 0));
        return sx.CreateFromToToRef(xx, px, Zx, gx)
      }
      static CreateFromToToRef(xx, px, gx) {
        let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Px.b.IdentityReadOnly;
        gx.origin.iJ(xx);
        const Ux = px.subtractToRef(xx, gx.direction),
          bx = Math.sqrt(Ux.x * Ux.x + Ux.y * Ux.y + Ux.z * Ux.z);
        return gx.length = bx, gx.direction.normalize(), sx.TransformToRef(gx, Zx, gx)
      }
      static Transform(xx, px) {
        const gx = new sx(new Px.o(0, 0, 0), new Px.o(0, 0, 0));
        return sx.TransformToRef(xx, px, gx), gx
      }
      static TransformToRef(xx, px, gx) {
        Px.o.TransformCoordinatesToRef(xx.origin, px, gx.origin), Px.o.TransformNormalToRef(xx.direction, px, gx.direction), gx.length = xx.length, gx.epsilon = xx.epsilon;
        const Zx = gx.direction,
          Ux = Zx.length();
        if (0 !== Ux && 1 !== Ux) {
          const xx = 1 / Ux;
          Zx.x *= xx, Zx.y *= xx, Zx.z *= xx, gx.length *= Ux
        }
        return gx
      }
      unprojectRayToRef(xx, px, gx, Zx, Ux, bx, Fx) {
        const zx = Px.i.Matrix[0];
        Ux.multiplyToRef(bx, zx), zx.multiplyToRef(Fx, zx), zx.invert();
        const kx = fx.b.LastCreatedEngine,
          sx = Px.i.rN[0];
        sx.x = xx / gx * 2 - 1, sx.y = -(px / Zx * 2 - 1), sx.z = kx?.cbx ? 1 : kx?.isNDCHalfZRange ? 0 : -1;
        const ax = Px.i.rN[1].Egx(sx.x, sx.y, 1 - 1e-8),
          wx = Px.i.rN[2],
          Nx = Px.i.rN[3];
        Px.o.TransformCoordinatesToRef(sx, zx, wx), Px.o.TransformCoordinatesToRef(ax, zx, Nx), this.origin.iJ(wx), Nx.subtractToRef(wx, this.direction), this.direction.normalize()
      }
    }

    function ax(xx, px, gx, Zx, Px) {
      let Ux = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const bx = sx.Zero();
      return wx(xx, px, gx, Zx, bx, Px, Ux), bx
    }

    function wx(xx, px, gx, Zx, Ux, bx) {
      let Fx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        fx = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      const zx = xx.uN();
      if (!bx && !(bx = xx.activeCamera) && !(bx = xx.cameraToUseForPointers)) return xx;
      const kx = bx.viewport,
        sx = zx.getRenderHeight(),
        {
          x: ax,
          y: wx,
          width: Nx,
          height: lx
        } = kx.toGlobal(zx.getRenderWidth(), sx),
        Ix = 1 / zx.getHardwareScalingLevel();
      return px = px * Ix - ax, gx = gx * Ix - (sx - wx - lx), Ux.update(px, gx, Nx, lx, Zx || Px.b.IdentityReadOnly, Fx ? Px.b.IdentityReadOnly : bx.getViewMatrix(), bx.getProjectionMatrix(), fx), xx
    }

    function Nx(xx, px, gx, Zx) {
      const Px = sx.Zero();
      return lx(xx, px, gx, Px, Zx), Px
    }

    function lx(xx, px, gx, Zx, Ux) {
      if (!Fx.d) return xx;
      const bx = xx.uN();
      if (!Ux && !(Ux = xx.activeCamera) && !(Ux = xx.cameraToUseForPointers)) throw new Error("Active camera not set");
      const fx = Ux.viewport,
        zx = bx.getRenderHeight(),
        {
          x: kx,
          y: sx,
          width: ax,
          height: wx
        } = fx.toGlobal(bx.getRenderWidth(), zx),
        Nx = Px.b.Identity(),
        lx = 1 / bx.getHardwareScalingLevel();
      return px = px * lx - kx, gx = gx * lx - (zx - sx - wx), Zx.update(px, gx, ax, wx, Nx, Nx, Ux.getProjectionMatrix()), xx
    }

    function Ix(xx, px, gx, Zx, Px, Ux, bx, Fx) {
      return cx(xx, gx, Zx, px(Zx, gx.enableDistantPicking), Px, Ux, bx, Fx)
    }

    function cx(xx, px, gx, Zx, Px, Ux, bx, Fx) {
      const fx = px.intersects(Zx, Px, bx, Ux, gx, Fx);
      return fx && fx.hit ? !Px && null != xx && fx.distance >= xx.distance ? null : fx : null
    }

    function vx(xx, px) {
      return "InstancedLinesMesh" === xx || "LinesMesh" === xx ? px.intersectionThreshold : 0
    }

    function dx(xx) {
      const px = xx.getClassName();
      if ("GreasedLineMesh" === px) return {
        rawBoundingInfo: null,
        intersectionThreshold: 0
      };
      const gx = xx.rawBoundingInfo;
      return {
        rawBoundingInfo: gx,
        intersectionThreshold: gx ? vx(px, xx) : 0
      }
    }

    function Yx(xx, px, gx, Zx, Px) {
      const Ux = xx(gx, px.enableDistantPicking);
      return Ux.intersectsSphere(Zx.vzx, Px) && Ux.intersectsBox(Zx.boundingBox, Px) ? Ux : null
    }

    function qx(xx, px, gx, Zx, Ux, bx) {
      let fx = null;
      const zx = !!(xx.activeCameras && xx.activeCameras.length > 1 && xx.cameraToUseForPointers !== xx.activeCamera),
        sx = xx.cameraToUseForPointers || xx.activeCamera,
        ax = kx.internalPickerForMesh || Ix,
        wx = ax === Ix;
      for (let Fx = 0; Fx < xx.meshes.length; Fx++) {
        const kx = xx.meshes[Fx];
        if (gx) {
          if (!gx(kx, -1)) continue
        } else if (!kx.isEnabled() || !kx.isVisible || !kx.xI) continue;
        const Nx = zx && kx.isWorldMatrixCameraDependent(),
          lx = kx.computeWorldMatrix(Nx, sx);
        if (kx.hasThinInstances && kx.CPx) {
          const xx = ax(fx, px, kx, lx, !0, !0, bx);
          if (xx) {
            if (Ux) return xx;
            const {
              rawBoundingInfo: Fx,
              intersectionThreshold: zx
            } = dx(kx), sx = kx._thinInstanceDataStorage.matrixData;
            if (sx) {
              const xx = Px.i.Matrix[0],
                Nx = Px.i.Matrix[1],
                Ix = Math.min(kx.Tgx, sx.length >> 4);
              for (let vx = 0; vx < Ix; vx++) {
                if (gx && !gx(kx, vx)) continue;
                Px.b.FromArrayToRef(sx, vx << 4, xx), xx.multiplyToRef(lx, Nx);
                const Ix = wx && Fx ? Yx(px, kx, Nx, Fx, zx) : null;
                if (wx && Fx && !Ix) continue;
                const dx = wx && Ix ? cx(fx, kx, Nx, Ix, Zx, Ux, bx, !0) : ax(fx, px, kx, Nx, Zx, Ux, bx, !0);
                if (dx && (fx = dx, fx.thinInstanceIndex = vx, Zx)) return fx
              }
            }
          }
        } else {
          const xx = ax(fx, px, kx, lx, Zx, Ux, bx);
          if (xx && (fx = xx, Zx)) return fx
        }
      }
      return fx || new Fx.d
    }

    function hx(xx, px, gx, Zx) {
      if (!Fx.d) return null;
      const Ux = [],
        bx = !!(xx.activeCameras && xx.activeCameras.length > 1 && xx.cameraToUseForPointers !== xx.activeCamera),
        fx = xx.cameraToUseForPointers || xx.activeCamera,
        zx = kx.internalPickerForMesh || Ix,
        sx = zx === Ix;
      for (let Fx = 0; Fx < xx.meshes.length; Fx++) {
        const kx = xx.meshes[Fx];
        if (gx) {
          if (!gx(kx, -1)) continue
        } else if (!kx.isEnabled() || !kx.isVisible || !kx.xI) continue;
        const ax = bx && kx.isWorldMatrixCameraDependent(),
          wx = kx.computeWorldMatrix(ax, fx);
        if (kx.hasThinInstances && kx.CPx) {
          if (zx(null, px, kx, wx, !0, !0, Zx)) {
            const {
              rawBoundingInfo: xx,
              intersectionThreshold: bx
            } = dx(kx), Fx = kx._thinInstanceDataStorage.matrixData;
            if (Fx) {
              const fx = Px.i.Matrix[0],
                ax = Px.i.Matrix[1],
                Nx = Math.min(kx.Tgx, Fx.length >> 4);
              for (let lx = 0; lx < Nx; lx++) {
                if (gx && !gx(kx, lx)) continue;
                Px.b.FromArrayToRef(Fx, lx << 4, fx), fx.multiplyToRef(wx, ax);
                const Nx = sx && xx ? Yx(px, kx, ax, xx, bx) : null;
                if (sx && xx && !Nx) continue;
                const Ix = sx && Nx ? cx(null, kx, ax, Nx, !1, !1, Zx, !0) : zx(null, px, kx, ax, !1, !1, Zx, !0);
                Ix && (Ix.thinInstanceIndex = lx, Ux.push(Ix))
              }
            }
          }
        } else {
          const xx = zx(null, px, kx, wx, !1, !1, Zx);
          xx && Ux.push(xx)
        }
      }
      return Ux
    }

    function nx(xx, px, gx, Zx, Ux, bx) {
      if (!Fx.d) return null;
      const fx = qx(xx, (Zx => (xx._tempPickingRay || (xx._tempPickingRay = sx.Zero()), wx(xx, px, gx, Zx, xx._tempPickingRay, bx || null), xx._tempPickingRay)), Zx, Ux, !0);
      return fx && (fx.ray = ax(xx, px, gx, Px.b.Identity(), bx || null)), fx
    }

    function ox(xx, px, gx, Zx, Ux, bx, Fx) {
      const fx = qx(xx, ((Zx, Px) => (xx._tempPickingRay || (xx._tempPickingRay = sx.Zero()), wx(xx, px, gx, Zx, xx._tempPickingRay, bx || null, !1, Px), xx._tempPickingRay)), Zx, Ux, !1, Fx);
      return fx && (fx.ray = ax(xx, px, gx, Px.b.Identity(), bx || null)), fx
    }

    function Lx(xx, px, gx, Zx, Ux) {
      const bx = qx(xx, (gx => (xx._pickWithRayInverseMatrix || (xx._pickWithRayInverseMatrix = Px.b.Identity()), gx.invertToRef(xx._pickWithRayInverseMatrix), xx._cachedRayForTransform || (xx._cachedRayForTransform = sx.Zero()), sx.TransformToRef(px, xx._pickWithRayInverseMatrix, xx._cachedRayForTransform), xx._cachedRayForTransform)), gx, Zx, !1, Ux);
      return bx && (bx.ray = px), bx
    }

    function Tx(xx, px, gx, Zx, Px, Ux) {
      return hx(xx, (Zx => ax(xx, px, gx, Zx, Px || null)), Zx, Ux)
    }

    function Cx(xx, px, gx, Zx) {
      return hx(xx, (gx => (xx._pickWithRayInverseMatrix || (xx._pickWithRayInverseMatrix = Px.b.Identity()), gx.invertToRef(xx._pickWithRayInverseMatrix), xx._cachedRayForTransform || (xx._cachedRayForTransform = sx.Zero()), sx.TransformToRef(px, xx._pickWithRayInverseMatrix, xx._cachedRayForTransform), xx._cachedRayForTransform)), gx, Zx)
    }

    function Hx(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        Zx = arguments.length > 3 ? arguments[3] : void 0,
        Ux = arguments.length > 4 ? arguments[4] : void 0;
      Zx || (Zx = xx.getWorldMatrix()), px.length = gx, Ux ? px.origin.iJ(Ux) : px.origin.iJ(xx.position);
      const bx = Px.i.rN[2];
      bx.set(0, 0, xx._scene.useRightHandedSystem ? -1 : 1);
      const Fx = Px.i.rN[3];
      return Px.o.TransformNormalToRef(bx, Zx, Fx), Px.o.NormalizeToRef(Fx, px.direction), px
    }

    function Bx(xx, px) {
      px && (px.prototype.getForwardRay = function() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 100,
          px = arguments.length > 1 ? arguments[1] : void 0,
          gx = arguments.length > 2 ? arguments[2] : void 0;
        return Hx(this, new sx(Px.o.Zero(), Px.o.Zero(), xx), xx, px, gx)
      }, px.prototype.getForwardRayToRef = function(xx) {
        return Hx(this, xx, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100, arguments.length > 2 ? arguments[2] : void 0, arguments.length > 3 ? arguments[3] : void 0)
      }), xx && (zx.e._IsPickingAvailable = !0, xx.prototype.createPickingRay = function(xx, px, gx, Zx) {
        return ax(this, xx, px, gx, Zx, arguments.length > 4 && void 0 !== arguments[4] && arguments[4])
      })
    }
    sx._TmpVector3 = (0, Ux.d)(6, Px.o.Zero), sx._RayDistant = sx.Zero(), sx._Smallnum = 1e-8, sx._Rayl = 1e9
  },
  56983: (xx, px, gx) => {
    gx.d(px, {
      c: () => Ux.y
    });
    var Zx = gx(44208),
      Px = gx(44319),
      Ux = gx(56988);
    let bx = !1;
    bx || (bx = !0, (0, Ux.c)(Zx.d, Px.b), Zx.d.prototype.createPickingRayToRef = function(xx, px, gx, Zx, Px) {
      let bx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Fx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, Ux.j)(this, xx, px, gx, Zx, Px, bx, Fx)
    }, Zx.d.prototype.createPickingRayInCameraSpace = function(xx, px, gx) {
      return (0, Ux.h)(this, xx, px, gx)
    }, Zx.d.prototype.createPickingRayInCameraSpaceToRef = function(xx, px, gx, Zx) {
      return (0, Ux.f)(this, xx, px, gx, Zx)
    }, Zx.d.prototype.pickWithBoundingInfo = function(xx, px, gx, Zx, Px) {
      return (0, Ux.r)(this, xx, px, gx, Zx, Px)
    }, Zx.d.prototype.Cw = function(xx, px, gx, Zx, Px, bx) {
      let Fx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, Ux.w)(this, xx, px, gx, Zx, Px, bx, Fx)
    }, Zx.d.prototype.pickWithRay = function(xx, px, gx, Zx) {
      return (0, Ux.s)(this, xx, px, gx, Zx)
    }, Zx.d.prototype.multiPick = function(xx, px, gx, Zx, Px) {
      return (0, Ux.q)(this, xx, px, gx, Zx, Px)
    }, Zx.d.prototype.multiPickWithRay = function(xx, px, gx) {
      return (0, Ux.n)(this, xx, px, gx)
    })
  },
  56995: (xx, px, gx) => {
    gx.d(px, {
      d: () => kx
    });
    var Zx = gx(44117),
      Px = gx(44122),
      Ux = gx(40666),
      bx = gx(44362),
      Fx = gx(57002),
      fx = gx(44328),
      zx = gx(40711);
    let kx = (() => {
        var xx;
        let px, gx, fx, zx, kx, sx, ax, wx, Nx = Fx.b,
          lx = [],
          Ix = [],
          cx = [],
          vx = [],
          dx = [],
          Yx = [],
          qx = [],
          hx = [],
          nx = [],
          ox = [],
          Lx = [],
          Tx = [],
          Cx = [];
        return xx = class extends Nx {
          get shadowFrustumSize() {
            return this._shadowFrustumSize
          }
          set shadowFrustumSize(xx) {
            this._shadowFrustumSize = xx, this.forceProjectionMatrixCompute()
          }
          get shadowOrthoScale() {
            return this._shadowOrthoScale
          }
          set shadowOrthoScale(xx) {
            this._shadowOrthoScale = xx, this.forceProjectionMatrixCompute()
          }
          get orthoLeft() {
            return this._orthoLeft
          }
          set orthoLeft(xx) {
            this._orthoLeft = xx
          }
          get orthoRight() {
            return this._orthoRight
          }
          set orthoRight(xx) {
            this._orthoRight = xx
          }
          get orthoTop() {
            return this._orthoTop
          }
          set orthoTop(xx) {
            this._orthoTop = xx
          }
          get orthoBottom() {
            return this._orthoBottom
          }
          set orthoBottom(xx) {
            this._orthoBottom = xx
          }
          constructor(xx, px, gx, Px) {
            super(xx, gx, Px), this._shadowFrustumSize = ((0, Zx.l)(this, lx), 0), this._shadowOrthoScale = .1, this.autoUpdateExtends = (0, Zx.l)(this, Ix, !0), this.autoCalcShadowZBounds = ((0, Zx.l)(this, cx), (0, Zx.l)(this, vx, !1)), this._orthoLeft = ((0, Zx.l)(this, dx), (0, Zx.l)(this, Yx, Number.MAX_VALUE)), this._orthoRight = ((0, Zx.l)(this, qx), (0, Zx.l)(this, hx, Number.MIN_VALUE)), this._orthoTop = ((0, Zx.l)(this, nx), (0, Zx.l)(this, ox, Number.MIN_VALUE)), this._orthoBottom = ((0, Zx.l)(this, Lx), (0, Zx.l)(this, Tx, Number.MAX_VALUE)), (0, Zx.l)(this, Cx), this.position = px.scale(-1), this.direction = px
          }
          getClassName() {
            return "DirectionalLight"
          }
          getTypeID() {
            return bx.c.LIGHTTYPEID_DIRECTIONALLIGHT
          }
          _setDefaultShadowProjectionMatrix(xx, px, gx) {
            this.shadowFrustumSize > 0 ? this._setDefaultFixedFrustumShadowProjectionMatrix(xx) : this._setDefaultAutoExtendShadowProjectionMatrix(xx, px, gx)
          }
          _setDefaultFixedFrustumShadowProjectionMatrix(xx) {
            const px = this.pG().activeCamera;
            Ux.b.OrthoLHToRef(this.shadowFrustumSize, this.shadowFrustumSize, void 0 !== this.shadowMinZ ? this.shadowMinZ : px ? px.minZ : 0, void 0 !== this.shadowMaxZ ? this.shadowMaxZ : px ? px.maxZ : 1e4, xx, this.pG().uN().isNDCHalfZRange)
          }
          _setDefaultAutoExtendShadowProjectionMatrix(xx, px, gx) {
            const Zx = this.pG().activeCamera;
            if (this.autoUpdateExtends || this._orthoLeft === Number.MAX_VALUE) {
              const xx = Ux.o.Zero();
              this._orthoLeft = Number.MAX_VALUE, this._orthoRight = -Number.MAX_VALUE, this._orthoTop = -Number.MAX_VALUE, this._orthoBottom = Number.MAX_VALUE;
              let Zx = Number.MAX_VALUE,
                Px = -Number.MAX_VALUE;
              for (let bx = 0; bx < gx.length; bx++) {
                const Fx = gx[bx];
                if (!Fx) continue;
                const fx = Fx.Wm().boundingBox;
                for (let gx = 0; gx < fx.vectorsWorld.length; gx++) Ux.o.TransformCoordinatesToRef(fx.vectorsWorld[gx], px, xx), xx.x < this._orthoLeft && (this._orthoLeft = xx.x), xx.y < this._orthoBottom && (this._orthoBottom = xx.y), xx.x > this._orthoRight && (this._orthoRight = xx.x), xx.y > this._orthoTop && (this._orthoTop = xx.y), this.autoCalcShadowZBounds && (xx.z < Zx && (Zx = xx.z), xx.z > Px && (Px = xx.z))
              }
              this.autoCalcShadowZBounds && (this._shadowMinZ = Zx, this._shadowMaxZ = Px)
            }
            const Px = this._orthoRight - this._orthoLeft,
              bx = this._orthoTop - this._orthoBottom,
              Fx = void 0 !== this.shadowMinZ ? this.shadowMinZ : Zx?.minZ || 0,
              fx = void 0 !== this.shadowMaxZ ? this.shadowMaxZ : Zx?.maxZ || 1e4,
              zx = this.pG().uN().cbx;
            Ux.b.OrthoOffCenterLHToRef(this._orthoLeft - Px * this.shadowOrthoScale, this._orthoRight + Px * this.shadowOrthoScale, this._orthoBottom - bx * this.shadowOrthoScale, this._orthoTop + bx * this.shadowOrthoScale, zx ? fx : Fx, zx ? Fx : fx, xx, this.pG().uN().isNDCHalfZRange)
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          transferToEffect(xx, px) {
            return this.computeTransformedInformation() ? (this._uniformBuffer.updateFloat4("vLightData", this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z, 1, px), this) : (this._uniformBuffer.updateFloat4("vLightData", this.direction.x, this.direction.y, this.direction.z, 1, px), this)
          }
          transferToNodeMaterialEffect(xx, px) {
            return this.computeTransformedInformation() ? (xx.setFloat3(px, this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z), this) : (xx.setFloat3(px, this.direction.x, this.direction.y, this.direction.z), this)
          }
          getDepthMinZ(xx) {
            const px = this._scene.uN();
            return !px.cbx && px.isNDCHalfZRange ? 0 : 1
          }
          getDepthMaxZ(xx) {
            const px = this._scene.uN();
            return px.cbx && px.isNDCHalfZRange ? 0 : 1
          }
          prepareLightSpecificDefines(xx, px) {
            xx["DIRLIGHT" + px] = !0
          }
        }, (() => {
          const Ux = "function" === typeof Symbol && Symbol.metadata ? Object.create(Nx[Symbol.metadata] ?? null) : void 0;
          px = [(0, Px.L)()], gx = [(0, Px.L)()], fx = [(0, Px.L)()], zx = [(0, Px.L)()], kx = [(0, Px.L)("orthoLeft")], sx = [(0, Px.L)("orthoRight")], ax = [(0, Px.L)("orthoTop")], wx = [(0, Px.L)("orthoBottom")], (0, Zx.h)(xx, null, px, {
            kind: "getter",
            name: "shadowFrustumSize",
            static: !1,
            private: !1,
            access: {
              has: xx => "shadowFrustumSize" in xx,
              get: xx => xx.shadowFrustumSize
            },
            metadata: Ux
          }, null, lx), (0, Zx.h)(xx, null, gx, {
            kind: "getter",
            name: "shadowOrthoScale",
            static: !1,
            private: !1,
            access: {
              has: xx => "shadowOrthoScale" in xx,
              get: xx => xx.shadowOrthoScale
            },
            metadata: Ux
          }, null, lx), (0, Zx.h)(null, null, fx, {
            kind: "field",
            name: "autoUpdateExtends",
            static: !1,
            private: !1,
            access: {
              has: xx => "autoUpdateExtends" in xx,
              get: xx => xx.autoUpdateExtends,
              set: (xx, px) => {
                xx.autoUpdateExtends = px
              }
            },
            metadata: Ux
          }, Ix, cx), (0, Zx.h)(null, null, zx, {
            kind: "field",
            name: "autoCalcShadowZBounds",
            static: !1,
            private: !1,
            access: {
              has: xx => "autoCalcShadowZBounds" in xx,
              get: xx => xx.autoCalcShadowZBounds,
              set: (xx, px) => {
                xx.autoCalcShadowZBounds = px
              }
            },
            metadata: Ux
          }, vx, dx), (0, Zx.h)(null, null, kx, {
            kind: "field",
            name: "_orthoLeft",
            static: !1,
            private: !1,
            access: {
              has: xx => "_orthoLeft" in xx,
              get: xx => xx._orthoLeft,
              set: (xx, px) => {
                xx._orthoLeft = px
              }
            },
            metadata: Ux
          }, Yx, qx), (0, Zx.h)(null, null, sx, {
            kind: "field",
            name: "_orthoRight",
            static: !1,
            private: !1,
            access: {
              has: xx => "_orthoRight" in xx,
              get: xx => xx._orthoRight,
              set: (xx, px) => {
                xx._orthoRight = px
              }
            },
            metadata: Ux
          }, hx, nx), (0, Zx.h)(null, null, ax, {
            kind: "field",
            name: "_orthoTop",
            static: !1,
            private: !1,
            access: {
              has: xx => "_orthoTop" in xx,
              get: xx => xx._orthoTop,
              set: (xx, px) => {
                xx._orthoTop = px
              }
            },
            metadata: Ux
          }, ox, Lx), (0, Zx.h)(null, null, wx, {
            kind: "field",
            name: "_orthoBottom",
            static: !1,
            private: !1,
            access: {
              has: xx => "_orthoBottom" in xx,
              get: xx => xx._orthoBottom,
              set: (xx, px) => {
                xx._orthoBottom = px
              }
            },
            metadata: Ux
          }, Tx, Cx), Ux && Object.defineProperty(xx, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ux
          })
        })(), xx
      })(),
      sx = !1;
    sx || (sx = !0, fx.b.AddNodeConstructor("Light_Type_1", ((xx, px) => () => new kx(xx, Ux.o.Zero(), px))), (0, zx.f)("BABYLON.DirectionalLight", kx))
  },
  42442: (xx, px, gx) => {
    gx.d(px, {
      c: () => Px,
      d: () => Ux,
      h: () => bx,
      i: () => Fx
    });
    var Zx = gx(40779);
    class Px {
      constructor(xx, px, gx) {
        this.gradient = xx, this.color1 = px, this.color2 = gx
      }
      getColorToRef(xx) {
        this.color2 ? Zx.c.LerpToRef(this.color1, this.color2, Math.random(), xx) : xx.iJ(this.color1)
      }
    }
    class Ux {
      constructor(xx, px) {
        this.gradient = xx, this.color = px
      }
    }
    class bx {
      constructor(xx, px, gx) {
        this.gradient = xx, this.factor1 = px, this.factor2 = gx
      }
      getFactor() {
        return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
      }
    }
    class Fx {
      static GetCurrentGradient(xx, px, gx) {
        if (px[0].gradient > xx) return void gx(px[0], px[0], 1);
        for (let Px = 0; Px < px.length - 1; Px++) {
          const Zx = px[Px],
            Ux = px[Px + 1];
          if (xx >= Zx.gradient && xx <= Ux.gradient) {
            return void gx(Zx, Ux, (xx - Zx.gradient) / (Ux.gradient - Zx.gradient))
          }
        }
        const Zx = px.length - 1;
        gx(px[Zx], px[Zx], 1)
      }
    }
  },
  42449: (xx, px, gx) => {
    gx.d(px, {
      b: () => bx
    });
    var Zx = gx(40666),
      Px = gx(40700),
      Ux = gx(42396);
    class bx {
      constructor() {
        this.direction1 = new Zx.o(0, 1, 0), this.direction2 = new Zx.o(0, 1, 0), this.minEmitBox = new Zx.o(-.5, -.5, -.5), this.maxEmitBox = new Zx.o(.5, .5, .5)
      }
      startDirectionFunction(xx, px, gx, Ux) {
        const bx = (0, Px.RandomRange)(this.direction1.x, this.direction2.x),
          Fx = (0, Px.RandomRange)(this.direction1.y, this.direction2.y),
          fx = (0, Px.RandomRange)(this.direction1.z, this.direction2.z);
        if (Ux) return px.x = bx, px.y = Fx, void(px.z = fx);
        Zx.o.TransformNormalFromFloatsToRef(bx, Fx, fx, xx, px)
      }
      startPositionFunction(xx, px, gx, Ux) {
        const bx = (0, Px.RandomRange)(this.minEmitBox.x, this.maxEmitBox.x),
          Fx = (0, Px.RandomRange)(this.minEmitBox.y, this.maxEmitBox.y),
          fx = (0, Px.RandomRange)(this.minEmitBox.z, this.maxEmitBox.z);
        if (Ux) return px.x = bx, px.y = Fx, void(px.z = fx);
        Zx.o.TransformCoordinatesFromFloatsToRef(bx, Fx, fx, xx, px)
      }
      clone() {
        const xx = new bx;
        return Ux.d.DeepCopy(this, xx), xx
      }
      applyToShader(xx) {
        xx.setVector3("direction1", this.direction1), xx.setVector3("direction2", this.direction2), xx.setVector3("minEmitBox", this.minEmitBox), xx.setVector3("maxEmitBox", this.maxEmitBox)
      }
      buildUniformLayout(xx) {
        xx.addUniform("direction1", 3), xx.addUniform("direction2", 3), xx.addUniform("minEmitBox", 3), xx.addUniform("maxEmitBox", 3)
      }
      getEffectDefines() {
        return "#define BOXEMITTER"
      }
      getClassName() {
        return "BoxParticleEmitter"
      }
      serialize() {
        const xx = {};
        return xx.type = this.getClassName(), xx.direction1 = this.direction1.dbx(), xx.direction2 = this.direction2.dbx(), xx.minEmitBox = this.minEmitBox.dbx(), xx.maxEmitBox = this.maxEmitBox.dbx(), xx
      }
      parse(xx) {
        Zx.o.FromArrayToRef(xx.direction1, 0, this.direction1), Zx.o.FromArrayToRef(xx.direction2, 0, this.direction2), Zx.o.FromArrayToRef(xx.minEmitBox, 0, this.minEmitBox), Zx.o.FromArrayToRef(xx.maxEmitBox, 0, this.maxEmitBox)
      }
    }
  },
  42392: (xx, px, gx) => {
    gx.d(px, {
      e: () => Fx,
      f: () => bx
    });
    var Zx = gx(40666),
      Px = gx(40700),
      Ux = gx(42396);
    class bx {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          Px = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.radius = xx, this.height = px, this.radiusRange = gx, this.directionRandomizer = Px, this._tempVector = Zx.o.Zero()
      }
      startDirectionFunction(xx, px, gx, Ux, bx) {
        gx.position.subtractToRef(xx.getTranslation(), this._tempVector), this._tempVector.normalize(), Zx.o.TransformNormalToRef(this._tempVector, bx, this._tempVector);
        const Fx = (0, Px.RandomRange)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
        let fx = Math.atan2(this._tempVector.x, this._tempVector.z);
        fx += (0, Px.RandomRange)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = Fx, this._tempVector.x = Math.sin(fx), this._tempVector.z = Math.cos(fx), this._tempVector.normalize(), Ux ? px.iJ(this._tempVector) : Zx.o.TransformNormalFromFloatsToRef(this._tempVector.x, this._tempVector.y, this._tempVector.z, xx, px)
      }
      startPositionFunction(xx, px, gx, Ux) {
        const bx = (0, Px.RandomRange)(-this.height / 2, this.height / 2),
          Fx = (0, Px.RandomRange)(0, 2 * Math.PI),
          fx = (0, Px.RandomRange)((1 - this.radiusRange) * (1 - this.radiusRange), 1),
          zx = Math.sqrt(fx) * this.radius,
          kx = zx * Math.cos(Fx),
          sx = zx * Math.sin(Fx);
        Ux ? px.Egx(kx, bx, sx) : Zx.o.TransformCoordinatesFromFloatsToRef(kx, bx, sx, xx, px)
      }
      clone() {
        const xx = new bx(this.radius, this.directionRandomizer);
        return Ux.d.DeepCopy(this, xx), xx
      }
      applyToShader(xx) {
        xx.setFloat("radius", this.radius), xx.setFloat("height", this.height), xx.setFloat("radiusRange", this.radiusRange), xx.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(xx) {
        xx.addUniform("radius", 1), xx.addUniform("height", 1), xx.addUniform("radiusRange", 1), xx.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderParticleEmitter"
      }
      serialize() {
        const xx = {};
        return xx.type = this.getClassName(), xx.radius = this.radius, xx.height = this.height, xx.radiusRange = this.radiusRange, xx.directionRandomizer = this.directionRandomizer, xx
      }
      parse(xx) {
        this.radius = xx.radius, this.height = xx.height, this.radiusRange = xx.radiusRange, this.directionRandomizer = xx.directionRandomizer
      }
    }
    class Fx extends bx {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          Px = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Zx.o(0, 1, 0),
          Ux = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Zx.o(0, 1, 0);
        super(xx, px, gx), this.direction1 = Px, this.direction2 = Ux
      }
      startDirectionFunction(xx, px, gx, Ux) {
        const bx = (0, Px.RandomRange)(this.direction1.x, this.direction2.x),
          Fx = (0, Px.RandomRange)(this.direction1.y, this.direction2.y),
          fx = (0, Px.RandomRange)(this.direction1.z, this.direction2.z);
        Ux ? px.Egx(bx, Fx, fx) : Zx.o.TransformNormalFromFloatsToRef(bx, Fx, fx, xx, px)
      }
      clone() {
        const xx = new Fx(this.radius, this.height, this.radiusRange, this.direction1, this.direction2);
        return Ux.d.DeepCopy(this, xx), xx
      }
      applyToShader(xx) {
        xx.setFloat("radius", this.radius), xx.setFloat("height", this.height), xx.setFloat("radiusRange", this.radiusRange), xx.setVector3("direction1", this.direction1), xx.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(xx) {
        xx.addUniform("radius", 1), xx.addUniform("height", 1), xx.addUniform("radiusRange", 1), xx.addUniform("direction1", 3), xx.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER\n#define DIRECTEDCYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderDirectedParticleEmitter"
      }
      serialize() {
        const xx = super.serialize();
        return xx.direction1 = this.direction1.dbx(), xx.direction2 = this.direction2.dbx(), xx
      }
      parse(xx) {
        super.parse(xx), Zx.o.FromArrayToRef(xx.direction1, 0, this.direction1), Zx.o.FromArrayToRef(xx.direction2, 0, this.direction2)
      }
    }
  },
  57014: (xx, px, gx) => {
    gx.d(px, {
      e: () => ip
    });
    var Zx = gx(42442),
      Px = gx(40693),
      Ux = gx(40666),
      bx = gx(44259),
      Fx = gx(57018),
      fx = gx(40687),
      zx = gx(44383),
      kx = gx(40779),
      sx = gx(42449),
      ax = gx(42396),
      wx = gx(40700);
    class Nx {
      constructor() {
        this.direction1 = new Ux.o(0, 1, 0), this.direction2 = new Ux.o(0, 1, 0)
      }
      startDirectionFunction(xx, px, gx, Zx) {
        const Px = (0, wx.RandomRange)(this.direction1.x, this.direction2.x),
          bx = (0, wx.RandomRange)(this.direction1.y, this.direction2.y),
          Fx = (0, wx.RandomRange)(this.direction1.z, this.direction2.z);
        Zx ? px.Egx(Px, bx, Fx) : Ux.o.TransformNormalFromFloatsToRef(Px, bx, Fx, xx, px)
      }
      startPositionFunction(xx, px, gx, Zx) {
        Zx ? px.Egx(0, 0, 0) : Ux.o.TransformCoordinatesFromFloatsToRef(0, 0, 0, xx, px)
      }
      clone() {
        const xx = new Nx;
        return ax.d.DeepCopy(this, xx), xx
      }
      applyToShader(xx) {
        xx.setVector3("direction1", this.direction1), xx.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(xx) {
        xx.addUniform("direction1", 3), xx.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define POINTEMITTER"
      }
      getClassName() {
        return "PointParticleEmitter"
      }
      serialize() {
        const xx = {};
        return xx.type = this.getClassName(), xx.direction1 = this.direction1.dbx(), xx.direction2 = this.direction2.dbx(), xx
      }
      parse(xx) {
        Ux.o.FromArrayToRef(xx.direction1, 0, this.direction1), Ux.o.FromArrayToRef(xx.direction2, 0, this.direction2)
      }
    }
    class lx {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = xx, this.radiusRange = px, this.directionRandomizer = gx
      }
      startDirectionFunction(xx, px, gx, Zx) {
        const Px = gx.position.subtract(xx.getTranslation()).normalize(),
          bx = (0, wx.RandomRange)(0, this.directionRandomizer),
          Fx = (0, wx.RandomRange)(0, this.directionRandomizer),
          fx = (0, wx.RandomRange)(0, this.directionRandomizer);
        Px.x += bx, Px.y += Fx, Px.z += fx, Px.normalize(), Zx ? px.iJ(Px) : Ux.o.TransformNormalFromFloatsToRef(Px.x, Px.y, Px.z, xx, px)
      }
      startPositionFunction(xx, px, gx, Zx) {
        const Px = this.radius - (0, wx.RandomRange)(0, this.radius * this.radiusRange),
          bx = (0, wx.RandomRange)(0, 1),
          Fx = (0, wx.RandomRange)(0, 2 * Math.PI),
          fx = Math.acos(2 * bx - 1),
          zx = Px * Math.cos(Fx) * Math.sin(fx),
          kx = Px * Math.cos(fx),
          sx = Px * Math.sin(Fx) * Math.sin(fx);
        Zx ? px.Egx(zx, Math.abs(kx), sx) : Ux.o.TransformCoordinatesFromFloatsToRef(zx, Math.abs(kx), sx, xx, px)
      }
      clone() {
        const xx = new lx(this.radius, this.directionRandomizer);
        return ax.d.DeepCopy(this, xx), xx
      }
      applyToShader(xx) {
        xx.setFloat("radius", this.radius), xx.setFloat("radiusRange", this.radiusRange), xx.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(xx) {
        xx.addUniform("radius", 1), xx.addUniform("radiusRange", 1), xx.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define HEMISPHERICEMITTER"
      }
      getClassName() {
        return "HemisphericParticleEmitter"
      }
      serialize() {
        const xx = {};
        return xx.type = this.getClassName(), xx.radius = this.radius, xx.radiusRange = this.radiusRange, xx.directionRandomizer = this.directionRandomizer, xx
      }
      parse(xx) {
        this.radius = xx.radius, this.radiusRange = xx.radiusRange, this.directionRandomizer = xx.directionRandomizer
      }
    }
    class Ix {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = xx, this.radiusRange = px, this.directionRandomizer = gx
      }
      startDirectionFunction(xx, px, gx, Zx) {
        const Px = gx.position.subtract(xx.getTranslation()).normalize(),
          bx = (0, wx.RandomRange)(0, this.directionRandomizer),
          Fx = (0, wx.RandomRange)(0, this.directionRandomizer),
          fx = (0, wx.RandomRange)(0, this.directionRandomizer);
        Px.x += bx, Px.y += Fx, Px.z += fx, Px.normalize(), Zx ? px.iJ(Px) : Ux.o.TransformNormalFromFloatsToRef(Px.x, Px.y, Px.z, xx, px)
      }
      startPositionFunction(xx, px, gx, Zx) {
        const Px = this.radius - (0, wx.RandomRange)(0, this.radius * this.radiusRange),
          bx = (0, wx.RandomRange)(0, 1),
          Fx = (0, wx.RandomRange)(0, 2 * Math.PI),
          fx = Math.acos(2 * bx - 1),
          zx = Px * Math.cos(Fx) * Math.sin(fx),
          kx = Px * Math.cos(fx),
          sx = Px * Math.sin(Fx) * Math.sin(fx);
        Zx ? px.Egx(zx, kx, sx) : Ux.o.TransformCoordinatesFromFloatsToRef(zx, kx, sx, xx, px)
      }
      clone() {
        const xx = new Ix(this.radius, this.directionRandomizer);
        return ax.d.DeepCopy(this, xx), xx
      }
      applyToShader(xx) {
        xx.setFloat("radius", this.radius), xx.setFloat("radiusRange", this.radiusRange), xx.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(xx) {
        xx.addUniform("radius", 1), xx.addUniform("radiusRange", 1), xx.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define SPHEREEMITTER"
      }
      getClassName() {
        return "SphereParticleEmitter"
      }
      serialize() {
        const xx = {};
        return xx.type = this.getClassName(), xx.radius = this.radius, xx.radiusRange = this.radiusRange, xx.directionRandomizer = this.directionRandomizer, xx
      }
      parse(xx) {
        this.radius = xx.radius, this.radiusRange = xx.radiusRange, this.directionRandomizer = xx.directionRandomizer
      }
    }
    class cx extends Ix {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Ux.o(0, 1, 0),
          gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Ux.o(0, 1, 0);
        super(xx), this.direction1 = px, this.direction2 = gx
      }
      startDirectionFunction(xx, px, gx, Zx) {
        const Px = (0, wx.RandomRange)(this.direction1.x, this.direction2.x),
          bx = (0, wx.RandomRange)(this.direction1.y, this.direction2.y),
          Fx = (0, wx.RandomRange)(this.direction1.z, this.direction2.z);
        Zx ? px.Egx(Px, bx, Fx) : Ux.o.TransformNormalFromFloatsToRef(Px, bx, Fx, xx, px)
      }
      clone() {
        const xx = new cx(this.radius, this.direction1, this.direction2);
        return ax.d.DeepCopy(this, xx), xx
      }
      applyToShader(xx) {
        xx.setFloat("radius", this.radius), xx.setFloat("radiusRange", this.radiusRange), xx.setVector3("direction1", this.direction1), xx.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(xx) {
        xx.addUniform("radius", 1), xx.addUniform("radiusRange", 1), xx.addUniform("direction1", 3), xx.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define SPHEREEMITTER\n#define DIRECTEDSPHEREEMITTER"
      }
      getClassName() {
        return "SphereDirectedParticleEmitter"
      }
      serialize() {
        const xx = super.serialize();
        return xx.direction1 = this.direction1.dbx(), xx.direction2 = this.direction2.dbx(), xx
      }
      parse(xx) {
        super.parse(xx), Ux.o.FromArrayToRef(xx.direction1, 0, this.direction1), Ux.o.FromArrayToRef(xx.direction2, 0, this.direction2)
      }
    }
    var vx = gx(42392);
    class dx {
      get radius() {
        return this._radius
      }
      set radius(xx) {
        this._radius = xx, this._buildHeight()
      }
      get angle() {
        return this._angle
      }
      set angle(xx) {
        this._angle = xx, this._buildHeight()
      }
      _buildHeight() {
        0 !== this._angle ? this._height = this._radius / Math.tan(this._angle / 2) : this._height = 1
      }
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.directionRandomizer = gx, this.radiusRange = 1, this.heightRange = 1, this.emitFromSpawnPointOnly = !1, this.angle = px, this.radius = xx
      }
      startDirectionFunction(xx, px, gx, Zx) {
        const Px = gx.position.subtract(xx.getTranslation()).normalize(),
          bx = (0, wx.RandomRange)(0, this.directionRandomizer),
          Fx = (0, wx.RandomRange)(0, this.directionRandomizer),
          fx = (0, wx.RandomRange)(0, this.directionRandomizer);
        Px.x += bx, Px.y += Fx, Px.z += fx, Px.normalize(), Zx ? px.iJ(Px) : Ux.o.TransformNormalFromFloatsToRef(Px.x, Px.y, Px.z, xx, px)
      }
      startPositionFunction(xx, px, gx, Zx) {
        const Px = (0, wx.RandomRange)(0, 2 * Math.PI);
        let bx;
        this.emitFromSpawnPointOnly ? bx = 1e-4 : (bx = (0, wx.RandomRange)(0, this.heightRange), bx = 1 - bx * bx);
        let Fx = this._radius - (0, wx.RandomRange)(0, this._radius * this.radiusRange);
        Fx *= bx;
        const fx = Fx * Math.sin(Px),
          zx = Fx * Math.cos(Px),
          kx = bx * this._height;
        if (Zx) return px.x = fx, px.y = kx, void(px.z = zx);
        Ux.o.TransformCoordinatesFromFloatsToRef(fx, kx, zx, xx, px)
      }
      clone() {
        const xx = new dx(this._radius, this._angle, this.directionRandomizer);
        return ax.d.DeepCopy(this, xx), xx
      }
      applyToShader(xx) {
        xx.setFloat2("radius", this._radius, this.radiusRange), xx.setFloat("coneAngle", this._angle), xx.setFloat2("height", this._height, this.heightRange), xx.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(xx) {
        xx.addUniform("radius", 2), xx.addUniform("coneAngle", 1), xx.addUniform("height", 2), xx.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        let xx = "#define CONEEMITTER";
        return this.emitFromSpawnPointOnly && (xx += "\n#define CONEEMITTERSPAWNPOINT"), xx
      }
      getClassName() {
        return "ConeParticleEmitter"
      }
      serialize() {
        const xx = {};
        return xx.type = this.getClassName(), xx.radius = this._radius, xx.angle = this._angle, xx.directionRandomizer = this.directionRandomizer, xx.radiusRange = this.radiusRange, xx.heightRange = this.heightRange, xx.emitFromSpawnPointOnly = this.emitFromSpawnPointOnly, xx
      }
      parse(xx) {
        this.radius = xx.radius, this.angle = xx.angle, this.directionRandomizer = xx.directionRandomizer, this.radiusRange = void 0 !== xx.radiusRange ? xx.radiusRange : 1, this.heightRange = void 0 !== xx.heightRange ? xx.heightRange : 1, this.emitFromSpawnPointOnly = void 0 !== xx.emitFromSpawnPointOnly && xx.emitFromSpawnPointOnly
      }
    }
    class Yx extends dx {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Ux.o(0, 1, 0),
          Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Ux.o(0, 1, 0);
        super(xx, px), this.direction1 = gx, this.direction2 = Zx
      }
      startDirectionFunction(xx, px, gx, Zx) {
        const Px = (0, wx.RandomRange)(this.direction1.x, this.direction2.x),
          bx = (0, wx.RandomRange)(this.direction1.y, this.direction2.y),
          Fx = (0, wx.RandomRange)(this.direction1.z, this.direction2.z);
        Zx ? px.Egx(Px, bx, Fx) : Ux.o.TransformNormalFromFloatsToRef(Px, bx, Fx, xx, px)
      }
      clone() {
        const xx = new Yx(this.radius, this.angle, this.direction1, this.direction2);
        return ax.d.DeepCopy(this, xx), xx
      }
      applyToShader(xx) {
        super.applyToShader(xx), xx.setVector3("direction1", this.direction1), xx.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(xx) {
        super.buildUniformLayout(xx), xx.addUniform("direction1", 3), xx.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CONEEMITTER\n#define DIRECTEDCONEEMITTER"
      }
      getClassName() {
        return "ConeDirectedParticleEmitter"
      }
      serialize() {
        const xx = super.serialize();
        return xx.direction1 = this.direction1.dbx(), xx.direction2 = this.direction2.dbx(), xx
      }
      parse(xx) {
        super.parse(xx), Ux.o.FromArrayToRef(xx.direction1, 0, this.direction1), Ux.o.FromArrayToRef(xx.direction2, 0, this.direction2)
      }
    }
    class qx {
      get mesh() {
        return this._mesh
      }
      set mesh(xx) {
        this._mesh !== xx && (this._mesh = xx, xx ? (this._indices = xx.qbx(), this._positions = xx.getVerticesData(bx.h.PositionKind), this._normals = xx.getVerticesData(bx.h.NormalKind)) : (this._indices = null, this._positions = null, this._normals = null))
      }
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this._indices = null, this._positions = null, this._normals = null, this._storedNormal = Ux.o.Zero(), this._mesh = null, this.direction1 = new Ux.o(0, 1, 0), this.direction2 = new Ux.o(0, 1, 0), this.useMeshNormalsForDirection = !0, this.mesh = xx
      }
      startDirectionFunction(xx, px, gx, Zx) {
        if (this.useMeshNormalsForDirection && this._normals) return void Ux.o.TransformNormalToRef(this._storedNormal, xx, px);
        const Px = (0, wx.RandomRange)(this.direction1.x, this.direction2.x),
          bx = (0, wx.RandomRange)(this.direction1.y, this.direction2.y),
          Fx = (0, wx.RandomRange)(this.direction1.z, this.direction2.z);
        Zx ? px.Egx(Px, bx, Fx) : Ux.o.TransformNormalFromFloatsToRef(Px, bx, Fx, xx, px)
      }
      startPositionFunction(xx, px, gx, Zx) {
        if (!this._indices || !this._positions) return;
        const Px = 3 * (Math.random() * (this._indices.length / 3) | 0),
          bx = Math.random(),
          Fx = Math.random() * (1 - bx),
          fx = 1 - bx - Fx,
          zx = this._indices[Px],
          kx = this._indices[Px + 1],
          sx = this._indices[Px + 2],
          ax = Ux.i.rN[0],
          wx = Ux.i.rN[1],
          Nx = Ux.i.rN[2],
          lx = Ux.i.rN[3];
        Ux.o.FromArrayToRef(this._positions, 3 * zx, ax), Ux.o.FromArrayToRef(this._positions, 3 * kx, wx), Ux.o.FromArrayToRef(this._positions, 3 * sx, Nx), lx.x = bx * ax.x + Fx * wx.x + fx * Nx.x, lx.y = bx * ax.y + Fx * wx.y + fx * Nx.y, lx.z = bx * ax.z + Fx * wx.z + fx * Nx.z, Zx ? px.Egx(lx.x, lx.y, lx.z) : Ux.o.TransformCoordinatesFromFloatsToRef(lx.x, lx.y, lx.z, xx, px), this.useMeshNormalsForDirection && this._normals && (Ux.o.FromArrayToRef(this._normals, 3 * zx, ax), Ux.o.FromArrayToRef(this._normals, 3 * kx, wx), Ux.o.FromArrayToRef(this._normals, 3 * sx, Nx), this._storedNormal.x = bx * ax.x + Fx * wx.x + fx * Nx.x, this._storedNormal.y = bx * ax.y + Fx * wx.y + fx * Nx.y, this._storedNormal.z = bx * ax.z + Fx * wx.z + fx * Nx.z)
      }
      clone() {
        const xx = new qx(this.mesh);
        return ax.d.DeepCopy(this, xx), xx
      }
      applyToShader(xx) {
        xx.setVector3("direction1", this.direction1), xx.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(xx) {
        xx.addUniform("direction1", 3), xx.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return ""
      }
      getClassName() {
        return "MeshParticleEmitter"
      }
      serialize() {
        const xx = {};
        return xx.type = this.getClassName(), xx.direction1 = this.direction1.dbx(), xx.direction2 = this.direction2.dbx(), xx.meshId = this.mesh?.id, xx.useMeshNormalsForDirection = this.useMeshNormalsForDirection, xx
      }
      parse(xx, px) {
        Ux.o.FromArrayToRef(xx.direction1, 0, this.direction1), Ux.o.FromArrayToRef(xx.direction2, 0, this.direction2), xx.meshId && px && (this.mesh = px.getLastMeshById(xx.meshId)), this.useMeshNormalsForDirection = xx.useMeshNormalsForDirection
      }
    }
    class hx {
      get targetStopDuration() {
        return this._targetStopDuration
      }
      set targetStopDuration(xx) {
        this._targetStopDuration !== xx && (this._targetStopDuration = xx)
      }
      get isNodeGenerated() {
        return !1
      }
      get noiseTexture() {
        return this._noiseTexture
      }
      set noiseTexture(xx) {
        this._noiseTexture !== xx && (this._noiseTexture = xx, this._reset())
      }
      get attractors() {
        return this._attractors.slice(0)
      }
      addAttractor(xx) {
        this._attractors.push(xx)
      }
      removeAttractor(xx) {
        const px = this._attractors.indexOf(xx); - 1 !== px && this._attractors.splice(px, 1)
      }
      get _isAnimationSheetEnabled() {
        return this._animationSheetEnabled
      }
      set _isAnimationSheetEnabled(xx) {
        this._animationSheetEnabled !== xx && (this._animationSheetEnabled = xx)
      }
      get isAnimationSheetEnabled() {
        return this._isAnimationSheetEnabled
      }
      set isAnimationSheetEnabled(xx) {
        this._isAnimationSheetEnabled != xx && (this._isAnimationSheetEnabled = xx, this._reset())
      }
      get useLogarithmicDepth() {
        return this._useLogarithmicDepth
      }
      set useLogarithmicDepth(xx) {
        this._useLogarithmicDepth = xx && this.pG().uN().getCaps().fragmentDepthSupported
      }
      pG() {
        return this._scene
      }
      _hasTargetStopDurationDependantGradient() {
        return this._startSizeGradients && this._startSizeGradients.length > 0 || this._emitRateGradients && this._emitRateGradients.length > 0 || this._lifeTimeGradients && this._lifeTimeGradients.length > 0
      }
      _setEngineBasedOnBlendMode(xx) {
        switch (xx) {
          case hx.BLENDMODE_MULTIPLYADD:
            return;
          case hx.BLENDMODE_ADD:
            xx = 1;
            break;
          case hx.BLENDMODE_ONEONE:
            xx = 6;
            break;
          case hx.BLENDMODE_STANDARD:
            xx = 2;
            break;
          case hx.BLENDMODE_MULTIPLY:
            xx = 4;
            break;
          case hx.BLENDMODE_SUBTRACT:
            xx = 3
        }
        this._engine.setAlphaMode(xx)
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
      addEmitRateGradient(xx, px, gx) {
        return this._emitRateGradients || (this._emitRateGradients = []), this._addFactorGradient(this._emitRateGradients, xx, px, gx), this
      }
      removeEmitRateGradient(xx) {
        return this._removeFactorGradient(this._emitRateGradients, xx), this
      }
      get direction1() {
        return this.particleEmitterType.direction1 ? this.particleEmitterType.direction1 : Ux.o.Zero()
      }
      set direction1(xx) {
        this.particleEmitterType.direction1 && (this.particleEmitterType.direction1 = xx)
      }
      get direction2() {
        return this.particleEmitterType.direction2 ? this.particleEmitterType.direction2 : Ux.o.Zero()
      }
      set direction2(xx) {
        this.particleEmitterType.direction2 && (this.particleEmitterType.direction2 = xx)
      }
      get minEmitBox() {
        return this.particleEmitterType.minEmitBox ? this.particleEmitterType.minEmitBox : Ux.o.Zero()
      }
      set minEmitBox(xx) {
        this.particleEmitterType.minEmitBox && (this.particleEmitterType.minEmitBox = xx)
      }
      get maxEmitBox() {
        return this.particleEmitterType.maxEmitBox ? this.particleEmitterType.maxEmitBox : Ux.o.Zero()
      }
      set maxEmitBox(xx) {
        this.particleEmitterType.maxEmitBox && (this.particleEmitterType.maxEmitBox = xx)
      }
      get billboardMode() {
        return this._billboardMode
      }
      set billboardMode(xx) {
        this._billboardMode !== xx && (this._billboardMode = xx, this._reset())
      }
      get isBillboardBased() {
        return this._isBillboardBased
      }
      set isBillboardBased(xx) {
        this._isBillboardBased !== xx && (this._isBillboardBased = xx, this._reset())
      }
      get imageProcessingConfiguration() {
        return this._imageProcessingConfiguration
      }
      set imageProcessingConfiguration(xx) {
        this._attachImageProcessingConfiguration(xx)
      }
      _attachImageProcessingConfiguration(xx) {
        xx !== this._imageProcessingConfiguration && (!xx && this._scene ? this._imageProcessingConfiguration = this._scene.imageProcessingConfiguration : this._imageProcessingConfiguration = xx)
      }
      _reset() {}
      _addFactorGradient(xx, px, gx, Px) {
        const Ux = new Zx.h(px, gx, Px);
        xx.push(Ux), xx.sort(((xx, px) => xx.gradient < px.gradient ? -1 : xx.gradient > px.gradient ? 1 : 0))
      }
      _removeFactorGradient(xx, px) {
        if (!xx) return;
        let gx = 0;
        for (const Zx of xx) {
          if (Zx.gradient === px) {
            xx.splice(gx, 1);
            break
          }
          gx++
        }
      }
      _removeGradientAndTexture(xx, px, gx) {
        if (!px) return this;
        let Zx = 0;
        for (const Px of px) {
          if (Px.gradient === xx) {
            px.splice(Zx, 1);
            break
          }
          Zx++
        }
        return gx && gx.dispose(), this
      }
      constructor(xx) {
        this.animations = [], this.renderingGroupId = 0, this.emitter = Ux.o.Zero(), this.emitRate = 10, this.manualEmitCount = -1, this.updateSpeed = .01, this._targetStopDuration = 0, this.disposeOnStop = !1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minSize = 1, this.maxSize = 1, this.minScaleX = 1, this.maxScaleX = 1, this.minScaleY = 1, this.maxScaleY = 1, this.minInitialRotation = 0, this.maxInitialRotation = 0, this.minAngularSpeed = 0, this.maxAngularSpeed = 0, this.layerMask = 268435455, this.customShader = null, this.preventAutoStart = !1, this.applyFog = !1, this._wasDispatched = !1, this._rootUrl = "", this.noiseStrength = new Ux.o(10, 10, 10), this._attractors = [], this.onAnimationEnd = null, this.blendMode = hx.BLENDMODE_ONEONE, this.forceDepthWrite = !1, this.preWarmCycles = 0, this.preWarmStepOffset = 1, this.spriteCellChangeSpeed = 1, this.startSpriteCellID = 0, this.endSpriteCellID = 0, this.spriteCellWidth = 0, this.spriteCellHeight = 0, this.spriteCellLoop = !0, this.spriteRandomStartCell = !1, this.translationPivot = new Ux.m(0, 0), this._animationSheetEnabled = !1, this.beginAnimationOnStart = !1, this.beginAnimationFrom = 0, this.beginAnimationTo = 60, this.beginAnimationLoop = !1, this.worldOffset = new Ux.o(0, 0, 0), this._useLogarithmicDepth = !1, this.gravity = Ux.o.Zero(), this._colorGradients = null, this._sizeGradients = null, this._lifeTimeGradients = null, this._angularSpeedGradients = null, this._velocityGradients = null, this._limitVelocityGradients = null, this._dragGradients = null, this._emitRateGradients = null, this._startSizeGradients = null, this._rampGradients = null, this._colorRemapGradients = null, this._alphaRemapGradients = null, this.startDelay = 0, this.limitVelocityDamping = .4, this.color1 = new kx.c(1, 1, 1, 1), this.color2 = new kx.c(1, 1, 1, 1), this.colorDead = new kx.c(0, 0, 0, 1), this.textureMask = new kx.c(1, 1, 1, 1), this._isSubEmitter = !1, this._billboardMode = 7, this._isBillboardBased = !0, this._imageProcessingConfigurationDefines = new zx.d, this.id = xx, this.name = xx
      }
      createPointEmitter(xx, px) {
        const gx = function(xx, px) {
          const gx = new Nx;
          return gx.direction1 = xx, gx.direction2 = px, gx
        }(xx, px);
        return this.particleEmitterType = gx, gx
      }
      createHemisphericEmitter() {
        const xx = function() {
          return new lx(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = xx, xx
      }
      createSphereEmitter() {
        const xx = function() {
          return new Ix(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = xx, xx
      }
      createDirectedSphereEmitter() {
        const xx = function() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Ux.o(0, 1, 0),
            gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Ux.o(0, 1, 0);
          return new cx(xx, px, gx)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Ux.o(0, 1, 0), arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Ux.o(0, 1, 0));
        return this.particleEmitterType = xx, xx
      }
      createCylinderEmitter() {
        const xx = function() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
            gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
          return new vx.f(xx, px, gx, Zx)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
        return this.particleEmitterType = xx, xx
      }
      createDirectedCylinderEmitter() {
        const xx = function() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
            gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Ux.o(0, 1, 0),
            Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Ux.o(0, 1, 0);
          return new vx.e(xx, px, gx, Zx, Px)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Ux.o(0, 1, 0), arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Ux.o(0, 1, 0));
        return this.particleEmitterType = xx, xx
      }
      createConeEmitter() {
        const xx = function() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4;
          return new dx(xx, px)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4);
        return this.particleEmitterType = xx, xx
      }
      createDirectedConeEmitter() {
        const xx = function() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4,
            gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Ux.o(0, 1, 0),
            Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Ux.o(0, 1, 0);
          return new Yx(xx, px, gx, Zx)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Ux.o(0, 1, 0), arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Ux.o(0, 1, 0));
        return this.particleEmitterType = xx, xx
      }
      createBoxEmitter(xx, px, gx, Zx) {
        const Px = new sx.b;
        return this.particleEmitterType = Px, this.direction1 = xx, this.direction2 = px, this.minEmitBox = gx, this.maxEmitBox = Zx, Px
      }
      createMeshEmitter() {
        const xx = function() {
          return new qx(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null);
        return this.particleEmitterType = xx, xx
      }
    }
    hx.BLENDMODE_ONEONE = 0, hx.BLENDMODE_STANDARD = 1, hx.BLENDMODE_ADD = 2, hx.BLENDMODE_MULTIPLY = 3, hx.BLENDMODE_MULTIPLYADD = 4, hx.BLENDMODE_SUBTRACT = -1;
    class nx {
      constructor() {
        this.attachedSubEmitters = null, this.currentColor1 = new kx.c(0, 0, 0, 0), this.currentColor2 = new kx.c(0, 0, 0, 0), this.currentSize1 = 0, this.currentSize2 = 0, this.currentAngularSpeed1 = 0, this.currentAngularSpeed2 = 0, this.currentVelocity1 = 0, this.currentVelocity2 = 0, this.scaledDirection = Ux.o.Zero(), this.currentLimitVelocity1 = 0, this.currentLimitVelocity2 = 0, this.currentDrag1 = 0, this.currentDrag2 = 0
      }
      reset() {
        this.currentColorGradient = null, this.currentSizeGradient = null, this.currentAngularSpeedGradient = null, this.currentVelocityGradient = null, this.currentLimitVelocityGradient = null, this.currentDragGradient = null, this.randomCellOffset = void 0, this.randomNoiseCoordinates1 = null, this.randomNoiseCoordinates2 = null
      }
    }
    class ox {
      constructor(xx) {
        this.particleSystem = xx, this.position = Ux.o.Zero(), this.direction = Ux.o.Zero(), this.color = new kx.c(0, 0, 0, 0), this.colorStep = new kx.c(0, 0, 0, 0), this.initialColor = new kx.c(0, 0, 0, 0), this.colorDead = new kx.c(0, 0, 0, 0), this.lifeTime = 1, this.age = 0, this.size = 0, this.scale = new Ux.m(1, 1), this.angle = 0, this.angularSpeed = 0, this.cellIndex = 0, this.metadata = null, this._properties = new nx, this.id = ox._Count++, this.particleSystem.isAnimationSheetEnabled && this._updateCellInfoFromSystem()
      }
      _updateCellInfoFromSystem() {
        this.cellIndex = this.particleSystem.startSpriteCellID
      }
      updateCellIndex() {
        let xx = this.age,
          px = this.particleSystem.spriteCellChangeSpeed;
        this.particleSystem.spriteRandomStartCell && (void 0 === this._properties.randomCellOffset && (this._properties.randomCellOffset = Math.random() * this.lifeTime), 0 === px ? (px = 1, xx = this._properties.randomCellOffset) : xx += this._properties.randomCellOffset);
        const gx = this._properties.initialEndSpriteCellId - this._properties.initialStartSpriteCellId + 1;
        let Zx;
        Zx = this._properties.initialSpriteCellLoop ? (0, wx.Clamp)(xx * px % this.lifeTime / this.lifeTime) : (0, wx.Clamp)(xx * px / this.lifeTime), this.cellIndex = this._properties.initialStartSpriteCellId + Zx * gx | 0
      }
      _inheritParticleInfoToSubEmitter(xx) {
        if (xx.particleSystem.emitter.position) {
          const px = xx.particleSystem.emitter;
          if (px.position.iJ(this.position), xx.inheritDirection) {
            const xx = Ux.i.rN[0];
            this.direction.normalizeToRef(xx), px.setDirection(xx, 0, Math.PI / 2)
          }
        } else {
          xx.particleSystem.emitter.iJ(this.position)
        }
        this.direction.scaleToRef(xx.inheritedVelocityAmount / 2, Ux.i.rN[0]), xx.particleSystem._inheritedVelocityOffset.iJ(Ux.i.rN[0])
      }
      _inheritParticleInfoToSubEmitters() {
        if (this._properties.attachedSubEmitters && this._properties.attachedSubEmitters.length > 0)
          for (const xx of this._properties.attachedSubEmitters) this._inheritParticleInfoToSubEmitter(xx)
      }
      _reset() {
        this._properties.onReset && this._properties.onReset(), this.age = 0, this.id = ox._Count++, this._properties.reset(), this.metadata = null, this.cellIndex = this.particleSystem.startSpriteCellID
      }
      copyTo(xx) {
        xx.position.iJ(this.position), this._properties.initialDirection ? xx._properties.initialDirection ? xx._properties.initialDirection.iJ(this._properties.initialDirection) : xx._properties.initialDirection = this._properties.initialDirection.clone() : xx._properties.initialDirection = null, xx.direction.iJ(this.direction), this._properties.localPosition && (xx._properties.localPosition ? xx._properties.localPosition.iJ(this._properties.localPosition) : xx._properties.localPosition = this._properties.localPosition.clone()), xx.color.iJ(this.color), xx.colorStep.iJ(this.colorStep), xx.initialColor.iJ(this.initialColor), xx.colorDead.iJ(this.colorDead), xx.lifeTime = this.lifeTime, xx.age = this.age, xx._properties.randomCellOffset = this._properties.randomCellOffset, xx.size = this.size, xx.scale.iJ(this.scale), xx.angle = this.angle, xx.angularSpeed = this.angularSpeed, xx.particleSystem = this.particleSystem, xx.cellIndex = this.cellIndex, xx.id = this.id, xx._properties.attachedSubEmitters = this._properties.attachedSubEmitters, this._properties.currentColorGradient && (xx._properties.currentColorGradient = this._properties.currentColorGradient, xx._properties.currentColor1.iJ(this._properties.currentColor1), xx._properties.currentColor2.iJ(this._properties.currentColor2)), this._properties.currentSizeGradient && (xx._properties.currentSizeGradient = this._properties.currentSizeGradient, xx._properties.currentSize1 = this._properties.currentSize1, xx._properties.currentSize2 = this._properties.currentSize2), this._properties.currentAngularSpeedGradient && (xx._properties.currentAngularSpeedGradient = this._properties.currentAngularSpeedGradient, xx._properties.currentAngularSpeed1 = this._properties.currentAngularSpeed1, xx._properties.currentAngularSpeed2 = this._properties.currentAngularSpeed2), this._properties.currentVelocityGradient && (xx._properties.currentVelocityGradient = this._properties.currentVelocityGradient, xx._properties.currentVelocity1 = this._properties.currentVelocity1, xx._properties.currentVelocity2 = this._properties.currentVelocity2), this._properties.currentLimitVelocityGradient && (xx._properties.currentLimitVelocityGradient = this._properties.currentLimitVelocityGradient, xx._properties.currentLimitVelocity1 = this._properties.currentLimitVelocity1, xx._properties.currentLimitVelocity2 = this._properties.currentLimitVelocity2), this._properties.currentDragGradient && (xx._properties.currentDragGradient = this._properties.currentDragGradient, xx._properties.currentDrag1 = this._properties.currentDrag1, xx._properties.currentDrag2 = this._properties.currentDrag2), this.particleSystem.isAnimationSheetEnabled && (xx._properties.initialStartSpriteCellId = this._properties.initialStartSpriteCellId, xx._properties.initialEndSpriteCellId = this._properties.initialEndSpriteCellId, xx._properties.initialSpriteCellLoop = this._properties.initialSpriteCellLoop), this.particleSystem.useRampGradients && (xx.remapData && this.remapData ? xx.remapData.iJ(this.remapData) : xx.remapData = new Ux.s(0, 0, 0, 0)), this._properties.randomNoiseCoordinates1 && this._properties.randomNoiseCoordinates2 && (xx._properties.randomNoiseCoordinates1 && xx._properties.randomNoiseCoordinates2 ? (xx._properties.randomNoiseCoordinates1.iJ(this._properties.randomNoiseCoordinates1), xx._properties.randomNoiseCoordinates2.iJ(this._properties.randomNoiseCoordinates2)) : (xx._properties.randomNoiseCoordinates1 = this._properties.randomNoiseCoordinates1.clone(), xx._properties.randomNoiseCoordinates2 = this._properties.randomNoiseCoordinates2.clone())), xx.metadata = this.metadata
      }
    }
    ox._Count = 0;
    var Lx = gx(45174);
    class Tx {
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
      constructor(xx, px, gx, Zx) {
        if (this._events = new Array, this._currentFrame = 0, this._originalValue = new Array, this._originalBlendValue = null, this._offsetsCache = {}, this._highLimitsCache = {}, this._stopped = !1, this._blendingFactor = 0, this._currentValue = null, this._currentActiveTarget = null, this._directTarget = null, this._targetPath = "", this._weight = 1, this._absoluteFrameOffset = 0, this._previousElapsedTime = 0, this._yoyoDirection = 1, this._previousAbsoluteFrame = 0, this._playbackFrom = 0, this._playbackTo = 0, this._playbackFrames = 0, this._playbackProgress = 0, this._playbackSyncRoot = null, this._playbackJumped = !1, this._playbackSyncMasterPlayed = 0, this._playbackSyncMasterFrame = 0, this._targetIsArray = !1, this._coreRuntimeAnimation = null, this._animation = px, this.Bs = xx, this._scene = gx, this._host = Zx, this._activeTargets = [], px._runtimeAnimations.push(this), this._animationState = {
            key: 0,
            repeatCount: 0,
            lP: this._getCorrectLoopMode()
          }, this._animation.dataType === Lx.c.ANIMATIONTYPE_MATRIX && (this._animationState.workValue = Ux.b.Zero()), this._keys = this._animation.getKeys(), this._minFrame = this._keys[0].frame, this._maxFrame = this._keys[this._keys.length - 1].frame, 0 !== this._minFrame) {
          const xx = {
            frame: 0,
            value: this._keys[0].value
          };
          this._keys.splice(0, 0, xx)
        }
        if (this.Bs instanceof Array) {
          let xx = 0;
          for (const px of this.Bs) this._preparePath(px, xx), this._getOriginalValues(xx), xx++;
          this._targetIsArray = !0
        } else this._preparePath(this.Bs), this._getOriginalValues(), this._targetIsArray = !1, this._directTarget = this._activeTargets[0];
        const Px = px.getEvents();
        if (Px && Px.length > 0)
          for (const Ux of Px) this._events.push(Ux._clone());
        this._enableBlending = xx && xx.animationPropertiesOverride ? xx.animationPropertiesOverride.enableBlending : this._animation.enableBlending
      }
      _preparePath(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const gx = this._animation.targetPropertyPath;
        if (gx.length > 1) {
          let Zx = xx;
          for (let xx = 0; xx < gx.length - 1; xx++) {
            const px = gx[xx];
            if (Zx = Zx[px], void 0 === Zx) throw new Error(`Invalid property (${px}) in property path (${gx.join(".")})`)
          }
          this._targetPath = gx[gx.length - 1], this._activeTargets[px] = Zx
        } else this._targetPath = gx[0], this._activeTargets[px] = xx;
        if (void 0 === this._activeTargets[px][this._targetPath]) throw new Error(`Invalid property (${this._targetPath}) in property path (${gx.join(".")})`)
      }
      get animation() {
        return this._animation
      }
      reset() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
          if (this.Bs instanceof Array) {
            let xx = 0;
            for (const px of this.Bs) void 0 !== this._originalValue[xx] && this._setValue(px, this._activeTargets[xx], this._originalValue[xx], -1, xx), xx++
          } else void 0 !== this._originalValue[0] && this._setValue(this.Bs, this._directTarget, this._originalValue[0], -1, 0);
        this._offsetsCache = {}, this._highLimitsCache = {}, this._currentFrame = 0, this._blendingFactor = 0;
        for (let xx = 0; xx < this._events.length; xx++) this._events[xx].isDone = !1
      }
      isStopped() {
        return this._stopped
      }
      dispose() {
        const xx = this._animation.runtimeAnimations.indexOf(this);
        xx > -1 && this._animation.runtimeAnimations.splice(xx, 1)
      }
      setValue(xx, px) {
        if (this._targetIsArray)
          for (let gx = 0; gx < this.Bs.length; gx++) {
            const Zx = this.Bs[gx];
            this._setValue(Zx, this._activeTargets[gx], xx, px, gx)
          } else this._setValue(this.Bs, this._directTarget, xx, px, 0)
      }
      _getOriginalValues() {
        let xx, px = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        const gx = this._activeTargets[px];
        if (Lx.c.InheritOriginalValueFromActiveAnimations) {
          const xx = this._scene._activeAnimatables;
          for (let Zx = 0; Zx < xx.length; Zx++) {
            const Px = xx[Zx]._runtimeAnimations;
            for (let xx = 0; xx < Px.length; xx++) {
              const Zx = Px[xx];
              if (Zx !== this && Zx._targetPath === this._targetPath)
                for (let xx = 0; xx < Zx._activeTargets.length; xx++)
                  if (Zx._activeTargets[xx] === gx && void 0 !== Zx._originalValue[xx]) return void(Zx._originalValue[xx] && Zx._originalValue[xx].clone ? this._originalValue[px] = Zx._originalValue[xx].clone() : this._originalValue[px] = Zx._originalValue[xx])
            }
          }
        }
        xx = gx.getLocalMatrix && "_matrix" === this._targetPath ? gx.getLocalMatrix() : gx[this._targetPath], xx && xx.clone ? this._originalValue[px] = xx.clone() : this._originalValue[px] = xx
      }
      _registerTargetForLateAnimationBinding(xx, px) {
        const gx = xx.target;
        this._scene._registeredForLateAnimationBindings.pushNoDuplicate(gx), gx._lateAnimationHolders || (gx._lateAnimationHolders = {}), gx._lateAnimationHolders[xx.targetPath] || (gx._lateAnimationHolders[xx.targetPath] = {
          totalWeight: 0,
          totalAdditiveWeight: 0,
          animations: [],
          additiveAnimations: [],
          originalValue: px
        }), xx.isAdditive ? (gx._lateAnimationHolders[xx.targetPath].additiveAnimations.push(xx), gx._lateAnimationHolders[xx.targetPath].totalAdditiveWeight += xx.weight) : (gx._lateAnimationHolders[xx.targetPath].animations.push(xx), gx._lateAnimationHolders[xx.targetPath].totalWeight += xx.weight)
      }
      _setValue(xx, px, gx, Zx, Px) {
        const bx = this._scene._animationWrites,
          Fx = this._scene._animationWriteCount++;
        let fx = bx[Fx];
        if (fx || (fx = bx[Fx] = {
            runtimeAnimation: this,
            target: xx,
            weight: Zx,
            additive: !1,
            blendingFactor: 1,
            CI: !1
          }), fx.runtimeAnimation = this, fx.target = xx, fx.weight = Zx, fx.additive = this.isAdditive, fx.CI = !1, this._currentActiveTarget = px, this._weight = Zx, this._enableBlending && this._blendingFactor <= 1) {
          if (!this._originalBlendValue) {
            const xx = px[this._targetPath];
            xx.clone ? this._originalBlendValue = xx.clone() : this._originalBlendValue = xx
          }
          this._originalBlendValue.m ? Lx.c.AllowMatrixDecomposeForInterpolation ? this._currentValue ? Ux.b.DecomposeLerpToRef(this._originalBlendValue, gx, this._blendingFactor, this._currentValue) : this._currentValue = Ux.b.DecomposeLerp(this._originalBlendValue, gx, this._blendingFactor) : this._currentValue ? Ux.b.LerpToRef(this._originalBlendValue, gx, this._blendingFactor, this._currentValue) : this._currentValue = Ux.b.Lerp(this._originalBlendValue, gx, this._blendingFactor) : this._currentValue = Lx.c._UniversalLerp(this._originalBlendValue, gx, this._blendingFactor);
          const Zx = xx && xx.animationPropertiesOverride ? xx.animationPropertiesOverride.blendingSpeed : this._animation.blendingSpeed;
          fx.blendingFactor = this._blendingFactor, this._blendingFactor += Zx
        } else fx.blendingFactor = 1, this._currentValue ? this._currentValue.iJ ? this._currentValue.iJ(gx) : this._currentValue = gx : this._currentValue = gx?.clone ? gx.clone() : gx; - 1 !== Zx ? this._registerTargetForLateAnimationBinding(this, this._originalValue[Px]) : this._animationState.lP === Lx.c.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT ? this._currentValue.addToRef ? this._currentValue.addToRef(this._originalValue[Px], px[this._targetPath]) : px[this._targetPath] = this._originalValue[Px] + this._currentValue : px[this._targetPath] = this._currentValue, xx.KPx && xx.KPx(this._animation.targetProperty)
      }
      _getCorrectLoopMode() {
        if (this.Bs && this.Bs.animationPropertiesOverride) {
          return "MorphTarget" === this.Bs.getClassName?.() && null == this.Bs._animationPropertiesOverride ? this._animation.lP : this.Bs.animationPropertiesOverride.lP
        }
        return this._animation.lP
      }
      goToFrame(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        const gx = this._animation.getKeys();
        xx < gx[0].frame ? xx = gx[0].frame : xx > gx[gx.length - 1].frame && (xx = gx[gx.length - 1].frame);
        const Zx = this._events;
        if (Zx.length)
          for (let Ux = 0; Ux < Zx.length; Ux++) Zx[Ux].onlyOnce || (Zx[Ux].isDone = Zx[Ux].frame < xx);
        this._currentFrame = xx;
        const Px = this._animation._interpolate(xx, this._animationState);
        this.setValue(Px, px)
      }
      _prepareForSpeedRatioChange(xx) {
        const px = this._previousElapsedTime * (this._animation.framePerSecond * xx) / 1e3;
        this._absoluteFrameOffset = this._previousAbsoluteFrame - px
      }
      animate(xx, px, gx, Zx, Px) {
        let Ux = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : -1;
        const bx = this._animation,
          Fx = bx.targetPropertyPath;
        if (!Fx || Fx.length < 1) return this._stopped = !0, !1;
        let fx, zx = !0;
        const kx = this._events;
        let sx;
        if (this._coreRuntimeAnimation) sx = gx - px, fx = this._coreRuntimeAnimation.currentFrame, this._currentFrame = fx, this._animationState.repeatCount = this._coreRuntimeAnimation._animationState.repeatCount, this._animationState.highLimitValue = this._coreRuntimeAnimation._animationState.highLimitValue, this._animationState.offsetValue = this._coreRuntimeAnimation._animationState.offsetValue, this._playbackFrom = this._coreRuntimeAnimation._playbackFrom, this._playbackTo = this._coreRuntimeAnimation._playbackTo, this._playbackFrames = this._coreRuntimeAnimation._playbackFrames, this._playbackProgress = this._coreRuntimeAnimation._playbackProgress, this._playbackJumped = this._coreRuntimeAnimation._playbackJumped, this._playbackSyncRoot = this._coreRuntimeAnimation._playbackSyncRoot;
        else {
          let Ux;
          (px < this._minFrame || px > this._maxFrame) && (px = this._minFrame), (gx < this._minFrame || gx > this._maxFrame) && (gx = this._maxFrame), sx = gx - px;
          let Fx = xx * (bx.framePerSecond * Px) / 1e3 + this._absoluteFrameOffset,
            ax = 0,
            wx = !1;
          const Nx = Zx && this._animationState.lP === Lx.c.ANIMATIONLOOPMODE_YOYO;
          if (Nx) {
            const xx = (Fx - px) / sx,
              gx = Math.sin(xx * Math.PI);
            Fx = Math.abs(gx) * sx + px;
            const Zx = gx >= 0 ? 1 : -1;
            this._yoyoDirection !== Zx && (wx = !0), this._yoyoDirection = Zx
          }
          if (this._previousElapsedTime = xx, this._previousAbsoluteFrame = Fx, !Zx && gx >= px && (Fx >= sx && Px > 0 || Fx <= 0 && Px < 0)) zx = !1, ax = bx.evaluate(gx);
          else if (!Zx && px >= gx && (Fx <= sx && Px < 0 || Fx >= 0 && Px > 0)) zx = !1, ax = bx.evaluate(px);
          else if (this._animationState.lP !== Lx.c.ANIMATIONLOOPMODE_CYCLE) {
            const xx = gx.toString() + px.toString();
            if (!this._offsetsCache[xx]) {
              this._animationState.repeatCount = 0, this._animationState.lP = Lx.c.ANIMATIONLOOPMODE_CYCLE;
              const Zx = bx._interpolate(px, this._animationState),
                Px = bx._interpolate(gx, this._animationState);
              switch (this._animationState.lP = this._getCorrectLoopMode(), bx.dataType) {
                case Lx.c.ANIMATIONTYPE_FLOAT:
                  this._offsetsCache[xx] = Px - Zx;
                  break;
                case Lx.c.ANIMATIONTYPE_QUATERNION:
                case Lx.c.ANIMATIONTYPE_VECTOR3:
                case Lx.c.ANIMATIONTYPE_VECTOR2:
                case Lx.c.ANIMATIONTYPE_SIZE:
                case Lx.c.ANIMATIONTYPE_COLOR3:
                case Lx.c.ANIMATIONTYPE_COLOR4:
                  this._offsetsCache[xx] = Px.subtract(Zx)
              }
              this._highLimitsCache[xx] = Px
            }
            ax = this._highLimitsCache[xx], Ux = this._offsetsCache[xx]
          }
          if (void 0 === Ux) switch (bx.dataType) {
            case Lx.c.ANIMATIONTYPE_FLOAT:
              Ux = 0;
              break;
            case Lx.c.ANIMATIONTYPE_QUATERNION:
              Ux = Lx.q;
              break;
            case Lx.c.ANIMATIONTYPE_VECTOR3:
              Ux = Lx.v;
              break;
            case Lx.c.ANIMATIONTYPE_VECTOR2:
              Ux = Lx.u;
              break;
            case Lx.c.ANIMATIONTYPE_SIZE:
              Ux = Lx.s;
              break;
            case Lx.c.ANIMATIONTYPE_COLOR3:
              Ux = Lx.k;
              break;
            case Lx.c.ANIMATIONTYPE_COLOR4:
              Ux = Lx.o
          }
          const lx = this._host ? this._host.syncRoot : null;
          let Ix, cx = this._playbackFrames,
            vx = !1;
          if (lx) {
            const xx = lx.toFrame - lx.fromFrame,
              gx = lx.masterFrame,
              Zx = (gx - lx.fromFrame) / xx;
            fx = px + sx * Zx;
            const Px = lx.getAnimations()[0];
            if (Px && 0 !== xx) {
              const xx = sx * Zx,
                px = Px._playbackTo - Px._playbackFrom;
              if (0 !== px && Px._playbackFrom <= lx.fromFrame && Px._playbackTo >= lx.toFrame) {
                cx = sx * Math.round((Px._playbackFrames - (Px._currentFrame - Px._playbackFrom)) / px) + xx
              } else vx = (gx - this._playbackSyncMasterFrame) * (Px._playbackFrames - this._playbackSyncMasterPlayed) < 0, cx = xx;
              vx = vx || Px._playbackJumped, this._playbackSyncMasterPlayed = Px._playbackFrames, this._playbackSyncMasterFrame = gx
            }
          } else fx = Fx > 0 && px > gx || Fx < 0 && px < gx ? zx && 0 !== sx ? gx + Fx % sx : px : zx && 0 !== sx ? px + Fx % sx : gx;
          if (!Nx && (Px > 0 && this.currentFrame > fx || Px < 0 && this.currentFrame < fx) || Nx && wx) {
            this._onLoop();
            for (let xx = 0; xx < kx.length; xx++) kx[xx].onlyOnce || (kx[xx].isDone = !1);
            this._animationState.key = Px > 0 ? 0 : bx.getKeys().length - 1
          }
          if (this._currentFrame = fx, this._animationState.repeatCount = 0 === sx ? 0 : Fx / sx | 0, this._animationState.highLimitValue = ax, this._animationState.offsetValue = Ux, this._playbackFrom = px, this._playbackTo = gx, this._playbackJumped = vx, this._playbackSyncRoot = lx, lx) Ix = cx;
          else if (zx) Ix = Nx ? fx === px && Fx === gx ? sx : fx - px : Fx;
          else {
            const xx = 0 !== sx ? Math.floor(this._playbackFrames / sx) : 0;
            Ix = (fx === gx ? xx + 1 : xx) * sx
          }
          this._playbackFrames = Ix, this._playbackProgress = this._animationState.lP === Lx.c.ANIMATIONLOOPMODE_CONSTANT && this._animationState.repeatCount > 0 ? sx : Ix
        }
        const ax = bx._interpolate(fx, this._animationState);
        if (this.setValue(ax, Ux), kx.length)
          for (let wx = 0; wx < kx.length; wx++)
            if (sx >= 0 && fx >= kx[wx].frame && kx[wx].frame >= px || sx < 0 && fx <= kx[wx].frame && kx[wx].frame <= px) {
              const xx = kx[wx];
              xx.isDone || (xx.onlyOnce && (kx.splice(wx, 1), wx--), xx.isDone = !0, xx.action(fx))
            } return zx || (this._stopped = !0), zx
      }
    }
    var Cx = gx(44025);
    class Hx {
      get syncRoot() {
        return this._syncRoot
      }
      get masterFrame() {
        return 0 === this._runtimeAnimations.length ? 0 : this._runtimeAnimations[0].currentFrame
      }
      get weight() {
        return this._weight
      }
      set weight(xx) {
        this._weight = -1 !== xx ? Math.min(Math.max(xx, 0), 1) : -1
      }
      get speedRatio() {
        return this._speedRatio
      }
      set speedRatio(xx) {
        for (let px = 0; px < this._runtimeAnimations.length; px++) {
          this._runtimeAnimations[px]._prepareForSpeedRatioChange(xx)
        }
        this._speedRatio = xx, null !== this._goToFrame && this.goToFrame(this._goToFrame)
      }
      get elapsedTime() {
        return null === this._localDelayOffset ? 0 : this._scene._animationTime - this._localDelayOffset
      }
      constructor(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 100,
          Ux = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          bx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          Fx = arguments.length > 6 ? arguments[6] : void 0,
          fx = arguments.length > 7 ? arguments[7] : void 0,
          zx = arguments.length > 8 ? arguments[8] : void 0,
          kx = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          sx = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0;
        this.target = px, this.fromFrame = gx, this.toFrame = Zx, this.loopAnimation = Ux, this.onAnimationEnd = Fx, this.onAnimationLoop = zx, this.isAdditive = kx, this.playOrder = sx, this._localDelayOffset = null, this._pausedDelay = null, this._manualJumpDelay = null, this._runtimeAnimations = new Array, this.Cs = !1, this._speedRatio = 1, this._weight = -1, this._previousWeight = -1, this._syncRoot = null, this._frameToSyncFromJump = null, this._goToFrame = null, this.disposeOnEnd = !0, this.animationStarted = !1, this.onAnimationEndObservable = new Px.d, this.onAnimationLoopObservable = new Px.d, this._scene = xx, fx && this.appendAnimations(px, fx), this._speedRatio = bx, xx._activeAnimatables.push(this)
      }
      syncWith(xx) {
        if (this._syncRoot = xx, xx) {
          const xx = this._scene._activeAnimatables.indexOf(this);
          xx > -1 && (this._scene._activeAnimatables.splice(xx, 1), this._scene._activeAnimatables.push(this))
        }
        return this
      }
      getAnimations() {
        return this._runtimeAnimations
      }
      appendAnimations(xx, px) {
        for (let gx = 0; gx < px.length; gx++) {
          const Zx = px[gx],
            Px = new Tx(xx, Zx, this._scene, this);
          Px._onLoop = () => {
            this.onAnimationLoopObservable.notifyObservers(this), this.onAnimationLoop && this.onAnimationLoop()
          }, this._runtimeAnimations.push(Px)
        }
      }
      getAnimationByTargetProperty(xx) {
        const px = this._runtimeAnimations;
        for (let gx = 0; gx < px.length; gx++)
          if (px[gx].animation.targetProperty === xx) return px[gx].animation;
        return null
      }
      getRuntimeAnimationByTargetProperty(xx) {
        const px = this._runtimeAnimations;
        for (let gx = 0; gx < px.length; gx++)
          if (px[gx].animation.targetProperty === xx) return px[gx];
        return null
      }
      reset() {
        const xx = this._runtimeAnimations;
        for (let px = 0; px < xx.length; px++) xx[px].reset(!0);
        this._localDelayOffset = null, this._pausedDelay = null
      }
      enableBlending(xx) {
        const px = this._runtimeAnimations;
        for (let gx = 0; gx < px.length; gx++) px[gx].animation.enableBlending = !0, px[gx].animation.blendingSpeed = xx
      }
      disableBlending() {
        const xx = this._runtimeAnimations;
        for (let px = 0; px < xx.length; px++) xx[px].animation.enableBlending = !1
      }
      goToFrame(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const gx = this._runtimeAnimations;
        if (gx[0]) {
          const px = gx[0].animation.framePerSecond;
          this._frameToSyncFromJump = this._frameToSyncFromJump ?? gx[0].currentFrame;
          const Zx = 0 === this.speedRatio ? 0 : (xx - this._frameToSyncFromJump) / px * 1e3 / this.speedRatio;
          this._manualJumpDelay = -Zx
        }
        for (let Zx = 0; Zx < gx.length; Zx++) gx[Zx].goToFrame(xx, px ? this._weight : -1);
        this._goToFrame = xx
      }
      get paused() {
        return this.Cs
      }
      pause() {
        this.Cs || (this.Cs = !0)
      }
      restart() {
        this.Cs = !1
      }
      _raiseOnAnimationEnd() {
        this.onAnimationEnd && this.onAnimationEnd(), this.onAnimationEndObservable.notifyObservers(this)
      }
      stop(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Zx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (xx || px) {
          const Px = this._scene._activeAnimatables.indexOf(this);
          if (Px > -1) {
            const Ux = this._runtimeAnimations;
            for (let gx = Ux.length - 1; gx >= 0; gx--) {
              const Zx = Ux[gx];
              xx && Zx.animation.name != xx || (px && !px(Zx.target) || (Zx.dispose(), Ux.splice(gx, 1)))
            }
            0 == Ux.length && (gx || this._scene._activeAnimatables.splice(Px, 1), Zx || this._raiseOnAnimationEnd())
          }
        } else {
          const xx = this._scene._activeAnimatables.indexOf(this);
          if (xx > -1) {
            gx || this._scene._activeAnimatables.splice(xx, 1);
            const px = this._runtimeAnimations;
            for (let xx = 0; xx < px.length; xx++) px[xx].dispose();
            this._runtimeAnimations.length = 0, Zx || this._raiseOnAnimationEnd()
          }
        }
      }
      async waitAsync() {
        return await new Promise((xx => {
          this.onAnimationEndObservable.add((() => {
            xx(this)
          }), void 0, void 0, this, !0)
        }))
      }
      _animate(xx) {
        if (this.Cs) return this.animationStarted = !1, null === this._pausedDelay && (this._pausedDelay = xx), !0;
        if (null === this._localDelayOffset ? (this._localDelayOffset = xx, this._pausedDelay = null) : null !== this._pausedDelay && (this._localDelayOffset += xx - this._pausedDelay, this._pausedDelay = null), null !== this._manualJumpDelay && (this._localDelayOffset += this.speedRatio < 0 ? -this._manualJumpDelay : this._manualJumpDelay, this._manualJumpDelay = null, this._frameToSyncFromJump = null), this._goToFrame = null, !Hx.ProcessPausedAnimatables && 0 === this._weight && 0 === this._previousWeight) return !0;
        this._previousWeight = this._weight;
        let px = !1;
        const gx = this._runtimeAnimations;
        let Zx;
        for (Zx = 0; Zx < gx.length; Zx++) {
          const Px = gx[Zx].animate(xx - this._localDelayOffset, this.fromFrame, this.toFrame, this.loopAnimation, this._speedRatio, this._weight);
          px = px || Px
        }
        if (this.animationStarted = px, !px) {
          if (this.disposeOnEnd)
            for (Zx = this._scene._activeAnimatables.indexOf(this), this._scene._activeAnimatables.splice(Zx, 1), Zx = 0; Zx < gx.length; Zx++) gx[Zx].dispose();
          this._raiseOnAnimationEnd(), this.disposeOnEnd && (this.onAnimationEnd = null, this.onAnimationLoop = null, this.onAnimationLoopObservable.clear(), this.onAnimationEndObservable.clear())
        }
        return px
      }
    }

    function Bx(xx) {
      if (0 === xx.totalWeight && 0 === xx.totalAdditiveWeight) return xx.originalValue;
      let px = 1;
      const gx = Ux.i.rN[0],
        Zx = Ux.i.rN[1],
        Px = Ux.i.Quaternion[0];
      let bx = 0;
      const Fx = xx.animations[0],
        fx = xx.originalValue;
      let zx, kx = !1;
      if (xx.totalWeight < 1) zx = 1 - xx.totalWeight, fx.decompose(Zx, Px, gx);
      else {
        if (bx = 1, px = xx.totalWeight, zx = Fx.weight / px, 1 == zx) {
          if (!xx.totalAdditiveWeight) return Fx.currentValue;
          kx = !0
        }
        Fx.currentValue.decompose(Zx, Px, gx)
      }
      if (!kx) {
        Zx.scaleInPlace(zx), gx.scaleInPlace(zx), Px.scaleInPlace(zx);
        for (let Fx = bx; Fx < xx.animations.length; Fx++) {
          const bx = xx.animations[Fx];
          if (0 === bx.weight) continue;
          zx = bx.weight / px;
          const fx = Ux.i.rN[2],
            kx = Ux.i.rN[3],
            sx = Ux.i.Quaternion[1];
          bx.currentValue.decompose(kx, sx, fx), kx.scaleAndAddToRef(zx, Zx), sx.scaleAndAddToRef(Ux.d.Dot(Px, sx) > 0 ? zx : -zx, Px), fx.scaleAndAddToRef(zx, gx)
        }
        Px.normalize()
      }
      for (let ax = 0; ax < xx.additiveAnimations.length; ax++) {
        const px = xx.additiveAnimations[ax];
        if (0 === px.weight) continue;
        const bx = Ux.i.rN[2],
          Fx = Ux.i.rN[3],
          fx = Ux.i.Quaternion[1];
        px.currentValue.decompose(Fx, fx, bx), Fx.multiplyToRef(Zx, Fx), Ux.o.LerpToRef(Zx, Fx, px.weight, Zx), Px.multiplyToRef(fx, fx), Ux.d.SlerpToRef(Px, fx, px.weight, Px), bx.scaleAndAddToRef(px.weight, gx)
      }
      const sx = Fx ? Fx._animationState.workValue : Ux.i.Matrix[0].clone();
      return Ux.b.ComposeToRef(Zx, Px, gx, sx), sx
    }

    function ex(xx, px) {
      if (0 === xx.totalWeight && 0 === xx.totalAdditiveWeight) return px;
      const gx = xx.animations[0],
        Zx = xx.originalValue;
      let Px = px;
      if (0 === xx.totalWeight && xx.totalAdditiveWeight > 0) Px.iJ(Zx);
      else if (1 === xx.animations.length) {
        if (Ux.d.SlerpToRef(Zx, gx.currentValue, Math.min(1, xx.totalWeight), Px), 0 === xx.totalAdditiveWeight) return Px
      } else if (xx.animations.length > 1) {
        let gx, bx, Fx = 1;
        if (xx.totalWeight < 1) {
          const px = 1 - xx.totalWeight;
          gx = [], bx = [], gx.push(Zx), bx.push(px)
        } else {
          if (2 === xx.animations.length && (Ux.d.SlerpToRef(xx.animations[0].currentValue, xx.animations[1].currentValue, xx.animations[1].weight / xx.totalWeight, px), 0 === xx.totalAdditiveWeight)) return px;
          gx = [], bx = [], Fx = xx.totalWeight
        }
        for (let px = 0; px < xx.animations.length; px++) {
          const Zx = xx.animations[px];
          gx.push(Zx.currentValue), bx.push(Zx.weight / Fx)
        }
        let fx = 0;
        for (let xx = 0; xx < gx.length;) xx ? (fx += bx[xx], Ux.d.SlerpToRef(Px, gx[xx], bx[xx] / fx, Px), xx++) : (Ux.d.SlerpToRef(gx[xx], gx[xx + 1], bx[xx + 1] / (bx[xx] + bx[xx + 1]), px), Px = px, fx = bx[xx] + bx[xx + 1], xx += 2)
      }
      for (let bx = 0; bx < xx.additiveAnimations.length; bx++) {
        const px = xx.additiveAnimations[bx];
        0 !== px.weight && (Px.multiplyToRef(px.currentValue, Ux.i.Quaternion[0]), Ux.d.SlerpToRef(Px, Ux.i.Quaternion[0], px.weight, Px))
      }
      return Px
    }

    function Xx(xx, px) {
      px && (px.prototype.copyAnimationRange = function(xx, px, gx) {
        let Zx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        0 === this.animations.length && (this.animations.push(new Lx.c(this.name, "_matrix", xx.animations[0].framePerSecond, Lx.c.ANIMATIONTYPE_MATRIX, 0)), this.animations[0].setKeys([]));
        const Ux = xx.animations[0].getRange(px);
        if (!Ux) return !1;
        const bx = Ux.from,
          Fx = Ux.to,
          fx = xx.animations[0].getKeys(),
          zx = xx.length,
          kx = xx.getParent(),
          sx = this.getParent(),
          ax = Zx && kx && zx && this.length && zx !== this.length,
          wx = ax && sx && kx ? sx.length / kx.length : 1,
          Nx = Zx && !sx && Px && (1 !== Px.x || 1 !== Px.y || 1 !== Px.z),
          lx = this.animations[0].getKeys();
        let Ix, cx, vx;
        for (let dx = 0, Yx = fx.length; dx < Yx; dx++) Ix = fx[dx], Ix.frame >= bx && Ix.frame <= Fx && (Zx ? (vx = Ix.value.clone(), ax ? (cx = vx.getTranslation(), vx.setTranslation(cx.scaleInPlace(wx))) : Nx && Px ? (cx = vx.getTranslation(), vx.setTranslation(cx.multiplyInPlace(Px))) : vx = Ix.value) : vx = Ix.value, lx.push({
          frame: Ix.frame + gx,
          value: vx
        }));
        return this.animations[0].createRange(px, bx + gx, Fx + gx), !0
      }), xx && (xx.prototype._animate = function(xx) {
        const px = this._animationWrites,
          gx = this._animationWriteCount;
        let Zx = 0;
        for (let Ux = this._animationStepWriteCount; Ux < gx; Ux++) {
          const xx = px[Ux];
          xx.CI && -1 === xx.weight || (xx.CI = !0, px[Ux] = px[Zx], px[Zx] = xx, Zx++)
        }
        for (let Ux = Zx; Ux < gx; Ux++) {
          const xx = px[Ux];
          xx.runtimeAnimation = null, xx.target = null
        }
        if (this._animationWriteCount = Zx, this._animationStepWriteCount = 0, this._animationStepEvaluated = !1, !this.animationsEnabled) return;
        const Px = Cx.d.Now;
        if (!this._animationTimeLast) {
          if (this._pendingData.length > 0) return;
          this._animationTimeLast = Px
        }
        this.deltaTime = void 0 !== xx ? xx : this.useConstantAnimationDeltaTime ? 16 : (Px - this._animationTimeLast) * this.animationTimeScale, this._animationTimeLast = Px;
        const bx = this._activeAnimatables;
        if (0 === bx.length) return;
        this._animationTime += this.deltaTime;
        const Fx = this._animationTime;
        this._animationStepEvaluated = !0;
        for (let Ux = 0; Ux < bx.length; Ux++) {
          const xx = bx[Ux];
          !xx._animate(Fx) && xx.disposeOnEnd && Ux--
        }! function(xx) {
          if (xx._registeredForLateAnimationBindings.length) {
            for (let px = 0; px < xx._registeredForLateAnimationBindings.length; px++) {
              const gx = xx._registeredForLateAnimationBindings.data[px];
              for (const xx in gx._lateAnimationHolders) {
                const px = gx._lateAnimationHolders[xx],
                  Zx = px.animations[0],
                  Px = px.originalValue;
                if (void 0 === Px || null === Px) continue;
                const bx = Lx.c.AllowMatrixDecomposeForInterpolation && Px.m;
                let Fx = gx[xx];
                if (bx) Fx = Bx(px);
                else if (void 0 !== Px.w) Fx = ex(px, Fx || Ux.d.Identity());
                else {
                  let xx = 0,
                    gx = 1;
                  const Ux = Zx && Zx._animationState.lP === Lx.c.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT;
                  if (px.totalWeight < 1) Fx = Ux ? Px.clone ? Px.clone() : Px : Zx && Px.scale ? Px.scale(1 - px.totalWeight) : Zx ? Px * (1 - px.totalWeight) : Px.clone ? Px.clone() : Px;
                  else if (Zx) {
                    gx = px.totalWeight;
                    const bx = Zx.weight / gx;
                    Fx = 1 !== bx ? Zx.currentValue.scale ? Zx.currentValue.scale(bx) : Zx.currentValue * bx : (px.animations.length > 1 || px.additiveAnimations.length > 0) && Zx.currentValue.clone ? Zx.currentValue.clone() : Zx.currentValue, Ux && (Fx.addToRef ? Fx.addToRef(Px, Fx) : Fx += Px), xx = 1
                  }
                  for (let Zx = xx; Zx < px.animations.length; Zx++) {
                    const xx = px.animations[Zx],
                      Px = xx.weight / gx;
                    Px && (xx.currentValue.scaleAndAddToRef ? xx.currentValue.scaleAndAddToRef(Px, Fx) : Fx += xx.currentValue * Px)
                  }
                  for (let Zx = 0; Zx < px.additiveAnimations.length; Zx++) {
                    const xx = px.additiveAnimations[Zx],
                      gx = xx.weight;
                    gx && (xx.currentValue.scaleAndAddToRef ? xx.currentValue.scaleAndAddToRef(gx, Fx) : Fx += xx.currentValue * gx)
                  }
                }
                gx[xx] = Fx
              }
              gx._lateAnimationHolders = {}
            }
            xx._registeredForLateAnimationBindings.reset()
          }
        }(this), this._animationStepWriteCount = this._animationWriteCount
      }, xx.prototype.sortActiveAnimatables = function() {
        this._activeAnimatables.sort(((xx, px) => xx.playOrder - px.playOrder))
      }, xx.prototype.beginWeightedAnimation = function(xx, px, gx) {
        let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          Px = arguments.length > 4 ? arguments[4] : void 0,
          Ux = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          bx = arguments.length > 6 ? arguments[6] : void 0,
          Fx = arguments.length > 7 ? arguments[7] : void 0,
          fx = arguments.length > 8 ? arguments[8] : void 0,
          zx = arguments.length > 9 ? arguments[9] : void 0,
          kx = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const sx = this.beginAnimation(xx, px, gx, Px, Ux, bx, Fx, !1, fx, zx, kx);
        return sx.weight = Zx, sx
      }, xx.prototype.beginAnimation = function(xx, px, gx, Zx) {
        let Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
          Ux = arguments.length > 5 ? arguments[5] : void 0,
          bx = arguments.length > 6 ? arguments[6] : void 0,
          Fx = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          fx = arguments.length > 8 ? arguments[8] : void 0,
          zx = arguments.length > 9 ? arguments[9] : void 0,
          kx = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        if (Px < 0) {
          const xx = px;
          px = gx, gx = xx, Px = -Px
        }
        px > gx && (Px = -Px), Fx && this.stopAnimation(xx, void 0, fx), bx || (bx = new Hx(this, xx, px, gx, Zx, Px, Ux, void 0, zx, kx));
        const sx = !fx || fx(xx);
        if (xx.animations && sx && bx.appendAnimations(xx, xx.animations), xx.getAnimatables) {
          const kx = xx.getAnimatables();
          for (let xx = 0; xx < kx.length; xx++) this.beginAnimation(kx[xx], px, gx, Zx, Px, Ux, bx, Fx, fx, zx)
        }
        return bx.reset(), bx
      }, xx.prototype.beginHierarchyAnimation = function(xx, px, gx, Zx, Px) {
        let Ux = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          bx = arguments.length > 6 ? arguments[6] : void 0,
          Fx = arguments.length > 7 ? arguments[7] : void 0,
          fx = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          zx = arguments.length > 9 ? arguments[9] : void 0,
          kx = arguments.length > 11 && void 0 !== arguments[11] && arguments[11];
        const sx = xx.getDescendants(px),
          ax = [];
        ax.push(this.beginAnimation(xx, gx, Zx, Px, Ux, bx, Fx, fx, zx, void 0, kx));
        for (const wx of sx) ax.push(this.beginAnimation(wx, gx, Zx, Px, Ux, bx, Fx, fx, zx, void 0, kx));
        return ax
      }, xx.prototype.beginDirectAnimation = function(xx, px, gx, Zx, Px) {
        let Ux = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1;
        if (Ux < 0) {
          const xx = gx;
          gx = Zx, Zx = xx, Ux = -Ux
        }
        gx > Zx && (Ux = -Ux);
        return new Hx(this, xx, gx, Zx, Px, Ux, arguments.length > 6 ? arguments[6] : void 0, px, arguments.length > 7 ? arguments[7] : void 0, arguments.length > 8 && void 0 !== arguments[8] && arguments[8])
      }, xx.prototype.beginDirectHierarchyAnimation = function(xx, px, gx, Zx, Px, Ux, bx, Fx, fx) {
        let zx = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
        const kx = xx.getDescendants(px),
          sx = [];
        sx.push(this.beginDirectAnimation(xx, gx, Zx, Px, Ux, bx, Fx, fx, zx));
        for (const ax of kx) sx.push(this.beginDirectAnimation(ax, gx, Zx, Px, Ux, bx, Fx, fx, zx));
        return sx
      }, xx.prototype.getAnimatableByTarget = function(xx) {
        for (let px = 0; px < this._activeAnimatables.length; px++)
          if (this._activeAnimatables[px].target === xx) return this._activeAnimatables[px];
        return null
      }, xx.prototype.getAllAnimatablesByTarget = function(xx) {
        const px = [];
        for (let gx = 0; gx < this._activeAnimatables.length; gx++) this._activeAnimatables[gx].target === xx && px.push(this._activeAnimatables[gx]);
        return px
      }, xx.prototype.stopAnimation = function(xx, px, gx) {
        const Zx = this.getAllAnimatablesByTarget(xx);
        for (const Px of Zx) Px.stop(px, gx)
      }, xx.prototype.stopAllAnimations = function() {
        if (this._activeAnimatables) {
          for (let xx = 0; xx < this._activeAnimatables.length; xx++) this._activeAnimatables[xx].stop(void 0, void 0, !0);
          this._activeAnimatables.length = 0
        }
        for (const xx of this.animationGroups) xx.stop()
      })
    }
    Hx.ProcessPausedAnimatables = !1;
    var yx, Dx = gx(40677),
      Jx = gx(44328),
      Qx = gx(44002);
    class Kx extends Jx.b {
      get _matrix() {
        return this._compose(), this._localMatrix
      }
      set _matrix(xx) {
        (xx.updateFlag !== this._localMatrix.updateFlag || this._needToCompose) && (this._needToCompose = !1, this._localMatrix.iJ(xx), this._markAsDirtyAndDecompose())
      }
      constructor(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          bx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          Fx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        super(xx, px.pG(), !1), this.name = xx, this.children = [], this.animations = [], this._index = null, this._scalingDeterminant = 1, this._needToDecompose = !0, this._needToCompose = !1, this._linkedTransformNode = null, this._waitingTransformNodeId = null, this._waitingTransformNodeUniqueId = null, this._skeleton = px, this._localMatrix = Zx?.clone() ?? Ux.b.Identity(), this._restMatrix = Px ?? this._localMatrix.clone(), this._bindMatrix = bx ?? this._localMatrix.clone(), this._index = Fx, this._absoluteMatrix = new Ux.b, this._absoluteBindMatrix = new Ux.b, this._absoluteInverseBindMatrix = new Ux.b, this._finalMatrix = new Ux.b, px.bones.push(this), this.setParent(gx, !1), this._updateAbsoluteBindMatrices()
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
      set parent(xx) {
        this.setParent(xx)
      }
      setParent(xx) {
        let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (this.parent !== xx) {
          if (this.parent) {
            const xx = this.parent.children.indexOf(this); - 1 !== xx && this.parent.children.splice(xx, 1)
          }
          this._parentNode = xx, this.parent && this.parent.children.push(this), px && this._updateAbsoluteBindMatrices(), this.KPx()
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
      setRestMatrix(xx) {
        this._restMatrix.iJ(xx)
      }
      setRestPose(xx) {
        this.setRestMatrix(xx)
      }
      getBindPose() {
        return this.getBindMatrix()
      }
      setBindMatrix(xx) {
        this.Dgx(xx)
      }
      setBindPose(xx) {
        this.setBindMatrix(xx)
      }
      getFinalMatrix() {
        return this._finalMatrix
      }
      getWorldMatrix() {
        return this.getFinalMatrix()
      }
      returnToRest() {
        if (this._linkedTransformNode) {
          const xx = Ux.i.rN[0],
            px = Ux.i.Quaternion[0],
            gx = Ux.i.rN[1];
          this.getRestMatrix().decompose(xx, px, gx), this._linkedTransformNode.position.iJ(gx), this._linkedTransformNode.rotationQuaternion = this._linkedTransformNode.rotationQuaternion ?? Ux.d.Identity(), this._linkedTransformNode.rotationQuaternion.iJ(px), this._linkedTransformNode.os.iJ(xx)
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
      linkTransformNode(xx) {
        this._linkedTransformNode && this._skeleton._numBonesWithLinkedTransformNode--, this._linkedTransformNode = xx, this._linkedTransformNode && this._skeleton._numBonesWithLinkedTransformNode++
      }
      getTransformNode() {
        return this._linkedTransformNode
      }
      get position() {
        return this._decompose(), this.AZx
      }
      set position(xx) {
        this._decompose(), this.AZx.iJ(xx), this._markAsDirtyAndCompose()
      }
      get rotation() {
        return this.getRotation()
      }
      set rotation(xx) {
        this.setRotation(xx)
      }
      get rotationQuaternion() {
        return this._decompose(), this._localRotation
      }
      set rotationQuaternion(xx) {
        this.setRotationQuaternion(xx)
      }
      get os() {
        return this.getScale()
      }
      set os(xx) {
        this.setScale(xx)
      }
      get animationPropertiesOverride() {
        return this._skeleton.animationPropertiesOverride
      }
      _decompose() {
        this._needToDecompose && (this._needToDecompose = !1, this._localScaling || (this._localScaling = Ux.o.Zero(), this._localRotation = Ux.d.Zero(), this.AZx = Ux.o.Zero()), this._localMatrix.decompose(this._localScaling, this._localRotation, this.AZx))
      }
      _compose() {
        this._needToCompose && (this._localScaling ? (this._needToCompose = !1, Ux.b.ComposeToRef(this._localScaling, this._localRotation, this.AZx, this._localMatrix)) : this._needToCompose = !1)
      }
      Dgx(xx) {
        let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          gx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._bindMatrix.iJ(xx), px && this._updateAbsoluteBindMatrices(), gx ? this._matrix = xx : this.KPx()
      }
      _updateAbsoluteBindMatrices(xx) {
        let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (xx || (xx = this._bindMatrix), this.parent ? xx.multiplyToRef(this.parent._absoluteBindMatrix, this._absoluteBindMatrix) : this._absoluteBindMatrix.iJ(xx), this._absoluteBindMatrix.invertToRef(this._absoluteInverseBindMatrix), px)
          for (let gx = 0; gx < this.children.length; gx++) this.children[gx]._updateAbsoluteBindMatrices();
        this._scalingDeterminant = this._absoluteBindMatrix.determinant() < 0 ? -1 : 1
      }
      KPx() {
        return this._currentRenderId++, this._childUpdateId++, this._skeleton._markAsDirty(), this
      }
      _markAsDirtyAndCompose() {
        this.KPx(), this._needToCompose = !0
      }
      _markAsDirtyAndDecompose() {
        this.KPx(), this._needToDecompose = !0
      }
      _updatePosition(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          gx = arguments.length > 2 ? arguments[2] : void 0,
          Zx = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const Px = this.getLocalMatrix();
        if (0 == px) Zx ? (Px.addAtIndex(12, xx.x), Px.addAtIndex(13, xx.y), Px.addAtIndex(14, xx.z)) : Px.setTranslationFromFloats(xx.x, xx.y, xx.z);
        else {
          const px = Kx._TmpMats[0],
            bx = Kx._TmpVecs[0];
          this.parent ? (px.iJ(this.parent.getAbsoluteMatrix()), gx && px.multiplyToRef(gx.getWorldMatrix(), px)) : Ux.b.IdentityToRef(px), Zx && px.setTranslationFromFloats(0, 0, 0), px.invert(), Ux.o.TransformCoordinatesToRef(xx, px, bx), Zx ? (Px.addAtIndex(12, bx.x), Px.addAtIndex(13, bx.y), Px.addAtIndex(14, bx.z)) : Px.setTranslationFromFloats(bx.x, bx.y, bx.z)
        }
        this._markAsDirtyAndDecompose()
      }
      translate(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          gx = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(xx, px, gx, !0)
      }
      setPosition(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          gx = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(xx, px, gx, !1)
      }
      setAbsolutePosition(xx, px) {
        this.setPosition(xx, 1, px)
      }
      scale(xx, px, gx) {
        let Zx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const Px = this.getLocalMatrix(),
          bx = Kx._TmpMats[0];
        Ux.b.ScalingToRef(xx, px, gx, bx), bx.multiplyToRef(Px, Px), bx.invert();
        for (const Ux of this.children) {
          const Zx = Ux.getLocalMatrix();
          Zx.multiplyToRef(bx, Zx), Zx.multiplyAtIndex(12, xx), Zx.multiplyAtIndex(13, px), Zx.multiplyAtIndex(14, gx), Ux._markAsDirtyAndDecompose()
        }
        if (this._markAsDirtyAndDecompose(), Zx)
          for (const Ux of this.children) Ux.scale(xx, px, gx, Zx)
      }
      setScale(xx) {
        this._decompose(), this._localScaling.iJ(xx), this._markAsDirtyAndCompose()
      }
      getScale() {
        return this._decompose(), this._localScaling
      }
      getScaleToRef(xx) {
        this._decompose(), xx.iJ(this._localScaling)
      }
      setYawPitchRoll(xx, px, gx) {
        let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Px = arguments.length > 4 ? arguments[4] : void 0;
        if (0 === Zx) {
          const bx = Kx._TmpQuat;
          return Ux.d.RotationYawPitchRollToRef(xx, px, gx, bx), void this.setRotationQuaternion(bx, Zx, Px)
        }
        const bx = Kx._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(bx, Px)) return;
        const Fx = Kx._TmpMats[1];
        Ux.b.RotationYawPitchRollToRef(xx, px, gx, Fx), bx.multiplyToRef(Fx, Fx), this._rotateWithMatrix(Fx, Zx, Px)
      }
      rotate(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Zx = arguments.length > 3 ? arguments[3] : void 0;
        const Px = Kx._TmpMats[0];
        Px.setTranslationFromFloats(0, 0, 0), Ux.b.RotationAxisToRef(xx, px, Px), this._rotateWithMatrix(Px, gx, Zx)
      }
      setAxisAngle(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Zx = arguments.length > 3 ? arguments[3] : void 0;
        if (0 === gx) {
          const Px = Kx._TmpQuat;
          return Ux.d.RotationAxisToRef(xx, px, Px), void this.setRotationQuaternion(Px, gx, Zx)
        }
        const Px = Kx._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(Px, Zx)) return;
        const bx = Kx._TmpMats[1];
        Ux.b.RotationAxisToRef(xx, px, bx), Px.multiplyToRef(bx, bx), this._rotateWithMatrix(bx, gx, Zx)
      }
      setRotation(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          gx = arguments.length > 2 ? arguments[2] : void 0;
        this.setYawPitchRoll(xx.y, xx.x, xx.z, px, gx)
      }
      setRotationQuaternion(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          gx = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === px) return this._decompose(), this._localRotation.iJ(xx), void this._markAsDirtyAndCompose();
        const Zx = Kx._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(Zx, gx)) return;
        const Px = Kx._TmpMats[1];
        Ux.b.FromQuaternionToRef(xx, Px), Zx.multiplyToRef(Px, Px), this._rotateWithMatrix(Px, px, gx)
      }
      setRotationMatrix(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          gx = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === px) {
          const Zx = Kx._TmpQuat;
          return Ux.d.FromRotationMatrixToRef(xx, Zx), void this.setRotationQuaternion(Zx, px, gx)
        }
        const Zx = Kx._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(Zx, gx)) return;
        const Px = Kx._TmpMats[1];
        Px.iJ(xx), Zx.multiplyToRef(xx, Px), this._rotateWithMatrix(Px, px, gx)
      }
      _rotateWithMatrix(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          gx = arguments.length > 2 ? arguments[2] : void 0;
        const Zx = this.getLocalMatrix(),
          Px = Zx.m[12],
          Ux = Zx.m[13],
          bx = Zx.m[14],
          Fx = this.getParent(),
          fx = Kx._TmpMats[3],
          zx = Kx._TmpMats[4];
        Fx && 1 == px ? (gx ? (fx.iJ(gx.getWorldMatrix()), Fx.getAbsoluteMatrix().multiplyToRef(fx, fx)) : fx.iJ(Fx.getAbsoluteMatrix()), zx.iJ(fx), zx.invert(), Zx.multiplyToRef(fx, Zx), Zx.multiplyToRef(xx, Zx), Zx.multiplyToRef(zx, Zx)) : 1 == px && gx ? (fx.iJ(gx.getWorldMatrix()), zx.iJ(fx), zx.invert(), Zx.multiplyToRef(fx, Zx), Zx.multiplyToRef(xx, Zx), Zx.multiplyToRef(zx, Zx)) : Zx.multiplyToRef(xx, Zx), Zx.setTranslationFromFloats(Px, Ux, bx), this._markAsDirtyAndDecompose()
      }
      _getAbsoluteInverseMatrixUnscaledToRef(xx, px) {
        const gx = Kx._TmpMats[2];
        return xx.iJ(this.getAbsoluteMatrix()), px ? (xx.multiplyToRef(px.getWorldMatrix(), xx), Ux.b.ScalingToRef(px.os.x, px.os.y, px.os.z, gx)) : Ux.b.IdentityToRef(gx), xx.invert(), !isNaN(xx.m[0]) && (gx.multiplyAtIndex(0, this._scalingDeterminant), xx.multiplyToRef(gx, xx), !0)
      }
      Qq() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const gx = Ux.o.Zero();
        return this.getPositionToRef(xx, px, gx), gx
      }
      getPositionToRef() {
        let xx = arguments.length > 1 ? arguments[1] : void 0,
          px = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) {
          const xx = this.getLocalMatrix();
          px.x = xx.m[12], px.y = xx.m[13], px.z = xx.m[14]
        } else {
          const gx = Kx._TmpMats[0].iJ(this.getAbsoluteMatrix());
          xx && gx.multiplyToRef(xx.getWorldMatrix(), gx), px.x = gx.m[12], px.y = gx.m[13], px.z = gx.m[14]
        }
      }
      getAbsolutePosition() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        const px = Ux.o.Zero();
        return this.getPositionToRef(1, xx, px), px
      }
      getAbsolutePositionToRef(xx, px) {
        this.getPositionToRef(1, xx, px)
      }
      computeAbsoluteMatrices() {
        if (this._compose(), this.parent) this._localMatrix.multiplyToRef(this.parent._absoluteMatrix, this._absoluteMatrix);
        else {
          this._absoluteMatrix.iJ(this._localMatrix);
          const xx = this._skeleton.getPoseMatrix();
          xx && this._absoluteMatrix.multiplyToRef(xx, this._absoluteMatrix)
        }
        const xx = this.children,
          px = xx.length;
        for (let gx = 0; gx < px; gx++) xx[gx].computeAbsoluteMatrices()
      }
      computeAbsoluteTransforms() {
        this.computeAbsoluteMatrices()
      }
      jxx(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const gx = Ux.o.Zero();
        return this.getDirectionToRef(xx, px, gx), gx
      }
      getDirectionToRef(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          gx = arguments.length > 2 ? arguments[2] : void 0;
        const Zx = Kx._TmpMats[0].iJ(this.getAbsoluteMatrix());
        px && Zx.multiplyToRef(px.getWorldMatrix(), Zx), Ux.o.TransformNormalToRef(xx, Zx, gx), gx.normalize()
      }
      getRotation() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const gx = Ux.o.Zero();
        return this.getRotationToRef(xx, px, gx), gx
      }
      getRotationToRef() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          gx = arguments.length > 2 ? arguments[2] : void 0;
        const Zx = Kx._TmpQuat;
        this.getRotationQuaternionToRef(xx, px, Zx), Zx.toEulerAnglesToRef(gx)
      }
      getRotationQuaternion() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const gx = Ux.d.Identity();
        return this.getRotationQuaternionToRef(xx, px, gx), gx
      }
      getRotationQuaternionToRef() {
        let xx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          px = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this._decompose(), px.iJ(this._localRotation);
        else {
          const gx = Kx._TmpMats[0],
            Zx = this.getAbsoluteMatrix();
          xx ? Zx.multiplyToRef(xx.getWorldMatrix(), gx) : gx.iJ(Zx), gx.multiplyAtIndex(0, this._scalingDeterminant), gx.multiplyAtIndex(1, this._scalingDeterminant), gx.multiplyAtIndex(2, this._scalingDeterminant), gx.decompose(void 0, px, void 0)
        }
      }
      getRotationMatrix() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          px = arguments.length > 1 ? arguments[1] : void 0;
        const gx = Ux.b.Identity();
        return this.getRotationMatrixToRef(xx, px, gx), gx
      }
      getRotationMatrixToRef() {
        let xx = arguments.length > 1 ? arguments[1] : void 0,
          px = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this.getLocalMatrix().getRotationMatrixToRef(px);
        else {
          const gx = Kx._TmpMats[0],
            Zx = this.getAbsoluteMatrix();
          xx ? Zx.multiplyToRef(xx.getWorldMatrix(), gx) : gx.iJ(Zx), gx.multiplyAtIndex(0, this._scalingDeterminant), gx.multiplyAtIndex(1, this._scalingDeterminant), gx.multiplyAtIndex(2, this._scalingDeterminant), gx.getRotationMatrixToRef(px)
        }
      }
      getAbsolutePositionFromLocal(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const gx = Ux.o.Zero();
        return this.getAbsolutePositionFromLocalToRef(xx, px, gx), gx
      }
      getAbsolutePositionFromLocalToRef(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          gx = arguments.length > 2 ? arguments[2] : void 0;
        const Zx = Kx._TmpMats[0].iJ(this.getAbsoluteMatrix());
        px && Zx.multiplyToRef(px.getWorldMatrix(), Zx), Ux.o.TransformCoordinatesToRef(xx, Zx, gx)
      }
      getLocalPositionFromAbsolute(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const gx = Ux.o.Zero();
        return this.getLocalPositionFromAbsoluteToRef(xx, px, gx), gx
      }
      getLocalPositionFromAbsoluteToRef(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          gx = arguments.length > 2 ? arguments[2] : void 0;
        const Zx = Kx._TmpMats[0].iJ(this.getAbsoluteMatrix());
        px && Zx.multiplyToRef(px.getWorldMatrix(), Zx), Zx.invert(), Ux.o.TransformCoordinatesToRef(xx, Zx, gx)
      }
      setCurrentPoseAsRest() {
        this.setRestMatrix(this.getLocalMatrix())
      }
      dispose() {
        this._linkedTransformNode = null;
        const xx = this._skeleton.bones.indexOf(this);
        if (-1 !== xx && this._skeleton.bones.splice(xx, 1), this._parentNode && this._parentNode.children) {
          const xx = this._parentNode.children,
            px = xx.indexOf(this); - 1 !== px && xx.splice(px, 1)
        }
        super.dispose()
      }
    }
    Kx._TmpVecs = (0, Dx.d)(2, Ux.o.Zero), Kx._TmpQuat = Ux.d.Identity(), Kx._TmpMats = (0, Dx.d)(5, Ux.b.Identity), (yx = Kx.prototype).copyAnimationRange ?? (yx.copyAnimationRange = (0, Qx.l)("Bone", "copyAnimationRange"));
    var Wx = gx(44208);
    let tx = !1;
    var Ox = gx(44079),
      Vx = gx(44422),
      Mx = gx(44437),
      Gx = gx(44430),
      Sx = gx(44243);

    function ux(xx, px) {
      const gx = (0, wx.RandomRange)(0, 1);
      kx.c.LerpToRef(px.color1, px.color2, gx, xx.color)
    }

    function ix(xx, px) {
      px.colorDead.subtractToRef(xx.color, px._colorDiff), px._colorDiff.scaleToRef(1 / xx.lifeTime, xx.colorStep)
    }

    function rx(xx, px) {
      xx._properties.currentColorGradient = px._colorGradients[0], xx._properties.currentColorGradient.getColorToRef(xx.color), xx._properties.currentColor1.iJ(xx.color), px._colorGradients.length > 1 ? px._colorGradients[1].getColorToRef(xx._properties.currentColor2) : xx._properties.currentColor2.iJ(xx.color)
    }

    function mx(xx, px) {
      const gx = px._colorGradients;
      Zx.i.GetCurrentGradient(px._ratio, gx, ((px, gx, Zx) => {
        px !== xx._properties.currentColorGradient && (xx._properties.currentColor1.iJ(xx._properties.currentColor2), gx.getColorToRef(xx._properties.currentColor2), xx._properties.currentColorGradient = px), kx.c.LerpToRef(xx._properties.currentColor1, xx._properties.currentColor2, Zx, xx.color), xx.color.a < 0 && (xx.color.a = 0)
      }))
    }

    function Ex(xx, px) {
      xx.colorStep.scaleToRef(px._scaledUpdateSpeed, px._scaledColorStep), xx.color.addInPlace(px._scaledColorStep), xx.color.a < 0 && (xx.color.a = 0)
    }

    function jx(xx, px) {
      Zx.i.GetCurrentGradient(px._ratio, px._angularSpeedGradients, ((px, gx, Zx) => {
        px !== xx._properties.currentAngularSpeedGradient && (xx._properties.currentAngularSpeed1 = xx._properties.currentAngularSpeed2, xx._properties.currentAngularSpeed2 = gx.getFactor(), xx._properties.currentAngularSpeedGradient = px), xx.angularSpeed = (0, wx.Lerp)(xx._properties.currentAngularSpeed1, xx._properties.currentAngularSpeed2, Zx)
      }))
    }

    function Rx(xx, px) {
      xx.angle += xx.angularSpeed * px._scaledUpdateSpeed
    }

    function Ax(xx, px) {
      px.particleEmitterType.startDirectionFunction(px._emitterWorldMatrix, xx.direction, xx, px.isLocal, px._emitterInverseWorldMatrix)
    }

    function xp(xx, px) {
      px.startDirectionFunction(px._emitterWorldMatrix, xx.direction, xx, px.isLocal)
    }

    function pp(xx, px) {
      xx._properties.currentVelocityGradient = px._velocityGradients[0], xx._properties.currentVelocity1 = xx._properties.currentVelocityGradient.getFactor(), px._velocityGradients.length > 1 ? xx._properties.currentVelocity2 = px._velocityGradients[1].getFactor() : xx._properties.currentVelocity2 = xx._properties.currentVelocity1
    }

    function gp(xx, px) {
      xx._properties.currentLimitVelocityGradient = px._limitVelocityGradients[0], xx._properties.currentLimitVelocity1 = xx._properties.currentLimitVelocityGradient.getFactor(), px._limitVelocityGradients.length > 1 ? xx._properties.currentLimitVelocity2 = px._limitVelocityGradients[1].getFactor() : xx._properties.currentLimitVelocity2 = xx._properties.currentLimitVelocity1
    }

    function Zp(xx, px) {
      Zx.i.GetCurrentGradient(px._ratio, px._velocityGradients, ((px, gx, Zx) => {
        px !== xx._properties.currentVelocityGradient && (xx._properties.currentVelocity1 = xx._properties.currentVelocity2, xx._properties.currentVelocity2 = gx.getFactor(), xx._properties.currentVelocityGradient = px), xx._properties.directionScale *= (0, wx.Lerp)(xx._properties.currentVelocity1, xx._properties.currentVelocity2, Zx)
      }))
    }

    function Pp(xx, px) {
      Zx.i.GetCurrentGradient(px._ratio, px._limitVelocityGradients, ((gx, Zx, Px) => {
        gx !== xx._properties.currentLimitVelocityGradient && (xx._properties.currentLimitVelocity1 = xx._properties.currentLimitVelocity2, xx._properties.currentLimitVelocity2 = Zx.getFactor(), xx._properties.currentLimitVelocityGradient = gx);
        const Ux = (0, wx.Lerp)(xx._properties.currentLimitVelocity1, xx._properties.currentLimitVelocity2, Px);
        xx.direction.length() > Ux && xx.direction.scaleInPlace(px.limitVelocityDamping)
      }))
    }

    function Up(xx) {
      xx.direction.scaleToRef(xx._properties.directionScale, xx._properties.scaledDirection)
    }

    function bp(xx, px) {
      px.particleEmitterType.startPositionFunction(px._emitterWorldMatrix, xx.position, xx, px.isLocal)
    }

    function Fp(xx, px) {
      px.startPositionFunction(px._emitterWorldMatrix, xx.position, xx, px.isLocal)
    }

    function fp(xx, px) {
      xx._properties.localPosition ? xx._properties.localPosition.iJ(xx.position) : xx._properties.localPosition = xx.position.clone(), Ux.o.TransformCoordinatesToRef(xx._properties.localPosition, px._emitterWorldMatrix, xx.position)
    }

    function zp(xx, px) {
      px.isLocal && xx._properties.localPosition ? (xx._properties.localPosition.addInPlace(xx._properties.scaledDirection), Ux.o.TransformCoordinatesToRef(xx._properties.localPosition, px._emitterWorldMatrix, xx.position)) : xx.position.addInPlace(xx._properties.scaledDirection)
    }

    function kp(xx, px) {
      xx._properties.currentDragGradient = px._dragGradients[0], xx._properties.currentDrag1 = xx._properties.currentDragGradient.getFactor(), px._dragGradients.length > 1 ? xx._properties.currentDrag2 = px._dragGradients[1].getFactor() : xx._properties.currentDrag2 = xx._properties.currentDrag1
    }

    function sp(xx, px) {
      Zx.i.GetCurrentGradient(px._ratio, px._dragGradients, ((px, gx, Zx) => {
        px !== xx._properties.currentDragGradient && (xx._properties.currentDrag1 = xx._properties.currentDrag2, xx._properties.currentDrag2 = gx.getFactor(), xx._properties.currentDragGradient = px);
        const Px = (0, wx.Lerp)(xx._properties.currentDrag1, xx._properties.currentDrag2, Zx);
        xx._properties.scaledDirection.scaleInPlace(1 - Px)
      }))
    }

    function ap(xx, px) {
      xx._properties.randomNoiseCoordinates1 && xx._properties.randomNoiseCoordinates2 ? (xx._properties.randomNoiseCoordinates1.Egx(Math.random(), Math.random(), Math.random()), xx._properties.randomNoiseCoordinates2.Egx(Math.random(), Math.random(), Math.random())) : (xx._properties.randomNoiseCoordinates1 = new Ux.o(Math.random(), Math.random(), Math.random()), xx._properties.randomNoiseCoordinates2 = new Ux.o(Math.random(), Math.random(), Math.random()))
    }

    function wp(xx, px) {
      const gx = px._noiseTextureData,
        Zx = px._noiseTextureSize;
      if (gx && Zx && xx._properties.randomNoiseCoordinates1 && xx._properties.randomNoiseCoordinates2) {
        const Px = px._fetchR(xx._properties.randomNoiseCoordinates1.x, xx._properties.randomNoiseCoordinates1.y, Zx.width, Zx.height, gx),
          bx = px._fetchR(xx._properties.randomNoiseCoordinates1.z, xx._properties.randomNoiseCoordinates2.x, Zx.width, Zx.height, gx),
          Fx = px._fetchR(xx._properties.randomNoiseCoordinates2.y, xx._properties.randomNoiseCoordinates2.z, Zx.width, Zx.height, gx),
          fx = Ux.i.rN[0],
          zx = Ux.i.rN[1];
        fx.Egx((2 * Px - 1) * px.noiseStrength.x, (2 * bx - 1) * px.noiseStrength.y, (2 * Fx - 1) * px.noiseStrength.z), fx.scaleToRef(px._tempScaledUpdateSpeed, zx), xx.direction.addInPlace(zx)
      }
    }

    function Np(xx, px) {
      px.gravity.scaleToRef(px._tempScaledUpdateSpeed, px._scaledGravity), xx.direction.addInPlace(px._scaledGravity)
    }

    function lp(xx, px) {
      xx.size = (0, wx.RandomRange)(px.minSize, px.maxSize), xx.scale.Egx((0, wx.RandomRange)(px.minScaleX, px.maxScaleX), (0, wx.RandomRange)(px.minScaleY, px.maxScaleY))
    }

    function Ip(xx, px) {
      xx._properties.currentSizeGradient = px._sizeGradients[0], xx._properties.currentSize1 = xx._properties.currentSizeGradient.getFactor(), xx.size = xx._properties.currentSize1, px._sizeGradients.length > 1 ? xx._properties.currentSize2 = px._sizeGradients[1].getFactor() : xx._properties.currentSize2 = xx._properties.currentSize1, xx.scale.Egx((0, wx.RandomRange)(px.minScaleX, px.maxScaleX), (0, wx.RandomRange)(px.minScaleY, px.maxScaleY))
    }

    function cp(xx, px) {
      const gx = px._actualFrame / px.targetStopDuration;
      Zx.i.GetCurrentGradient(gx, px._startSizeGradients, ((gx, Zx, Px) => {
        gx !== px._currentStartSizeGradient && (px._currentStartSize1 = px._currentStartSize2, px._currentStartSize2 = Zx.getFactor(), px._currentStartSizeGradient = gx);
        const Ux = (0, wx.Lerp)(px._currentStartSize1, px._currentStartSize2, Px);
        xx.scale.scaleInPlace(Ux)
      }))
    }

    function vp(xx, px) {
      Zx.i.GetCurrentGradient(px._ratio, px._sizeGradients, ((px, gx, Zx) => {
        px !== xx._properties.currentSizeGradient && (xx._properties.currentSize1 = xx._properties.currentSize2, xx._properties.currentSize2 = gx.getFactor(), xx._properties.currentSizeGradient = px), xx.size = (0, wx.Lerp)(xx._properties.currentSize1, xx._properties.currentSize2, Zx)
      }))
    }

    function dp(xx, px) {
      xx.remapData = new Ux.s(0, 1, 0, 1)
    }

    function Yp(xx, px) {
      px._colorRemapGradients && px._colorRemapGradients.length > 0 && Zx.i.GetCurrentGradient(px._ratio, px._colorRemapGradients, ((px, gx, Zx) => {
        const Px = (0, wx.Lerp)(px.factor1, gx.factor1, Zx),
          Ux = (0, wx.Lerp)(px.factor2, gx.factor2, Zx);
        xx.remapData.x = Px, xx.remapData.y = Ux - Px
      })), px._alphaRemapGradients && px._alphaRemapGradients.length > 0 && Zx.i.GetCurrentGradient(px._ratio, px._alphaRemapGradients, ((px, gx, Zx) => {
        const Px = (0, wx.Lerp)(px.factor1, gx.factor1, Zx),
          Ux = (0, wx.Lerp)(px.factor2, gx.factor2, Zx);
        xx.remapData.z = Px, xx.remapData.w = Ux - Px
      }))
    }

    function qp(xx, px) {
      const gx = (0, wx.Clamp)(px._actualFrame / px.targetStopDuration);
      Zx.i.GetCurrentGradient(gx, px._lifeTimeGradients, ((px, Zx) => {
        const Px = px,
          Ux = Zx,
          bx = Px.getFactor(),
          Fx = Ux.getFactor(),
          fx = (gx - Px.gradient) / (Ux.gradient - Px.gradient);
        xx.lifeTime = (0, wx.Lerp)(bx, Fx, fx)
      })), px._emitPower = (0, wx.RandomRange)(px.minEmitPower, px.maxEmitPower)
    }

    function hp(xx, px) {
      xx.lifeTime = (0, wx.RandomRange)(px.minLifeTime, px.maxLifeTime), px._emitPower = (0, wx.RandomRange)(px.minEmitPower, px.maxEmitPower)
    }

    function np(xx, px) {
      0 === px._emitPower ? (xx._properties.initialDirection ? xx._properties.initialDirection.iJ(xx.direction) : xx._properties.initialDirection = xx.direction.clone(), xx.direction.set(0, 0, 0)) : (xx._properties.initialDirection = null, xx.direction.scaleInPlace(px._emitPower)), xx.direction.addInPlace(px._inheritedVelocityOffset)
    }

    function op(xx, px) {
      xx.angularSpeed = (0, wx.RandomRange)(px.minAngularSpeed, px.maxAngularSpeed), xx.angle = (0, wx.RandomRange)(px.minInitialRotation, px.maxInitialRotation)
    }

    function Lp(xx, px) {
      xx._properties.currentAngularSpeedGradient = px._angularSpeedGradients[0], xx.angularSpeed = xx._properties.currentAngularSpeedGradient.getFactor(), xx._properties.currentAngularSpeed1 = xx.angularSpeed, px._angularSpeedGradients.length > 1 ? xx._properties.currentAngularSpeed2 = px._angularSpeedGradients[1].getFactor() : xx._properties.currentAngularSpeed2 = xx._properties.currentAngularSpeed1, xx.angle = (0, wx.RandomRange)(px.minInitialRotation, px.maxInitialRotation)
    }

    function Tp(xx, px) {
      xx._properties.initialStartSpriteCellId = px.startSpriteCellID, xx._properties.initialEndSpriteCellId = px.endSpriteCellID, xx._properties.initialSpriteCellLoop = px.spriteCellLoop
    }

    function Cp(xx, px) {
      xx.previousItem = px.previousItem, xx.nextItem = px, px.previousItem && (px.previousItem.nextItem = xx), px.previousItem = xx
    }

    function Hp(xx, px) {
      xx.previousItem = px, xx.nextItem = px.nextItem, px.nextItem && (px.nextItem.previousItem = xx), px.nextItem = xx
    }

    function Bp(xx) {
      xx.previousItem && (xx.previousItem.nextItem = xx.nextItem), xx.nextItem && (xx.nextItem.previousItem = xx.previousItem)
    }
    var ep = gx(44481);
    class Xp extends hx {
      get startDirectionFunction() {
        return this._startDirectionFunction
      }
      set startDirectionFunction(xx) {
        this._startDirectionFunction !== xx && (this._startDirectionFunction = xx, this._directionCreation.process = xx ? xp : Ax)
      }
      get startPositionFunction() {
        return this._startPositionFunction
      }
      set startPositionFunction(xx) {
        this._startPositionFunction !== xx && (this._startPositionFunction = xx, this._positionCreation.process = xx ? Fp : bp)
      }
      set onDispose(xx) {
        this._onDisposeObserver && this.sG.remove(this._onDisposeObserver), this._onDisposeObserver = this.sG.add(xx)
      }
      get Iy() {
        return this._isDisposed
      }
      get useRampGradients() {
        return this._useRampGradients
      }
      set useRampGradients(xx) {
        this._useRampGradients !== xx && (this._useRampGradients = xx, this._resetEffect(), xx ? (this._rampCreation = {
          process: dp,
          previousItem: null,
          nextItem: null
        }, Hp(this._rampCreation, this._colorDeadCreation), this._gravityProcessing && (this._remapGradientProcessing = {
          process: Yp,
          previousItem: null,
          nextItem: null
        }, Hp(this._remapGradientProcessing, this._gravityProcessing))) : (Bp(this._rampCreation), Bp(this._remapGradientProcessing)))
      }
      get isLocal() {
        return this._isLocal
      }
      set isLocal(xx) {
        this._isLocal !== xx && (this._isLocal = xx, xx ? (this._isLocalCreation = {
          process: fp,
          previousItem: null,
          nextItem: null
        }, Hp(this._isLocalCreation, this._positionCreation)) : Bp(this._isLocalCreation))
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
      set _isAnimationSheetEnabled(xx) {
        this._animationSheetEnabled !== xx && (this._animationSheetEnabled = xx, xx ? (this._sheetCreation = {
          process: Tp,
          previousItem: null,
          nextItem: null
        }, Hp(this._sheetCreation, this._colorDeadCreation)) : Bp(this._sheetCreation), this._reset())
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
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._customWrappers[xx]?.effect ?? this._customWrappers[0].effect
      }
      _getCustomDrawWrapper() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._customWrappers[xx] ?? this._customWrappers[0]
      }
      setCustomEffect(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this._customWrappers[px] = new Vx.e(this._engine), this._customWrappers[px].effect = xx, this._customWrappers[px].drawContext && (this._customWrappers[px].drawContext.useInstancing = this._useInstancing)
      }
      get onBeforeDrawParticlesObservable() {
        return this._onBeforeDrawParticlesObservable || (this._onBeforeDrawParticlesObservable = new Px.d), this._onBeforeDrawParticlesObservable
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
      set noiseTexture(xx) {
        if (this.noiseTexture !== xx) {
          if (this._noiseTexture = xx, !xx) return Bp(this._noiseCreation), void Bp(this._noiseProcessing);
          this._noiseCreation = {
            process: ap,
            previousItem: null,
            nextItem: null
          }, Hp(this._noiseCreation, this._colorDeadCreation), this._noiseProcessing = {
            process: wp,
            previousItem: null,
            nextItem: null
          }, Hp(this._noiseProcessing, this._positionProcessing)
        }
      }
      constructor(xx, px, gx) {
        let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          bx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Fx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .01,
          zx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        tx || (tx = !0, Xx(Wx.d, Kx)), (0, Ox.d)(), super(xx), this._emitterInverseWorldMatrix = Ux.b.Identity(), this._startDirectionFunction = null, this._startPositionFunction = null, this._inheritedVelocityOffset = new Ux.o, this.sG = new Px.d, this.onStoppedObservable = new Px.d, this.onStartedObservable = new Px.d, this._noiseTextureSize = null, this._noiseTextureData = null, this._particles = new Array, this._stockParticles = new Array, this._newPartsExcess = 0, this._vertexBuffers = {}, this._renderPassObserver = null, this._scaledColorStep = new kx.c(0, 0, 0, 0), this._colorDiff = new kx.c(0, 0, 0, 0), this._scaledGravity = Ux.o.Zero(), this._currentRenderId = -1, this._useInstancing = !1, this._useFixedCapacityForSnapshot = !1, this._fixedCapacityHighWaterMark = 0, this._isDisposed = !1, this._started = !1, this._stopped = !1, this._actualFrame = 0, this._currentEmitRate1 = 0, this._currentEmitRate2 = 0, this._currentStartSize1 = 0, this._currentStartSize2 = 0, this.updateInAnimate = !0, this._rawTextureWidth = 256, this._useRampGradients = !1, this._updateQueueStart = null, this._startSizeCreation = null, this._createQueueStart = null, this._isLocal = !1, this.isGPU = !1, this._shaderLanguage = 0, this._onBeforeDrawParticlesObservable = null, this._emitFromParticle = xx => {}, this.recycleParticle = xx => {
          const px = this._particles.pop();
          px !== xx && px.copyTo(xx), px.metadata = null, this._stockParticles.push(px)
        }, this._createParticle = () => {
          let xx;
          return 0 !== this._stockParticles.length ? (xx = this._stockParticles.pop(), xx._reset()) : xx = new ox(this), this._prepareParticle(xx), xx
        }, this.paused = !1, this._shadersLoaded = !1, this._capacity = px, this._epsilon = Fx, gx && "Scene" !== gx.getClassName() ? (this._engine = gx, this.defaultProjectionMatrix = Ux.b.PerspectiveFovLH(.8, 1, .1, 100, this._engine.isNDCHalfZRange)) : (this._scene = gx || fx.b.LastCreatedScene, this._engine = this._scene.uN(), this.uniqueId = this._scene.getUniqueId(), this.layerMask = this._scene.defaultRenderableLayerMask, this._scene.jH.push(this)), this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._initShaderSourceAsync(), this._lifeTimeCreation = {
          process: hp,
          previousItem: null,
          nextItem: null
        }, this._positionCreation = {
          process: bp,
          previousItem: null,
          nextItem: null
        }, Hp(this._positionCreation, this._lifeTimeCreation), this._directionCreation = {
          process: Ax,
          previousItem: null,
          nextItem: null
        }, Hp(this._directionCreation, this._positionCreation), this._emitPowerCreation = {
          process: np,
          previousItem: null,
          nextItem: null
        }, Hp(this._emitPowerCreation, this._directionCreation), this._sizeCreation = {
          process: lp,
          previousItem: null,
          nextItem: null
        }, Hp(this._sizeCreation, this._emitPowerCreation), this._angleCreation = {
          process: op,
          previousItem: null,
          nextItem: null
        }, Hp(this._angleCreation, this._sizeCreation), this._colorCreation = {
          process: ux,
          previousItem: null,
          nextItem: null
        }, Hp(this._colorCreation, this._angleCreation), this._colorDeadCreation = {
          process: ix,
          previousItem: null,
          nextItem: null
        }, Hp(this._colorDeadCreation, this._colorCreation), this._createQueueStart = this._lifeTimeCreation, zx || (this._colorProcessing = {
          process: Ex,
          previousItem: null,
          nextItem: null
        }, this._angularSpeedProcessing = {
          process: Rx,
          previousItem: null,
          nextItem: null
        }, Hp(this._angularSpeedProcessing, this._colorProcessing), this._directionProcessing = {
          process: Up,
          previousItem: null,
          nextItem: null
        }, Hp(this._directionProcessing, this._angularSpeedProcessing), this._positionProcessing = {
          process: zp,
          previousItem: null,
          nextItem: null
        }, Hp(this._positionProcessing, this._directionProcessing), this._gravityProcessing = {
          process: Np,
          previousItem: null,
          nextItem: null
        }, Hp(this._gravityProcessing, this._positionProcessing), this._updateQueueStart = this._colorProcessing), this._isAnimationSheetEnabled = bx, this._attachImageProcessingConfiguration(null), this._customWrappers = {
          0: new Vx.e(this._engine)
        }, this._customWrappers[0].effect = Zx, this._drawWrappers = [], this._useInstancing = this._engine.getCaps().instancedArrays, this._createIndexBuffer(), this._createVertexBuffers(), this.particleEmitterType = new sx.b, this.updateFunction = xx => {
          this.noiseTexture && (this._noiseTextureSize = this.noiseTexture.getSize(), this.noiseTexture.getContent()?.then((xx => {
            this._noiseTextureData = xx
          })));
          const px = xx === this._particles;
          for (let gx = 0; gx < xx.length; gx++) {
            const Zx = xx[gx];
            this._tempScaledUpdateSpeed = this._scaledUpdateSpeed;
            const Px = Zx.age;
            if (Zx.age += this._tempScaledUpdateSpeed, Zx.age > Zx.lifeTime) {
              const xx = Zx.age - Px,
                px = Zx.lifeTime - Px;
              this._tempScaledUpdateSpeed = px * this._tempScaledUpdateSpeed / xx, Zx.age = Zx.lifeTime
            }
            this._ratio = Zx.age / Zx.lifeTime, Zx._properties.directionScale = this._tempScaledUpdateSpeed;
            let Ux = this._updateQueueStart;
            for (; Ux;) Ux.process(Zx, this), Ux = Ux.nextItem;
            if (this._isAnimationSheetEnabled && !zx && Zx.updateCellIndex(), Zx._inheritParticleInfoToSubEmitters(), Zx.age >= Zx.lifeTime) {
              if (this._emitFromParticle(Zx), Zx._properties.attachedSubEmitters) {
                for (const xx of Zx._properties.attachedSubEmitters) xx.particleSystem.disposeOnStop = !0, xx.particleSystem.stop();
                Zx._properties.attachedSubEmitters = null
              }
              this.recycleParticle(Zx), px && gx--
            } else;
          }
        }
      }
      serialize(xx) {
        throw new Error("Method not implemented.")
      }
      clone(xx, px) {
        throw new Error("Method not implemented.")
      }
      _syncLifeTimeCreation() {
        this.targetStopDuration && this._lifeTimeGradients && this._lifeTimeGradients.length > 0 ? this._lifeTimeCreation.process = qp : this._lifeTimeCreation.process = hp
      }
      _syncStartSizeCreation() {
        this._startSizeGradients && this._startSizeGradients[0] && this.targetStopDuration ? this._startSizeCreation || (this._startSizeCreation = {
          process: cp,
          previousItem: null,
          nextItem: null
        }, Hp(this._startSizeCreation, this._sizeCreation)) : this._startSizeCreation && (Bp(this._startSizeCreation), this._startSizeCreation = null)
      }
      get targetStopDuration() {
        return this._targetStopDuration
      }
      set targetStopDuration(xx) {
        this.targetStopDuration !== xx && (this._targetStopDuration = xx, this._syncLifeTimeCreation(), this._syncStartSizeCreation())
      }
      addLifeTimeGradient(xx, px, gx) {
        return this._lifeTimeGradients || (this._lifeTimeGradients = []), this._addFactorGradient(this._lifeTimeGradients, xx, px, gx), this._syncLifeTimeCreation(), this
      }
      removeLifeTimeGradient(xx) {
        return this._removeFactorGradient(this._lifeTimeGradients, xx), this._syncLifeTimeCreation(), this
      }
      addSizeGradient(xx, px, gx) {
        return this._sizeGradients || (this._sizeGradients = []), 0 === this._sizeGradients.length && (this._sizeCreation.process = Ip, this._sizeGradientProcessing = {
          process: vp,
          previousItem: null,
          nextItem: null
        }, Cp(this._sizeGradientProcessing, this._gravityProcessing)), this._addFactorGradient(this._sizeGradients, xx, px, gx), this
      }
      removeSizeGradient(xx) {
        return this._removeFactorGradient(this._sizeGradients, xx), 0 === this._sizeGradients?.length && (Bp(this._sizeGradientProcessing), this._sizeCreation.process = lp), this
      }
      addColorRemapGradient(xx, px, gx) {
        return this._colorRemapGradients || (this._colorRemapGradients = []), this._addFactorGradient(this._colorRemapGradients, xx, px, gx), this
      }
      removeColorRemapGradient(xx) {
        return this._removeFactorGradient(this._colorRemapGradients, xx), this
      }
      addAlphaRemapGradient(xx, px, gx) {
        return this._alphaRemapGradients || (this._alphaRemapGradients = []), this._addFactorGradient(this._alphaRemapGradients, xx, px, gx), this
      }
      removeAlphaRemapGradient(xx) {
        return this._removeFactorGradient(this._alphaRemapGradients, xx), this
      }
      addAngularSpeedGradient(xx, px, gx) {
        return this._angularSpeedGradients || (this._angularSpeedGradients = []), 0 === this._angularSpeedGradients.length && (this._angleCreation.process = Lp, this._angularSpeedGradientProcessing = {
          process: jx,
          previousItem: null,
          nextItem: null
        }, Cp(this._angularSpeedGradientProcessing, this._angularSpeedProcessing)), this._addFactorGradient(this._angularSpeedGradients, xx, px, gx), this
      }
      removeAngularSpeedGradient(xx) {
        return this._removeFactorGradient(this._angularSpeedGradients, xx), 0 === this._angularSpeedGradients?.length && (this._angleCreation.process = op, Bp(this._angularSpeedGradientProcessing)), this
      }
      addVelocityGradient(xx, px, gx) {
        return this._velocityGradients || (this._velocityGradients = []), 0 === this._velocityGradients.length && (this._velocityCreation = {
          process: pp,
          previousItem: null,
          nextItem: null
        }, Hp(this._velocityCreation, this._angleCreation), this._velocityGradientProcessing = {
          process: Zp,
          previousItem: null,
          nextItem: null
        }, Cp(this._velocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._velocityGradients, xx, px, gx), this
      }
      removeVelocityGradient(xx) {
        return this._removeFactorGradient(this._velocityGradients, xx), 0 === this._velocityGradients?.length && (Bp(this._velocityCreation), Bp(this._velocityGradientProcessing)), this
      }
      addLimitVelocityGradient(xx, px, gx) {
        return this._limitVelocityGradients || (this._limitVelocityGradients = []), 0 === this._limitVelocityGradients.length && (this._limitVelocityCreation = {
          process: gp,
          previousItem: null,
          nextItem: null
        }, Hp(this._limitVelocityCreation, this._angleCreation), this._limitVelocityGradientProcessing = {
          process: Pp,
          previousItem: null,
          nextItem: null
        }, Hp(this._limitVelocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._limitVelocityGradients, xx, px, gx), this
      }
      removeLimitVelocityGradient(xx) {
        return this._removeFactorGradient(this._limitVelocityGradients, xx), 0 === this._limitVelocityGradients?.length && (Bp(this._limitVelocityCreation), Bp(this._limitVelocityGradientProcessing)), this
      }
      addDragGradient(xx, px, gx) {
        return this._dragGradients || (this._dragGradients = []), 0 === this._dragGradients.length && (this._dragCreation = {
          process: kp,
          previousItem: null,
          nextItem: null
        }, Cp(this._dragCreation, this._colorDeadCreation), this._dragGradientProcessing = {
          process: sp,
          previousItem: null,
          nextItem: null
        }, Cp(this._dragGradientProcessing, this._positionProcessing)), this._addFactorGradient(this._dragGradients, xx, px, gx), this
      }
      removeDragGradient(xx) {
        return this._removeFactorGradient(this._dragGradients, xx), 0 === this._dragGradients?.length && (Bp(this._dragCreation), Bp(this._dragGradientProcessing)), this
      }
      addStartSizeGradient(xx, px, gx) {
        return this._startSizeGradients || (this._startSizeGradients = []), this._addFactorGradient(this._startSizeGradients, xx, px, gx), this._syncStartSizeCreation(), this
      }
      removeStartSizeGradient(xx) {
        return this._removeFactorGradient(this._startSizeGradients, xx), this._syncStartSizeCreation(), this
      }
      _createRampGradientTexture() {
        if (!this._rampGradients || !this._rampGradients.length || this._rampGradientsTexture || !this._scene) return;
        const xx = new Uint8Array(4 * this._rawTextureWidth),
          px = kx.g.Color3[0];
        for (let gx = 0; gx < this._rawTextureWidth; gx++) {
          const Px = gx / this._rawTextureWidth;
          Zx.i.GetCurrentGradient(Px, this._rampGradients, ((Zx, Px, Ux) => {
            kx.b.LerpToRef(Zx.color, Px.color, Ux, px), xx[4 * gx] = 255 * px.r, xx[4 * gx + 1] = 255 * px.g, xx[4 * gx + 2] = 255 * px.b, xx[4 * gx + 3] = 255
          }))
        }
        this._rampGradientsTexture = Fx.e.CreateRGBATexture(xx, this._rawTextureWidth, 1, this._scene, !1, !1, 1)
      }
      getRampGradients() {
        return this._rampGradients
      }
      forceRefreshGradients() {
        this._syncRampGradientTexture()
      }
      _syncRampGradientTexture() {
        this._rampGradients && (this._rampGradients.sort(((xx, px) => xx.gradient < px.gradient ? -1 : xx.gradient > px.gradient ? 1 : 0)), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._createRampGradientTexture())
      }
      addRampGradient(xx, px) {
        this._rampGradients || (this._rampGradients = []);
        const gx = new Zx.d(xx, px);
        return this._rampGradients.push(gx), this._syncRampGradientTexture(), this
      }
      removeRampGradient(xx) {
        return this._removeGradientAndTexture(xx, this._rampGradients, this._rampGradientsTexture), this._rampGradientsTexture = null, this._rampGradients && this._rampGradients.length > 0 && this._createRampGradientTexture(), this
      }
      addColorGradient(xx, px, gx) {
        this._colorGradients || (this._colorGradients = []), 0 === this._colorGradients.length && (this._colorCreation.process = rx, this._colorProcessing.process = mx);
        const Px = new Zx.c(xx, px, gx);
        return this._colorGradients.push(Px), this._colorGradients.sort(((xx, px) => xx.gradient < px.gradient ? -1 : xx.gradient > px.gradient ? 1 : 0)), this
      }
      removeColorGradient(xx) {
        if (!this._colorGradients) return this;
        let px = 0;
        for (const gx of this._colorGradients) {
          if (gx.gradient === xx) {
            this._colorGradients.splice(px, 1);
            break
          }
          px++
        }
        return 0 === this._colorGradients.length && (this._colorCreation.process = ux, this._colorProcessing.process = Ex), this
      }
      resetDrawCache() {
        if (this._drawWrappers) {
          for (const xx of this._drawWrappers)
            if (xx)
              for (const px of xx) px?.dispose();
          this._drawWrappers = []
        }
      }
      _fetchR(xx, px, gx, Zx, Px) {
        return Px[4 * (((xx = .5 * Math.abs(xx) + .5) * gx % gx | 0) + ((px = .5 * Math.abs(px) + .5) * Zx % Zx | 0) * gx)] / 255
      }
      _reset() {
        this._resetEffect()
      }
      _resetEffect() {
        this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayObject = null), this._createVertexBuffers()
      }
      _createVertexBuffers() {
        this._vertexBufferSize = this._useInstancing ? 10 : 12, this._isAnimationSheetEnabled && (this._vertexBufferSize += 1), this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexBufferSize += 3), this._useRampGradients && (this._vertexBufferSize += 4);
        const xx = this._engine,
          px = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
        this._vertexData = new Float32Array(this._capacity * px), this._vertexBuffer = new bx.c(xx, this._vertexData, !0, px);
        let gx = 0;
        const Zx = this._vertexBuffer.createVertexBuffer(bx.h.PositionKind, gx, 3, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[bx.h.PositionKind] = Zx, gx += 3;
        const Px = this._vertexBuffer.createVertexBuffer(bx.h.ColorKind, gx, 4, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[bx.h.ColorKind] = Px, gx += 4;
        const Ux = this._vertexBuffer.createVertexBuffer("angle", gx, 1, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.angle = Ux, gx += 1;
        const Fx = this._vertexBuffer.createVertexBuffer("size", gx, 2, this._vertexBufferSize, this._useInstancing);
        if (this._vertexBuffers.size = Fx, gx += 2, this._isAnimationSheetEnabled) {
          const xx = this._vertexBuffer.createVertexBuffer("cellIndex", gx, 1, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.cellIndex = xx, gx += 1
        }
        if (!this._isBillboardBased || 8 === this.billboardMode || 9 === this.billboardMode) {
          const xx = this._vertexBuffer.createVertexBuffer("direction", gx, 3, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.direction = xx, gx += 3
        }
        if (this._useRampGradients) {
          const xx = this._vertexBuffer.createVertexBuffer("remapData", gx, 4, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.remapData = xx, gx += 4
        }
        let fx;
        if (this._useInstancing) {
          const px = new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]);
          this._spriteBuffer = new bx.c(xx, px, !1, 2), fx = this._spriteBuffer.createVertexBuffer("offset", 0, 2)
        } else fx = this._vertexBuffer.createVertexBuffer("offset", gx, 2, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.offset = fx, this.resetDrawCache()
      }
      _createIndexBuffer() {
        if (this._useInstancing) return void(this._linesIndexBufferUseInstancing = this._engine.createIndexBuffer(new Uint32Array([0, 1, 1, 3, 3, 2, 2, 0, 0, 3])));
        const xx = [],
          px = [];
        let gx = 0;
        for (let Zx = 0; Zx < this._capacity; Zx++) xx.push(gx), xx.push(gx + 1), xx.push(gx + 2), xx.push(gx), xx.push(gx + 2), xx.push(gx + 3), px.push(gx, gx + 1, gx + 1, gx + 2, gx + 2, gx + 3, gx + 3, gx, gx, gx + 3), gx += 4;
        this._indexBuffer = this._engine.createIndexBuffer(xx), this._linesIndexBuffer = this._engine.createIndexBuffer(px)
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
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
        if (!this.targetStopDuration && this._hasTargetStopDurationDependantGradient()) throw "Particle system started with a targetStopDuration dependant gradient (eg. startSizeGradients) but no targetStopDuration set";
        if (xx) return this.startDelay = xx, void setTimeout((() => {
          this.start(0)
        }), xx);
        if (this._started = !0, this._stopped = !1, this._actualFrame = 0, this._preStart(), this._emitRateGradients && (this._emitRateGradients.length > 0 && (this._currentEmitRateGradient = this._emitRateGradients[0], this._currentEmitRate1 = this._currentEmitRateGradient.getFactor(), this._currentEmitRate2 = this._currentEmitRate1), this._emitRateGradients.length > 1 && (this._currentEmitRate2 = this._emitRateGradients[1].getFactor())), this._startSizeGradients && (this._startSizeGradients.length > 0 && (this._currentStartSizeGradient = this._startSizeGradients[0], this._currentStartSize1 = this._currentStartSizeGradient.getFactor(), this._currentStartSize2 = this._currentStartSize1), this._startSizeGradients.length > 1 && (this._currentStartSize2 = this._startSizeGradients[1].getFactor())), this.preWarmCycles) {
          -1 !== this.emitter?.getClassName().indexOf("Mesh") && this.emitter.computeWorldMatrix(!0), this._scene?.updateTransformMatrix();
          const xx = this.noiseTexture;
          if (xx && xx.onGeneratedObservable) xx.onGeneratedObservable.addOnce((() => {
            setTimeout((() => {
              for (let px = 0; px < this.preWarmCycles; px++) this.animate(!0), xx.render()
            }))
          }));
          else
            for (let px = 0; px < this.preWarmCycles; px++) this.animate(!0)
        }
        this.beginAnimationOnStart && this.animations && this.animations.length > 0 && this._scene && this._scene.beginAnimation(this, this.beginAnimationFrom, this.beginAnimationTo, this.beginAnimationLoop), this.onStartedObservable.notifyObservers(this)
      }
      stop() {
        let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._stopped || (this.onStoppedObservable.notifyObservers(this), this._stopped = !0, this._postStop(xx))
      }
      _postStop(xx) {}
      reset() {
        this._stockParticles.length = 0, this._particles.length = 0
      }
      _appendParticleVertex(xx, px, gx, Zx) {
        let Px = xx * this._vertexBufferSize;
        const bx = Ux.i.rN[0].iJ(this._scene?.floatingOriginOffset || Ux.o.ZeroReadOnly);
        if (this._vertexData[Px++] = px.position.x + this.worldOffset.x - bx.x, this._vertexData[Px++] = px.position.y + this.worldOffset.y - bx.y, this._vertexData[Px++] = px.position.z + this.worldOffset.z - bx.z, this._vertexData[Px++] = px.color.r, this._vertexData[Px++] = px.color.g, this._vertexData[Px++] = px.color.b, this._vertexData[Px++] = px.color.a, this._vertexData[Px++] = px.angle, this._vertexData[Px++] = px.scale.x * px.size, this._vertexData[Px++] = px.scale.y * px.size, this._isAnimationSheetEnabled && (this._vertexData[Px++] = px.cellIndex), this._isBillboardBased) 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexData[Px++] = px.direction.x, this._vertexData[Px++] = px.direction.y, this._vertexData[Px++] = px.direction.z);
        else if (px._properties.initialDirection) {
          let xx = px._properties.initialDirection;
          this.isLocal && (Ux.o.TransformNormalToRef(xx, this._emitterWorldMatrix, Ux.i.rN[0]), xx = Ux.i.rN[0]), 0 === xx.x && 0 === xx.z && (xx.x = .001), this._vertexData[Px++] = xx.x, this._vertexData[Px++] = xx.y, this._vertexData[Px++] = xx.z
        } else {
          let xx = px.direction;
          this.isLocal && (Ux.o.TransformNormalToRef(xx, this._emitterWorldMatrix, Ux.i.rN[0]), xx = Ux.i.rN[0]), 0 === xx.x && 0 === xx.z && (xx.x = .001), this._vertexData[Px++] = xx.x, this._vertexData[Px++] = xx.y, this._vertexData[Px++] = xx.z
        }
        this._useRampGradients && px.remapData && (this._vertexData[Px++] = px.remapData.x, this._vertexData[Px++] = px.remapData.y, this._vertexData[Px++] = px.remapData.z, this._vertexData[Px++] = px.remapData.w), this._useInstancing || (this._isAnimationSheetEnabled && (0 === gx ? gx = this._epsilon : 1 === gx && (gx = 1 - this._epsilon), 0 === Zx ? Zx = this._epsilon : 1 === Zx && (Zx = 1 - this._epsilon)), this._vertexData[Px++] = gx, this._vertexData[Px] = Zx)
      }
      _prepareParticle(xx) {}
      _createNewOnes(xx) {
        let px;
        for (let gx = 0; gx < xx && this._particles.length !== this._capacity; gx++) {
          px = this._createParticle(), this._particles.push(px);
          let xx = this._createQueueStart;
          for (; xx;) xx.process(px, this), xx = xx.nextItem;
          px._inheritParticleInfoToSubEmitters()
        }
      }
      _update(xx) {
        if (this._alive = this._particles.length > 0, this.emitter.position) {
          const xx = this.emitter;
          this._emitterWorldMatrix = xx.getWorldMatrix()
        } else {
          const xx = this.emitter;
          this._emitterWorldMatrix = Ux.b.Translation(xx.x, xx.y, xx.z)
        }
        this._emitterWorldMatrix.invertToRef(this._emitterInverseWorldMatrix), this.updateFunction(this._particles), this._createNewOnes(xx)
      }
      static _GetAttributeNamesOrOptions() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Zx = [bx.h.PositionKind, bx.h.ColorKind, "angle", "offset", "size"];
        return xx && Zx.push("cellIndex"), px || Zx.push("direction"), gx && Zx.push("remapData"), Zx
      }
      static _GetEffectCreationOptions() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Zx = ["invView", "view", "projection", "textureMask", "translationPivot", "eyePosition"];
        return (0, Mx.d)(Zx), xx && Zx.push("particlesInfos"), px && Zx.push("logarithmicDepthConstant"), gx && (Zx.push("vFogInfos"), Zx.push("vFogColor")), Zx
      }
      fillDefines(xx, px) {
        let gx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._scene && ((0, Mx.m)(this, this._scene, xx), this.applyFog && this._scene.fogEnabled && 0 !== this._scene.fogMode && xx.push("#define FOG")), this._isAnimationSheetEnabled && xx.push("#define ANIMATESHEET"), this.useLogarithmicDepth && xx.push("#define LOGARITHMICDEPTH"), px === hx.BLENDMODE_MULTIPLY && xx.push("#define BLENDMULTIPLYMODE"), this.isLocal && xx.push("#define LOCAL"), this._useRampGradients && xx.push("#define RAMPGRADIENT"), this._isBillboardBased) switch (xx.push("#define BILLBOARD"), this.billboardMode) {
          case 2:
            xx.push("#define BILLBOARDY");
            break;
          case 8:
          case 9:
            xx.push("#define BILLBOARDSTRETCHED"), 9 === this.billboardMode && xx.push("#define BILLBOARDSTRETCHED_LOCAL");
            break;
          case 7:
            xx.push("#define BILLBOARDMODE_ALL")
        }
        gx && this._imageProcessingConfiguration && (this._imageProcessingConfiguration.prepareDefines(this._imageProcessingConfigurationDefines), xx.push(this._imageProcessingConfigurationDefines.toString()))
      }
      fillUniformsAttributesAndSamplerNames(xx, px, gx) {
        px.push(...Xp._GetAttributeNamesOrOptions(this._isAnimationSheetEnabled, this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode, this._useRampGradients)), xx.push(...Xp._GetEffectCreationOptions(this._isAnimationSheetEnabled, this.useLogarithmicDepth, this.applyFog)), gx.push("diffuseSampler", "rampSampler"), this._imageProcessingConfiguration && ((0, Sx.e)(xx, this._imageProcessingConfigurationDefines), (0, Sx.d)(gx, this._imageProcessingConfigurationDefines))
      }
      _getWrapper(xx) {
        var px;
        const gx = this._getCustomDrawWrapper(xx);
        if (gx?.effect) return gx;
        const Zx = [];
        this.fillDefines(Zx, xx);
        const Ux = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          bx = ep.e._PrepareStringDefines(Ux, Zx),
          Fx = bx ? ep.e.GetConfiguration(Ux) : void 0;
        let fx = this._drawWrappers[Ux];
        fx || (fx = this._drawWrappers[Ux] = [], 0 === Ux || this._renderPassObserver || (this._renderPassObserver = ((px = this._engine)._onReleaseRenderPassObservable ?? (px._onReleaseRenderPassObservable = new Px.d)).add((xx => {
          const px = this._drawWrappers[xx];
          if (px) {
            for (const xx of px) xx?.dispose();
            delete this._drawWrappers[xx]
          }
        }))));
        let zx = fx[xx];
        zx || (zx = new Vx.e(this._engine), zx.drawContext && (zx.drawContext.useInstancing = this._useInstancing), fx[xx] = zx);
        const kx = Zx.join("\n");
        if (zx.defines !== kx) {
          const xx = [],
            px = [],
            gx = [];
          this.fillUniformsAttributesAndSamplerNames(px, xx, gx), bx && (px.push("cameraInfo", "objectId", "meshBlendTag", "geometryZeroAlphaDiscard"), this.isLocal && void 0 !== Fx?.defines.PREPASS_LOCAL_POSITION_INDEX && px.push("inverseEmitterWM", "geometryWorldOffset")), zx.setEffect(this._engine.createEffect("particles", {
            attributes: xx,
            uniformsNames: px,
            samplers: gx,
            defines: kx,
            shaderLanguage: this._shaderLanguage,
            multiTarget: bx,
            indexParameters: bx ? {
              buffersCount: Fx?._mrtCount ?? 0
            } : void 0
          }, this._engine), kx)
        }
        return zx
      }
      _bindGeometryRendering(xx) {
        const px = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          gx = ep.e.GetConfiguration(px);
        if (!gx?._defines) return;
        xx.setFloat("objectId", 0), xx.setInt("meshBlendTag", 0);
        const Zx = this._scene?.activeCamera;
        if (xx.setFloat2("cameraInfo", Zx?.minZ ?? 0, Zx?.maxZ ?? 1), this.isLocal && void 0 !== gx.defines.PREPASS_LOCAL_POSITION_INDEX) {
          xx.setMatrix("inverseEmitterWM", this._emitterInverseWorldMatrix);
          const px = this.worldOffset.subtractToRef(this._scene?.floatingOriginOffset || Ux.o.ZeroReadOnly, Ux.i.rN[0]);
          xx.setVector3("geometryWorldOffset", px)
        }
      }
      animate() {
        let xx, px = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._started && !this.paused) {
          if (!px && this._scene) {
            if (!this.isReady()) return;
            if (this._currentRenderId === this._scene.getFrameId()) return;
            this._currentRenderId = this._scene.getFrameId()
          }
          if (this._scaledUpdateSpeed = this.updateSpeed * (px ? this.preWarmStepOffset : this._scene?.getAnimationRatio() || 1), this.manualEmitCount > -1) xx = this.manualEmitCount, this._newPartsExcess = 0, this.manualEmitCount = 0;
          else {
            const px = this._calculateEmitRate();
            xx = px * this._scaledUpdateSpeed | 0, this._newPartsExcess += px * this._scaledUpdateSpeed - xx
          }
          if (this._newPartsExcess > 1 && (xx += this._newPartsExcess | 0, this._newPartsExcess -= this._newPartsExcess | 0), this._alive = !1, this._stopped ? xx = 0 : (this._actualFrame += this._scaledUpdateSpeed, this.targetStopDuration && this._actualFrame >= this.targetStopDuration && this.stop()), this._update(xx), this._stopped && (this._alive || (this._started = !1, this.onAnimationEnd && this.onAnimationEnd(), this.disposeOnStop && this._scene && this._scene._toBeDisposed.push(this))), !px) {
            let xx = 0;
            for (let px = 0; px < this._particles.length; px++) {
              const gx = this._particles[px];
              this._appendParticleVertices(xx, gx), xx += this._useInstancing ? 1 : 4
            }
            if (this._vertexBuffer)
              if (this._useFixedCapacityForSnapshot) {
                const xx = this._vertexBufferSize * (this._useInstancing ? 1 : 4),
                  px = this._particles.length;
                px < this._fixedCapacityHighWaterMark && this._vertexData.fill(0, px * xx, this._fixedCapacityHighWaterMark * xx), this._fixedCapacityHighWaterMark = px, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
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
        const xx = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
        this._vertexData.fill(0, 0, this._fixedCapacityHighWaterMark * xx), this._fixedCapacityHighWaterMark = 0, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
      }
      _calculateEmitRate() {
        let xx = this.emitRate;
        if (this._emitRateGradients && this._emitRateGradients.length > 0 && this.targetStopDuration) {
          const px = this._actualFrame / this.targetStopDuration;
          Zx.i.GetCurrentGradient(px, this._emitRateGradients, ((px, gx, Zx) => {
            px !== this._currentEmitRateGradient && (this._currentEmitRate1 = this._currentEmitRate2, this._currentEmitRate2 = gx.getFactor(), this._currentEmitRateGradient = px), xx = (0, wx.Lerp)(this._currentEmitRate1, this._currentEmitRate2, Zx)
          }))
        }
        return xx
      }
      _appendParticleVertices(xx, px) {
        this._appendParticleVertex(xx++, px, 0, 0), this._useInstancing || (this._appendParticleVertex(xx++, px, 1, 0), this._appendParticleVertex(xx++, px, 1, 1), this._appendParticleVertex(xx, px, 0, 1))
      }
      rebuild() {
        this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._createIndexBuffer(), this._spriteBuffer?._rebuild(), this._createVertexBuffers(), this.resetDrawCache()
      }
      async _initShaderSourceAsync() {
        this._engine.isWebGPU && !Xp.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([gx.e(706).then((() => gx(67664))), gx.e(700).then((() => gx(67666)))])) : await Promise.all([gx.e(689).then((() => gx(67674))), Promise.all([gx.e(682), gx.e(716)]).then((() => gx(67678)))]), this._shadersLoaded = !0
      }
      isReady() {
        if (!this._shadersLoaded) return !1;
        if (!this.emitter || this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady() || !this.particleTexture || !this.particleTexture.isReady()) return !1;
        if (this.blendMode !== hx.BLENDMODE_MULTIPLYADD) {
          if (!this._getWrapper(this.blendMode).effect.isReady()) return !1
        } else {
          if (!this._getWrapper(hx.BLENDMODE_MULTIPLY).effect.isReady()) return !1;
          if (!this._getWrapper(hx.BLENDMODE_ADD).effect.isReady()) return !1
        }
        return !0
      }
      _render(xx) {
        const px = this._getWrapper(xx),
          gx = px.effect,
          Zx = this._engine;
        Zx.enableEffect(px);
        const Px = this.defaultViewMatrix ?? this._scene.getViewMatrix();
        gx.setTexture("diffuseSampler", this.particleTexture), gx.setMatrix("view", Px);
        const bx = this.defaultProjectionMatrix ?? this._scene.getProjectionMatrix();
        if (gx.setMatrix("projection", bx), this._isAnimationSheetEnabled && this.particleTexture) {
          const xx = this.particleTexture.getBaseSize();
          gx.setFloat3("particlesInfos", this.spriteCellWidth / xx.width, this.spriteCellHeight / xx.height, this.spriteCellWidth / xx.width)
        }
        if (gx.setVector2("translationPivot", this.translationPivot), gx.setFloat4("textureMask", this.textureMask.r, this.textureMask.g, this.textureMask.b, this.textureMask.a), this._isBillboardBased && this._scene) {
          const xx = this._scene.activeCamera;
          gx.setVector3("eyePosition", xx.globalPosition)
        }
        this._rampGradientsTexture && (this._rampGradients && this._rampGradients.length || (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), gx.setTexture("rampSampler", this._rampGradientsTexture));
        const Fx = gx.defines;
        this._scene && ((0, Mx.f)(gx, this, this._scene), this.applyFog && (0, Gx.j)(this._scene, void 0, gx)), Fx.indexOf("#define BILLBOARDMODE_ALL") >= 0 && (Px.invertToRef(Ux.i.Matrix[0]), gx.setMatrix("invView", Ux.i.Matrix[0])), gx._multiTarget && this._bindGeometryRendering(gx), void 0 !== this._vertexArrayObject ? this._scene?.forceWireframe ? Zx.bindBuffers(this._vertexBuffers, this._linesIndexBufferUseInstancing, gx) : (this._vertexArrayObject || (this._vertexArrayObject = this._engine.recordVertexArrayObject(this._vertexBuffers, this._indexBuffer, gx)), this._engine.bindVertexArrayObject(this._vertexArrayObject, this._indexBuffer)) : this._indexBuffer ? Zx.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBuffer : this._indexBuffer, gx) : Zx.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBufferUseInstancing : null, gx), this.useLogarithmicDepth && this._scene && (0, Gx.u)(Fx, gx, this._scene), this._imageProcessingConfiguration && !this._imageProcessingConfiguration.applyByPostProcess && this._imageProcessingConfiguration.bind(gx), this._setEngineBasedOnBlendMode(xx), gx._multiTarget && ep.e._BindZeroAlphaDiscard(Zx, gx);
        let fx = !1;
        try {
          ep.e._BindAttachmentsForEffect(Zx, gx) && (this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.notifyObservers(gx), this._useInstancing ? this._scene?.forceWireframe ? Zx.drawElementsType(6, 0, 10, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : Zx.drawArraysType(7, 0, 4, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : this._scene?.forceWireframe ? Zx.drawElementsType(1, 0, 10 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)) : Zx.drawElementsType(0, 0, 6 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)), fx = !0)
        } finally {
          ep.e._RestoreAttachments(Zx)
        }
        return fx ? this._particles.length : 0
      }
      render() {
        if (!this.isReady() || !this._particles.length && !this._useFixedCapacityForSnapshot) return 0;
        const xx = this._engine;
        let px;
        return xx.setState && (xx.setState(!1), this.forceDepthWrite && xx.setDepthWrite(!0)), px = this.blendMode === hx.BLENDMODE_MULTIPLYADD ? this._render(hx.BLENDMODE_MULTIPLY) + this._render(hx.BLENDMODE_ADD) : this._render(this.blendMode), this._engine.unbindInstanceAttributes(), this._engine.setAlphaMode(0), px
      }
      _onDispose() {}
      dispose() {
        let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this._engine._onReleaseRenderPassObservable?.remove(this._renderPassObserver), this._renderPassObserver = null, this.resetDrawCache(), this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._indexBuffer && (this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null), this._linesIndexBuffer && (this._engine._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null), this._linesIndexBufferUseInstancing && (this._engine._releaseBuffer(this._linesIndexBufferUseInstancing), this._linesIndexBufferUseInstancing = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayObject = null), xx && this.particleTexture && (this.particleTexture.dispose(), this.particleTexture = null), xx && this.noiseTexture && (this.noiseTexture.dispose(), this.noiseTexture = null), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._onDispose(px, gx), this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.clear(), this._scene) {
          const xx = this._scene.jH.indexOf(this);
          xx > -1 && this._scene.jH.splice(xx, 1), this._scene._activeParticleSystems.dispose()
        }
        this.sG.notifyObservers(this), this.sG.clear(), this.onStoppedObservable.clear(), this.onStartedObservable.clear(), this.reset(), this._isDisposed = !0
      }
    }
    Xp.ForceGLSL = !1;
    var yp, Dp = gx(40711);
    ! function(xx) {
      xx[xx.ATTACHED = 0] = "ATTACHED", xx[xx.END = 1] = "END"
    }(yp || (yp = {}));
    class Jp {
      constructor(xx) {
        if (this.particleSystem = xx, this.type = 1, this.inheritDirection = !1, this.inheritedVelocityAmount = 0, !xx.emitter || !xx.emitter.dispose) {
          const px = (0, Dp.e)("BABYLON.AbstractMesh");
          xx.emitter = new px("SubemitterSystemEmitter", xx.pG()), xx._disposeEmitterOnDispose = !0
        }
      }
      clone() {
        let xx = this.particleSystem.emitter;
        if (xx) {
          if (xx instanceof Ux.o) xx = xx.clone();
          else if (-1 !== xx.getClassName().indexOf("Mesh")) {
            xx = new((0, Dp.e)("BABYLON.Mesh"))("", xx.pG()), xx.isVisible = !1
          }
        } else xx = new Ux.o;
        const px = new Jp(this.particleSystem.clone(this.particleSystem.name, xx));
        return px.particleSystem.name += "Clone", px.type = this.type, px.inheritDirection = this.inheritDirection, px.inheritedVelocityAmount = this.inheritedVelocityAmount, px.particleSystem._disposeEmitterOnDispose = !0, px.particleSystem.disposeOnStop = !0, px
      }
      serialize() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const px = {};
        return px.type = this.type, px.inheritDirection = this.inheritDirection, px.inheritedVelocityAmount = this.inheritedVelocityAmount, px.particleSystem = this.particleSystem.serialize(xx), px
      }
      static _ParseParticleSystem(xx, px, gx) {
        throw (0, Qx.m)("ParseParticle")
      }
      static Parse(xx, px, gx) {
        const Zx = xx.particleSystem,
          Px = new Jp(Jp._ParseParticleSystem(Zx, px, gx, !0));
        return Px.type = xx.type, Px.inheritDirection = xx.inheritDirection, Px.inheritedVelocityAmount = xx.inheritedVelocityAmount, Px.particleSystem._isSubEmitter = !0, Px
      }
      dispose() {
        this.particleSystem.dispose()
      }
    }
    var Qp = gx(44021),
      Kp = gx(44143);
    const Wp = () => {};
    class tp {
      constructor() {
        this.particlePositionGenerator = Wp, this.particleDestinationGenerator = Wp, this.particleDirectionGenerator = Wp
      }
      startDirectionFunction(xx, px, gx, Zx) {
        const Px = Ux.i.rN[0];
        if (this.particleDirectionGenerator && this.particleDirectionGenerator !== Wp) this.particleDirectionGenerator(-1, gx, Px);
        else if (this.particleDestinationGenerator && this.particleDestinationGenerator !== Wp) {
          this.particleDestinationGenerator(-1, gx, Px);
          const xx = Ux.i.rN[1];
          Px.subtractToRef(gx.position, xx), xx.scaleToRef(1 / gx.lifeTime, Px)
        } else Px.set(0, 0, 0);
        Zx ? px.iJ(Px) : Ux.o.TransformNormalToRef(Px, xx, px)
      }
      startPositionFunction(xx, px, gx, Zx) {
        const Px = Ux.i.rN[0];
        this.particlePositionGenerator && this.particlePositionGenerator !== Wp ? this.particlePositionGenerator(-1, gx, Px) : Px.set(0, 0, 0), Zx ? px.iJ(Px) : Ux.o.TransformCoordinatesToRef(Px, xx, px)
      }
      clone() {
        const xx = new tp;
        return ax.d.DeepCopy(this, xx), xx
      }
      applyToShader(xx) {}
      buildUniformLayout(xx) {}
      getEffectDefines() {
        return "#define CUSTOMEMITTER"
      }
      getClassName() {
        return "CustomParticleEmitter"
      }
      serialize() {
        const xx = {};
        return xx.type = this.getClassName(), xx.particlePositionGenerator = this.particlePositionGenerator, xx.particleDestinationGenerator = this.particleDestinationGenerator, xx
      }
      parse(xx) {
        xx.particlePositionGenerator && (this.particlePositionGenerator = xx.particlePositionGenerator), xx.particleDestinationGenerator && (this.particleDestinationGenerator = xx.particleDestinationGenerator)
      }
    }
    const Op = Ux.o.Zero(),
      Vp = Ux.o.Zero(),
      Mp = Ux.o.Zero();
    class Gp {
      constructor() {
        this.strength = 0, this.position = Ux.o.Zero()
      }
      _processParticle(xx, px) {
        this.position.subtractToRef(xx.position, Op);
        const gx = Op.lengthSquared() + 1;
        Op.normalize().scaleToRef(this.strength / gx, Vp), Vp.scaleToRef(px._tempScaledUpdateSpeed, Mp), xx.direction.addInPlace(Mp)
      }
      serialize() {
        return {
          position: this.position.dbx(),
          strength: this.strength
        }
      }
    }
    const Sp = ["level", "hasAlpha", "getAlphaFromRGB", "gammaSpace", "coordinatesIndex", "coordinatesMode", "wrapU", "wrapV", "wrapR", "anisotropicFilteringLevel", "uOffset", "vOffset", "uScale", "vScale", "uAng", "vAng", "wAng", "uRotationCenter", "vRotationCenter", "wRotationCenter"];
    class ip extends Xp {
      constructor() {
        super(...arguments), this._disposeEmitterOnDispose = !1, this.doNotSerialize = !1, this.canStart = () => !0, this._flowMap = null, this._flowMapUpdate = null, this._source = null, this._blockReference = 0, this.flowMapStrength = 1, this._attractorUpdate = null, this.metadata = null, this._emitFromParticle = xx => {
          if (!this._subEmitters || 0 === this._subEmitters.length) return;
          const px = Math.floor(Math.random() * this._subEmitters.length);
          for (const gx of this._subEmitters[px])
            if (1 === gx.type) {
              const px = gx.clone();
              xx._inheritParticleInfoToSubEmitter(px), px.particleSystem._rootParticleSystem = this, this.activeSubSystems.push(px.particleSystem), px.particleSystem.start()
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
      set flowMap(xx) {
        this._flowMap !== xx && (this._flowMap = xx, this._flowMapUpdate && (Bp(this._flowMapUpdate), this._flowMapUpdate = null), xx && (this._flowMapUpdate = {
          process: xx => {
            const px = this.pG()?.getTransformMatrix();
            this._flowMap._processParticle(xx, this.flowMapStrength * this._tempScaledUpdateSpeed, px)
          },
          previousItem: null,
          nextItem: null
        }, Hp(this._flowMapUpdate, this._directionProcessing)))
      }
      addAttractor(xx) {
        super.addAttractor(xx), 1 === this._attractors.length && (this._attractorUpdate = {
          process: xx => {
            for (const px of this._attractors) px._processParticle(xx, this)
          },
          previousItem: null,
          nextItem: null
        }, Hp(this._attractorUpdate, this._directionProcessing))
      }
      removeAttractor(xx) {
        super.removeAttractor(xx), 0 === this._attractors.length && this._attractorUpdate && Bp(this._attractorUpdate)
      }
      start() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
        this.canStart() && super.start(xx)
      }
      _prepareSubEmitterInternalArray() {
        if (this._subEmitters = new Array, this.subEmitters)
          for (const xx of this.subEmitters) xx instanceof ip ? this._subEmitters.push([new Jp(xx)]) : xx instanceof Jp ? this._subEmitters.push([xx]) : xx instanceof Array && this._subEmitters.push(xx)
      }
      _stopSubEmitters() {
        if (this.activeSubSystems) {
          for (const xx of this.activeSubSystems) xx.stop(!0);
          this.activeSubSystems = []
        }
      }
      _removeFromRoot() {
        if (!this._rootParticleSystem) return;
        const xx = this._rootParticleSystem.activeSubSystems.indexOf(this); - 1 !== xx && this._rootParticleSystem.activeSubSystems.splice(xx, 1), this._rootParticleSystem = null
      }
      _preStart() {
        this._prepareSubEmitterInternalArray(), this._subEmitters && 0 != this._subEmitters.length && (this.activeSubSystems = [])
      }
      _postStop(xx) {
        xx && this._stopSubEmitters()
      }
      _prepareParticle(xx) {
        if (this._subEmitters && this._subEmitters.length > 0) {
          const px = this._subEmitters[Math.floor(Math.random() * this._subEmitters.length)];
          xx._properties.attachedSubEmitters = [];
          for (const gx of px)
            if (0 === gx.type) {
              const px = gx.clone();
              xx._properties.attachedSubEmitters.push(px), px.particleSystem.start()
            }
        }
      }
      _onDispose() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._removeFromRoot(), this.subEmitters && !this._subEmitters && this._prepareSubEmitterInternalArray(), xx && this.particles)
          for (const gx of this.particles)
            if (gx._properties.attachedSubEmitters)
              for (let xx = gx._properties.attachedSubEmitters.length - 1; xx >= 0; xx -= 1) gx._properties.attachedSubEmitters[xx].dispose();
        if (px && this.activeSubSystems)
          for (let gx = this.activeSubSystems.length - 1; gx >= 0; gx -= 1) this.activeSubSystems[gx].dispose();
        if (this._subEmitters && this._subEmitters.length) {
          for (let xx = 0; xx < this._subEmitters.length; xx++)
            for (const px of this._subEmitters[xx]) px.dispose();
          this._subEmitters = [], this.subEmitters = []
        }
        this._disposeEmitterOnDispose && this.emitter && this.emitter.dispose && this.emitter.dispose(!0)
      }
      static _Parse(xx, px, gx, Zx) {
        let Px;
        Px = gx instanceof Qp.c ? null : gx;
        const bx = (0, Dp.e)("BABYLON.Texture");
        if (bx && Px)
          if (xx.texture) px.particleTexture = bx.Parse(xx.texture, Px, Zx);
          else if (xx.textureName) {
          const gx = xx.textureSettings;
          if (px.particleTexture = new bx(Zx + xx.textureName, Px, !1, void 0 === xx.invertY || xx.invertY, gx ? gx.samplingMode : void 0), px.particleTexture.name = xx.textureName, gx) {
            const xx = px.particleTexture;
            for (const px of Sp) void 0 !== gx[px] && (xx[px] = gx[px])
          }
        }
        if (xx.emitterId || 0 === xx.emitterId || void 0 !== xx.emitter ? (xx.emitterId || 0 === xx.emitterId) && Px ? (px.emitter = Px.getLastMeshById(xx.emitterId), px.emitter || (px.emitter = Ux.o.Zero())) : px.emitter = Ux.o.FromArray(xx.emitter) : px.emitter = Ux.o.Zero(), px.isLocal = !!xx.isLocal, void 0 !== xx.renderingGroupId && (px.renderingGroupId = xx.renderingGroupId), void 0 !== xx.isBillboardBased && (px.isBillboardBased = xx.isBillboardBased), void 0 !== xx.billboardMode && (px.billboardMode = xx.billboardMode), void 0 !== xx.useLogarithmicDepth && (px.useLogarithmicDepth = xx.useLogarithmicDepth), xx.animations) {
          for (let gx = 0; gx < xx.animations.length; gx++) {
            const Zx = xx.animations[gx],
              Px = (0, Dp.e)("BABYLON.Animation");
            Px && px.animations.push(Px.Parse(Zx))
          }
          px.beginAnimationOnStart = xx.beginAnimationOnStart, px.beginAnimationFrom = xx.beginAnimationFrom, px.beginAnimationTo = xx.beginAnimationTo, px.beginAnimationLoop = xx.beginAnimationLoop
        }
        if (xx.autoAnimate && Px && Px.beginAnimation(px, xx.autoAnimateFrom, xx.autoAnimateTo, xx.autoAnimateLoop, xx.autoAnimateSpeed || 1), px.startDelay = 0 | xx.startDelay, px.minAngularSpeed = xx.minAngularSpeed, px.maxAngularSpeed = xx.maxAngularSpeed, px.minSize = xx.minSize, px.maxSize = xx.maxSize, xx.minScaleX && (px.minScaleX = xx.minScaleX, px.maxScaleX = xx.maxScaleX, px.minScaleY = xx.minScaleY, px.maxScaleY = xx.maxScaleY), void 0 !== xx.preWarmCycles && (px.preWarmCycles = xx.preWarmCycles, px.preWarmStepOffset = xx.preWarmStepOffset), void 0 !== xx.minInitialRotation && (px.minInitialRotation = xx.minInitialRotation, px.maxInitialRotation = xx.maxInitialRotation), px.minLifeTime = xx.minLifeTime, px.maxLifeTime = xx.maxLifeTime, px.minEmitPower = xx.minEmitPower, px.maxEmitPower = xx.maxEmitPower, px.emitRate = xx.emitRate, px.gravity = Ux.o.FromArray(xx.gravity), xx.noiseStrength && (px.noiseStrength = Ux.o.FromArray(xx.noiseStrength)), px.color1 = kx.c.FromArray(xx.color1), px.color2 = kx.c.FromArray(xx.color2), px.colorDead = kx.c.FromArray(xx.colorDead), px.updateSpeed = xx.updateSpeed, px.targetStopDuration = xx.targetStopDuration, px.blendMode = xx.blendMode, xx.colorGradients)
          for (const Ux of xx.colorGradients) px.addColorGradient(Ux.gradient, kx.c.FromArray(Ux.color1), Ux.color2 ? kx.c.FromArray(Ux.color2) : void 0);
        if (xx.rampGradients) {
          for (const gx of xx.rampGradients) px.addRampGradient(gx.gradient, kx.b.FromArray(gx.color));
          px.useRampGradients = xx.useRampGradients
        }
        if (xx.colorRemapGradients)
          for (const Ux of xx.colorRemapGradients) px.addColorRemapGradient(Ux.gradient, void 0 !== Ux.factor1 ? Ux.factor1 : Ux.factor, Ux.factor2);
        if (xx.alphaRemapGradients)
          for (const Ux of xx.alphaRemapGradients) px.addAlphaRemapGradient(Ux.gradient, void 0 !== Ux.factor1 ? Ux.factor1 : Ux.factor, Ux.factor2);
        if (xx.sizeGradients)
          for (const Ux of xx.sizeGradients) px.addSizeGradient(Ux.gradient, void 0 !== Ux.factor1 ? Ux.factor1 : Ux.factor, Ux.factor2);
        if (xx.angularSpeedGradients)
          for (const Ux of xx.angularSpeedGradients) px.addAngularSpeedGradient(Ux.gradient, void 0 !== Ux.factor1 ? Ux.factor1 : Ux.factor, Ux.factor2);
        if (xx.velocityGradients)
          for (const Ux of xx.velocityGradients) px.addVelocityGradient(Ux.gradient, void 0 !== Ux.factor1 ? Ux.factor1 : Ux.factor, Ux.factor2);
        if (xx.dragGradients)
          for (const Ux of xx.dragGradients) px.addDragGradient(Ux.gradient, void 0 !== Ux.factor1 ? Ux.factor1 : Ux.factor, Ux.factor2);
        if (xx.emitRateGradients)
          for (const Ux of xx.emitRateGradients) px.addEmitRateGradient(Ux.gradient, void 0 !== Ux.factor1 ? Ux.factor1 : Ux.factor, Ux.factor2);
        if (xx.startSizeGradients)
          for (const Ux of xx.startSizeGradients) px.addStartSizeGradient(Ux.gradient, void 0 !== Ux.factor1 ? Ux.factor1 : Ux.factor, Ux.factor2);
        if (xx.lifeTimeGradients)
          for (const Ux of xx.lifeTimeGradients) px.addLifeTimeGradient(Ux.gradient, void 0 !== Ux.factor1 ? Ux.factor1 : Ux.factor, Ux.factor2);
        if (xx.limitVelocityGradients) {
          for (const gx of xx.limitVelocityGradients) px.addLimitVelocityGradient(gx.gradient, void 0 !== gx.factor1 ? gx.factor1 : gx.factor, gx.factor2);
          px.limitVelocityDamping = xx.limitVelocityDamping
        }
        if (xx.noiseTexture && Px) {
          const gx = (0, Dp.e)("BABYLON.ProceduralTexture");
          px.noiseTexture = gx.Parse(xx.noiseTexture, Px, Zx)
        }
        let Fx;
        if (xx.particleEmitterType) {
          switch (xx.particleEmitterType.type) {
            case "SphereParticleEmitter":
              Fx = new Ix;
              break;
            case "SphereDirectedParticleEmitter":
              Fx = new cx;
              break;
            case "ConeEmitter":
            case "ConeParticleEmitter":
              Fx = new dx;
              break;
            case "ConeDirectedParticleEmitter":
              Fx = new Yx;
              break;
            case "CylinderParticleEmitter":
              Fx = new vx.f;
              break;
            case "CylinderDirectedParticleEmitter":
              Fx = new vx.e;
              break;
            case "HemisphericParticleEmitter":
              Fx = new lx;
              break;
            case "PointParticleEmitter":
              Fx = new Nx;
              break;
            case "MeshParticleEmitter":
              Fx = new qx;
              break;
            case "CustomParticleEmitter":
              Fx = new tp;
              break;
            default:
              Fx = new sx.b
          }
          Fx.parse(xx.particleEmitterType, Px)
        } else Fx = new sx.b, Fx.parse(xx, Px);
        px.particleEmitterType = Fx, px.startSpriteCellID = xx.startSpriteCellID, px.endSpriteCellID = xx.endSpriteCellID, px.spriteCellLoop = xx.spriteCellLoop ?? !0, px.spriteCellWidth = xx.spriteCellWidth, px.spriteCellHeight = xx.spriteCellHeight, px.spriteCellChangeSpeed = xx.spriteCellChangeSpeed, px.spriteRandomStartCell = xx.spriteRandomStartCell, px.disposeOnStop = xx.disposeOnStop ?? !1, px.manualEmitCount = xx.manualEmitCount ?? -1
      }
      static Parse(xx, px, gx) {
        let Zx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Px = arguments.length > 4 ? arguments[4] : void 0;
        const bx = xx.name;
        let Fx, fx, zx = null,
          sx = null;
        if (px instanceof Qp.c ? Fx = px : (fx = px, Fx = fx.uN()), xx.customShader && (0, Qx.d)(Fx.createEffectForParticles)) {
          sx = xx.customShader;
          const px = sx.shaderOptions.defines.length > 0 ? sx.shaderOptions.defines.join("\n") : "";
          zx = Fx.createEffectForParticles(sx.shaderPath.fragmentElement, sx.shaderOptions.uniforms, sx.shaderOptions.samplers, px)
        }
        const ax = new ip(bx, Px || xx.capacity, px, zx, xx.isAnimationSheetEnabled);
        if (ax.customShader = sx, ax._rootUrl = gx, xx.id && (ax.id = xx.id), xx.subEmitters) {
          ax.subEmitters = [];
          for (const Zx of xx.subEmitters) {
            const xx = [];
            for (const Px of Zx) xx.push(Jp.Parse(Px, px, gx));
            ax.subEmitters.push(xx)
          }
        }
        if (xx.attractors)
          for (const kx of xx.attractors) {
            const xx = new Gp;
            xx.position = Ux.o.FromArray(kx.position), xx.strength = kx.strength, ax.addAttractor(xx)
          }
        return ip._Parse(xx, ax, px, gx), xx.textureMask && (ax.textureMask = kx.c.FromArray(xx.textureMask)), xx.worldOffset && (ax.worldOffset = Ux.o.FromArray(xx.worldOffset)), xx.preventAutoStart && (ax.preventAutoStart = xx.preventAutoStart), xx.metadata && (ax.metadata = xx.metadata), Zx || ax.preventAutoStart || ax.start(), ax
      }
      serialize() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const px = {};
        if (ip._Serialize(px, this, xx), px.textureMask = this.textureMask.dbx(), px.customShader = this.customShader, px.preventAutoStart = this.preventAutoStart, px.worldOffset = this.worldOffset.dbx(), this.metadata && (px.metadata = this.metadata), this.subEmitters) {
          px.subEmitters = [], this._subEmitters || this._prepareSubEmitterInternalArray();
          for (const gx of this._subEmitters) {
            const Zx = [];
            for (const px of gx) px.particleSystem.doNotSerialize || Zx.push(px.serialize(xx));
            px.subEmitters.push(Zx)
          }
        }
        if (this._attractors && this._attractors.length) {
          px.attractors = [];
          for (const xx of this._attractors) px.attractors.push(xx.serialize())
        }
        return px
      }
      static _Serialize(xx, px, gx) {
        if (xx.name = px.name, xx.id = px.id, xx.capacity = px.getCapacity(), xx.disposeOnStop = px.disposeOnStop, xx.manualEmitCount = px.manualEmitCount, px.emitter.position) {
          const gx = px.emitter;
          xx.emitterId = gx.id
        } else {
          const gx = px.emitter;
          xx.emitter = gx.dbx()
        }
        if (px.particleEmitterType && (xx.particleEmitterType = px.particleEmitterType.serialize()), px.particleTexture)
          if (gx) xx.texture = px.particleTexture.serialize();
          else {
            const gx = px.particleTexture;
            xx.textureName = px.particleTexture.name, xx.invertY = !!gx._invertY;
            const Zx = {};
            for (const xx of Sp) Zx[xx] = gx[xx];
            Zx.samplingMode = gx.samplingMode, xx.textureSettings = Zx
          } xx.isLocal = px.isLocal, Kp.e.AppendSerializedAnimations(px, xx), xx.beginAnimationOnStart = px.beginAnimationOnStart, xx.beginAnimationFrom = px.beginAnimationFrom, xx.beginAnimationTo = px.beginAnimationTo, xx.beginAnimationLoop = px.beginAnimationLoop, xx.startDelay = px.startDelay, xx.renderingGroupId = px.renderingGroupId, xx.isBillboardBased = px.isBillboardBased, xx.billboardMode = px.billboardMode, xx.minAngularSpeed = px.minAngularSpeed, xx.maxAngularSpeed = px.maxAngularSpeed, xx.minSize = px.minSize, xx.maxSize = px.maxSize, xx.minScaleX = px.minScaleX, xx.maxScaleX = px.maxScaleX, xx.minScaleY = px.minScaleY, xx.maxScaleY = px.maxScaleY, xx.minEmitPower = px.minEmitPower, xx.maxEmitPower = px.maxEmitPower, xx.minLifeTime = px.minLifeTime, xx.maxLifeTime = px.maxLifeTime, xx.emitRate = px.emitRate, xx.gravity = px.gravity.dbx(), xx.noiseStrength = px.noiseStrength.dbx(), xx.color1 = px.color1.dbx(), xx.color2 = px.color2.dbx(), xx.colorDead = px.colorDead.dbx(), xx.updateSpeed = px.updateSpeed, xx.targetStopDuration = px.targetStopDuration, xx.blendMode = px.blendMode, xx.preWarmCycles = px.preWarmCycles, xx.preWarmStepOffset = px.preWarmStepOffset, xx.minInitialRotation = px.minInitialRotation, xx.maxInitialRotation = px.maxInitialRotation, xx.startSpriteCellID = px.startSpriteCellID, xx.spriteCellLoop = px.spriteCellLoop, xx.endSpriteCellID = px.endSpriteCellID, xx.spriteCellChangeSpeed = px.spriteCellChangeSpeed, xx.spriteCellWidth = px.spriteCellWidth, xx.spriteCellHeight = px.spriteCellHeight, xx.spriteRandomStartCell = px.spriteRandomStartCell, xx.isAnimationSheetEnabled = px.isAnimationSheetEnabled, xx.useLogarithmicDepth = px.useLogarithmicDepth;
        const Zx = px.getColorGradients();
        if (Zx) {
          xx.colorGradients = [];
          for (const px of Zx) {
            const gx = {
              gradient: px.gradient,
              color1: px.color1.dbx()
            };
            px.color2 ? gx.color2 = px.color2.dbx() : gx.color2 = px.color1.dbx(), xx.colorGradients.push(gx)
          }
        }
        const Px = px.getRampGradients();
        if (Px) {
          xx.rampGradients = [];
          for (const px of Px) {
            const gx = {
              gradient: px.gradient,
              color: px.color.dbx()
            };
            xx.rampGradients.push(gx)
          }
          xx.useRampGradients = px.useRampGradients
        }
        const Ux = px.getColorRemapGradients();
        if (Ux) {
          xx.colorRemapGradients = [];
          for (const px of Ux) {
            const gx = {
              gradient: px.gradient,
              factor1: px.factor1
            };
            void 0 !== px.factor2 ? gx.factor2 = px.factor2 : gx.factor2 = px.factor1, xx.colorRemapGradients.push(gx)
          }
        }
        const bx = px.getAlphaRemapGradients();
        if (bx) {
          xx.alphaRemapGradients = [];
          for (const px of bx) {
            const gx = {
              gradient: px.gradient,
              factor1: px.factor1
            };
            void 0 !== px.factor2 ? gx.factor2 = px.factor2 : gx.factor2 = px.factor1, xx.alphaRemapGradients.push(gx)
          }
        }
        const Fx = px.getSizeGradients();
        if (Fx) {
          xx.sizeGradients = [];
          for (const px of Fx) {
            const gx = {
              gradient: px.gradient,
              factor1: px.factor1
            };
            void 0 !== px.factor2 ? gx.factor2 = px.factor2 : gx.factor2 = px.factor1, xx.sizeGradients.push(gx)
          }
        }
        const fx = px.getAngularSpeedGradients();
        if (fx) {
          xx.angularSpeedGradients = [];
          for (const px of fx) {
            const gx = {
              gradient: px.gradient,
              factor1: px.factor1
            };
            void 0 !== px.factor2 ? gx.factor2 = px.factor2 : gx.factor2 = px.factor1, xx.angularSpeedGradients.push(gx)
          }
        }
        const zx = px.getVelocityGradients();
        if (zx) {
          xx.velocityGradients = [];
          for (const px of zx) {
            const gx = {
              gradient: px.gradient,
              factor1: px.factor1
            };
            void 0 !== px.factor2 ? gx.factor2 = px.factor2 : gx.factor2 = px.factor1, xx.velocityGradients.push(gx)
          }
        }
        const kx = px.getDragGradients();
        if (kx) {
          xx.dragGradients = [];
          for (const px of kx) {
            const gx = {
              gradient: px.gradient,
              factor1: px.factor1
            };
            void 0 !== px.factor2 ? gx.factor2 = px.factor2 : gx.factor2 = px.factor1, xx.dragGradients.push(gx)
          }
        }
        const sx = px.getEmitRateGradients();
        if (sx) {
          xx.emitRateGradients = [];
          for (const px of sx) {
            const gx = {
              gradient: px.gradient,
              factor1: px.factor1
            };
            void 0 !== px.factor2 ? gx.factor2 = px.factor2 : gx.factor2 = px.factor1, xx.emitRateGradients.push(gx)
          }
        }
        const ax = px.getStartSizeGradients();
        if (ax) {
          xx.startSizeGradients = [];
          for (const px of ax) {
            const gx = {
              gradient: px.gradient,
              factor1: px.factor1
            };
            void 0 !== px.factor2 ? gx.factor2 = px.factor2 : gx.factor2 = px.factor1, xx.startSizeGradients.push(gx)
          }
        }
        const wx = px.getLifeTimeGradients();
        if (wx) {
          xx.lifeTimeGradients = [];
          for (const px of wx) {
            const gx = {
              gradient: px.gradient,
              factor1: px.factor1
            };
            void 0 !== px.factor2 ? gx.factor2 = px.factor2 : gx.factor2 = px.factor1, xx.lifeTimeGradients.push(gx)
          }
        }
        const Nx = px.getLimitVelocityGradients();
        if (Nx) {
          xx.limitVelocityGradients = [];
          for (const px of Nx) {
            const gx = {
              gradient: px.gradient,
              factor1: px.factor1
            };
            void 0 !== px.factor2 ? gx.factor2 = px.factor2 : gx.factor2 = px.factor1, xx.limitVelocityGradients.push(gx)
          }
          xx.limitVelocityDamping = px.limitVelocityDamping
        }
        px.noiseTexture && (xx.noiseTexture = px.noiseTexture.serialize())
      }
      clone(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Zx = {
          ...this._customWrappers
        };
        let Px = null;
        const Ux = this._engine;
        if ((0, Qx.d)(Ux.createEffectForParticles) && null != this.customShader) {
          Px = this.customShader;
          const xx = Px.shaderOptions.defines.length > 0 ? Px.shaderOptions.defines.join("\n") : "",
            px = Ux.createEffectForParticles(Px.shaderPath.fragmentElement, Px.shaderOptions.uniforms, Px.shaderOptions.samplers, xx);
          Zx[0] ? Zx[0].effect = px : this.setCustomEffect(px, 0)
        }
        const bx = this.serialize(gx),
          Fx = !1 === gx && this.particleTexture ? this.particleTexture.clone() : null;
        Fx && (bx.textureName = void 0);
        const fx = ip.Parse(bx, this._scene || this._engine, this._rootUrl);
        return fx.name = xx, fx.customShader = Px, fx._customWrappers = Zx, Fx && (fx.particleTexture = Fx), void 0 === px && (px = this.emitter), this.noiseTexture && (fx.noiseTexture = this.noiseTexture.clone()), fx.emitter = px, this.preventAutoStart || fx.start(), fx
      }
    }
    ip.BILLBOARDMODE_Y = 2, ip.BILLBOARDMODE_ALL = 7, ip.BILLBOARDMODE_STRETCHED = 8, ip.BILLBOARDMODE_STRETCHED_LOCAL = 9;
    let rp = !1;
    rp || (rp = !0, Jp._ParseParticleSystem = ip.Parse)
  },
  57073: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      SkyMaterial: () => dx,
      _MaxColorValueForRenderTarget: () => vx
    });
    var Zx = gx(44117),
      Px = gx(44122),
      Ux = gx(44143),
      bx = gx(40660),
      Fx = gx(44389),
      fx = gx(44447),
      zx = gx(57021),
      kx = gx(45242),
      sx = gx(44206),
      ax = gx(40711),
      wx = gx(44478),
      Nx = gx(44455),
      lx = gx(44437),
      Ix = gx(44430);
    class cx extends Fx.c {
      constructor() {
        super(), this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.VERTEXCOLOR = !1, this.VERTEXALPHA = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.SKIPFINALCOLORCLAMP = !1, this.DITHER = !1, this.LOGARITHMICDEPTH = !1, this.SKY_RAW_HDR_OUTPUT = !1, this.rebuild()
      }
    }

    function vx(xx) {
      switch (xx) {
        case zx.e.TEXTURETYPE_HALF_FLOAT:
          return 65504;
        case zx.e.TEXTURETYPE_FLOAT:
          return 3e38;
        default:
          return 1
      }
    }
    let dx = (() => {
      var xx;
      let px, Fx, zx, ax, dx, Yx, qx, hx, nx, ox, Lx, Tx, Cx, Hx, Bx, ex = fx.d,
        Xx = [],
        yx = [],
        Dx = [],
        Jx = [],
        Qx = [],
        Kx = [],
        Wx = [],
        tx = [],
        Ox = [],
        Vx = [],
        Mx = [],
        Gx = [],
        Sx = [],
        ux = [],
        ix = [],
        rx = [],
        mx = [],
        Ex = [],
        jx = [],
        Rx = [],
        Ax = [],
        xp = [],
        pp = [],
        gp = [],
        Zp = [],
        Pp = [],
        Up = [],
        bp = [],
        Fp = [],
        fp = [];
      return xx = class extends ex {
        constructor(xx, px) {
          super(xx, px, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.luminance = (0, Zx.l)(this, Xx, 1), this.turbidity = ((0, Zx.l)(this, yx), (0, Zx.l)(this, Dx, 10)), this.rayleigh = ((0, Zx.l)(this, Jx), (0, Zx.l)(this, Qx, 2)), this.mieCoefficient = ((0, Zx.l)(this, Kx), (0, Zx.l)(this, Wx, .005)), this.mieDirectionalG = ((0, Zx.l)(this, tx), (0, Zx.l)(this, Ox, .8)), this.distance = ((0, Zx.l)(this, Vx), (0, Zx.l)(this, Mx, 500)), this.inclination = ((0, Zx.l)(this, Gx), (0, Zx.l)(this, Sx, .49)), this.azimuth = ((0, Zx.l)(this, ux), (0, Zx.l)(this, ix, .25)), this.sunPosition = ((0, Zx.l)(this, rx), (0, Zx.l)(this, mx, new bx.rN(0, 100, 0))), this.useSunPosition = ((0, Zx.l)(this, Ex), (0, Zx.l)(this, jx, !1)), this.cameraOffset = ((0, Zx.l)(this, Rx), (0, Zx.l)(this, Ax, bx.rN.Zero())), this.up = ((0, Zx.l)(this, xp), (0, Zx.l)(this, pp, bx.rN.Up())), this.dithering = ((0, Zx.l)(this, gp), (0, Zx.l)(this, Zp, !1)), this.rawHdrOutput = ((0, Zx.l)(this, Pp), (0, Zx.l)(this, Up, !1)), this.cloudiness = ((0, Zx.l)(this, bp), (0, Zx.l)(this, Fp, 0)), this._cameraPosition = ((0, Zx.l)(this, fp), bx.rN.Zero()), this._skyOrientation = new bx.Quaternion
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
        isReadyForSubMesh(px, gx) {
          const Zx = gx._drawWrapper;
          if (this.isFrozen && Zx.effect && Zx._wasPreviouslyReady) return !0;
          gx.materialDefines || (gx.materialDefines = new cx);
          const Px = gx.materialDefines,
            Ux = this.pG();
          if (this._isReadyForSubMesh(gx)) return !0;
          if ((0, Ix.bb)(px, Ux, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, !1, Px, void 0, void 0, void 0, this._isVertexOutputInvariant), (0, Ix.T)(px, Px, !0, !1), Px.IMAGEPROCESSINGPOSTPROCESS !== Ux.imageProcessingConfiguration.applyByPostProcess && Px.markAsMiscDirty(), Px.DITHER !== this.dithering && Px.markAsMiscDirty(), Px.SKY_RAW_HDR_OUTPUT !== this.rawHdrOutput && Px.markAsMiscDirty(), Px.isDirty) {
            Px.markAsProcessed(), Ux.resetCachedMaterial();
            const px = new Nx.c;
            Px.FOG && px.addFallback(1, "FOG"), Px.IMAGEPROCESSINGPOSTPROCESS = Ux.imageProcessingConfiguration.applyByPostProcess, Px.DITHER = this.dithering, Px.SKY_RAW_HDR_OUTPUT = this.rawHdrOutput;
            const Zx = [kx.g.PositionKind];
            Px.VERTEXCOLOR && Zx.push(kx.g.ColorKind);
            const bx = "sky",
              Fx = ["world", "viewProjection", "view", "vFogInfos", "vFogColor", "logarithmicDepthConstant", "pointSize", "luminance", "turbidity", "rayleigh", "mieCoefficient", "mieDirectionalG", "sunPosition", "cameraPosition", "cameraOffset", "up", "cloudiness", "maxColorValue"];
            (0, lx.d)(Fx);
            const fx = Px.toString();
            gx.setEffect(Ux.uN().createEffect(bx, {
              attributes: Zx,
              uniformsNames: Fx,
              uniformBuffersNames: [],
              samplers: [],
              defines: fx,
              fallbacks: px,
              onCompiled: this.onCompiled,
              onError: this.onError,
              shaderLanguage: this._shaderLanguage,
              extraInitializationsAsync: xx._ShaderLoader.getLoadCallback(this._shaderLanguage)
            }, Ux.uN()), Px, this._materialContext)
          }
          return !(!gx.effect || !gx.effect.isReady()) && (Px._renderId = Ux.getRenderId(), Zx._wasPreviouslyReady = !0, !0)
        }
        bindForSubMesh(xx, px, gx) {
          const Zx = this.pG(),
            Px = gx.materialDefines;
          if (!Px) return;
          const Ux = gx.effect;
          if (!Ux) return;
          this._activeEffect = Ux, this.bindOnlyWorldMatrix(xx), this._activeEffect.setMatrix("viewProjection", Zx.getTransformMatrix()), this._mustRebind(Zx, Ux, gx) && ((0, lx.f)(Ux, this, Zx), this.pointsCloud && this._activeEffect.setFloat("pointSize", this.pointSize), this._useLogarithmicDepth && (0, Ix.u)(Px, Ux, Zx)), Zx.fogEnabled && px.applyFog && Zx.fogMode !== sx.c.FOGMODE_NONE && this._activeEffect.setMatrix("view", Zx.getViewMatrix()), (0, Ix.j)(Zx, px, this._activeEffect, this.rawHdrOutput);
          const Fx = Zx.activeCamera;
          if (Fx) {
            const xx = Fx.getWorldMatrix();
            this._cameraPosition.x = xx.m[12], this._cameraPosition.y = xx.m[13], this._cameraPosition.z = xx.m[14], this._activeEffect.setVector3("cameraPosition", bx.TmpVectors.rN[0].iJ(this._cameraPosition).wzx(Zx.floatingOriginOffset))
          }
          if (this._activeEffect.setVector3("cameraOffset", this.cameraOffset), this._activeEffect.setVector3("up", this.up), (this.rawHdrOutput || this.luminance > 0) && this._activeEffect.setFloat("luminance", this.luminance), this._activeEffect.setFloat("turbidity", this.turbidity), this._activeEffect.setFloat("rayleigh", this.rayleigh), this._activeEffect.setFloat("mieCoefficient", this.mieCoefficient), this._activeEffect.setFloat("mieDirectionalG", this.mieDirectionalG), this._activeEffect.setFloat("cloudiness", this.cloudiness), this.rawHdrOutput) {
            const xx = Zx.uN()._currentRenderTarget;
            this._activeEffect.setFloat("maxColorValue", vx(xx?.texture?.type))
          }
          if (!this.useSunPosition) {
            const xx = Math.PI * (this.inclination - .5),
              px = 2 * Math.PI * (this.azimuth - .5);
            this.sunPosition.x = this.distance * Math.cos(px) * Math.cos(xx), this.sunPosition.y = this.distance * Math.sin(-xx), this.sunPosition.z = this.distance * Math.sin(px) * Math.cos(xx), bx.Quaternion.FromUnitVectorsToRef(bx.rN.UpReadOnly, this.up, this._skyOrientation), this.sunPosition.rotateByQuaternionToRef(this._skyOrientation, this.sunPosition)
          }
          this._activeEffect.setVector3("sunPosition", this.sunPosition), this._afterBind(px, this._activeEffect, gx)
        }
        getAnimatables() {
          return []
        }
        dispose(xx) {
          super.dispose(xx)
        }
        clone(px) {
          return Ux.e.Clone((() => new xx(px, this.pG())), this)
        }
        serialize() {
          const xx = super.serialize();
          return xx.customType = "BABYLON.SkyMaterial", xx
        }
        getClassName() {
          return "SkyMaterial"
        }
        static Parse(px, gx, Zx) {
          return Ux.e.Parse((() => new xx(px.name, gx)), px, gx, Zx)
        }
      }, (() => {
        const gx = "function" === typeof Symbol && Symbol.metadata ? Object.create(ex[Symbol.metadata] ?? null) : void 0;
        px = [(0, Px.L)()], Fx = [(0, Px.L)()], zx = [(0, Px.L)()], ax = [(0, Px.L)()], dx = [(0, Px.L)()], Yx = [(0, Px.L)()], qx = [(0, Px.L)()], hx = [(0, Px.L)()], nx = [(0, Px.H)()], ox = [(0, Px.L)()], Lx = [(0, Px.H)()], Tx = [(0, Px.H)()], Cx = [(0, Px.L)()], Hx = [(0, Px.L)()], Bx = [(0, Px.L)()], (0, Zx.h)(null, null, px, {
          kind: "field",
          name: "luminance",
          static: !1,
          private: !1,
          access: {
            has: xx => "luminance" in xx,
            get: xx => xx.luminance,
            set: (xx, px) => {
              xx.luminance = px
            }
          },
          metadata: gx
        }, Xx, yx), (0, Zx.h)(null, null, Fx, {
          kind: "field",
          name: "turbidity",
          static: !1,
          private: !1,
          access: {
            has: xx => "turbidity" in xx,
            get: xx => xx.turbidity,
            set: (xx, px) => {
              xx.turbidity = px
            }
          },
          metadata: gx
        }, Dx, Jx), (0, Zx.h)(null, null, zx, {
          kind: "field",
          name: "rayleigh",
          static: !1,
          private: !1,
          access: {
            has: xx => "rayleigh" in xx,
            get: xx => xx.rayleigh,
            set: (xx, px) => {
              xx.rayleigh = px
            }
          },
          metadata: gx
        }, Qx, Kx), (0, Zx.h)(null, null, ax, {
          kind: "field",
          name: "mieCoefficient",
          static: !1,
          private: !1,
          access: {
            has: xx => "mieCoefficient" in xx,
            get: xx => xx.mieCoefficient,
            set: (xx, px) => {
              xx.mieCoefficient = px
            }
          },
          metadata: gx
        }, Wx, tx), (0, Zx.h)(null, null, dx, {
          kind: "field",
          name: "mieDirectionalG",
          static: !1,
          private: !1,
          access: {
            has: xx => "mieDirectionalG" in xx,
            get: xx => xx.mieDirectionalG,
            set: (xx, px) => {
              xx.mieDirectionalG = px
            }
          },
          metadata: gx
        }, Ox, Vx), (0, Zx.h)(null, null, Yx, {
          kind: "field",
          name: "distance",
          static: !1,
          private: !1,
          access: {
            has: xx => "distance" in xx,
            get: xx => xx.distance,
            set: (xx, px) => {
              xx.distance = px
            }
          },
          metadata: gx
        }, Mx, Gx), (0, Zx.h)(null, null, qx, {
          kind: "field",
          name: "inclination",
          static: !1,
          private: !1,
          access: {
            has: xx => "inclination" in xx,
            get: xx => xx.inclination,
            set: (xx, px) => {
              xx.inclination = px
            }
          },
          metadata: gx
        }, Sx, ux), (0, Zx.h)(null, null, hx, {
          kind: "field",
          name: "azimuth",
          static: !1,
          private: !1,
          access: {
            has: xx => "azimuth" in xx,
            get: xx => xx.azimuth,
            set: (xx, px) => {
              xx.azimuth = px
            }
          },
          metadata: gx
        }, ix, rx), (0, Zx.h)(null, null, nx, {
          kind: "field",
          name: "sunPosition",
          static: !1,
          private: !1,
          access: {
            has: xx => "sunPosition" in xx,
            get: xx => xx.sunPosition,
            set: (xx, px) => {
              xx.sunPosition = px
            }
          },
          metadata: gx
        }, mx, Ex), (0, Zx.h)(null, null, ox, {
          kind: "field",
          name: "useSunPosition",
          static: !1,
          private: !1,
          access: {
            has: xx => "useSunPosition" in xx,
            get: xx => xx.useSunPosition,
            set: (xx, px) => {
              xx.useSunPosition = px
            }
          },
          metadata: gx
        }, jx, Rx), (0, Zx.h)(null, null, Lx, {
          kind: "field",
          name: "cameraOffset",
          static: !1,
          private: !1,
          access: {
            has: xx => "cameraOffset" in xx,
            get: xx => xx.cameraOffset,
            set: (xx, px) => {
              xx.cameraOffset = px
            }
          },
          metadata: gx
        }, Ax, xp), (0, Zx.h)(null, null, Tx, {
          kind: "field",
          name: "up",
          static: !1,
          private: !1,
          access: {
            has: xx => "up" in xx,
            get: xx => xx.up,
            set: (xx, px) => {
              xx.up = px
            }
          },
          metadata: gx
        }, pp, gp), (0, Zx.h)(null, null, Cx, {
          kind: "field",
          name: "dithering",
          static: !1,
          private: !1,
          access: {
            has: xx => "dithering" in xx,
            get: xx => xx.dithering,
            set: (xx, px) => {
              xx.dithering = px
            }
          },
          metadata: gx
        }, Zp, Pp), (0, Zx.h)(null, null, Hx, {
          kind: "field",
          name: "rawHdrOutput",
          static: !1,
          private: !1,
          access: {
            has: xx => "rawHdrOutput" in xx,
            get: xx => xx.rawHdrOutput,
            set: (xx, px) => {
              xx.rawHdrOutput = px
            }
          },
          metadata: gx
        }, Up, bp), (0, Zx.h)(null, null, Bx, {
          kind: "field",
          name: "cloudiness",
          static: !1,
          private: !1,
          access: {
            has: xx => "cloudiness" in xx,
            get: xx => xx.cloudiness,
            set: (xx, px) => {
              xx.cloudiness = px
            }
          },
          metadata: gx
        }, Fp, fp), gx && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: gx
        })
      })(), xx._ShaderLoader = new wx.c((() => [gx.e(690).then((() => gx(67680))), gx.e(683).then((() => gx(67682)))]), (() => [gx.e(707).then((() => gx(67689))), gx.e(701).then((() => gx(67693)))])), xx
    })();
    (0, ax.f)("BABYLON.SkyMaterial", dx)
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);