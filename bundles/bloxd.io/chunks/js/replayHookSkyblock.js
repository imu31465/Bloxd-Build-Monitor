export const id = 66;
export const ids = [66];
export const modules = {
  42374: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      SkyblockEntityFacing: () => Fx,
      needsSkyblockEntityFacing: () => bx
    });
    var Zx = gx(748),
      Px = gx(3595),
      Ux = gx(42376);

    function bx(xx, px) {
      if (xx.metaInfo === Zx.e || "Iron Guardian" === xx.type || "Gold Guardian" === xx.type) return !0;
      if ("Pig" === xx.type) return "sitting" === xx.pose;
      if ("Person" !== xx.meshKind || void 0 === xx.meshOpts) return !1;
      let gx = null === px || void 0 === px ? void 0 : px.get(xx.meshOpts);
      if (void 0 === gx) {
        var Ux, bx;
        const Zx = (0, Px.i)(xx);
        gx = !1, "pig_napoleon" === (null === Zx || void 0 === Zx || null === (Ux = Zx.opts.textures) || void 0 === Ux ? void 0 : Ux.head) ? gx = !0 : "npc_pig_head" === (null === Zx || void 0 === Zx || null === (bx = Zx.opts.textures) || void 0 === bx ? void 0 : bx.head) && (gx = "sitting" === Zx.opts.pose || "sitting"), px && (px.size >= 256 && px.clear(), px.set(xx.meshOpts, gx))
      }
      return "sitting" === gx ? "sitting" === xx.pose : gx
    }(0, Ux.h)("skyblock", ((xx, px) => {
      px.setFacingTolerance(bx(xx) ? 0 : null)
    }));
    class Fx {
      constructor(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = xx, this.alsoVisit = px, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = xx => {
          var px;
          const gx = this.api.getEntityInfo(xx);
          gx && (bx(gx, this.meshFacingCache) && (this.api.setFacingTolerance(xx, 0), this.nextFacing.add(xx)), null === (px = this.alsoVisit) || void 0 === px || px.call(this, xx, gx))
        }
      }
      Hs() {
        const {
          api: xx
        } = this, px = this.nextFacing;
        xx.forEachEntity(this.visit);
        for (const gx of this.facing) px.has(gx) || xx.setFacingTolerance(gx, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = px
      }
      dispose() {
        for (const xx of this.facing) this.api.setFacingTolerance(xx, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);