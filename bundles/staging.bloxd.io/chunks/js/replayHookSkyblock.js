export const id = 67;
export const ids = [67];
export const modules = {
  64163: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      SkyblockEntityFacing: () => ox,
      needsSkyblockEntityFacing: () => Bx
    });
    var Kx = Hx(732),
      rx = Hx(3722),
      vx = Hx(53009);

    function Bx(xx, Ex) {
      if (xx.metaInfo === Kx.c || "Iron Guardian" === xx.type || "Gold Guardian" === xx.type) return !0;
      if ("Pig" === xx.type) return "sitting" === xx.pose;
      if ("Person" !== xx.meshKind || void 0 === xx.meshOpts) return !1;
      let Hx = null === Ex || void 0 === Ex ? void 0 : Ex.get(xx.meshOpts);
      if (void 0 === Hx) {
        var vx, Bx;
        const Kx = (0, rx.j)(xx);
        Hx = !1, "pig_napoleon" === (null === Kx || void 0 === Kx || null === (vx = Kx.opts.textures) || void 0 === vx ? void 0 : vx.head) ? Hx = !0 : "npc_pig_head" === (null === Kx || void 0 === Kx || null === (Bx = Kx.opts.textures) || void 0 === Bx ? void 0 : Bx.head) && (Hx = "sitting" === Kx.opts.pose || "sitting"), Ex && (Ex.size >= 256 && Ex.clear(), Ex.set(xx.meshOpts, Hx))
      }
      return "sitting" === Hx ? "sitting" === xx.pose : Hx
    }(0, vx.h)("skyblock", ((xx, Ex) => {
      Ex.setFacingTolerance(Bx(xx) ? 0 : null)
    }));
    class ox {
      constructor(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = xx, this.alsoVisit = Ex, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = xx => {
          var Ex;
          const Hx = this.api.getEntityInfo(xx);
          Hx && (Bx(Hx, this.meshFacingCache) && (this.api.setFacingTolerance(xx, 0), this.nextFacing.add(xx)), null === (Ex = this.alsoVisit) || void 0 === Ex || Ex.call(this, xx, Hx))
        }
      }
      zp() {
        const {
          api: xx
        } = this, Ex = this.nextFacing;
        xx.forEachEntity(this.visit);
        for (const Hx of this.facing) Ex.has(Hx) || xx.setFacingTolerance(Hx, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = Ex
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