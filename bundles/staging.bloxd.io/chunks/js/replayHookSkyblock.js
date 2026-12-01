export const id = 61;
export const ids = [61];
export const modules = {
  41039: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      SkyblockEntityFacing: () => Jx,
      needsSkyblockEntityFacing: () => cx
    });
    var rx = Ox(724),
      Kx = Ox(3229),
      hx = Ox(41046);

    function cx(xx, Hx) {
      if (xx.metaInfo === rx.c || "Iron Guardian" === xx.type || "Gold Guardian" === xx.type) return !0;
      if ("Pig" === xx.type) return "sitting" === xx.pose;
      if ("Person" !== xx.meshKind || void 0 === xx.meshOpts) return !1;
      let Ox = null === Hx || void 0 === Hx ? void 0 : Hx.get(xx.meshOpts);
      if (void 0 === Ox) {
        var hx, cx;
        const rx = (0, Kx.d)(xx);
        Ox = !1, "pig_napoleon" === (null === rx || void 0 === rx || null === (hx = rx.opts.textures) || void 0 === hx ? void 0 : hx.head) ? Ox = !0 : "npc_pig_head" === (null === rx || void 0 === rx || null === (cx = rx.opts.textures) || void 0 === cx ? void 0 : cx.head) && (Ox = "sitting" === rx.opts.pose || "sitting"), Hx && (Hx.size >= 256 && Hx.clear(), Hx.set(xx.meshOpts, Ox))
      }
      return "sitting" === Ox ? "sitting" === xx.pose : Ox
    }(0, hx.g)("skyblock", ((xx, Hx) => {
      Hx.setFacingTolerance(cx(xx) ? 0 : null)
    }));
    class Jx {
      constructor(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = xx, this.alsoVisit = Hx, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = xx => {
          var Hx;
          const Ox = this.api.getEntityInfo(xx);
          Ox && (cx(Ox, this.meshFacingCache) && (this.api.setFacingTolerance(xx, 0), this.nextFacing.add(xx)), null === (Hx = this.alsoVisit) || void 0 === Hx || Hx.call(this, xx, Ox))
        }
      }
      xi() {
        const {
          api: xx
        } = this, Hx = this.nextFacing;
        xx.forEachEntity(this.visit);
        for (const Ox of this.facing) Hx.has(Ox) || xx.setFacingTolerance(Ox, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = Hx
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