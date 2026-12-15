export const id = 70;
export const ids = [70];
export const modules = {
  66303: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      SkyblockEntityFacing: () => dD,
      needsSkyblockEntityFacing: () => xD
    });
    var kD = FD(719),
      sD = FD(3853),
      UD = FD(55330);

    function xD(DD, JD) {
      if (DD.metaInfo === kD.b || "Iron Guardian" === DD.type || "Gold Guardian" === DD.type) return !0;
      if ("Pig" === DD.type) return "sitting" === DD.pose;
      if ("Person" !== DD.meshKind || void 0 === DD.meshOpts) return !1;
      let FD = null === JD || void 0 === JD ? void 0 : JD.get(DD.meshOpts);
      if (void 0 === FD) {
        var UD, xD;
        const kD = (0, sD.g)(DD);
        FD = !1, "pig_napoleon" === (null === kD || void 0 === kD || null === (UD = kD.opts.textures) || void 0 === UD ? void 0 : UD.head) ? FD = !0 : "npc_pig_head" === (null === kD || void 0 === kD || null === (xD = kD.opts.textures) || void 0 === xD ? void 0 : xD.head) && (FD = "sitting" === kD.opts.pose || "sitting"), JD && (JD.size >= 256 && JD.clear(), JD.set(DD.meshOpts, FD))
      }
      return "sitting" === FD ? "sitting" === DD.pose : FD
    }(0, UD.e)("skyblock", ((DD, JD) => {
      JD.setFacingTolerance(xD(DD) ? 0 : null)
    }));
    class dD {
      constructor(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = DD, this.alsoVisit = JD, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = DD => {
          var JD;
          const FD = this.api.getEntityInfo(DD);
          FD && (xD(FD, this.meshFacingCache) && (this.api.setFacingTolerance(DD, 0), this.nextFacing.add(DD)), null === (JD = this.alsoVisit) || void 0 === JD || JD.call(this, DD, FD))
        }
      }
      Yj() {
        const {
          api: DD
        } = this, JD = this.nextFacing;
        DD.forEachEntity(this.visit);
        for (const FD of this.facing) JD.has(FD) || DD.setFacingTolerance(FD, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = JD
      }
      dispose() {
        for (const DD of this.facing) this.api.setFacingTolerance(DD, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);