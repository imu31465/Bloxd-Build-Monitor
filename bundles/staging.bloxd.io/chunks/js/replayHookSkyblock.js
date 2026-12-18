export const id = 72;
export const ids = [72];
export const modules = {
  65882: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      SkyblockEntityFacing: () => te,
      needsSkyblockEntityFacing: () => Ye
    });
    var Me = Ne(749),
      qe = Ne(3955),
      ye = Ne(54983);

    function Ye(ee, Pe) {
      if (ee.metaInfo === Me.e || "Iron Guardian" === ee.type || "Gold Guardian" === ee.type) return !0;
      if ("Pig" === ee.type) return "sitting" === ee.pose;
      if ("Person" !== ee.meshKind || void 0 === ee.meshOpts) return !1;
      let Ne = null === Pe || void 0 === Pe ? void 0 : Pe.get(ee.meshOpts);
      if (void 0 === Ne) {
        var ye, Ye;
        const Me = (0, qe.m)(ee);
        Ne = !1, "pig_napoleon" === (null === Me || void 0 === Me || null === (ye = Me.opts.textures) || void 0 === ye ? void 0 : ye.head) ? Ne = !0 : "npc_pig_head" === (null === Me || void 0 === Me || null === (Ye = Me.opts.textures) || void 0 === Ye ? void 0 : Ye.head) && (Ne = "sitting" === Me.opts.pose || "sitting"), Pe && (Pe.size >= 256 && Pe.clear(), Pe.set(ee.meshOpts, Ne))
      }
      return "sitting" === Ne ? "sitting" === ee.pose : Ne
    }(0, ye.g)("skyblock", ((ee, Pe) => {
      Pe.setFacingTolerance(Ye(ee) ? 0 : null)
    }));
    class te {
      constructor(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = ee, this.alsoVisit = Pe, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = ee => {
          var Pe;
          const Ne = this.api.getEntityInfo(ee);
          Ne && (Ye(Ne, this.meshFacingCache) && (this.api.setFacingTolerance(ee, 0), this.nextFacing.add(ee)), null === (Pe = this.alsoVisit) || void 0 === Pe || Pe.call(this, ee, Ne))
        }
      }
      tR() {
        const {
          api: ee
        } = this, Pe = this.nextFacing;
        ee.forEachEntity(this.visit);
        for (const Ne of this.facing) Pe.has(Ne) || ee.setFacingTolerance(Ne, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = Pe
      }
      dispose() {
        for (const ee of this.facing) this.api.setFacingTolerance(ee, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);