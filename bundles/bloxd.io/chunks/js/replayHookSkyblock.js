export const id = 63;
export const ids = [63];
export const modules = {
  41266: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      SkyblockEntityFacing: () => Qe,
      needsSkyblockEntityFacing: () => Ne
    });
    var Be = Pe(663),
      fe = Pe(3133),
      Ee = Pe(41272);

    function Ne(ee, Me) {
      if (ee.metaInfo === Be.d || "Iron Guardian" === ee.type || "Gold Guardian" === ee.type) return !0;
      if ("Pig" === ee.type) return "sitting" === ee.pose;
      if ("Person" !== ee.meshKind || void 0 === ee.meshOpts) return !1;
      let Pe = null === Me || void 0 === Me ? void 0 : Me.get(ee.meshOpts);
      if (void 0 === Pe) {
        var Ee, Ne;
        const Be = (0, fe.k)(ee);
        Pe = !1, "pig_napoleon" === (null === Be || void 0 === Be || null === (Ee = Be.opts.textures) || void 0 === Ee ? void 0 : Ee.head) ? Pe = !0 : "npc_pig_head" === (null === Be || void 0 === Be || null === (Ne = Be.opts.textures) || void 0 === Ne ? void 0 : Ne.head) && (Pe = "sitting" === Be.opts.pose || "sitting"), Me && (Me.size >= 256 && Me.clear(), Me.set(ee.meshOpts, Pe))
      }
      return "sitting" === Pe ? "sitting" === ee.pose : Pe
    }(0, Ee.f)("skyblock", ((ee, Me) => {
      Me.setFacingTolerance(Ne(ee) ? 0 : null)
    }));
    class Qe {
      constructor(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = ee, this.alsoVisit = Me, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = ee => {
          var Me;
          const Pe = this.api.getEntityInfo(ee);
          Pe && (Ne(Pe, this.meshFacingCache) && (this.api.setFacingTolerance(ee, 0), this.nextFacing.add(ee)), null === (Me = this.alsoVisit) || void 0 === Me || Me.call(this, ee, Pe))
        }
      }
      IK() {
        const {
          api: ee
        } = this, Me = this.nextFacing;
        ee.forEachEntity(this.visit);
        for (const Pe of this.facing) Me.has(Pe) || ee.setFacingTolerance(Pe, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = Me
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